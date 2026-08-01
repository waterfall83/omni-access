let currentAudio = null;
let currentSpeechUtterance = null;

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'AUDIO_PLAY') {
    stopCurrentPlayback();
    sendResponse({ received: true });
    playAudio(request);
    return true;
  }

  if (request.action === 'AUDIO_STOP') {
    stopCurrentPlayback();
    sendResponse({ status: 'stopped' });
    return true;
  }
});

function stopCurrentPlayback() {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio = null;
  }

  if (currentSpeechUtterance && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    currentSpeechUtterance = null;
  }

  if (window.speechSynthesis) {
    window.speechSynthesis.cancel();
  }

  console.log("Audio stopped successfully");
}

async function playAudio({ text, voiceId, apiKey }) {
  try {
    if (apiKey) {
      const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`, {
        method: 'POST',
        headers: {
          'xi-api-key': apiKey,
          'Content-Type': 'application/json',
          'Accept': 'audio/mpeg'
        },
        body: JSON.stringify({
          text: text,
          model_id: "eleven_multilingual_v2"
        })
      });

      if (response.ok) {
        const blob = await response.blob();
        const url = URL.createObjectURL(blob);
        currentAudio = new Audio(url);
        await currentAudio.play();
        currentAudio.onended = () => URL.revokeObjectURL(url);
        return;
      }

      const errBody = await response.json().catch(() => ({}));
      console.warn("ElevenLabs failed, using browser fallback:", JSON.stringify(errBody, null, 2));
    }
  } catch (err) {
    console.warn("ElevenLabs request failed, using browser fallback:", err);
  }

  if (!('speechSynthesis' in window)) {
    console.error("Speech synthesis is not supported in this browser.");
    return;
  }

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'en-US';
  utterance.rate = 1;
  utterance.pitch = 1;
  utterance.volume = 1;

  utterance.onstart = () => {
    currentSpeechUtterance = utterance;
  };

  utterance.onend = () => {
    currentSpeechUtterance = null;
  };

  utterance.onerror = () => {
    currentSpeechUtterance = null;
  };

  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
}
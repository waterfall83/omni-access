# OmniAccess: AI-powered accessible web browsing extension

## Overview
This extension, geared specifically towards individuals with visual and auditory disabilities or difficulties, aims to create a more inclusive web browsing experience for all. It enhances web content with AI-powered tools and accessibility features, combining text simplification, adaptive summaries, customizable text-to-speech, and smart visual aids to deliver a highly interactive and user-friendly experience.  
---

## Contributors
- Nithya K
- Lexi L
- Arie L
- Priya P

---

## Technologies used
- ReactJS
- JavaScript
- ElevenLabs Text-to-Speech
- Gemini

---

## Features

### 1. AI-powered text processing
- **Adaptive page summaries:** Automatically generates summaries tailored to 10 difficulty levels, from simple explanations for young readers to technical explanations for experts
- **Customizable text-to-speech:** Reads only user-selected highlighted paragraphs using ElevenLabs TTS
- **Responsive image captioning:** Generates image descriptions based on user selection for better comprehension

### 2. Typography and readability
- **Dyslexia-friendly font:** Improves text legibility for users with dyslexia by using OpenDyslexic font
- **Adjustable text:** Users can modify font size, line spacing, and letter spacing based on their specific needs
- **Bionic reading:** Highlights key letters in words to guide reading flow and increase speed

### 3. Visual aids
- **Large cursor:** Easier navigation for users with visual impairments
- **High contrast mode:** Enhances readability by increasing color contrast
- **Smart magnifier:** Magnifies content near the cursor for better focus

---

## Tech Stack

- **Frontend:** ReactJS, JavaScript, CSS
- **Text processing:** Gemini model for text simplification and adaptive summaries
- **TTS:** ElevenLabs for selective text-to-speech

---

## Installation & Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/yourproject.git
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
4. Set environment variables:
   ```bash
    REACT_APP_GEMINI_API_KEY=<your_featherless_api_key>
    REACT_APP_ELEVENLABS_API_KEY=<your_elevenlabs_api_key>
    REACT_APP_VOICE_ID=<your_voice_id>
   ```
5. Start the npm server:
   ```bash
   npm run build
   ```
6. Navigate to Chrome Extensions and enable Developer Mode. Click "Load unpacked" and select the dist folder of the project.

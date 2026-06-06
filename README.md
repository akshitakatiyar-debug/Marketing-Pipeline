# Marketing-Pipeline
AI-powered marketing campaign generator that scrapes website content, creates captions, generates image prompts, and produces marketing graphics using Groq and Hugging Face.
# AI Marketing Campaign Generator

## Overview

This project automates marketing content creation using AI.

Given a website URL, the system:

1. Scrapes website content.
2. Generates a marketing caption using Groq LLM.
3. Analyzes the brand tone.
4. Creates a detailed image-generation prompt.
5. Generates a marketing image using Hugging Face.
6. Saves the caption and image locally.

## Tech Stack

* Node.js
* Express.js
* Axios
* Cheerio
* Groq API
* Hugging Face API
* Dotenv

## Features

* Website scraping
* AI-generated marketing captions
* Brand tone analysis
* AI image generation
* Error handling
* Browser interface
* Local output storage

## Installation

```bash
npm install
```

Create a `.env` file:

```env
GROQ_API_KEY=your_key_here
HF_API_KEY=your_key_here
```

Run:

```bash
node src/server.js
```

Open:

```text
http://localhost:3000
```

## Project Structure

src/

* scraper.js
* captionGenerator.js
* promptGenerator.js
* imageGenerator.js
* server.js

public/

* index.html
* style.css
* app.js

output/

* caption.txt
* marketing-image.png

## Author

Akshita Katiyar

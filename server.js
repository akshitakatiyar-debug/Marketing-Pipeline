import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

import { scrapeWebsite } from "./scraper.js";
import { generateCaption } from "./captionGenerator.js";
import { generateImagePrompt } from "./promptGenerator.js";
import { generateImage } from "./imageGenerator.js";

dotenv.config();

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json());

app.use(
  express.static(
    path.join(__dirname, "../public")
  )
);

app.use(
  "/output",
  express.static(
    path.join(__dirname, "../output")
  )
);

app.post("/generate", async (req, res) => {
  try {
    const { url } = req.body;

    console.log(
      "Generating campaign for:",
      url
    );

    const content =
      await scrapeWebsite(url);

    const caption =
      await generateCaption(content);

    const imagePrompt =
      await generateImagePrompt(content);

    await generateImage(imagePrompt);

    res.json({
      success: true,
      caption,
      image:
        "/output/marketing-image.png"
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

app.listen(3000, () => {
  console.log(
    "🚀 Server running at http://localhost:3000"
  );
});
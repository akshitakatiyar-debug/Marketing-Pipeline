import dotenv from "dotenv";
import { scrapeWebsite } from "./scraper.js";
import { generateCaption } from "./captionGenerator.js";
import { generateImagePrompt } from "./promptGenerator.js";
import { saveCaption } from "./saveOutput.js";
import { generateImage } from "./imageGenerator.js";

dotenv.config();

async function main() {
  try {
    // Take URL from command line
    const url = process.argv[2];

    if (!url) {
      console.log(
        "Usage: node src/index.js <website-url>"
      );
      process.exit(1);
    }

    console.log("Scraping Website...");

    const content = await scrapeWebsite(url);

    if (!content || content.length < 50) {
      throw new Error(
        "Could not extract enough content from the website."
      );
    }

    console.log("Generating Caption...");

    const caption = await generateCaption(content);

    console.log("\nMARKETING CAPTION:\n");
    console.log(caption);

    saveCaption(caption);

    console.log("\nGenerating Image Prompt...");

    const imagePrompt =
      await generateImagePrompt(content);

    console.log("\nIMAGE PROMPT:\n");
    console.log(imagePrompt);

    console.log("\nGenerating Marketing Image...");

    await generateImage(imagePrompt);

    console.log(
      "\nPipeline completed successfully!"
    );
  } catch (error) {
    console.error(
      "\nPipeline Error:",
      error.message
    );
  }
}

main();
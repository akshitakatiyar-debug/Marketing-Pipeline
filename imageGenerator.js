import axios from "axios";
import fs from "fs";
import dotenv from "dotenv";

dotenv.config();

export async function generateImage(prompt) {
  try {
    console.log("Generating Image...");

    const response = await axios({
      method: "post",
      url: "https://router.huggingface.co/hf-inference/models/stabilityai/stable-diffusion-3-medium-diffusers",
      headers: {
        Authorization: `Bearer ${process.env.HF_API_KEY}`,
        "Content-Type": "application/json",
        Accept: "image/png"
      },
      data: {
        inputs: prompt
      },
      responseType: "arraybuffer",
      timeout: 180000
    });

    if (!fs.existsSync("output")) {
      fs.mkdirSync("output", { recursive: true });
    }

    fs.writeFileSync(
      "output/marketing-image.png",
      response.data
    );

    console.log(
      "✅ Image saved to output/marketing-image.png"
    );
  } catch (error) {
    console.error("❌ Image Generation Error");

    if (error.response) {
      console.error("Status:", error.response.status);

      try {
        console.error(
          Buffer.from(error.response.data).toString()
        );
      } catch {
        console.error(error.message);
      }
    } else {
      console.error(error.message);
    }
  }
}
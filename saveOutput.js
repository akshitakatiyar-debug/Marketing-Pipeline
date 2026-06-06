import fs from "fs";

export function saveCaption(caption) {
  try {
    if (!fs.existsSync("output")) {
      fs.mkdirSync("output");
    }

    fs.writeFileSync(
      "output/caption.txt",
      caption
    );

    console.log(
      "Caption saved to output/caption.txt"
    );
  } catch (error) {
    console.error(error.message);
  }
}
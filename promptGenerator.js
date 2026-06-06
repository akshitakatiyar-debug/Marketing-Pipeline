import Groq from "groq-sdk";
import dotenv from "dotenv";

dotenv.config();

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function generateImagePrompt(text) {
  try {
    const response = await groq.chat.completions.create({
      messages: [
        {
          role: "user",
          content: `
Analyze the brand tone from the content below and create a highly detailed image-generation prompt.

Requirements:
- Professional marketing advertisement
- Describe subject clearly
- Include lighting
- Include camera angle
- Include colors
- Include mood
- Include background
- High quality commercial photography

Content:
${text}
`,
        },
      ],
      model: "llama-3.3-70b-versatile",
    });

    return response.choices[0].message.content;
  } catch (error) {
    throw new Error(`Prompt Generation Failed: ${error.message}`);
  }
}

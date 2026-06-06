import Groq from "groq-sdk";
import dotenv from "dotenv";

dotenv.config();

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function generateCaption(text) {
  try {
    const response =
      await groq.chat.completions.create({
        messages: [
          {
            role: "user",
            content: `
Generate a punchy marketing caption.

Rules:
- Exactly 2 sentences
- Engaging and professional
- Based only on this content

Content:
${text}
`,
          },
        ],
        model: "llama-3.3-70b-versatile",
      });

    return response.choices[0].message.content;
  } catch (error) {
    throw new Error(
      `Caption Generation Failed: ${error.message}`
    );
  }
}
import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = import.meta.env.VITE_GEMINI_APIKEY;

const genAI = new GoogleGenerativeAI(apiKey);

async function run(prompt) {
  try {
    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash-lite", 
    });

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    console.log(text);
    return text;
  } catch (error) {
    console.error("API Error:", error);
    return "Error generating content.";
  }
}

export default run;



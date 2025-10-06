const { GoogleGenAI } = require("@google/genai");

// The client gets the API key from the environment variable `GEMINI_API_KEY`.
const ai = new GoogleGenAI({});

 
async function generateCaption(base64ImageFile){

  const contents = [
  {
    inlineData: {
      mimeType: "image/jpeg",
      data: base64ImageFile,
    },
  },
  { text: "Caption this image for my instagram post" },

];

const response = await ai.models.generateContent({
  model: "gemini-2.5-flash",
  contents: contents,
  config:{
    systemInstruction:`
    You are an expert in generating captions for social media posts.
    Your generated captions should be engaging, creative, and relevant to the image provided.
    You should keep the captions concise and within 150 characters.
    You should use appropriate hashtags to increase visibility along with some emojis.
    use one of the most tapori style of language.
    dark humor is a great plus
    `
  }
});

return response.text;

}

module.exports = generateCaption;


const Groq = require("groq-sdk");
const Product = require("../models/Product");
console.log("GROQ:", process.env.GROQ_API_KEY);
const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

const chatWithAI = async (req, res) => {
  try {
    const { message } = req.body;

    const products = await Product.find();

    const productList = products
      .map(
        (p) =>
          `Title: ${p.title}
Price: ₹${p.price}
Description: ${p.description}`,
      )
      .join("\n\n");

    const prompt = `
You are an AI shopping assistant.

These are the products available in the store:

${productList}

Answer ONLY based on these products.

User Question:
${message}
`;

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.7,
    });

    const reply = completion.choices[0].message.content;

    res.json({
      reply,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  chatWithAI,
};

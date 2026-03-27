import OpenAI from "openai";
import Scheme from "../models/Scheme.js";

const openai = new OpenAI({ apiKey: process.env.OPENAI_KEY });

export const getEmbedding = async (text) => {
  const response = await openai.embeddings.create({
    model: "text-embedding-3-small",
    input: text
  });
  return response.data[0].embedding;
};

export const semanticSearch = async (queryEmbedding) => {
  return await Scheme.aggregate([
    {
      $vectorSearch: {
        queryVector: queryEmbedding,
        path: "embedding",
        numCandidates: 50,
        limit: 5,
        index: "scheme_vector_index"
      }
    }
  ]);
};

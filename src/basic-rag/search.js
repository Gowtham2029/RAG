import { QdrantClient } from "@qdrant/js-client-rest";
import dotenv from "dotenv";
import OpenAI from "openai";
import { generateResponse } from './llmResponse.js';

dotenv.config();
const client = new QdrantClient({
    url: process.env.QDRANT_HOST,
    apiKey: process.env.QDRANT_API_KEY,
});

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

const queryText = "How will makara rasi be in 2027?";

 
const response = await openai.embeddings.create({
            model: "text-embedding-3-small",
            input: queryText,
            dimensions: 1536,
            encoding_format: "float"
        });
const queryVector = response.data[0].embedding;


const results = await client.query("Chapters", {
    query: queryVector,
    with_payload: true,
    limit: 5,
    score_threshold: 0.5,
});



// Generate LLM response
const llmResponse = await generateResponse(queryText, results);
console.log("LLM Response:");
console.log(llmResponse);
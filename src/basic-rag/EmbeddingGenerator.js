
import OpenAI from "openai";
import dotenv from "dotenv";
import { getEncoding } from "js-tiktoken";

dotenv.config();

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

const encoder = getEncoding("cl100k_base");

export async function generateEmbeddings(chunks) {

    const MAX_BATCH_TOKENS = 250000;
    const MAX_INPUT_TOKENS = 8192;

    const allEmbeddings = new Array(chunks.length);

    let batch = [];
    let batchTokens = 0;

    async function processBatch() {

        if (batch.length === 0) return;

        console.log(
            `Processing ${batch.length} chunks (${batchTokens} tokens)`
        );

        const response = await openai.embeddings.create({
            model: "text-embedding-3-small",
            input: batch.map(item => item.text),
            dimensions: 1536,
            encoding_format: "float"
        });

        for (const item of response.data) {
            const originalIndex = batch[item.index].index;

            allEmbeddings[originalIndex] = item.embedding;
        }

        console.log("Batch completed!");

        batch = [];
        batchTokens = 0;
    }

    for (let i = 0; i < chunks.length; i++) {

        const text = chunks[i].text;
        const tokenCount = encoder.encode(text).length;

        if (tokenCount > MAX_INPUT_TOKENS) {
            throw new Error(
                `Chunk ${i} exceeds the 8192-token input limit: ${tokenCount}`
            );
        }

        if (
            batchTokens + tokenCount > MAX_BATCH_TOKENS ||
            batch.length >= 2048
        ) {
            await processBatch();
        }

        batch.push({
            index: i,
            text
        });

        batchTokens += tokenCount;
    }

    await processBatch();

    console.log("Total embeddings:", allEmbeddings.length);
    console.log("Dimensions:", allEmbeddings[0].length);

    return allEmbeddings;
}

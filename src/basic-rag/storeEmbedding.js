import { QdrantClient } from "@qdrant/js-client-rest";
import dotenv from "dotenv";

dotenv.config();

// to connect to Qdrant Cloud
const client = new QdrantClient({
    url: process.env.QDRANT_HOST,
    apiKey: process.env.QDRANT_API_KEY,
});

// Create a Collection with name "items" and vector size of 384 with Cosine distance metric
await client.createCollection("Chapters", {
    vectors: { size: 1536, distance: "Cosine" },
});

export async function StoreEmbedding(embeddings, chunks) {

const points = chunks.map((chunk, idx) => ({
    id: idx + 1,
    vector: embeddings[idx],
    payload: {
        text: chunk.text,
        chapterNumber: chunk.metadata.chapterNumber,
        chapterTitle: chunk.metadata.chapterTitle,
        chunkIndex: chunk.metadata.chunkIndex,
        
    },
}));

await client.upsert("Chapters", { points });

}
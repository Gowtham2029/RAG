import { QdrantClient } from "@qdrant/js-client-rest";
import dotenv from "dotenv";

dotenv.config();

const client = new QdrantClient({
    url: process.env.QDRANT_HOST,
    apiKey: process.env.QDRANT_API_KEY,
});

const queryText = "Death Quotes";

const results = await client.query("quotes", {
    query: {
        text: queryText,
        model: "sentence-transformers/all-MiniLM-L6-v2",
    },
    with_payload: true,
    limit: 5,
});
let idx = 1;
for (const result of results.points) {
    console.log(`${idx}. Quote: ${result.payload?.item_name}`);
    console.log(`Score: ${result.score}`);
    console.log(`Author: ${result.payload?.author || "N/A"}`);
    console.log("---");
    idx++;
}
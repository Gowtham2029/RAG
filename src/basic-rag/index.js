import { LoadDocument } from "./loadDocument.js";
import { extractChapters } from "./chapterExtraction.js";
import { chunkChapters } from "./chunking.js";
import { generateEmbeddings } from "./EmbeddingGenerator.js";
import { StoreEmbedding } from "./storeEmbedding.js";
import dotenv from "dotenv";

dotenv.config();

const filePath = "./src/Docs/brihat-parashara.txt";
const data = await LoadDocument(filePath);
// console.log(data);

const chapters = extractChapters(data);
console.log("Total Chapters:", chapters.length);

const chunks = chunkChapters(chapters);
console.log("Total chunks:", chunks.length);


const embeddings = await generateEmbeddings(chunks);
console.log("----------------")
// console.log(embeddings);

await StoreEmbedding(embeddings, chunks);





// chunks.slice(0, 7).forEach((chunk, index) => {
//     console.log(`\nChunk ${index + 1}`);
//     console.log("Length:", chunk.text.length);
//     console.log("Chapter:", chunk.metadata.chapterTitle);
//     console.log("Preview:", chunk.text);
// });

// to connect to Qdrant Cloud
// const client = new QdrantClient({
//     url: process.env.QDRANT_HOST,
//     apiKey: process.env.QDRANT_API_KEY,
// });

// // Create a Collection with name "Chapters" and vector size of 384 with Cosine distance metric
// await client.createCollection("Chapters", {
//     vectors: { size: 384, distance: "Cosine" },
// });

// // Created the points to be inserted into the Qdrant collection "items"
// const points = chunks.map((chunk, idx) => ({
//     id: idx+1,
//     vector: {
//         text: `${chunk.text}`,
//         model: "sentence-transformers/all-MiniLM-L6-v2",
//     },
//     payload: {
//         text: chunk.text,
//         chapterNumber: chunk.metadata.chapterNumber,
//         chapterTitle: chunk.metadata.chapterTitle,
//         chunkIndex: chunk.metadata.chunkIndex,
//         pageNumbers: chunk.metadata.pageNumbers
//     }
// }));

// // Insert the points into the Qdrant collection "Chapters"
// await client.upsert("Chapters", {points});


import fs from "node:fs";
import path from "node:path";
import { PDFParse } from "pdf-parse";

async function extractPdf() {
    let parser;

    try {
        const pdfPath = path.join(
            process.cwd(),
            "src/Docs",
            "brihat-parashara.pdf"
        );

        const outputPath = path.join(
            process.cwd(),
            "src/Docs",
            "brihat-parashara.txt"
        );

        console.log("Reading PDF...");

        const buffer = fs.readFileSync(pdfPath);

        console.log("Initializing PDF parser...");

        parser = new PDFParse({ data: buffer });

        console.log("Extracting text...");

        const result = await parser.getText();

        fs.mkdirSync(path.dirname(outputPath), {
            recursive: true
        });

        fs.writeFileSync(
            outputPath,
            result.text,
            "utf-8"
        );

        console.log("Extraction completed!");
        console.log("Total pages:", result.total);
        console.log("Characters extracted:", result.text.length);
        console.log("Saved to:", outputPath);

    } catch (error) {
        console.error("Extraction failed:", error);

    } finally {
        if (parser) {
            await parser.destroy();
        }
    }
}

extractPdf();

import { chunkText } from "./chunkText.js";

function getPageNumbers(text, chunk) {
    const pageRegex = /--\s*(\d+)\s+of\s+\d+\s*--/g;

    const chunkStart = text.indexOf(chunk);

    if (chunkStart === -1) return [];

    const chunkEnd = chunkStart + chunk.length;

    const pageNumbers = [];
    let match;
    let currentPage = 1;

    while ((match = pageRegex.exec(text)) !== null) {
        if (match.index < chunkStart) {
            currentPage = Number(match[1]);
        } else if (match.index < chunkEnd) {
            pageNumbers.push(currentPage);
            currentPage = Number(match[1]);
        } else {
            break;
        }
    }

    pageNumbers.push(currentPage);

    return [...new Set(pageNumbers)];
}

export function chunkChapters(chapters) {
    const allChunks = [];

    for (const chapter of chapters) {
        const chunks = chunkText(chapter.content);

        chunks.forEach((chunk, index) => {
            allChunks.push({
                text: chunk,
                metadata: {
                    chapterNumber: chapter.chapterNumber,
                    chapterTitle: chapter.chapterTitle,
                    chunkIndex: index + 1,
                    pageNumbers: getPageNumbers(chapter.content, chunk)
                }
            });
        });
    }

    return allChunks;
}
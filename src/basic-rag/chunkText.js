
export function chunkText(text, chunkSize = 220, overlap = 1) {
    // Remove PDF page markers.
    const cleanText = text.replace(/--\s*\d+\s+of\s+\d+\s*--/g, "");

    // Identify the beginning of each verse group.
    const versePattern = /(?:^|\n)\s*(\d+(?:-\d+)?\.)\s*/g;

    const matches = [...cleanText.matchAll(versePattern)];

    const units = [];

    // Keep the opening content before the first verse.
    if (matches.length > 0 && matches[0].index > 0) {
        const opening = cleanText.slice(0, matches[0].index).trim();

        if (opening) units.push(opening);
    }

    // Extract each complete verse group.
    for (let i = 0; i < matches.length; i++) {
        const start = matches[i].index;
        const end = i + 1 < matches.length
            ? matches[i + 1].index
            : cleanText.length;

        const verse = cleanText.slice(start, end).trim();

        if (verse) units.push(verse);
    }

    const chunks = [];
    let currentChunk = [];
    let currentLength = 0;

    for (const unit of units) {
        const unitLength = unit.length;

        if (currentLength + unitLength > chunkSize * 5 && currentChunk.length > 0) {
            chunks.push(currentChunk.join("\n\n"));

            // Keep the last verse as context for the next chunk.
            currentChunk = overlap > 0
                ? currentChunk.slice(-overlap)
                : [];

            currentLength = currentChunk.reduce(
                (total, item) => total + item.length,
                0
            );
        }

        currentChunk.push(unit);
        currentLength += unitLength;
    }

    if (currentChunk.length > 0) {
        chunks.push(currentChunk.join("\n\n"));
    }

    return chunks;
}

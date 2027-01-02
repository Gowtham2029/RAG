export function extractChapters(data) {
    // Ensure that the input is a string
    const text = typeof data === "string" ? data : data.text;

    if (!text) {
        throw new Error("Document text is empty or invalid");
    }

    // Match chapter headings such as:
    // Ch. 1. The Creation
    // Ch. 2. Great Incarnations
    const chapterRegex =
        /^\s*Ch\.\s*(\d{1,3})\s*[.:]\s*(.*?)\s*$/gim;

    const matches = [...text.matchAll(chapterRegex)];

    if (matches.length === 0) {
        throw new Error("No chapter headings found");
    }

    // Find the actual chapter section rather than the Table of Contents.
    // This assumes the last occurrence of Ch. 1 is the actual Chapter 1.
    const firstChapterIndex = matches
        .filter(match => Number(match[1]) === 1)
        .at(-1)?.index;

    if (firstChapterIndex === undefined) {
        throw new Error("Chapter 1 not found");
    }

    const actualMatches = matches.filter(
        match => match.index >= firstChapterIndex
    );

    const chapters = [];

    for (let i = 0; i < actualMatches.length; i++) {
        const current = actualMatches[i];
        const next = actualMatches[i + 1];

        const chapterNumber = Number(current[1]);
        const chapterTitle = current[2].trim();

        const startIndex = current.index;
        const endIndex = next ? next.index : text.length;

        const content = text
            .slice(startIndex, endIndex)
            .trim();

        chapters.push({
            chapterNumber,
            chapterTitle,
            content
        });
    }

    return chapters;
}

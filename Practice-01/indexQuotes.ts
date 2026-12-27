import { QdrantClient } from "@qdrant/js-client-rest";
import dotenv from "dotenv";

dotenv.config();

const client = new QdrantClient({
    url: process.env.QDRANT_HOST,
    apiKey: process.env.QDRANT_API_KEY,
});

await client.createCollection("quotes", {
    vectors: { size: 384, distance: "Cosine" },
});


const quotes = [
    ["Small steps every day lead to remarkable destinations.", "Adrian Blake"],
    ["Your future is shaped by the decisions you make today.", "Sophia Bennett"],
    ["Great things take time, patience, and consistent effort.", "Ethan Carter"],
    ["Sometimes the longest journey begins with a single brave decision.", "Olivia Hayes"],
    ["Believe in your ability to become better than yesterday.", "Lucas Morgan"],
    ["A peaceful mind is more powerful than a thousand arguments.", "Isabella Reed"],
    ["Success begins when excuses end.", "Noah Williams"],
    ["Every failure carries a lesson waiting to be discovered.", "Emma Collins"],
    ["Your dreams deserve more than just your imagination.", "Oliver Brooks"],
    ["The strongest people are often built through their hardest experiences.", "Ava Mitchell"],

    ["Happiness is found in appreciating what you already have.", "Daniel Foster"],
    ["Do not let yesterday's mistakes steal today's opportunities.", "Mia Anderson"],
    ["A positive attitude can turn obstacles into opportunities.", "Ryan Cooper"],
    ["Your potential is greater than your current circumstances.", "Charlotte Evans"],
    ["Be patient with yourself; growth takes its own time.", "Nathan Scott"],
    ["Life becomes beautiful when you learn to appreciate ordinary moments.", "Amelia Parker"],
    ["The secret to progress is showing up consistently.", "Leo Harrison"],
    ["Courage is moving forward even when uncertainty surrounds you.", "Grace Turner"],
    ["Never underestimate the power of a determined mind.", "Julian Hayes"],
    ["A meaningful life is created through meaningful choices.", "Lily Bennett"],

    ["True friendship is measured by understanding, not by distance.", "Adrian Blake"],
    ["Kindness is a language that every heart understands.", "Sophia Bennett"],
    ["Love grows stronger when trust becomes its foundation.", "Ethan Carter"],
    ["The best conversations are those where silence feels comfortable.", "Olivia Hayes"],
    ["A genuine smile can brighten someone's darkest day.", "Lucas Morgan"],
    ["People may forget your words, but they remember how you made them feel.", "Isabella Reed"],
    ["Sometimes listening is the greatest form of love.", "Noah Williams"],
    ["Real connections require honesty, patience, and understanding.", "Emma Collins"],
    ["Never lose yourself while trying to make someone else happy.", "Oliver Brooks"],
    ["A beautiful heart makes an ordinary person extraordinary.", "Ava Mitchell"],

    ["Discipline will take you places where motivation cannot.", "Daniel Foster"],
    ["Success is the result of preparation meeting opportunity.", "Mia Anderson"],
    ["Your competition should always be the person you were yesterday.", "Ryan Cooper"],
    ["Hard work becomes meaningful when guided by a clear purpose.", "Charlotte Evans"],
    ["Do something today that your future self will appreciate.", "Nathan Scott"],
    ["Dreams become reality when action follows intention.", "Amelia Parker"],
    ["The road to success is paved with lessons, not shortcuts.", "Leo Harrison"],
    ["Consistency is more valuable than occasional perfection.", "Grace Turner"],
    ["Do not wait for opportunities; prepare yourself to recognize them.", "Julian Hayes"],
    ["Your habits quietly determine the direction of your life.", "Lily Bennett"],

    ["Knowledge grows when curiosity refuses to sleep.", "Adrian Blake"],
    ["Every expert was once a beginner who refused to quit.", "Sophia Bennett"],
    ["Learning begins when you accept that you do not know everything.", "Ethan Carter"],
    ["Mistakes are proof that you are trying something new.", "Olivia Hayes"],
    ["A curious mind never runs out of possibilities.", "Lucas Morgan"],
    ["The more you learn, the more you realize how much remains unknown.", "Isabella Reed"],
    ["Wisdom comes from understanding what experience teaches.", "Noah Williams"],
    ["Never stop asking questions that challenge your understanding.", "Emma Collins"],
    ["Knowledge gives you confidence, while experience gives you wisdom.", "Oliver Brooks"],
    ["Growth happens outside the boundaries of familiarity.", "Ava Mitchell"],

    ["Sometimes letting go is the beginning of finding yourself.", "Daniel Foster"],
    ["Peace begins when you stop fighting what you cannot control.", "Mia Anderson"],
    ["Not every ending is a loss; some endings create new beginnings.", "Ryan Cooper"],
    ["Your past explains your journey but does not define your destination.", "Charlotte Evans"],
    ["A calm response is often stronger than an angry reaction.", "Nathan Scott"],
    ["Life does not need to be perfect to be meaningful.", "Amelia Parker"],
    ["The ability to adapt is one of life's greatest strengths.", "Leo Harrison"],
    ["Time reveals what temporary emotions often hide.", "Grace Turner"],
    ["Sometimes the answer appears only after you stop searching.", "Julian Hayes"],
    ["Accepting change is the first step toward embracing growth.", "Lily Bennett"],

    ["Bravery is not the absence of fear but the decision to act despite it.", "Adrian Blake"],
    ["Do not let the fear of failure prevent the possibility of success.", "Sophia Bennett"],
    ["Strength is built every time you refuse to surrender.", "Ethan Carter"],
    ["The darkest nights often reveal the brightest stars.", "Olivia Hayes"],
    ["A setback is a temporary chapter, not the entire story.", "Lucas Morgan"],
    ["You are stronger than the challenges you have already survived.", "Isabella Reed"],
    ["Resilience means finding another way when the first one fails.", "Noah Williams"],
    ["Even slow progress is progress worth celebrating.", "Emma Collins"],
    ["Hope gives the heart a reason to keep moving.", "Oliver Brooks"],
    ["Every sunrise offers another opportunity to begin again.", "Ava Mitchell"],

    ["Creativity begins when curiosity meets courage.", "Daniel Foster"],
    ["Ideas become powerful when someone has the courage to build them.", "Mia Anderson"],
    ["Do not fear creating something imperfect; fear never creating anything.", "Ryan Cooper"],
    ["Imagination is the beginning of every meaningful innovation.", "Charlotte Evans"],
    ["Great ideas often emerge from simple observations.", "Nathan Scott"],
    ["A creative mind finds possibilities where others see limitations.", "Amelia Parker"],
    ["Innovation starts by questioning what everyone considers normal.", "Leo Harrison"],
    ["The best solutions often begin with better questions.", "Grace Turner"],
    ["Your uniqueness is your greatest creative advantage.", "Julian Hayes"],
    ["Experimentation turns imagination into discovery.", "Lily Bennett"],

    ["Gratitude turns ordinary days into extraordinary memories.", "Adrian Blake"],
    ["Happiness grows when comparison disappears.", "Sophia Bennett"],
    ["A simple life can hold the richest experiences.", "Ethan Carter"],
    ["Do not postpone happiness until everything falls into place.", "Olivia Hayes"],
    ["Joy often hides in the moments we forget to notice.", "Lucas Morgan"],
    ["The richest person is not always the one with the most possessions.", "Isabella Reed"],
    ["Appreciate the journey instead of constantly waiting for the destination.", "Noah Williams"],
    ["A grateful heart sees opportunities in ordinary experiences.", "Emma Collins"],
    ["Make memories that matter more than things that impress.", "Oliver Brooks"],
    ["Happiness is not a destination; it is a way of experiencing life.", "Ava Mitchell"],

    ["Your character is revealed by what you do when nobody is watching.", "Daniel Foster"],
    ["Honesty may be difficult, but it builds lasting trust.", "Mia Anderson"],
    ["Listen to understand rather than listening to respond.", "Ryan Cooper"],
    ["A wise person knows when to speak and when to remain silent.", "Charlotte Evans"],
    ["Respect is earned through actions, not demanded through words.", "Nathan Scott"],
    ["Never sacrifice your values for temporary approval.", "Amelia Parker"],
    ["The greatest victory is becoming someone you genuinely respect.", "Leo Harrison"],
    ["Be humble enough to learn and confident enough to grow.", "Grace Turner"],
    ["Your actions are the most honest reflection of your intentions.", "Julian Hayes"],
    ["A good heart is a treasure that wealth cannot replace.", "Lily Bennett"]
];


const points = quotes.map((quote, idx) => ({
    id: idx,
    vector: {
        text: `${quote[0]} ~ ${quote[1]}`,
        model: "sentence-transformers/all-MiniLM-L6-v2",
    },
    payload: {
        item_name: quote[0],
        author: quote[1]        
    },
}));

await client.upsert("quotes", { points });












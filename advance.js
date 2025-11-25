import trainingData  from "./trainingData.js";
import readline from "readline";

function splitSentences(text) {
  return text
    .replace(/\n+/g, " ")
    .split(/(?<=[.?!])\s+/)
    .filter(s => s.length > 0);
}

function trainModel(text) {
  const words = text
    .toLowerCase()
    .replace(/[^a-zA-Z0-9 ]/g, "")
    .split(/\s+/);

  const freq = {};

  for (let w of words) {
    if (!freq[w]) freq[w] = 0;
    freq[w]++;
  }

  const sentences = splitSentences(text);

  return { freq, sentences };
}

function predict(query, model) {
  const q = query.toLowerCase().split(/\s+/);
  const scores = [];

  model.sentences.forEach(sentence => {
    let score = 0;
    const clean = sentence.toLowerCase().replace(/[^a-zA-Z0-9 ]/g, "");

    q.forEach(word => {
      if (clean.includes(word)) {
        score += model.freq[word] || 1;
      }
    });

    scores.push({ sentence, score });
  });

  scores.sort((a, b) => b.score - a.score);

  return scores[0].score === 0 ? "I don't know about that." : scores[0].sentence;
}

const model = trainModel(trainingData);

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function chat() {
  rl.question("You: ", (input) => {
    if (input.toLowerCase() === "exit") {
      console.log("Chatbot: Bye!");
      rl.close();
      return;
    }

    const reply = predict(input, model);
    console.log("Chatbot:", reply);

    chat();
  });
}

console.log("Chatbot ready. Type 'exit' to quit.");
chat();

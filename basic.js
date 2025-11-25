import trainingData  from "./trainingData.js";
import readline from "readline";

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

  return freq;
}

function predict(query, model) {
  const q = query.toLowerCase().split(/\s+/);
  const results = {};

  q.forEach(word => {
    for (let key in model) {
      if (key.includes(word)) {
        results[key] = model[key];
      }
    }
  });

  return Object.entries(results)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(x => x[0]);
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

    if (reply.length === 0) {
      console.log("Chatbot: I don't know about that.");
    } else {
      console.log("Chatbot:", reply.join(", "));
    }

    chat();
  });
}

console.log("Chatbot ready. Type 'exit' to quit.");
chat();
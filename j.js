const max = 50;
const min = 1;
// ✅ Fix random number logic
const answer = Math.floor(Math.random() * (max - min + 1)) + min;

console.log("Answer (for testing):", answer);

let guess;
let attempts = 1;
let running = true;

while (running) {
  // ✅ Use backticks for template literals
  guess = window.prompt(`Guess any number between ${min} and ${max} `);
  guess = Number(guess);

  if (guess === answer) {
    window.alert(`🎉 Correct! Well done! And you required ${attempts} attempt`);
    running = false;
  } else if (guess < min || guess > max || isNaN(guess)) {
    window.alert(`❗ Please enter a valid number between ${min} and ${max}`);
  } else {
    attempts++;
    if (guess < answer) {
      window.alert("📉 Too low, try again.");
    } else {
      window.alert("📈 Too high, try again.");
    }
  }
}

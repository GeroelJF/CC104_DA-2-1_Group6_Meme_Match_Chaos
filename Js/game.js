const memeCards = [
  { id: "doge", name: "Cool Doge", image: "Assets/Images/doge-cool.jpg" },
  { id: "shocked", name: "Shocked Cat", image: "Assets/Images/shocked-cat.jpg" },
  { id: "crying", name: "Crying Cat", image: "Assets/Images/crying-cat.jpg" },
  { id: "happy", name: "Happy Dog", image: "Assets/Images/happy-dog.jpg" },
  { id: "troll", name: "Trollface", image: "Assets/Images/trollface.jpg" },
  { id: "sleepy", name: "Sleepy Cat", image: "Assets/Images/sleepy-cat.jpg" }
];

const grid = document.getElementById("card-grid");
const message = document.getElementById("message");
const attemptsDisplay = document.getElementById("attempts");
const pairsDisplay = document.getElementById("pairs");
let deck = [];
let firstIndex = null;
let secondIndex = null;
let matchedPairs = 0;
let locked = false;

function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const randomIndex = Math.floor(Math.random() * (i + 1));
    [array[i], array[randomIndex]] = [array[randomIndex], array[i]];
  }
  return array;
}

function createDeck(pairCount) {
  const selected = shuffleArray([...memeCards]).slice(0, pairCount);
  const newDeck = [];
  selected.forEach(meme => {
    newDeck.push({ ...meme, matched: false });
    newDeck.push({ ...meme, matched: false });
  });
  return shuffleArray(newDeck);
}


function renderCards() {
  grid.innerHTML = "";
  grid.style.gridTemplateColumns = deck.length > 16 ? "repeat(5, minmax(65px, 1fr))" : "repeat(4, minmax(65px, 1fr))";
  deck.forEach((card, index) => {
    const button = document.createElement("button");
    button.className = "card";
    button.type = "button";
    button.dataset.index = index;
    button.textContent = "?";
    button.addEventListener("click", handleCardClick);
    grid.appendChild(button);
  });
}

function startTimer() {
  if (timer !== null) return;
  timer = setInterval(() => {
    seconds++;
    const min = String(Math.floor(seconds / 60)).padStart(2, "0");
    const sec = String(seconds % 60).padStart(2, "0");
    timerDisplay.textContent = `${min}:${sec}`;
  }, 1000);
}

function handleCardClick(event) {
  const button = event.target;
  const index = Number(button.dataset.index);
  if (locked || deck[index].matched || index === firstIndex) return;
  startTimer();
  button.textContent = deck[index].name;
  button.style.fontSize = "14px";
  if (firstIndex === null) {
    firstIndex = index;
    return;
  }
  secondIndex = index;
  attempts++;
  attemptsDisplay.textContent = attempts;
  if (deck[firstIndex].id === deck[secondIndex].id) {
    deck[firstIndex].matched = true;
    deck[secondIndex].matched = true;
    grid.children[firstIndex].disabled = true;
    grid.children[secondIndex].disabled = true;
    matchedPairs++;
    pairsDisplay.textContent = matchedPairs;
    message.textContent = "Match found!";
    clearTurn();
    if (matchedPairs === deck.length / 2) {
      clearInterval(timer); timer = null;
      message.textContent = `You won in ${attempts} attempts!`;
    }
  } else {
    locked = true;
    message.textContent = "Not a match. Try again.";
    setTimeout(() => {
      grid.children[firstIndex].textContent = "?";
      grid.children[secondIndex].textContent = "?";
      clearTurn();
    }, 900);
  }
}

function clearTurn() {
  firstIndex = null;
  secondIndex = null;
  locked = false;
}

function startGame() {
  deck = createDeck();
  matchedPairs = 0;
  clearTurn();
  locked = false;
  pairsDisplay.textContent = "0";
  message.textContent = "Choose two cards to find a match.";
  renderCards();
  [...grid.children].forEach((button, index) => button.dataset.index = index);
}

document.getElementById("start").addEventListener("click", startGame);
document.getElementById("reset").addEventListener("click", () => {
  grid.innerHTML = "";
  deck = [];
  matchedPairs = 0;
  pairsDisplay.textContent = "0";
  message.textContent = "Press START GAME to begin.";
});
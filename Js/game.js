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

function createDeck() {
  const selected = memeCards.slice(0, 4);
  const newDeck = [];
  selected.forEach(meme => {
    newDeck.push({ ...meme, matched: false });
    newDeck.push({ ...meme, matched: false });
  });
  return shuffleArray(newDeck);
}


function renderCards() {
  grid.innerHTML = "";
  deck.forEach((card, index) => {
    const button = document.createElement("button");
    button.className = "card";
    button.type = "button";
    button.textContent = "?";
    button.addEventListener("click", () => flipCard(button, index));
    grid.appendChild(button);
  });
}

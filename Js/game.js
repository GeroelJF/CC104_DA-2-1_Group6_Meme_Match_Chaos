const memeCards = [
  { id: "doge", name: "Cool Doge", image: "Assets/Images/doge-cool.jpg" },
  { id: "shocked", name: "Shocked Cat", image: "Assets/Images/shocked-cat.jpg" },
  { id: "crying", name: "Crying Cat", image: "Assets/Images/crying-cat.jpg" },
  { id: "happy", name: "Happy Dog", image: "Assets/Images/happy-dog.jpg" },
  { id: "troll", name: "Trollface", image: "Assets/Images/trollface.jpg" },
  { id: "rage", name: "Rage face", image: "Assets/Images/rage-face.jpg" },
  { id: "Side-Eye", name: "Side Eye Cat", image: "Assets/Images/side-eye-cat.jpg" },
  { id: "Sleepy", name: "Sleepy Cat", image: "Assets/Images/sleepy-cat.jpg" },
  { id: "Laughing", name: "Laughing Cat", image: "Assets/Images/laughing-cat.jpg" },
];

const cardFlipSound = new Audio("Assets/Sounds/card-flip.mp3");
const matchSound = new Audio("Assets/Sounds/match.mp3");
const memeBackgroundSound = new Audio("Assets/Sounds/meme-background.mp3");

cardFlipSound.volume = 0.3;
matchSound.volume = 0.3;
memeBackgroundSound.volume = 0.3;

memeBackgroundSound.loop = true;
memeBackgroundSound.volume = 0.15;

const grid = document.getElementById("card-grid");
const message = document.getElementById("message");
const attemptsDisplay = document.getElementById("attempts");
const pairsDisplay = document.getElementById("pairs");
const timerDisplay = document.getElementById("timer");
const difficulty = document.getElementById("difficulty");

let deck = [];
let firstIndex = null;
let secondIndex = null;
let matchedPairs = 0;
let locked = false;
let attempts = 0;
let seconds = 0;
let timer = null;
let mismatchTimeout = null;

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
    
    const image = document.createElement("img");
    image.src = card.image;
    image.alt = card.name;
    image.className = "card-image";
    
    const back = document.createElement("span");
    back.className = "card-back";
    back.textContent = "?";

    button.appendChild(back);
    button.appendChild(image);

    button.setAttribute("aria-label", `Hidden card ${index + 1}`);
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
  const button = event.currentTarget;
  const index = Number(button.dataset.index);
  
  if (locked || deck[index].matched || index === firstIndex) return;
  
  cardFlipSound.currentTime = 0;
  cardFlipSound.play().catch(() => {});
  
  startTimer();
  button.classList.add("flipped");
  button.setAttribute("aria-label", deck[index].name);
  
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

    matchSound.currentTime = 0;
    matchSound.play().catch(() => {});

    if (matchedPairs === deck.length / 2) {
      clearInterval(timer); 
      timer = null;
      memeBackgroundSound.pause();
      memeBackgroundSound.currentTime = 0;
      message.textContent = `You won in ${attempts} attempts!`;
    }
  } else {
    locked = true;
    message.textContent = "Not a match. Try again.";
    
    mismatchTimeout = setTimeout(() => {
      if (firstIndex !== null && secondIndex !== null) {
        grid.children[firstIndex].classList.remove("flipped");
        grid.children[secondIndex].classList.remove("flipped");
        grid.children[firstIndex].setAttribute("aria-label", `Hidden card ${firstIndex + 1}`);
        grid.children[secondIndex].setAttribute("aria-label", `Hidden card ${secondIndex + 1}`);
      }
      clearTurn();
      mismatchTimeout = null;
    }, 900);
  }
}

function clearTurn() {
  firstIndex = null;
  secondIndex = null;
  locked = false;
}

function startGame() {
 
  memeBackgroundSound.play().catch(() => {});
  
  clearInterval(timer); 
  timer = null;
  clearTimeout(mismatchTimeout);
  mismatchTimeout = null;
  
  const pairCount = Number(document.getElementById("difficulty").value);
  deck = createDeck(pairCount);
  attempts = 0; 
  matchedPairs = 0; 
  seconds = 0; 
  clearTurn();

  attemptsDisplay.textContent = "0";
  pairsDisplay.textContent = "0";
  timerDisplay.textContent = "00:00";
  message.textContent = "Find all matching pairs.";
  renderCards();

}

const musicToggle = document.getElementById("musicToggle");

musicToggle.addEventListener("click", () => {
    if (memeBackgroundSound.paused) {
        memeBackgroundSound.play().catch(() => {})  ;
        musicToggle.textContent = "MUTE MUSIC";
    } else {
        memeBackgroundSound.pause();
        musicToggle.textContent = "PLAY MUSIC";
    }
});

document.getElementById("start").addEventListener("click", startGame);
document.getElementById("restart").addEventListener("click", startGame);

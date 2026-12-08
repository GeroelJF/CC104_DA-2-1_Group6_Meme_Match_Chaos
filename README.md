# Meme Match Chaos

**A Meme-Themed Memory Matching Game**

## Project Title
**Meme Match Chaos**

Meme Match Chaos is a browser-based memory matching game developed using HTML, CSS, and JavaScript. Players flip cards to find matching meme pairs. The goal is to match all pairs while using the fewest attempts and finishing in the shortest possible time.

## Group Members

| Name | 
|---|
| Geroel Federio |
| Zeyad Mohammad Cayabyab |
| Cjay Bancruz |
| Jhon Davis Alberto |

## Gameplay Instructions

1. Open the game in your browser.
2. Choose your preferred difficulty level.
3. Click **START / DEAL** to generate and shuffle the cards.
4. Click any two cards to reveal their memes.
5. If the two cards match, they will remain revealed.
6. If they do not match, they will be hidden again after a short delay.
7. Continue flipping cards until all matching pairs are found.
8. Try to complete the game with fewer attempts and a faster time.
9. Click **RESTART** to start a new round.

### Game Features

- Randomly shuffled memory cards.
- Different difficulty selections.
- Attempts counter.
- Matching pairs counter.
- Game timer.
- Restart functionality.
- Meme-themed card designs.

## Data Structures Used

### 1. Array

Arrays are used to store the available meme cards and the cards used during gameplay.

Example:
```javascript
const memeCards = [
  { id: "doge", name: "Cool Doge", image: "Assets/Images/doge-cool.jpg" },
  { id: "shocked", name: "Shocked Cat", image: "Assets/Images/shocked-cat.jpg" }
];
```

### 2. Array of Objects

Each meme is stored as an object containing its ID, name, and image path. This makes it easier to identify and display each card.

### 3. Variables

Variables are used to track the current game state, including:

- `deck` – stores the shuffled cards.
- `firstIndex` – stores the position of the first selected card.
- `secondIndex` – stores the position of the second selected card.
- `matchedPairs` – counts the completed matching pairs.
- `attempts` – counts the player's attempts.
- `locked` – prevents additional card selections while checking mismatched cards.

## Algorithms Used

### 1. Fisher-Yates Shuffle Algorithm

Used to randomly rearrange the cards before displaying them. This makes every game different.

### 2. Card Matching Algorithm

Compares the IDs of the two selected cards. If their IDs are equal, the cards are considered a match.

### 3. Sequential Traversal

Uses loops to go through the meme card array when selecting cards, creating the deck, and displaying the cards.

### 4. Game Completion Checking

Checks whether the number of matched pairs is equal to the total number of pairs. If all pairs are matched, the game ends and displays the player's result.

## Key Functions

| Function | Description |
|---|---|
| `shuffleArray(array)` | Randomly rearranges the elements of an array. |
| `createDeck(pairCount)` | Selects meme cards, duplicates them into pairs, and shuffles the deck. |
| `renderCards()` | Displays the cards on the game board. |
| `startTimer()` | Starts the game timer when the player selects the first card. |
| `handleCardClick(event)` | Handles card selections and checks whether two cards match. |
| `clearTurn()` | Resets the selected card indexes and unlocks the board. |
| `startGame()` | Initializes or restarts the game by resetting the values and generating a new deck. |

## Launch Instructions

### Requirements
- A computer with a modern web browser.
- Git installed (if cloning the repository).
- Visual Studio Code (optional).

### Method 1: Download from GitHub

1. Visit the project repository:
   https://github.com/GeroelJF/CC104_DA-2-1_Group6_Meme_Match_Chaos
2. Click the green **Code** button.
3. Select **Download ZIP**.
4. Extract the downloaded ZIP file.
5. Open the extracted project folder.
6. Double-click `index.html` to launch the game in your browser.

### Method 2: Using Git

1. Open Git Bash or your terminal.
2. Clone the repository:

```bash
git clone https://github.com/GeroelJF/CC104_DA-2-1_Group6_Meme_Match_Chaos.git
```

3. Navigate to the project folder:

```bash
cd CC104_DA-2-1_Group6_Meme_Match_Chaos
```

4. Open the project using Visual Studio Code:

```bash
code .
```

5. Open `index.html` using a browser or the Live Server extension in VS Code.

## Technologies Used

- **HTML** – Creates the structure of the game.
- **CSS** – Handles the visual design, layout, and card styling.
- **JavaScript** – Controls the game logic, card matching, random shuffling, and timer.

## Project Repository

GitHub: https://github.com/GeroelJF/CC104_DA-2-1_Group6_Meme_Match_Chaos


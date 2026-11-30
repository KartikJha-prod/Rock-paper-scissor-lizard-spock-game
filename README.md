# Rock, Paper, Scissors, Lizard, Spock

A browser game built with HTML, CSS and vanilla JavaScript. Pick a hand, play against the house, and keep track of your score.

## Features

- Five choices: rock, paper, scissors, lizard and Spock
- Random pick for the house
- Result screen showing both picks
- Rings highlighting the winning pick
- Live score
- Play again button
- Rules popup
- Layout designed for desktop

## How to Play

1. Click one of the five buttons.
2. The house picks at random.
3. See who won, then click **Play Again**.

## Rules

| Choice   | Beats                |
| -------- | -------------------- |
| Scissors | Paper, Lizard        |
| Paper    | Rock, Spock          |
| Rock     | Scissors, Lizard     |
| Lizard   | Paper, Spock         |
| Spock    | Scissors, Rock       |

Matching picks are a draw.

## Scoring

| Result | Score                   |
| ------ | ----------------------- |
| Win    | +1                      |
| Lose   | -1 (never goes below 0) |
| Draw   | No change               |

The score resets when the page is reloaded.

## Getting Started

No installation or build step is needed.

1. Download or clone the project.
2. Open `index.html` in a modern browser.

## Project Structure

```
.
├── index.html   # Page markup
├── style.css    # Layout and styling
├── script.js    # Game logic and rules popup
└── README.md
```

## How the Winner Is Decided

The choices are stored in a fixed order:

```js
const choices = ["scissor", "paper", "rock", "lizard", "spock"];
const diff = (choices.indexOf(player) - choices.indexOf(house) + 5) % 5;
```

| `diff` | Result |
| ------ | ------ |
| 0      | Draw   |
| 2 or 4 | Win    |
| 1 or 3 | Lose   |

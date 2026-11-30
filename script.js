// ===== Setup: choices and helper =====
const choices = ["scissor", "paper", "rock", "lizard", "spock"];
const $ = id => document.getElementById(id);

// ===== Rules popup =====
function toggleRules(display) {
  $("hidden-box").style.display = display;
  $("overlay").style.display = display;
}
$("rules").addEventListener("click", () => toggleRules("block"));
$("close").addEventListener("click", () => toggleRules("none"));

// ===== Game: elements and score =====
const playerButtons = [...document.querySelectorAll(".choice-btn")]
  .filter(btn => !btn.closest("#tokens-slot, #house-tokens-slot"));
const pentagon = document.querySelector(".pentagon");
const scoreText = document.querySelector(".score-2 p");
const resultText = $("result");
const playAgain = $("play-again");
let score = Number(scoreText.textContent) || 0;

// ===== Decide the result of a round =====
function getResult(player, house) {
  const diff = (choices.indexOf(player) - choices.indexOf(house) + 5) % 5;
  if (diff === 0) return "draw";
  return diff % 2 === 0 ? "win" : "lose";
}

// ===== Show or hide the game board =====
function showBoard(visible) {
  [pentagon, ...playerButtons].forEach(el => {
    if (el) el.style.display = visible ? "" : "none";
  });
  if (playAgain) playAgain.hidden = visible;
}

// ===== Play one round =====
function playRound(player) {
  const house = choices[Math.floor(Math.random() * choices.length)];
  const result = getResult(player, house);

  // update score
  if (result === "win") score++;
  if (result === "lose" && score > 0) score--;
  scoreText.textContent = score;

  // show both picks
  showBoard(false);
  $(`user-${player}`).classList.add("show");
  $(`house-${house}`).classList.add("show");

  // white circles behind the winner (none on a draw)
  if (result === "win") $("tokens-slot").classList.add("winner");
  if (result === "lose") $("house-tokens-slot").classList.add("winner");

  // result text
  if (resultText) resultText.textContent = result === "draw" ? "DRAW" : `YOU ${result.toUpperCase()}`;
}

// ===== Player picks a button =====
playerButtons.forEach(btn =>
  btn.addEventListener("click", () => playRound(btn.dataset.choice))
);

// ===== Play again =====
playAgain?.addEventListener("click", () => {
  document.querySelectorAll(".show, .winner")
    .forEach(el => el.classList.remove("show", "winner"));
  if (resultText) resultText.textContent = "";
  showBoard(true);
});

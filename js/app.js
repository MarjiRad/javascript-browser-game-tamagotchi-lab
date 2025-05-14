

//a. Create an object called state and give it three properties: boredom,
//  hunger, and sleepiness. Each property will have an initial value of 0.
const state = {
  boredom: 0,
  hunger: 0,
  sleepiness: 0
};


//b. Use a variable named timer to store the timer for the game.
let timer;


//c. Use a variable named gameOver to present if the player has lost the game.
let gameOver;



// a. Cache stat spans
const boredomStatEl = document.getElementById('boredom-stat');
const hungerStatEl = document.getElementById('hunger-stat');
const sleepinessStatEl = document.getElementById('sleepiness-stat');

// b. Cache buttons
const playBtnEl = document.getElementById('play');
const feedBtnEl = document.getElementById('feed');
const sleepBtnEl = document.getElementById('sleep');

// c. Cache game message display
const gameMessageEl = document.getElementById('message');

// d. Cache reset button
const resetBtnEl = document.getElementById('restart');

// Console checks
console.log(boredomStatEl, hungerStatEl, sleepinessStatEl);
console.log(playBtnEl, feedBtnEl, sleepBtnEl);
console.log(gameMessageEl, resetBtnEl);


//a. Create a function called init.
function init() {
    //b. Call this init function so that it is invoked when the app loads
    console.log("init() has been called");

    state.boredom = 0;
    state.hunger = 0;
    state.sleepiness = 0;
    gameOver = false;

    gameMessageEl.classList.add('hidden');
    resetBtnEl.classList.add('hidden');

    render();

    clearInterval(timer);
    timer = setInterval(runGame, 2000);
}

init(); // Start the game


function getRandomInt(max) {
  return Math.floor(Math.random() * (max + 1)); // 0–max
}

function updateStates() {
  state.boredom += getRandomInt(3);
  state.hunger += getRandomInt(3);
  state.sleepiness += getRandomInt(3);
}

// Step 4d: Game loop function
function runGame() {
  updateStates();
  render();
}


//a. Create a function called checkGameOver
function checkGameOver() {
    //b. Inside this new function, create an if statement that checks if any state property has a value of 10 or more.
    if (
        state.boredom >= 10 ||
        state.hunger >= 10 ||
        state.sleepiness >= 10
     ) {
        gameOver = true;
        clearInterval(timer);
        gameMessageEl.classList.remove('hidden');
        resetBtnEl.classList.remove('hidden');
    }
}

//d. Inside of runGame(), invoke checkGameOver() between updateStates() and render().
function runGame() {
    updateStates();
    render();
    checkGameOver();
}

resetBtnEl.addEventListener('click', init);


function runGame() {
  updateStates();
  render();
  checkGameOver();
}

function checkGameOver() {
  if (
    state.boredom >= 10 ||
    state.hunger >= 10 ||
    state.sleepiness >= 10
  ) {
    gameOver = true;
    clearInterval(timer);
    gameMessageEl.classList.remove('hidden');
    resetBtnEl.classList.remove('hidden');
  }
}
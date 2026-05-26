var player1Turn = true
var winnerScore = 15

var player1name = prompt("Enter your name")
var player2name = prompt("Enter your name")

document.querySelector("#player1Name").textContent = player1name
document.querySelector("#player2Name").textContent = player2name


var player1Area = document.querySelector('#player1')
var player2Area = document.querySelector('#player2')

player1Area.classList.add('active')

var diceImage = document.querySelector("img")

const player1CurrentScoreUI = document.querySelector("#player1CurrentScoreUI")
const player2CurrentScoreUI = document.querySelector("#player2CurrentScoreUI")

const player1TotalScoreUI = document.querySelector("#player1TotalScoreUI")
const player2TotalScoreUI = document.querySelector("#player2TotalScoreUI")

let currentScore = 0;

let totalScorePlayer1 = 0
let totalScorePlayer2 = 0


function rollDiceHandler() {
    const randomNumber = Math.ceil(Math.random() * 6)
    diceImage.src = `./assets/${randomNumber}.png`
    if (randomNumber === 1) {
        currentScore = 0;

        if (player1Turn) {
            player1CurrentScoreUI.textContent = currentScore;
            player1Turn = false;
        } else {
            player2CurrentScoreUI.textContent = currentScore;
            player1Turn = true;
        }
        player1Area.classList.toggle("active");
        player2Area.classList.toggle("active");
        return;
    }

    if ( player1Turn) {
    currentScore += randomNumber
    player1CurrentScoreUI.textContent = currentScore 
    } else {
    currentScore += randomNumber
    player2CurrentScoreUI.textContent = currentScore
    }
}

function holdDiceHandler () {
    if(player1Turn) {
       totalScorePlayer1 += currentScore
       player1TotalScoreUI.textContent = totalScorePlayer1

       currentScore = 0;
       player1CurrentScoreUI.textContent = 0

       if ( totalScorePlayer1 >= winnerScore) {
           alert(`${player1name} is the winner`)
            return
       }
       player1Turn = false
     } else {
        totalScorePlayer2 += currentScore
       player2TotalScoreUI.textContent = totalScorePlayer2

       currentScore = 0;
       player2CurrentScoreUI.textContent = 0

        if ( totalScorePlayer2 >= winnerScore) {
            alert(`${player2name} is the winner`)
            return
       }

       player1Turn = true
     }

     player1Area.classList.toggle("active")
     player2Area.classList.toggle("active")
}

function newGameHandler () {
     player1name = prompt("Enter your name")
player2name = prompt("Enter your name")

document.querySelector("#player1Name").textContent = player1name
document.querySelector("#player2Name").textContent = player2name
 
 currentScore = 0;

 totalScorePlayer1 = 0
totalScorePlayer2 = 0
player1TotalScoreUI.textContent = 0
player2TotalScoreUI.textContent = 0


player1Turn = true

}
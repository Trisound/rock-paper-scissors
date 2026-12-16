let humanScore = 0;
let computerScore = 0;
const winnerScore = 5;



function scoreBoard(humanScore,computerScore){
  document.querySelector("humanResults").textContent = humanScore;
  document.querySelector("computerResults").textContent = computerScore

}

playGame = true

const humanScoreContainer = document.querySelector("#humanScoreContainer");
humanScoreContainer.style.backgroundColor = "blue";


const humanResults = document.createElement("humanResults");

humanResults.classList.add("humanResults")
humanResults.textContent = humanScore;
humanResults.style.color = "white"
humanScoreContainer.appendChild(humanResults)

const computerScoreContainer = document.querySelector("#computerScoreContainer");
computerScoreContainer.style.backgroundColor = "purple";




const computerResults = document.createElement("computerResults");
computerResults.classList.add("computerResults")
computerResults.textContent = computerScore;
computerResults.style.color = "yellow";

computerScoreContainer.appendChild(computerResults);

const roundWinnerContainer = document.querySelector("#roundWinnerContainer");
roundWinnerContainer.style.backgroundColor = "green";

const roundResults = document.createElement("roundResults");
roundResults.classList.add("roundResults");
roundResults.style.color = "white"

roundWinnerContainer.appendChild(roundResults)

function playGame(){
for (let i = 0;i <= 5; i++){
   if (i = 5) 
      break; 
   const humanSelection = getHumanChoice();
   const computerSelection = getComputerChoice();
   playRound(humanSelection,computerSelection)
 }
}

const log = document.querySelector("#log");

const buttons = document.querySelectorAll('.choice-btn')
const resetButton = document.getElementById("resetButton")

const startButton = document.getElementById("startButton")
startButton.addEventListener('click', () =>{
   alert("Let's Play!")
  buttons.forEach(button => {
   button.disabled = false
  })
   startButton.disabled = true;
})

buttons.forEach(button =>{
   button.addEventListener('click', () =>{
      const humanSelection = button.dataset.choice;
      const computerSelection = getComputerChoice()
      playRound(humanSelection,computerSelection)
   })
})







function getHumanChoice(){
  let humanChoice = buttons
  
  switch(humanChoice){
   case "rock":
      break;
   case "paper":
      break;
   case "scissors":
   break;
   default:
      console.log("Invalid option!")
  }

   return humanChoice;
}





function getComputerChoice(){
  
   let number = Math.random() ;
   if (number < 0.33){
      result = "rock";
   } else if (number > 0.66){
      result = "paper";
   } else 
      result = "scissors" ;     
      
   return result
   
}




function playRound(humanChoice,computerChoice){
   if(humanScore < 5 && computerScore < 5){
   if (humanChoice === computerChoice) {
     roundResults.textContent = "It is a tie!"
   } else if (humanChoice === "rock" && computerChoice === "scissors" ){
      roundResults.textContent = "You Win!, Rock beats Scissors!"
      humanScore += 1
   } else if  (humanChoice === "paper" && computerChoice === "rock"){
      roundResults.textContent = "You Win! Paper beats Rock."
      humanScore += 1
   } else if  (humanChoice === "scissors" && computerChoice === "paper"){
      roundResults.textContent = "You Win! Scissors beats Paper."
      humanScore += 1
   } else {
      roundResults.textContent = "You lose.." + computerChoice + ' ' + "beats" + ' ' + humanChoice +  "."
      computerScore += 1
   }
   return scoreBoard(humanScore,computerScore);
}
 checkGameOver();
}

   //console.log(`Human:,"${humanChoice}"`);
    //console.log(`Computer:,"${computerChoice}"`);
    //console.log(humanChoice === computerChoice)


   function checkGameOver(){
      if (humanScore === winnerScore || computerScore === winnerScore){
         const winner = humanScore === winnerScore ? "You win the Game!" : "Computer Wins!";
         alert(winner)
         buttons.forEach(button =>{
            button.disabled = true;
         });
      }
   }

 function resetGame(){

   humanScore = 0;
   computerScore = 0;
   
   buttons.forEach(button =>{
            button.disabled = true;
         });
      startButton.disabled = false;
 }
 resetButton.addEventListener("click", resetGame);
 startButton.addEventListener("click", startButton);

 

//playGame();





//console.log(humanScore);
//console.log(computerScore);

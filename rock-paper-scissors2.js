let humanScore = 0;
let computerScore = 0;

function scoreBoard(humanScore,computerScore){
  document.querySelector("humanResults").textContent = humanScore;
  document.querySelector("computerResults").textContent = computerScore

}

playGame = true


function playGame(){
 humanScore === 0;
 computerScore === 0;
 

for (let i = 0;i <= 5; i++){
   if (i > 5)
      break;
   const humanSelection = getHumanChoice();
   const computerSelection = getComputerChoice();
   playRound(humanSelection,computerSelection)

 }
 if(humanScore > computerScore){
   console.log("You Win!")
  } else if(computerScore > humanScore){
   console.log("You Lose..")
  } else
   console.log("No Winner.")
}
const log = document.querySelector("#log");

const buttons = document.querySelectorAll('.choice-btn')

const startButton = document.getElementById("startButton")
startButton.addEventListener('click', () =>{
   alert("Let's Play!")
   playGame = false;
   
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
   if(humanScore < 5 || computerScore < 5){
   if (humanChoice === computerChoice) {
     console.log("It is a tie!")
   } if (humanChoice === "rock" && computerChoice === "scissors" ){
      console.log("You Win!, Rock beats Scissors!")
      humanScore += 1
   } else if  (humanChoice === "paper" && computerChoice === "rock"){
      console.log("You Win! Paper beats Rock.")
      humanScore += 1
   } else if  (humanChoice === "scissors" && computerChoice === "paper"){
      console.log("You Win! Scissors beats Paper.")
      humanScore += 1
   } else {
      console.log("You lose.." + computerChoice + "beats" + humanChoice + ".")
      computerScore += 1
   }
   return scoreBoard(humanScore,computerScore);
}

   console.log(`Human:,"${humanChoice}"`);
    console.log(`Computer:,"${computerChoice}"`);
    console.log(humanChoice === computerChoice)
}





 

//playGame();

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

computerScoreContainer.appendChild(computerResults)





//console.log(humanScore);
//console.log(computerScore);

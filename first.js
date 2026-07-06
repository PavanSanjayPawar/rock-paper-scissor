let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector(".msg")
const userpoint = document.querySelector("#userscore")
const comppoint = document.querySelector("#compscore")


const genComputerChoice = () => {
    const options = ["rock", "paper", "scissor"];
    const randomChoice = Math.floor(Math.random() * 3);
    return options[randomChoice];
};

const drawGame = () => {
    console.log("Game is Draw");
    msg.innerText = " game is draw .Play again"
};
const showWinner= (userWin,userChoice,computerChoice)=>{
    if (userWin){
        console.log('you win the game ');
msg.innerText = `You Win! your ${userChoice} beats ${computerChoice}`;
msg.style.backgroundColor = "green";
userScore++;
userpoint.innerText = userScore;
    }else{
        console.log('yo losse the game');
        
msg.innerText = `You loose! computers ${computerChoice} beats ${userChoice}`;
msg.style.backgroundColor = "red";
compScore++;
comppoint.innerText = compScore;
    }
}
const playGame = (userChoice) => {
    console.log("User Choice:", userChoice);

  const computerChoice = genComputerChoice();

 console.log("Computer Choice:", computerChoice);
    if (userChoice === computerChoice) {
     drawGame();
 }else{
        let userWin = true;
        if(userChoice == "rock"){
      userWin = computerChoice == "paper"? false : true;

  }else if(userChoice == "paper") {
          userWin = computerChoice == "scissor"?false:true;

  }else {
        userWin = computerChoice == "rock"?false:true;
    }
showWinner(userWin,userChoice,computerChoice);
    }
};

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
 const userChoice = choice.id;
         playGame(userChoice);
    });
});
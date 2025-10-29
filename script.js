let cards = []
let cardSum = 0;
let hasBlackJack = false;
let isAlive = false;
let message = "";
let sumEl = document.getElementById("sum-el")
let cardEl = document.getElementById("card-el")

let player = {
    name: "CodeBySirGatesII",
    chips: 120
}

let playerEl = document.getElementById("player-el");
playerEl.textContent = player.name + ": $" + player.chips;

function getRandomCard(){
    let randomNumber = Math.floor(Math.random()*13) + 1;
    if(randomNumber===1){
       return 11;
    }else if(randomNumber>10){
        return 10;
    } else{
    return randomNumber ;
    }
}


function startGame(){
   isAlive = true;
   let firstCard = getRandomCard();
   let secondCard = getRandomCard();
   cards = [firstCard, secondCard];
   cardSum = firstCard + secondCard;
   renderGame()
}

function renderGame(){
    if(cardSum<=20){
    message= "Do you want to draw a new card?🃏";
    } else if(cardSum===21){
    message = "Woohoo! You have a blackjack ♠️";
    hasBlackJack = true;
    } else{
    message = "Oops you're out of the game! 💀"
    isAlive = false;
}
   let messageEl = message;
    document.getElementById("message-el").textContent = messageEl;
    sumEl.textContent = "Sum: " + cardSum;
    cardEl.textContent = "Cards: "
    for (let i = 0; i <cards.length; i++ ){
          cardEl.textContent += cards[i] + " ";
    }
}

function newCard(){
          if(isAlive===true && hasBlackJack===false){
          let card = getRandomCard();
          cardSum += card;
          cards.push(card);
          renderGame();
          }
}


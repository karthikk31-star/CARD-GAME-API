let deckId;
let computerScore = 0;
let myScore = 0;

const header = document.getElementById("header");
const computerScoreEl = document.getElementById("computer-score");
const myScoreEl = document.getElementById("my-score");
const remainingText = document.getElementById("remaining");
const drawCardBtn = document.getElementById("draw-cards");

document.getElementById("new-deck").addEventListener("click", handleClick);

function handleClick() {
  fetch("https://apis.scrimba.com/deckofcards/api/deck/new/shuffle/")
    .then((res) => {
      // console.log(res);
      return res.json();
    })
    .then((data) => {
      // console.log(data);
      remainingText.textContent = `Remaining Cards: ${data.remaining}`;
      deckId = data.deck_id;
    });
}

drawCardBtn.addEventListener("click", () => {
  if (deckId) {
    fetch(
      `https://apis.scrimba.com/deckofcards/api/deck/${deckId}/draw/?count=2`
    )
      .then((res) => {
        console.log(res);
        return res.json();
      })
      .then((data) => {
        // console.log(data);
        // console.log(data.cards[1]);
        // console.log(data.cards[0].image);
        // console.log(data.cards[1].image);
        remainingText.textContent = `Remaining Cards: ${data.remaining}`;
        // console.log(document.getElementById("cards").children);
        document.getElementById("cards").children[0].innerHTML = `
       <img class="card" src="${data.cards[0].image}"/>
       `;

        document.getElementById("cards").children[1].innerHTML = `
       <img class="card" src="${data.cards[1].image}"/>
       `;

        const winnerText = determineCardWinner(data.cards[0], data.cards[1]);
        // console.log(winnerText)
        header.textContent = winnerText;

        if (data.remaining === 0) {
          drawCardBtn.disabled = true;

          if (computerScore > myScore) {
            header.textContent = "The Computer won the game";
          } else if (myScore > computerScore) {
            header.textContent = "You won the game";
          } else {
            header.textContent = "The game is a tie";
          }
        }
      });
  } else {
    header.textContent = "click on the New Deck button before drawing a card";
  }
});

function determineCardWinner(card1, card2) {
  // console.log(card1.value, card2.value);
  const valueOptions = [
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    "10",
    "JACK",
    "QUEEN",
    "KING",
    "ACE",
  ];
  const card1ValueIndex = valueOptions.indexOf(card1.value);
  const card2ValueIndex = valueOptions.indexOf(card2.value);

  // console.log("card value", card1.value);
  // console.log("card value", card2.value);
  // console.log("index", card1ValueIndex);
  // console.log("index", card2ValueIndex);

  if (card1ValueIndex > card2ValueIndex) {
    computerScore++;
    computerScoreEl.textContent = `Computer Score: ${computerScore}`;
    return "Computer wins";
  } else if (card2ValueIndex > card1ValueIndex) {
    myScore++;
    myScoreEl.textContent = `My Score: ${myScore}`;
    return "You win";
  } else {
    return "War";
  }
}

// const names = ["joe", "ben", "mike"];
// console.log(names.indexOf("ben"));
// console.log(names.indexOf("sastats"));

// {
//   "success": true,
//   "deck_id": "j8gjm2apcvzj",
//   "remaining": 52,
//   "shuffled": true
// }
// // res.json()

// // {success: true, deck_id: 'e7ioaiec61i6', remaining: 52, shuffled: true}



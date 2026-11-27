const symbols = ["🦋", "🌿", "🌙", "☀️", "🌸"];

let cards = [];
let firstCard = null;
let secondCard = null;
let lockBoard = false;

let moves = 0;
let matches = 0;
let seconds = 0;
let timer = null;

// HTML elementleri
const gameBoard = document.getElementById("gameBoard");
const newGameButton = document.getElementById("newGame");

// Kartları karıştır
function shuffleCards() {
    cards = [...symbols, ...symbols];

    for (let i = cards.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [cards[i], cards[j]] = [cards[j], cards[i]];
    }
}

// Kartları oluştur
function createBoard() {
    gameBoard.innerHTML = "";

    cards.forEach((symbol) => {
        const card = document.createElement("div");

        card.classList.add("card");
        card.dataset.symbol = symbol;
        card.textContent = "?";

        card.addEventListener("click", flipCard);

        gameBoard.appendChild(card);
    });
}

// Kartı aç
function flipCard() {
    if (lockBoard) return;
    if (this === firstCard) return;
    if (this.classList.contains("matched")) return;

    startTimer();

    this.textContent = this.dataset.symbol;
    this.classList.add("flipped");

    if (firstCard === null) {
        firstCard = this;
        return;
    }

    secondCard = this;
    moves++;

    updateInfo();
    checkMatch();
}

// Eşleşme kontrolü
function checkMatch() {
    const isMatch =
        firstCard.dataset.symbol === secondCard.dataset.symbol;

    if (isMatch) {
        firstCard.classList.add("matched");
        secondCard.classList.add("matched");

        matches++;

        updateInfo();
        resetTurn();

        if (matches === 5) {
            clearInterval(timer);

            setTimeout(() => {
                alert("Congratulations! You won! 🎉");
            }, 300);
        }

    } else {
        lockBoard = true;

        setTimeout(() => {
            firstCard.textContent = "?";
            secondCard.textContent = "?";

            firstCard.classList.remove("flipped");
            secondCard.classList.remove("flipped");

            resetTurn();
        }, 900);
    }
}

// Sıra sıfırlama
function resetTurn() {
    firstCard = null;
    secondCard = null;
    lockBoard = false;
}

// Süreyi başlat
function startTimer() {
    if (timer !== null) return;

    timer = setInterval(() => {
        seconds++;
        updateInfo();
    }, 1000);
}

// Bilgileri ekranda güncelle
function updateInfo() {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    const formattedTime =
        String(minutes).padStart(2, "0") + ":" +
        String(remainingSeconds).padStart(2, "0");

    document.querySelector(".game-info").innerHTML = `
        <span>Moves: ${moves}</span>
        <span>Time: ${formattedTime}</span>
        <span>Matches: ${matches}/5</span>
    `;
}

// Yeni oyun
function newGame() {
    clearInterval(timer);
    timer = null;

    moves = 0;
    matches = 0;
    seconds = 0;

    firstCard = null;
    secondCard = null;
    lockBoard = false;

    shuffleCards();
    createBoard();
    updateInfo();
}

// Yeni oyun butonu
newGameButton.addEventListener("click", newGame);

// Oyunu başlat
newGame();

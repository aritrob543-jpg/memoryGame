const gameBoard = document.querySelector('.game-board');

const cardValues = ['🍎', '🍌', '🍒', '🍇', '🍉', '🍓'];
let secondCard = null; 
let firstCard=null;
let lockBoard = false; 
let matchedPairs = 0;  

function setupBoard() {
    let allCards = [...cardValues, ...cardValues];

    allCards.sort(() => 0.5 - Math.random());

    allCards.forEach(value => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.dataset.value = value; 
        card.innerHTML = `
            <div class="card-face card-front">${value}</div>
            <div class="card-face card-back">?</div>
        `;
        gameBoard.appendChild(card);
        card.addEventListener('click', handleCardClick);
    });
}

function handleCardClick(e) {
    const clickedCard = this;

    if (lockBoard) return;
    if (clickedCard === firstCard) return; 
    if (clickedCard.classList.contains('matched')) return; 
    clickedCard.classList.add('flipped');

    if (!firstCard) {
        firstCard = clickedCard;
        return;
    }
    
    secondCard = clickedCard;
    lockBoard = true; 
    checkForMatch();
}

function checkForMatch() {
    let isMatch = firstCard.dataset.value === secondCard.dataset.value;

    if (isMatch) {
        disableCards();
    } else {
        unflipCards();
    }
}

function disableCards() {
    firstCard.classList.add('matched');
    secondCard.classList.add('matched');

    firstCard.removeEventListener('click', handleCardClick);
    secondCard.removeEventListener('click', handleCardClick);

    matchedPairs++; 

    if (matchedPairs === cardValues.length) {
        setTimeout(() => {
            alert('Congratulations! You found all the pairs!');
        }, 500);
    }

    resetBoard(); 
}

function unflipCards() {
    setTimeout(() => {
        firstCard.classList.remove('flipped');
        secondCard.classList.remove('flipped');
        
        resetBoard();
    }, 1000);
}

function resetBoard() {
    firstCard = null;
    secondCard = null;
    lockBoard = false;
}

setupBoard();
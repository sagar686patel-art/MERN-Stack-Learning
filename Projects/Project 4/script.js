let randomNumber = parseInt(Math.random() * 100 + 1);


const submit = document.querySelector('#subt')

const userInput = document.querySelector('#guessField');

const guessSlot = document.querySelector('.guesses');

const remaning = document.querySelector('.lastResult')

const lowOrHi = document.querySelector('.lowOrHi');

const startOver = document.querySelector('.reultParas');

const p = document.createElement('p');

let prevGuess = [];

let numGuess = 1;

let playGame = true;

if(playGame)
{
    submit.addEventListener('click', function(e){
        e.preventDefault();
        const guess = parseInt(userInput.value);
        validateGuess(guess);

    });
}

function validateGuess(guess)
{
    if(isNaN(guess))
    {
        alert('Please enter a valid guess');
    }
    else if(guess < 1 || guess > 100)
    {
        alert('Please enter a valid guess');
    }
    else
    {
        prevGuess.push(guess);
        if(numGuess === 11)
        {
            displayGuess(guess);
            displayMessage(`Game Over. Random Number was ${randomNumber}`);
            endGame();
        }
        else
        {
            displayGuess(guess);
            checkGuess(guess);

        }
    }
}

function checkGuess(guess)
{
    if(guess === randomNumber)
    {
        displayMessage("You guessed it right !");
        endGame();
    }
    else if(guess < randomNumber)
    {
        displayMessage("Number is too low !!");
    }
    else if(guess > randomNumber)
    {
        displayMessage('Number is too large !!');
    }
}

function displayMessage(message)
{
    lowOrHi.innerHTML = `<h2>${message}</h2>`;
}

function displayGuess(guess)
{
    userInput.value = ''
    guessSlot.innerHTML += `${guess}  `;
    remaning.innerHTML = `${11 - numGuess}`;
    numGuess++;
}

function newGame()
{
    const newGameButton = document.querySelector('#newGame');
    newGameButton.addEventListener('click', function(e){
        randomNumber = parseInt(Math.random() * 100 + 1);
        numGuess = 1;
        guessSlot.innerHTML = '';
        remaning.innerHTML = `${11 - numGuess}`;
        userInput.removeAttribute('disabled');
        startOver.removeChild(p);
        prevGuess = [];
        playGame = true;
    });
}

function endGame()
{
    userInput.value = '';
    userInput.setAttribute('disabled','');
    p.classList.add('button');
    p.innerHTML = `<h1 id="newGame">Start New Game</h1>`;
    startOver.appendChild(p);
    playGame = false;
    newGame();
}
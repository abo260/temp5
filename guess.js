//Settng Game Name
let gameName = "Guess the Word";
document.title = gameName;
document.querySelector("h1").innerHTML = gameName;
document.querySelector("footer").innerHTML = `${gameName} Game Created By Elzero Web School`;

//Setting Game Options
let numbersOfTries = 6;
let numberOfLetters = 6;
let currentTry = 1;
let numberofHints =2;
//manage words
let wordToGuess = "";
const words = ["Create","Update","Delete","Master","Branch","Mainly","mazend","sayedd"];
wordToGuess = words[Math.floor(Math.random() * words.length)].toLocaleLowerCase();
let messageArea = document.querySelector(".message");

//Manage Hints
document.querySelector(".hint span").innerHTML = numberofHints;
const getHintButton = document.querySelector(".hint");
getHintButton.addEventListener("click", getHiint);





function generateInput() {
    const inputContainer = document.querySelector(".inputs");

    //Create Main Try Div
    for (let i = 1; i <= numbersOfTries; i++) {
        const tryDiv = document.createElement("div");
        tryDiv.classList.add(`try-${i}`);
        tryDiv.innerHTML = `<span>Try ${i}</span>`;

        if (i !== 1) tryDiv.classList.add("disabled-inputs");

    //Creating Inputs
        for (let j = 1; j <= numberOfLetters; j++) {
            const input = document.createElement("input");
            input.type = "text";
            input.id = `guess-${i}-letter-${j}`;  
            input.setAttribute("maxLength" ,"1");
            tryDiv.appendChild(input);
        }
        
        inputContainer.appendChild(tryDiv);
}
    inputContainer.children[0].children[1].focus();

    //Disable All Inputs EXCEPT First One
    const inputsInDisaabledDiv = document.querySelectorAll(".disabled-inputs input");
    inputsInDisaabledDiv.forEach((input) => (input.disabled = true) );

    const inputs = document.querySelectorAll("input");
    inputs.forEach((input, index) => {
        //Convert Input to Uppercase
    input.addEventListener("input", function() {
        this.value = this.value.toUpperCase();
        //console.log(index);
        const nextInput = inputs[index + 1];
        if (nextInput) nextInput.focus();
    });

    input.addEventListener("keydown", function(event) {
        //console.log(event);
        const currentIndex = Array.from(inputs).indexOf(event.target);// Or this
        if(event.key === "ArrowRight") {
            const nextInput = currentIndex + 1;
            if (nextInput < inputs.length) inputs[nextInput].focus();
        }
        if(event.key === "ArrowLeft") {
            const prevInput = currentIndex - 1;
            if (prevInput >= 0) inputs[prevInput].focus();
        }
        });

});
}

const guessButton = document.querySelector(".check");
guessButton.addEventListener("click", handleGuesses);

console.log(wordToGuess); //For Testing Purposes

function handleGuesses() {
    let successGuess = true;
    for (let i = 1; i <= numberOfLetters; i++) {
        const inputField =  document.querySelector(`#guess-${currentTry}-letter-${i}`);
        const letter = inputField.value.toLowerCase();
        const actuaILetter = wordToGuess[i - 1];


        //Game Logic
        if(letter === actuaILetter){
            inputField.classList.add("yes-in-place");
        } else if   ( wordToGuess.includes(letter)&& letter !== "" ) {
            inputField.classList.add("not-in-place");
            successGuess = false;
        }
        else {
            inputField.classList.add("no");  
            successGuess = false;
        }
    }
    
    //Check If User Win Or Lose
    if (successGuess) {
        messageArea.innerHTML = `You Win The Word Is <span>${wordToGuess}</span>`;
        if(numberofHints === 2){
            messageArea.innerHTML = `<p>Congratz You Didn't Use Hints</p>`;


        }
        //Add Disabled Class To All Tries
        let allTries = document.querySelectorAll(".inputs > div");
        allTries.forEach((tryDiv) => tryDiv.classList.add("disabled-inputs"));

        //Disable Guess Button
        guessButton.disabled = true;
        getHintButton.disabled = true;
    }
    else {
    
        document.querySelector(`.try-${currentTry}`).classList.add("disabled-inputs");
        const currentTryInputs = document.querySelectorAll(`.try-${currentTry} input`);
        currentTryInputs.forEach((input) => (input.disabled = true) );

        currentTry++;

        
        const nextTryInputs = document.querySelectorAll(`.try-${currentTry} input`);
        nextTryInputs.forEach((input) => (input.disabled = false) );

        let el = document.querySelector(`.try-${currentTry} `);
        if(el){
            document.querySelector(`.try-${currentTry}`).classList.remove("disabled-inputs");
            el.children[1].focus();

        } else{
            guessButton.disabled = true;
            getHintButton.disabled = true;
            messageArea.innerHTML = `You Lose The Word Is <span>${wordToGuess}</span>`;
        }

    }





}



function getHiint() {
    if(numberofHints > 0) {
        numberofHints--;
        document.querySelector(".hint span").innerHTML = numberofHints;
    }
    if (numberofHints === 0) {
        getHintButton.disabled = true;
    }

    const enabledInputs = document.querySelectorAll("input:not([disabled])");
    //console.log(enabledInputs);
    const emptyEnabledInputs = Array.from(enabledInputs).filter((input) => input.value === "");

    if(emptyEnabledInputs.length > 0){
        const randomIndex = Math.floor(Math.random() * emptyEnabledInputs.length);
        const randomInput = emptyEnabledInputs[randomIndex];
        const indexToFill = Array.from(enabledInputs).indexOf(randomInput);
        //console.log(randomInput);
        //console.log(randomIndex);
        if(indexToFill !== -1) {
            randomInput.value = wordToGuess[indexToFill].toUpperCase();
    }
}
}

function handleBackspace(event) {
    if (event.key !== "Backspace") return;

    const inputs = Array.from(document.querySelectorAll("input:not([disabled])"));
    const currentIndex = inputs.indexOf(document.activeElement);

    if (currentIndex === -1) return;

    const currentInput = inputs[currentIndex];

    // لو الحالي فيه قيمة → امسحها
    if (currentInput.value !== "") {
        currentInput.value = "";
        return;
    }

    // لو الحالي فاضي → ارجع للي قبله
    if (currentIndex > 0) {
        const prevInput = inputs[currentIndex - 1];
        prevInput.value = "";
        prevInput.focus();
    }
}


function handleBackspace(event) {
    if (event.key !== "Backspace") return;

    const inputs = Array.from(document.querySelectorAll("input:not([disabled])"));
    const currentIndex = inputs.indexOf(document.activeElement);

    if (currentIndex === -1) return;

    const currentInput = inputs[currentIndex];

    if (currentInput.value !== "") {
        currentInput.value = "";
        if (currentIndex > 0) {
            inputs[currentIndex - 1].focus();
        }
        return;
    }

    if (currentIndex > 0) {
        inputs[currentIndex - 1].value = "";
        inputs[currentIndex - 1].focus();
    }
}

document.addEventListener("keydown", handleBackspace);


window.onload = function() {
    generateInput();
};







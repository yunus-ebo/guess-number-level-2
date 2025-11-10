const dificulty = document.getElementById('dificulty');
const inpGuess = document.getElementById('inputGuess');
const subGuess = document.getElementById('submitGuess');
const message = document.getElementById('message');
const stats = document.getElementById('stats');
let random;
let attempts = 0;
let maxNumber = 10;
// game settings according to selected level
startGame();
function startGame(){
    maxNumber = Number(dificulty.value);
    random = Math.floor(Math.random() * maxNumber) + 1;
    message.textContent = "";
    stats.textContent = "";
    inpGuess.value = "";
    inpGuess.focus();
};
// Reset settings when change level
dificulty.addEventListener('change', startGame);
subGuess.addEventListener('click',()=>{
    let guess = Number(inpGuess.value);
    if(guess == "" || isNaN(guess)){
        message.textContent = 'please enter avalid number';
        message.style.color = '#ffdd00';
        return;
    };
    if(guess < 1 || guess > maxNumber){
        message.textContent = `enter a number between 1 and ${maxNumber}`;
        message.style.color = '#ffdd00';
        return;
    };
    ++attempts;
    if(guess === random){
        message.textContent = `you guessed it in (${attempts}) attempts`;
        message.style.color = '#c5005a';
        message.style = 
        `
        font-size: 15px;
        background-color: #ddd8ff;
        box-shadow: 0 2px 5px #ffcffa,0 -2px 5px #230568;
        color  :#c5005a;
        padding: 5px;
        border-radius: 5px;
        `;
        setTimeout(()=>{
            random = Math.floor(Math.random() * maxNumber) + 1;
            message.textContent = "";
            stats.textContent = "";
            message.style = ""
            inpGuess.value = "";
            inpGuess.focus();
            attempts = 0;
        },2000);
    } else if(guess < random){
        message.textContent = 'low';
        message.style.color = '#40c9ffff';
        message.style.fontSize = '20px';
    } else {
        message.textContent = 'high';
        message.style.color = '#40c9ffff';
        message.style.fontSize = '20px';
    };
    stats.textContent = `Attempts: ${attempts}`;
    inpGuess.value = "";
    inpGuess.focus();
});
function animte_title(){
    let element = document.getElementById('title');
    let textNode = element.childNodes[0];
    let text = textNode.data;
    setInterval(function(){
        text = text[text.length - 1] + text.substring(0,text.length - 1)
        textNode.data = text;
    },400);
};
window.onload = animte_title();
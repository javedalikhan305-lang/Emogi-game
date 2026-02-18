const emojis = [
    "😀","😂","🤣","😍","😎","🥳","😜","🤪","😇","🥶",
    "😡","😭","😱","😴","🤔","🙄","🤩","😈","👻","💩",
    "🤖","👽","🎃","😺","🐶","🐱","🐭","🐹","🐰","🦊",
    "🐻","🐼","🐸","🐵","🦄","🐍","🐢","🐙","🦋","🐝",
    "🌸","🌞","🌈","🔥","💧","⚡","🍎","🍕","🍔","🍩",
    "🎂","🍿","🍪","🍓","🍌","🍇","🍉","🍒","🥭","🥑",
    "⚽","🏀","🏈","🎮","🎧","🎸","🎯","🎲","💎","🎁",
    "🪩","🕹️","💰","🧠","💡","🪄","🧩","💥","❤️","💔",
    "💯","✅","❌","⭐","🌟","☠️","👑","🕶️","📱","💻",
    "🚗","✈️","🚀","🛸","🌍","🌙","☀️","⚙️","🧭","🕰️"
];

let button = document.querySelector("button");
let boxA = document.querySelector('.box-a');
let boxB = document.querySelector('.box-b');
let boxC = document.querySelector('.box-c');
let h1 = document.querySelector('h1');
let container = document.querySelector('.container');
let select = document.querySelector("select");

// Difficulty values
let difficulty = [3, 33, 99];

const selectDifficulty = () => difficulty[select.value];

const changeEmoji = () => {
    container.style.backgroundColor = "#050E3C";

    let limit = selectDifficulty(); // max number of emojis to choose from

    let imojiOne = Math.floor(Math.random() * limit);
    let imojiTwo = Math.floor(Math.random() * limit);
    let imojiThree = Math.floor(Math.random() * limit);

    boxA.innerText = emojis[imojiOne];
    boxB.innerText = emojis[imojiTwo];
    boxC.innerText = emojis[imojiThree];

    // All equal → big win
    if (imojiOne === imojiTwo && imojiTwo === imojiThree) {
        container.style.backgroundColor = "green";
        h1.innerText = "Big win 🤑";
        button.innerText = "Play Again"
        return;
    }

    // All even → win
     else if (imojiOne % 2 === 0 && imojiTwo % 2 === 0 && imojiThree % 2 === 0) {
        container.style.backgroundColor = "green";
        h1.innerText = "You Won The Game 🏆";
        button.style.display = "none";
        

        setTimeout(() => {
            container.style.backgroundColor = "#050E3C";
            h1.innerText = "Test your Luck ✨";
            button.style.display = "block";
            button.innerText = "Play Again"
        }, 5000);

        return;
    }

    // All odd → lose
     else if (imojiOne % 2 !== 0 && imojiTwo % 2 !== 0 && imojiThree % 2 !== 0) {
        container.style.backgroundColor = "red";
        h1.innerText = "You Lose The Game 😭";
        button.style.display = "none";

        setTimeout(() => {
            container.style.backgroundColor = "#050E3C";
            h1.innerText = "Test your Luck ✨";
            button.style.display = "block";
            button.innerText = "Play Again"
        }, 5000);

        return;
    }

    // Default
   else{ container.style.backgroundColor = "#050E3C";
    h1.innerText = "Test Your Luck";}
};

button.addEventListener("click", changeEmoji);
select.addEventListener("change", () => {});

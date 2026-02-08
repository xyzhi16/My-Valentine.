"use strict";

const tontonGifs = [
    "https://media.tenor.com/T3_E7237lcsAAAAM/cat-angry.gif",
    "https://media.tenor.com/pZk_U5JVWzUAAAAi/tonton-friends-tonton.gif", 
    "https://media.tenor.com/Huz_Ko1_cd4AAAAj/tan-fat.gif", 
    "https://media.tenor.com/MHOEt-ahhE0AAAAm/red-cat-cute.webp", 
    "https://media.tenor.com/OOwBrfBB4iwAAAAM/cat-sad.gif", 
    "https://media.tenor.com/S8bXpp0baYUAAAAM/tonton-friends-yuta.gif"
];

const title = document.querySelector(".title");
const btnContainer = document.querySelector(".buttons");
const yesBtn = document.querySelector(".btn-yes");
const noBtn = document.querySelector(".btn-no");
const img = document.querySelector(".img");

const MAX_IMAGES = tontonGifs.length;
let noCount = 0;
let noButtonScale = 1;
let yesButtonScale = 1;

yesBtn.addEventListener("click", () => {
    title.innerHTML = "Yayy!!, I Lovee You Soo Muchh, My Lykaa!!❤🥰";
    btnContainer.classList.add("hidden");  
    img.src = "https://media.tenor.com/3Yml0nL4aBwAAAAm/cosytales-love.webp";
});

noBtn.addEventListener("click", () => {
    if (noCount < MAX_IMAGES) {
       
        img.src = tontonGifs[noCount];

        noButtonScale *= 0.85;
        noBtn.style.transform = `scale(${noButtonScale})`;

        yesButtonScale *= 1.2;
        yesBtn.style.transform = `scale(${yesButtonScale})`;

        noBtn.innerHTML = generateMessage(noCount);

        noCount++;
    }
});

function generateMessage(count) {
    const messages = [
        "Aba nag no pa talaga",
        "Aba umisa pa🙄",
        "Bawal pumindot sa red",
        "Kulit mo ha, Bawal nga i2 🙄",
        "BAWAL NGA KASI 🙄🙄",
        "La ka na magagagawa 😈😁",
    ];
    return messages[Math.min(count, messages.length - 1)];
}

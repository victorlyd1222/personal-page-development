
// =================================
// TYPING ANIMATION
// =================================

const typingText = document.getElementById("typing-text");

const words = [
    "Technology Enthusiast",
    "Multimedia Student",
    "Creative Thinker",
    "Future IT Professional"
];

let wordIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeEffect() {

    const currentWord = words[wordIndex];

    if (deleting) {

        characterIndex--;

    } else {

        characterIndex++;

    }

    typingText.textContent =
        currentWord.substring(0, characterIndex);


    // Finish typing a word
    if (!deleting && characterIndex === currentWord.length) {

        deleting = true;

        setTimeout(typeEffect, 1500);
        return;

    }


    // Finish deleting a word
    if (deleting && characterIndex === 0) {

        deleting = false;

        wordIndex++;

        if (wordIndex === words.length) {
            wordIndex = 0;
        }

    }

    const speed = deleting ? 50 : 100;

    setTimeout(typeEffect, speed);

}


// Start animation after webpage loads

window.addEventListener("DOMContentLoaded", function() {

    typeEffect();

    console.log("Victor's portfolio is running!");

});

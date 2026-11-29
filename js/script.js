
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

// ==================================
// COMMENTS PAGE - FEEDBACK FORM
// ==================================

const feedbackForm = document.getElementById("feedback-form");

if (feedbackForm) {

    feedbackForm.addEventListener("submit", function(event) {

        // Prevent the browser from refreshing the page
        event.preventDefault();

        // Get the visitor's information
        const visitorName = document.getElementById("visitor-name").value.trim();
        const visitorEmail = document.getElementById("visitor-email").value.trim();
        const rating = document.getElementById("rating").value;
        const comments = document.getElementById("visitor-comments").value.trim();

        // Check that all fields contain information
        if (!visitorName || !visitorEmail || !rating || !comments) {
            document.getElementById("form-message").textContent =
                "Please complete all fields.";
            document.getElementById("form-message").style.color = "#ff4444";
            return;
        }

        // Display confirmation
        const message = document.getElementById("form-message");

        message.textContent =
            "Thank you, " + visitorName +
            "! Your feedback has been received successfully.";

        message.style.color = "#39FF14";

        // Clear the form
        feedbackForm.reset();

    });

}

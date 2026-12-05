
// ==================================
// 1. OPEN THE ENVELOPE
// ==================================

function openEnvelope() {
// Start romantic background music
const music = document.getElementById("backgroundMusic");

music.volume = 0.5;

music.play().catch(error => {
    console.log("Music playback needs user interaction.");
});
    const envelope = document.getElementById("envelope");
    const intro = document.getElementById("intro");

    envelope.classList.add("open");

    setTimeout(function () {
        intro.classList.add("intro-hidden");
    }, 1000);

}


// ==================================
// 2. SHOW THE LOVE STORY
// ==================================

function showStory() {

    const story = document.getElementById("story");

    story.classList.remove("hidden");

    story.scrollIntoView({
        behavior: "smooth"
    });

}


// ==================================
// 3. SHOW THE PROPOSAL
// ==================================

function showProposal() {

    const proposal = document.getElementById("proposal");

    proposal.classList.remove("hidden");

    proposal.scrollIntoView({
        behavior: "smooth"
    });

}


// ==================================
// 4. YES BUTTON CELEBRATION
// ==================================



function sayYes() {

    const answer = document.getElementById("answer");

    document.body.classList.add("celebrating");

    answer.innerHTML = `
        <div class="celebration-message">

            <div class="big-love">🥹💗💍</div>

            <h3>YAYYYYY, BUJJI!!!</h3>

            <p>
                You just made me the happiest person
                in this entire universe! 🥰
            </p>

            <p>
                From our first online conversation
                to this beautiful moment...
                I'm so lucky to have you. ❤️
            </p>

            <h3>I LOVE YOU, BUJJI! 💗</h3>

            <p>
                Here's to endless smiles,
                beautiful memories and our future together! 🫶
            </p>

            <button class="hug-button" onclick="sendHug()">
                Send me a virtual hug! 🤗
            </button>

            <br>

            <button class="hug-button" onclick="openSecretLetter()">
                Open your secret letter 💌
            </button>

        </div>
    `;

    createCelebration();

    answer.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });

}


// ==================================
// OPEN SECRET LOVE LETTER
// ==================================

function openSecretLetter() {

    const section = document.getElementById("secretLetter");

    section.classList.remove("hidden");

    section.scrollIntoView({
        behavior: "smooth"
    });

}


// ==================================
// ANIMATE THE SECRET LETTER
// ==================================

function revealLetter() {

    const envelope = document.getElementById("secretEnvelope");
    const content = document.getElementById("letterContent");
    const hint = document.getElementById("letterHint");

    if (envelope.classList.contains("letter-open")) {
        return;
    }

    envelope.classList.add("letter-open");

    hint.innerHTML = "A little love is on its way... 💗";

    setTimeout(function () {

        content.classList.remove("hidden");

        hint.innerHTML = "A message written from my heart ❤️";

        content.scrollIntoView({
            behavior: "smooth",
            block: "nearest"
        });

        createCelebration();

    }, 1000);

}



// ==================================
// OPEN SECRET LOVE LETTER
// ==================================

function openSecretLetter() {

    const section = document.getElementById("secretLetter");

    section.classList.remove("hidden");

    section.scrollIntoView({
        behavior: "smooth"
    });

}


// ==================================
// ANIMATE THE SECRET LETTER
// ==================================

function revealLetter() {

    const envelope = document.getElementById("secretEnvelope");
    const content = document.getElementById("letterContent");
    const hint = document.getElementById("letterHint");

    if (envelope.classList.contains("letter-open")) {
        return;
    }

    envelope.classList.add("letter-open");

    hint.innerHTML = "A little love is on its way... 💗";

    setTimeout(function () {

        content.classList.remove("hidden");

        hint.innerHTML = "A message written from my heart ❤️";

        content.scrollIntoView({
            behavior: "smooth",
            block: "nearest"
        });

        createCelebration();

    }, 1000);

}



// ==================================
// 5. RESPECTFUL NO RESPONSE
// ==================================

function sayNo() {

    const answer = document.getElementById("answer");

    answer.innerHTML = `
        <div class="celebration-message">

            <div class="big-love">💗</div>

            <h3>That's okay, Bujji!</h3>

            <p>
                Take all the time you need.
                Your feelings and happiness matter to me.
            </p>

            <p>
                No pressure, only love and respect. ❤️
            </p>

        </div>
    `;

}


// ==================================
// 6. NO BUTTON RUN-AWAY GAME
// ==================================

let noButtonMoves = 0;

function moveNoButton(event) {

    const button = document.getElementById("noButton");

    // Stop moving after five attempts
    if (noButtonMoves >= 5) {
        return;
    }

    // Prevent accidental touch click while escaping
    if (event && event.type === "touchstart") {
        event.preventDefault();
    }

    noButtonMoves++;

    button.classList.add("running-away");

    button.innerHTML = "Catch me! 🙈";

    const buttonWidth = button.offsetWidth;
    const buttonHeight = button.offsetHeight;

    // Keep button inside the visible screen
    const maxX = Math.max(10, window.innerWidth - buttonWidth - 20);
    const maxY = Math.max(10, window.innerHeight - buttonHeight - 20);

    const randomX = 10 + Math.random() * (maxX - 10);
    const randomY = 10 + Math.random() * (maxY - 10);

    button.style.left = randomX + "px";
    button.style.top = randomY + "px";

    // After five escapes, return it to its original position
    if (noButtonMoves === 5) {

        setTimeout(function () {

            button.classList.remove("running-away");

            button.style.left = "";
            button.style.top = "";

            button.innerHTML = "NO 🙈";

        }, 2500);

    }

}


// Attach mouse and mobile touch interactions
const noButton = document.getElementById("noButton");

if (noButton) {

    noButton.addEventListener("mouseenter", moveNoButton);

    noButton.addEventListener("touchstart", moveNoButton, {
        passive: false
    });

}


// ==================================
// 7. VIRTUAL HUG
// ==================================

function sendHug() {

    const answer = document.getElementById("answer");

    createCelebration();

    answer.classList.remove("love-flash");

    void answer.offsetWidth;

    answer.classList.add("love-flash");

    const hugButton = answer.querySelector(".hug-button");

    if (hugButton) {
        hugButton.innerHTML = "BIGGEST HUG EVER! 🤗💗";
    }

}


// ==================================
// 8. BACKGROUND MUSIC
// ==================================

async function toggleMusic() {

    const music = document.getElementById("backgroundMusic");
    const button = document.getElementById("musicToggle");

    if (music.paused) {

        try {

            await music.play();

            button.innerHTML = "♫ Pause music";
            button.setAttribute("aria-pressed", "true");

        } catch (error) {

            button.innerHTML = "♫ Music unavailable";

            console.log("Music could not play:", error);

        }

    } else {

        music.pause();

        button.innerHTML = "♫ Play music";
        button.setAttribute("aria-pressed", "false");

    }

}


// ==================================
// 9. FLOATING HEARTS BACKGROUND
// ==================================

function createHearts() {

    const container = document.getElementById("hearts");

    for (let i = 0; i < 22; i++) {

        const heart = document.createElement("span");

        heart.className = "floating-heart";
        heart.innerHTML = "♥";

        heart.style.left = Math.random() * 100 + "%";
        heart.style.fontSize = (12 + Math.random() * 20) + "px";
        heart.style.animationDuration = (7 + Math.random() * 9) + "s";
        heart.style.animationDelay = (Math.random() * 10) + "s";

        container.appendChild(heart);

    }

}


// ==================================
// 10. MULTI-EMOJI CELEBRATION
// ==================================

function createCelebration() {

    const symbols = [
        "💗", "💖", "💕", "💞",
        "💓", "💘", "💝", "❤️",
        "🌹", "🦋", "✨", "💍",
        "😘", "🥰", "🤗", "🎀",
        "🌸", "🧸", "💐", "😍"
    ];

    const container = document.getElementById("hearts");

    for (let i = 0; i < 85; i++) {

        const particle = document.createElement("span");

        particle.className = "celebration-particle";

        particle.innerHTML =
            symbols[Math.floor(Math.random() * symbols.length)];

        particle.style.left = Math.random() * 100 + "%";

        particle.style.fontSize =
            (18 + Math.random() * 30) + "px";

        particle.style.animationDuration =
            (3.5 + Math.random() * 3) + "s";

        particle.style.animationDelay =
            (Math.random() * 1.5) + "s";

        container.appendChild(particle);

        setTimeout(function () {
            particle.remove();
        }, 8000);

    }

}


// ==================================
// 11. START WEBSITE
// ==================================

createHearts();

// ==================================
// CUTE FLOATING DECORATIONS
// ==================================

function createCuteDecorations() {

    const decorations = [
        "🧸", "🌹", "🦋", "💗",
        "💕", "🌸", "💝", "✨"
    ];

    setInterval(function () {

        const item = document.createElement("span");

        item.className = "cute-decoration";

        item.innerHTML =
            decorations[Math.floor(Math.random() * decorations.length)];

        item.style.left = Math.random() * 95 + "%";

        item.style.fontSize =
            (20 + Math.random() * 20) + "px";

        item.style.animationDuration =
            (7 + Math.random() * 5) + "s";

        document.body.appendChild(item);

        setTimeout(function () {
            item.remove();
        }, 12000);

    }, 1600);

}

// Start decorations
createCuteDecorations();

// ==================================
// PERSONAL SURPRISE MESSAGES
// ==================================

const surpriseMessages = [
    "Bujji, your smile is my favourite notification! 🥰",

    "If I could choose again, I would still choose you. 💗",

    "You are my favourite hello and my hardest goodbye. ❤️",

    "I don't need a perfect life. I just want beautiful moments with you. 🌹",

    "You make ordinary days feel special. 🧸",

    "My favourite place will always be beside you. 💍",

    "One lifetime feels too short for all the memories I want with you. 💝"
];

let surpriseIndex = 0;

function revealTinySurprise() {

    const box = document.getElementById("tinySurprise");

    box.classList.remove("hidden");

    box.innerHTML =
        surpriseMessages[surpriseIndex];

    surpriseIndex =
        (surpriseIndex + 1) % surpriseMessages.length;

    box.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });

    createCelebration();

}

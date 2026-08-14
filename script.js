// ======================================================
// PROJECT BRILLIANT
// PART 3 — HUMAN-STYLE QUESTION UNDERSTANDING
// ======================================================


// ======================================================
// ELEMENTS
// ======================================================

const input = document.getElementById("userInput");
const sendButton = document.getElementById("sendButton");
const chatBox = document.getElementById("chatBox");

const questionMode = document.getElementById("questionMode");
const repeatMode = document.getElementById("repeatMode");

const micButton = document.getElementById("micButton");
const statusText = document.getElementById("status");


// ======================================================
// SETTINGS
// ======================================================

let currentMode = "question";

let conversation = [];


// ======================================================
// MODE SWITCHING
// ======================================================

questionMode.addEventListener("click", function () {

    currentMode = "question";

    questionMode.classList.add("active");
    repeatMode.classList.remove("active");

    statusText.textContent =
        "Question Mode 🧠";

});


repeatMode.addEventListener("click", function () {

    currentMode = "repeat";

    repeatMode.classList.add("active");
    questionMode.classList.remove("active");

    statusText.textContent =
        "Repeat Mode 🔁";

});


// ======================================================
// SEND MESSAGE
// ======================================================

function sendMessage() {

    const text = input.value.trim();

    if (text === "") {
        return;
    }


    addUserMessage(text);

    input.value = "";


    conversation.push({
        role: "user",
        message: text
    });


    statusText.textContent =
        "Brilliant is thinking...";


    setTimeout(function () {

        let answer;


        if (currentMode === "repeat") {

            answer = text;

        } else {

            answer = brilliantAnswer(text);

        }


        addAIMessage(answer);


        conversation.push({
            role: "ai",
            message: answer
        });


        statusText.textContent =
            "Brilliant is ready...";


        speak(answer);

    }, 450);

}


// ======================================================
// SEND BUTTON
// ======================================================

sendButton.addEventListener(
    "click",
    sendMessage
);


// ======================================================
// ENTER KEY
// ======================================================

input.addEventListener(
    "keydown",
    function (event) {

        if (event.key === "Enter") {
            sendMessage();
        }

    }
);


// ======================================================
// TEXT CLEANING
// ======================================================

function normalize(text) {

    return text
        .toLowerCase()
        .replace(/[?!.,;:'"]/g, "")
        .replace(/\s+/g, " ")
        .trim();

}


// ======================================================
// WORD MATCHING
// ======================================================

function hasAny(text, words) {

    return words.some(function (word) {

        return text.includes(word);

    });

}


// ======================================================
// EXACT / CLOSE INTENT DETECTION
// ======================================================

function detectIntent(text) {

    const t = normalize(text);


    // GREETING

    if (
        hasAny(t, [
            "hello",
            "hi",
            "hey",
            "hii",
            "helo",
            "good morning",
            "good afternoon",
            "good evening"
        ])
    ) {
        return "greeting";
    }


    // NAME

    if (
        hasAny(t, [
            "your name",
            "who are you",
            "what are you called",
            "tell me your name"
        ])
    ) {
        return "name";
    }


    // HOW ARE YOU

    if (
        hasAny(t, [
            "how are you",
            "how r u",
            "how are u",
            "you okay",
            "are you okay"
        ])
    ) {
        return "how_are_you";
    }


    // THANKS

    if (
        hasAny(t, [
            "thank you",
            "thanks",
            "thx",
            "thank u"
        ])
    ) {
        return "thanks";
    }


    // GOODBYE

    if (
        hasAny(t, [
            "bye",
            "goodbye",
            "see you",
            "see ya"
        ])
    ) {
        return "goodbye";
    }


    // GRAVITY

    if (
        hasAny(t, [
            "gravity",
            "things fall",
            "objects fall",
            "why do things fall",
            "why things fall",
            "why does everything fall",
            "force pulling things down"
        ])
    ) {
        return "gravity";
    }


    // EARTH

    if (
        hasAny(t, [
            "planet earth",
            "our planet",
            "tell me about earth",
            "what is earth",
            "earth"
        ])
        &&
        !hasAny(t, [
            "earthquake",
            "earth day"
        ])
    ) {
        return "earth";
    }


    // SUN

    if (
        hasAny(t, [
            "the sun",
            "what is sun",
            "what is the sun",
            "tell me about sun",
            "sun made of"
        ])
    ) {
        return "sun";
    }


    // MOON

    if (
        hasAny(t, [
            "the moon",
            "what is moon",
            "what is the moon",
            "tell me about moon"
        ])
    ) {
        return "moon";
    }


    // SOLAR SYSTEM

    if (
        hasAny(t, [
            "solar system",
            "our planets",
            "planets in our system",
            "how many planets"
        ])
    ) {
        return "solar_system";
    }


    // PHOTOSYNTHESIS

    if (
        hasAny(t, [
            "photosynthesis",
            "how plants make food",
            "how plants make their food",
            "plants make food"
        ])
    ) {
        return "photosynthesis";
    }


    // DNA

    if (
        hasAny(t, [
            "dna",
            "genetic information",
            "genetic material"
        ])
    ) {
        return "dna";
    }


    // CELL

    if (
        hasAny(t, [
            "what is a cell",
            "what are cells",
            "cell in biology",
            "basic unit of life",
            "basic unit of living"
        ])
    ) {
        return "cell";
    }


    // HEART

    if (
        hasAny(t, [
            "heart function",
            "function of heart",
            "what does heart do",
            "what does the heart do",
            "heart pump"
        ])
    ) {
        return "heart";
    }


    // BRAIN

    if (
        hasAny(t, [
            "brain function",
            "function of brain",
            "what does brain do",
            "what does the brain do",
            "brain controls"
        ])
    ) {
        return "brain";
    }


    // WATER

    if (
        hasAny(t, [
            "water formula",
            "formula of water",
            "what is water made of",
            "water made from",
            "h2o"
        ])
    ) {
        return "water";
    }


    // ATOM

    if (
        hasAny(t, [
            "atom",
            "what is an atom",
            "what are atoms",
            "smallest unit of element"
        ])
    ) {
        return "atom";
    }


    // ELEMENT

    if (
        hasAny(t, [
            "what is an element",
            "define element",
            "chemical element"
        ])
    ) {
        return "element";
    }


    // COMPOUND

    if (
        hasAny(t, [
            "what is a compound",
            "define compound",
            "chemical compound"
        ])
    ) {
        return "compound";
    }


    // AI

    if (
        hasAny(t, [
            "what is ai",
            "what is artificial intelligence",
            "artificial intelligence",
            "how does ai work"
        ])
    ) {
        return "ai";
    }


    // HTML

    if (
        hasAny(t, [
            "what is html",
            "html meaning",
            "what does html stand for"
        ])
    ) {
        return "html";
    }


    // CSS

    if (
        hasAny(t, [
            "what is css",
            "css meaning",
            "what does css stand for"
        ])
    ) {
        return "css";
    }


    // JAVASCRIPT

    if (
        hasAny(t, [
            "what is javascript",
            "what is js",
            "javascript meaning"
        ])
    ) {
        return "javascript";
    }


    // CAPITAL OF INDIA

    if (
        hasAny(t, [
            "capital of india",
            "capital city of india",
            "india capital",
            "what city is the capital of india"
        ])
    ) {
        return "india_capital";
    }


    // JOKE

    if (
        hasAny(t, [
            "tell me a joke",
            "give me a joke",
            "make me laugh",
            "joke"
        ])
    ) {
        return "joke";
    }


    // FACT

    if (
        hasAny(t, [
            "random fact",
            "fun fact",
            "tell me a fact",
            "interesting fact"
        ])
    ) {
        return "fact";
    }


    return "unknown";

}


// ======================================================
// ANSWER ENGINE
// ======================================================

function brilliantAnswer(message) {

    const text = normalize(message);

    const intent = detectIntent(text);


    switch (intent) {


        // ----------------------------------------------
        // GREETING
        // ----------------------------------------------

        case "greeting":

            return randomAnswer([
                "Hey! 👋 I'm Brilliant. What's on your mind?",
                "Hello! 🤖 Nice to see you. What would you like to ask?",
                "Hi! 😊 I'm ready to chat with you.",
                "Hey there! Let's learn something interesting."
            ]);


        // ----------------------------------------------
        // NAME
        // ----------------------------------------------

        case "name":

            return (
                "I'm Brilliant 🤖 — the AI inside " +
                "Project Brilliant."
            );


        // ----------------------------------------------
        // HOW ARE YOU
        // ----------------------------------------------

        case "how_are_you":

            return randomAnswer([
                "I'm doing great! ⚡ Ready for your next question.",
                "I'm excellent! 🤖 Thanks for asking.",
                "I'm doing well! What can I help you with?"
            ]);


        // ----------------------------------------------
        // THANKS
        // ----------------------------------------------

        case "thanks":

            return randomAnswer([
                "You're welcome! 😊",
                "Anytime! 🤝",
                "Glad I could help! ⭐"
            ]);


        // ----------------------------------------------
        // GOODBYE
        // ----------------------------------------------

        case "goodbye":

            return (
                "Goodbye! 👋 I'll be here whenever " +
                "you want to chat."
            );


        // ----------------------------------------------
        // GRAVITY
        // ----------------------------------------------

        case "gravity":

            return (
                "Gravity is the attraction between objects " +
                "that have mass. 🌍\n\n" +
                "On Earth, gravity pulls objects toward the " +
                "ground. That's why when you drop something, " +
                "it falls downward."
            );


        // ----------------------------------------------
        // EARTH
        // ----------------------------------------------

        case "earth":

            return (
                "Earth is the third planet from the Sun. 🌍 " +
                "It has liquid water on its surface and is the " +
                "only planet currently known to support life."
            );


        // ----------------------------------------------
        // SUN
        // ----------------------------------------------

        case "sun":

            return (
                "The Sun is a star at the center of our solar " +
                "system. ☀️ It provides most of the energy that " +
                "drives Earth's climate and supports life."
            );


        // ----------------------------------------------
        // MOON
        // ----------------------------------------------

        case "moon":

            return (
                "The Moon is Earth's natural satellite. 🌙 " +
                "It orbits Earth and shines because it reflects " +
                "light from the Sun."
            );


        // ----------------------------------------------
        // SOLAR SYSTEM
        // ----------------------------------------------

        case "solar_system":

            return (
                "Our solar system has eight recognized planets: " +
                "Mercury, Venus, Earth, Mars, Jupiter, Saturn, " +
                "Uranus and Neptune. 🪐"
            );


        // ----------------------------------------------
        // PHOTOSYNTHESIS
        // ----------------------------------------------

        case "photosynthesis":

            return (
                "Photosynthesis is the process plants use to " +
                "make food. 🌱 They use light energy, water and " +
                "carbon dioxide to produce sugars and release oxygen."
            );


        // ----------------------------------------------
        // DNA
        // ----------------------------------------------

        case "dna":

            return (
                "DNA is a molecule that stores genetic information " +
                "in living organisms. 🧬"
            );


        // ----------------------------------------------
        // CELL
        // ----------------------------------------------

        case "cell":

            return (
                "A cell is the basic structural and functional " +
                "unit of living organisms. 🔬"
            );


        // ----------------------------------------------
        // HEART
        // ----------------------------------------------

        case "heart":

            return (
                "The heart is a muscular organ that pumps blood " +
                "throughout the body. ❤️"
            );


        // ----------------------------------------------
        // BRAIN
        // ----------------------------------------------

        case "brain":

            return (
                "The brain is the main control center of the " +
                "nervous system. 🧠 It helps with thinking, " +
                "memory, movement and many body functions."
            );


        // ----------------------------------------------
        // WATER
        // ----------------------------------------------

        case "water":

            return (
                "Water is made from hydrogen and oxygen. 💧 " +
                "Its chemical formula is H₂O."
            );


        // ----------------------------------------------
        // ATOM
        // ----------------------------------------------

        case "atom":

            return (
                "An atom is the basic unit of a chemical element. " +
                "It contains a nucleus made of protons and usually " +
                "neutrons, with electrons around the nucleus."
            );


        // ----------------------------------------------
        // ELEMENT
        // ----------------------------------------------

        case "element":

            return (
                "A chemical element is a pure substance whose " +
                "atoms have the same number of protons."
            );


        // ----------------------------------------------
        // COMPOUND
        // ----------------------------------------------

        case "compound":

            return (
                "A compound is a substance formed when atoms of " +
                "two or more different elements chemically combine."
            );


        // ----------------------------------------------
        // AI
        // ----------------------------------------------

        case "ai":

            return (
                "Artificial intelligence, or AI, is technology " +
                "that allows computers to perform tasks that " +
                "can require human-like abilities such as " +
                "recognition, reasoning and language processing."
            );


        // ----------------------------------------------
        // HTML
        // ----------------------------------------------

        case "html":

            return (
                "HTML stands for HyperText Markup Language. " +
                "It is used to structure content on web pages."
            );


        // ----------------------------------------------
        // CSS
        // ----------------------------------------------

        case "css":

            return (
                "CSS stands for Cascading Style Sheets. " +
                "It controls the appearance and layout of web pages."
            );


        // ----------------------------------------------
        // JAVASCRIPT
        // ----------------------------------------------

        case "javascript":

            return (
                "JavaScript is a programming language commonly " +
                "used to make websites interactive and dynamic."
            );


        // ----------------------------------------------
        // INDIA
        // ----------------------------------------------

        case "india_capital":

            return (
                "The capital of India is New Delhi. 🇮🇳"
            );


        // ----------------------------------------------
        // JOKE
        // ----------------------------------------------

        case "joke":

            return randomAnswer([
                "Why did the computer go to the doctor? " +
                "Because it had a virus! 😂",

                "Why was the math book sad? " +
                "Because it had too many problems! 😄",

                "What do computers eat? " +
                "Microchips! 🤖"
            ]);


        // ----------------------------------------------
        // FACT
        // ----------------------------------------------

        case "fact":

            return randomAnswer([
                "Octopuses have three hearts. 🐙",

                "A day on Venus is longer than its year. 🪐",

                "Lightning can heat the surrounding air " +
                "to extremely high temperatures. ⚡",

                "Jupiter is the largest planet in our solar system. 🪐"
            ]);


        // ----------------------------------------------
        // UNKNOWN
        // ----------------------------------------------

        default:

            return (
                "I couldn't confidently identify that question yet. 🤔\n\n" +
                "Try asking it another way. Project Brilliant " +
                "will become much better at understanding natural " +
                "human questions as we continue building it."
            );

    }

}


// ======================================================
// RANDOM ANSWER
// ======================================================

function randomAnswer(answers) {

    const index =
        Math.floor(
            Math.random() * answers.length
        );

    return answers[index];

}


// ======================================================
// ADD USER MESSAGE
// ======================================================

function addUserMessage(text) {

    const message =
        document.createElement("div");

    message.className =
        "message user-message";


    message.innerHTML = `
        <div class="bubble">
            ${escapeHTML(text)}
        </div>
    `;


    chatBox.appendChild(message);

    scrollChat();

}


// ======================================================
// ADD AI MESSAGE
// ======================================================

function addAIMessage(text) {

    const message =
        document.createElement("div");

    message.className =
        "message ai-message";


    message.innerHTML = `
        <div class="avatar">
            🤖
        </div>

        <div class="bubble">
            ${escapeHTML(text).replace(/\n/g, "<br>")}
        </div>
    `;


    chatBox.appendChild(message);

    scrollChat();

}


// ======================================================
// TEXT TO SPEECH
// ======================================================

function speak(text) {

    if (
        !("speechSynthesis" in window)
    ) {
        return;
    }


    window.speechSynthesis.cancel();


    const speech =
        new SpeechSynthesisUtterance(text);


    speech.rate = 1;

    speech.pitch = 1;


    window.speechSynthesis.speak(
        speech
    );

}


// ======================================================
// VOICE RECOGNITION
// ======================================================

let recognition = null;


if (
    "SpeechRecognition" in window
) {

    recognition =
        new SpeechRecognition();

}

else if (
    "webkitSpeechRecognition" in window
) {

    recognition =
        new webkitSpeechRecognition();

}


if (recognition) {

    recognition.lang = "en-IN";

    recognition.continuous = false;

    recognition.interimResults = false;


    recognition.onstart =
        function () {

            statusText.textContent =
                "Listening... 🎤";

        };


    recognition.onresult =
        function (event) {

            const speechText =
                event.results[0][0]
                    .transcript;


            input.value =
                speechText;


            statusText.textContent =
                "Got it! Press send.";

        };


    recognition.onerror =
        function () {

            statusText.textContent =
                "Couldn't hear that.";

        };


    recognition.onend =
        function () {

            if (
                statusText.textContent ===
                "Listening... 🎤"
            ) {

                statusText.textContent =
                    "Brilliant is ready...";

            }

        };


    micButton.addEventListener(
        "click",
        function () {

            recognition.start();

        }
    );

}

else {

    micButton.addEventListener(
        "click",
        function () {

            alert(
                "Voice recognition is not " +
                "supported by this browser."
            );

        }
    );

}


// ======================================================
// CHAT SCROLL
// ======================================================

function scrollChat() {

    chatBox.scrollTop =
        chatBox.scrollHeight;

}


// ======================================================
// SECURITY
// ======================================================

function escapeHTML(text) {

    const div =
        document.createElement("div");

    div.textContent = text;

    return div.innerHTML;

}

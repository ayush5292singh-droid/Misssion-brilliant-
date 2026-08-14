// ======================================================
// PROJECT BRILLIANT
// PART 4 — HUMAN INTERACTION ENGINE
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

let lastUserMessage = "";

let lastIntent = "";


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


    lastUserMessage = text;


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
// TEXT NORMALIZATION
// ======================================================

function normalize(text) {

    return text
        .toLowerCase()
        .replace(/[?!.,;:'"]/g, "")
        .replace(/\s+/g, " ")
        .trim();

}


// ======================================================
// KEYWORD MATCHER
// ======================================================

function hasAny(text, words) {

    return words.some(function (word) {

        return text.includes(word);

    });

}


// ======================================================
// INTENT DETECTION
// ======================================================

function detectIntent(message) {

    const text = normalize(message);


    // GREETING
    if (
        hasAny(text, [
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
        hasAny(text, [
            "your name",
            "who are you",
            "what are you called",
            "tell me your name"
        ])
    ) {
        return "name";
    }


    // CAPABILITIES
    if (
        hasAny(text, [
            "what can you do",
            "what do you do",
            "your features",
            "what are your features",
            "how can you help me"
        ])
    ) {
        return "capabilities";
    }


    // HOW ARE YOU
    if (
        hasAny(text, [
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
        hasAny(text, [
            "thank you",
            "thanks",
            "thank u",
            "thx"
        ])
    ) {
        return "thanks";
    }


    // GOODBYE
    if (
        text === "bye" ||
        text === "goodbye" ||
        hasAny(text, [
            "see you",
            "see ya"
        ])
    ) {
        return "goodbye";
    }


    // BOREDOM
    if (
        hasAny(text, [
            "im bored",
            "i am bored",
            "so bored",
            "bored right now",
            "nothing to do"
        ])
    ) {
        return "bored";
    }


    // CONFUSION
    if (
        hasAny(text, [
            "im confused",
            "i am confused",
            "confused",
            "i dont understand",
            "i do not understand",
            "i don't understand",
            "this is confusing"
        ])
    ) {
        return "confused";
    }


    // EXCITEMENT
    if (
        hasAny(text, [
            "im excited",
            "i am excited",
            "so excited",
            "this is amazing",
            "this is awesome"
        ])
    ) {
        return "excited";
    }


    // SAD / DISAPPOINTED
    if (
        hasAny(text, [
            "im sad",
            "i am sad",
            "feeling sad",
            "im disappointed",
            "i am disappointed",
            "that sucks",
            "im upset",
            "i am upset"
        ])
    ) {
        return "sad";
    }


    // HAPPY
    if (
        hasAny(text, [
            "im happy",
            "i am happy",
            "feeling happy",
            "im feeling good",
            "i am feeling good"
        ])
    ) {
        return "happy";
    }


    // COMPLIMENT
    if (
        hasAny(text, [
            "you are smart",
            "you're smart",
            "you are amazing",
            "you're amazing",
            "you are awesome",
            "you're awesome",
            "good job",
            "well done",
            "nice"
        ])
    ) {
        return "compliment";
    }


    // LAUGHTER
    if (
        hasAny(text, [
            "lol",
            "lmao",
            "haha",
            "hahaha",
            "😂",
            "that was funny"
        ])
    ) {
        return "laugh";
    }


    // INTERESTING
    if (
        hasAny(text, [
            "interesting",
            "thats cool",
            "that's cool",
            "cool fact",
            "thats amazing",
            "that's amazing"
        ])
    ) {
        return "interesting";
    }


    // HELP
    if (
        hasAny(text, [
            "help me",
            "i need help",
            "can you help",
            "please help"
        ])
    ) {
        return "help";
    }


    // CHAT
    if (
        hasAny(text, [
            "can we chat",
            "lets chat",
            "let's chat",
            "talk to me",
            "can we talk",
            "chat with me"
        ])
    ) {
        return "chat";
    }


    // SOMETHING INTERESTING
    if (
        hasAny(text, [
            "tell me something",
            "tell me something interesting",
            "surprise me",
            "entertain me"
        ])
    ) {
        return "surprise";
    }


    // GRAVITY
    if (
        hasAny(text, [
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
        hasAny(text, [
            "planet earth",
            "our planet",
            "tell me about earth",
            "what is earth"
        ])
    ) {
        return "earth";
    }


    // SUN
    if (
        hasAny(text, [
            "what is the sun",
            "what is sun",
            "tell me about sun",
            "sun made of"
        ])
    ) {
        return "sun";
    }


    // MOON
    if (
        hasAny(text, [
            "what is the moon",
            "what is moon",
            "tell me about moon"
        ])
    ) {
        return "moon";
    }


    // SOLAR SYSTEM
    if (
        hasAny(text, [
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
        hasAny(text, [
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
        hasAny(text, [
            "dna",
            "genetic information",
            "genetic material"
        ])
    ) {
        return "dna";
    }


    // CELL
    if (
        hasAny(text, [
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
        hasAny(text, [
            "heart function",
            "function of heart",
            "what does heart do",
            "what does the heart do"
        ])
    ) {
        return "heart";
    }


    // BRAIN
    if (
        hasAny(text, [
            "brain function",
            "function of brain",
            "what does brain do",
            "what does the brain do"
        ])
    ) {
        return "brain";
    }


    // WATER
    if (
        hasAny(text, [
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
        hasAny(text, [
            "what is an atom",
            "what are atoms",
            "atom"
        ])
    ) {
        return "atom";
    }


    // ELEMENT
    if (
        hasAny(text, [
            "what is an element",
            "define element",
            "chemical element"
        ])
    ) {
        return "element";
    }


    // COMPOUND
    if (
        hasAny(text, [
            "what is a compound",
            "define compound",
            "chemical compound"
        ])
    ) {
        return "compound";
    }


    // AI
    if (
        hasAny(text, [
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
        hasAny(text, [
            "what is html",
            "html meaning",
            "what does html stand for"
        ])
    ) {
        return "html";
    }


    // CSS
    if (
        hasAny(text, [
            "what is css",
            "css meaning",
            "what does css stand for"
        ])
    ) {
        return "css";
    }


    // JAVASCRIPT
    if (
        hasAny(text, [
            "what is javascript",
            "what is js",
            "javascript meaning"
        ])
    ) {
        return "javascript";
    }


    // INDIA
    if (
        hasAny(text, [
            "capital of india",
            "capital city of india",
            "india capital"
        ])
    ) {
        return "india_capital";
    }


    // JOKE
    if (
        hasAny(text, [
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
        hasAny(text, [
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
// MAIN ANSWER ENGINE
// ======================================================

function brilliantAnswer(message) {

    const text = normalize(message);

    const intent = detectIntent(message);

    lastIntent = intent;


    switch (intent) {


        // ==================================================
        // GREETING
        // ==================================================

        case "greeting":

            return randomAnswer([
                "Hey! 👋 What's on your mind?",
                "Hello! 🤖 I'm ready to chat.",
                "Hi! 😊 What would you like to talk about?",
                "Hey there! Let's do something interesting."
            ]);


        // ==================================================
        // NAME
        // ==================================================

        case "name":

            return (
                "I'm Brilliant 🤖 — the interactive AI " +
                "inside Project Brilliant."
            );


        // ==================================================
        // CAPABILITIES
        // ==================================================

        case "capabilities":

            return (
                "I can currently:\n\n" +
                "🧠 Answer knowledge questions\n" +
                "💬 Have basic conversations\n" +
                "🔁 Repeat exactly what you say\n" +
                "🎤 Understand voice input when supported\n" +
                "🔊 Speak my answers\n" +
                "📚 Explain science, maths and technology\n" +
                "😂 Tell jokes and interesting facts\n\n" +
                "And we're still upgrading me!"
            );


        // ==================================================
        // HOW ARE YOU
        // ==================================================

        case "how_are_you":

            return randomAnswer([
                "I'm doing great! ⚡ Thanks for asking.",
                "I'm excellent! 🤖 Ready for another question.",
                "I'm doing well! What should we talk about?"
            ]);


        // ==================================================
        // THANKS
        // ==================================================

        case "thanks":

            return randomAnswer([
                "You're welcome! 😊",
                "Anytime! 🤝",
                "Glad I could help!",
                "No problem! ⭐"
            ]);


        // ==================================================
        // GOODBYE
        // ==================================================

        case "goodbye":

            return (
                "Bye! 👋 I'll be here whenever you want to chat."
            );


        // ==================================================
        // BORED
        // ==================================================

        case "bored":

            return (
                "Bored? 😎 Let's fix that!\n\n" +
                "Pick one:\n" +
                "🎯 Give me a challenge\n" +
                "🧠 Ask me a brain teaser\n" +
                "😂 Ask for a joke\n" +
                "🌍 Ask for a random fact\n" +
                "🎮 Give me a game idea\n" +
                "📚 Learn something new"
            );


        // ==================================================
        // CONFUSED
        // ==================================================

        case "confused":

            return (
                "No problem. 🧠 Confusion usually means we need " +
                "to break the idea into smaller pieces.\n\n" +
                "Tell me exactly which part is confusing you, " +
                "and I'll try to explain it more simply."
            );


        // ==================================================
        // EXCITED
        // ==================================================

        case "excited":

            return (
                "That's awesome! 🔥 I can feel the excitement " +
                "through the chat. What happened?"
            );


        // ==================================================
        // SAD / DISAPPOINTED
        // ==================================================

        case "sad":

            return (
                "I'm sorry you're feeling that way. 💙 " +
                "If you want, you can tell me what happened. " +
                "I'll listen and try to help."
            );


        // ==================================================
        // HAPPY
        // ==================================================

        case "happy":

            return (
                "That's great to hear! 😄 What's making your day good?"
            );


        // ==================================================
        // COMPLIMENT
        // ==================================================

        case "compliment":

            return randomAnswer([
                "Thanks! 🤖 That made my circuits happy.",
                "Haha, thank you! 😄",
                "I appreciate that! ⭐"
            ]);


        // ==================================================
        // LAUGH
        // ==================================================

        case "laugh":

            return randomAnswer([
                "😂 Glad that made you laugh!",
                "Haha! 😄",
                "Mission accomplished: laughter detected. 🤖"
            ]);


        // ==================================================
        // INTERESTING
        // ==================================================

        case "interesting":

            return (
                "Right? 😎 There's always something surprising " +
                "to discover. Want another interesting fact?"
            );


        // ==================================================
        // HELP
        // ==================================================

        case "help":

            return (
                "Absolutely! 🤝 Tell me what you're trying to do " +
                "or what you're stuck on, and I'll help you work " +
                "through it."
            );


        // ==================================================
        // CHAT
        // ==================================================

        case "chat":

            return randomAnswer([
                "Of course! 😎 What's going on?",
                "Sure! Let's chat. What's on your mind?",
                "Absolutely. 🤖 Start anywhere you want."
            ]);


        // ==================================================
        // SURPRISE
        // ==================================================

        case "surprise":

            return randomAnswer([
                "Here's one: Octopuses have three hearts. 🐙",
                "Here's a cool one: Jupiter is so large that " +
                "more than 1,000 Earths could fit inside it by volume. 🪐",
                "Here's a strange fact: A day on Venus is longer " +
                "than a Venusian year. 🤯"
            ]);


        // ==================================================
        // GRAVITY
        // ==================================================

        case "gravity":

            return (
                "Gravity is the attraction between objects that " +
                "have mass. 🌍\n\n" +
                "On Earth, it pulls objects toward the ground. " +
                "That's why a dropped object falls downward."
            );


        // ==================================================
        // EARTH
        // ==================================================

        case "earth":

            return (
                "Earth is the third planet from the Sun. 🌍 " +
                "It has liquid water on its surface and is the " +
                "only planet currently known to support life."
            );


        // ==================================================
        // SUN
        // ==================================================

        case "sun":

            return (
                "The Sun is a star at the center of our solar " +
                "system. ☀️ It provides energy that supports " +
                "life on Earth."
            );


        // ==================================================
        // MOON
        // ==================================================

        case "moon":

            return (
                "The Moon is Earth's natural satellite. 🌙 " +
                "It orbits Earth and reflects sunlight."
            );


        // ==================================================
        // SOLAR SYSTEM
        // ==================================================

        case "solar_system":

            return (
                "Our solar system has eight recognized planets: " +
                "Mercury, Venus, Earth, Mars, Jupiter, Saturn, " +
                "Uranus and Neptune. 🪐"
            );


        // ==================================================
        // PHOTOSYNTHESIS
        // ==================================================

        case "photosynthesis":

            return (
                "Photosynthesis is how green plants make food. 🌱 " +
                "They use light energy, water and carbon dioxide " +
                "to produce sugars and release oxygen."
            );


        // ==================================================
        // DNA
        // ==================================================

        case "dna":

            return (
                "DNA is a molecule that stores genetic information " +
                "in living organisms. 🧬"
            );


        // ==================================================
        // CELL
        // ==================================================

        case "cell":

            return (
                "A cell is the basic structural and functional " +
                "unit of living organisms. 🔬"
            );


        // ==================================================
        // HEART
        // ==================================================

        case "heart":

            return (
                "The heart is a muscular organ that pumps blood " +
                "throughout the body. ❤️"
            );


        // ==================================================
        // BRAIN
        // ==================================================

        case "brain":

            return (
                "The brain is the main control center of the " +
                "nervous system. 🧠 It helps with thinking, " +
                "memory, movement and many body functions."
            );


        // ==================================================
        // WATER
        // ==================================================

        case "water":

            return (
                "Water is made from hydrogen and oxygen. 💧 " +
                "Its chemical formula is H₂O."
            );


        // ==================================================
        // ATOM
        // ==================================================

        case "atom":

            return (
                "An atom is the basic unit of a chemical element. " +
                "It contains a nucleus and electrons around it."
            );


        // ==================================================
        // ELEMENT
        // ==================================================

        case "element":

            return (
                "A chemical element is a pure substance whose " +
                "atoms have the same number of protons."
            );


        // ==================================================
        // COMPOUND
        // ==================================================

        case "compound":

            return (
                "A compound is a substance formed when atoms of " +
                "two or more different elements chemically combine."
            );


        // ==================================================
        // AI
        // ==================================================

        case "ai":

            return (
                "Artificial intelligence, or AI, is technology " +
                "that allows computers to perform tasks that can " +
                "require human-like abilities such as recognizing " +
                "patterns, understanding language and reasoning."
            );


        // ==================================================
        // HTML
        // ==================================================

        case "html":

            return (
                "HTML stands for HyperText Markup Language. " +
                "It structures content on web pages."
            );


        // ==================================================
        // CSS
        // ==================================================

        case "css":

            return (
                "CSS stands for Cascading Style Sheets. " +
                "It controls the appearance and layout of websites."
            );


        // ==================================================
        // JAVASCRIPT
        // ==================================================

        case "javascript":

            return (
                "JavaScript is a programming language commonly " +
                "used to make websites interactive."
            );


        // ==================================================
        // INDIA
        // ==================================================

        case "india_capital":

            return (
                "The capital of India is New Delhi. 🇮🇳"
            );


        // ==================================================
        // JOKE
        // ==================================================

        case "joke":

            return randomAnswer([
                "Why did the computer go to the doctor? " +
                "Because it had a virus! 😂",

                "Why was the math book sad? " +
                "Because it had too many problems! 😄",

                "What do computers eat? Microchips! 🤖"
            ]);


        // ==================================================
        // FACT
        // ==================================================

        case "fact":

            return randomAnswer([
                "Octopuses have three hearts. 🐙",
                "A day on Venus is longer than its year. 🪐",
                "Jupiter is the largest planet in our solar system. 🪐",
                "Lightning can heat surrounding air to extremely " +
                "high temperatures. ⚡"
            ]);


        // ==================================================
        // UNKNOWN
        // ==================================================

        default:

            return (
                "I'm not completely sure about that yet. 🤔\n\n" +
                "Try explaining your question another way. " +
                "I'm still learning how humans phrase things."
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


if ("SpeechRecognition" in window) {

    recognition =
        new SpeechRecognition();

}

else if ("webkitSpeechRecognition" in window) {

    recognition =
        new webkitSpeechRecognition();

}


if (recognition) {

    recognition.lang = "en-IN";

    recognition.continuous = false;

    recognition.interimResults = false;


    recognition.onstart = function () {

        statusText.textContent =
            "Listening... 🎤";

    };


    recognition.onresult = function (event) {

        const speechText =
            event.results[0][0].transcript;


        input.value =
            speechText;


        statusText.textContent =
            "Got it! Press send.";

    };


    recognition.onerror = function () {

        statusText.textContent =
            "Couldn't hear that.";

    };


    recognition.onend = function () {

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

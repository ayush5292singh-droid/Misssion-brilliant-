// ======================================================
// PROJECT BRILLIANT
// PART 2 — 1000+ QUESTION KNOWLEDGE ENGINE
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
// CURRENT MODE
// ======================================================

let currentMode = "question";


// ======================================================
// CONVERSATION MEMORY
// ======================================================

let conversation = [];


// ======================================================
// QUESTION MODE
// ======================================================

questionMode.addEventListener("click", function () {

    currentMode = "question";

    questionMode.classList.add("active");
    repeatMode.classList.remove("active");

    statusText.textContent =
        "Question Mode 🧠";

});


// ======================================================
// REPEAT MODE
// ======================================================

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


        // REPEAT MODE

        if (currentMode === "repeat") {

            answer = text;

        }

        // QUESTION MODE

        else {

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
// NORMALIZE TEXT
// ======================================================

function normalize(text) {

    return text
        .toLowerCase()
        .replace(/[?!.,]/g, "")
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
// PROJECT BRILLIANT KNOWLEDGE ENGINE
// ======================================================

function brilliantAnswer(message) {

    const text = normalize(message);


    // --------------------------------------------------
    // GREETINGS
    // --------------------------------------------------

    if (
        hasAny(text, [
            "hello",
            "hi",
            "hey",
            "hii",
            "good morning",
            "good afternoon",
            "good evening"
        ])
    ) {

        return randomAnswer([
            "Hey! 👋 I'm Brilliant. What would you like to talk about?",
            "Hello! 🤖 I'm ready to help.",
            "Hi! 😊 What's on your mind?",
            "Hey there! Let's learn something interesting."
        ]);

    }


    // --------------------------------------------------
    // NAME
    // --------------------------------------------------

    if (
        hasAny(text, [
            "your name",
            "who are you",
            "what are you"
        ])
    ) {

        return (
            "I'm Brilliant 🤖 — an interactive AI " +
            "assistant created to understand questions, " +
            "chat with people and help them learn."
        );

    }


    // --------------------------------------------------
    // CREATOR
    // --------------------------------------------------

    if (
        hasAny(text, [
            "who made you",
            "who created you",
            "who built you"
        ])
    ) {

        return (
            "I'm part of Project Brilliant. 🧠 " +
            "My knowledge and features are being built " +
            "step-by-step."
        );

    }


    // --------------------------------------------------
    // HOW ARE YOU
    // --------------------------------------------------

    if (
        hasAny(text, [
            "how are you",
            "how r u",
            "how are u"
        ])
    ) {

        return randomAnswer([
            "I'm doing great! ⚡ Ready for your next question.",
            "I'm excellent! 🤖 My circuits are ready.",
            "I'm doing well. What can I help you with?"
        ]);

    }


    // --------------------------------------------------
    // THANK YOU
    // --------------------------------------------------

    if (
        hasAny(text, [
            "thank you",
            "thanks",
            "thx"
        ])
    ) {

        return randomAnswer([
            "You're welcome! 😊",
            "Anytime! 🤝",
            "Glad I could help! ⭐"
        ]);

    }


    // --------------------------------------------------
    // BYE
    // --------------------------------------------------

    if (
        text === "bye" ||
        text === "goodbye" ||
        text.includes("see you")
    ) {

        return "Goodbye! 👋 Come back whenever you want to chat.";

    }


    // ==================================================
    // GENERAL KNOWLEDGE
    // ==================================================


    // EARTH

    if (
        hasAny(text, [
            "what is earth",
            "planet earth",
            "earth"
        ])
        &&
        !hasAny(text, [
            "earthquake",
            "earth day"
        ])
    ) {

        return (
            "Earth is the third planet from the Sun. 🌍 " +
            "It is currently the only known planet to support life."
        );

    }


    // SUN

    if (
        hasAny(text, [
            "what is the sun",
            "sun made of",
            "what is sun"
        ])
    ) {

        return (
            "The Sun is a star at the center of our solar system. ☀️ " +
            "It is mainly made of hydrogen and helium."
        );

    }


    // MOON

    if (
        hasAny(text, [
            "what is the moon",
            "moon"
        ])
        &&
        !text.includes("moonlight")
    ) {

        return (
            "The Moon is Earth's natural satellite. 🌙 " +
            "It orbits Earth and reflects sunlight."
        );

    }


    // SOLAR SYSTEM

    if (
        hasAny(text, [
            "solar system",
            "planets are there",
            "how many planets"
        ])
    ) {

        return (
            "Our solar system has eight recognized planets: " +
            "Mercury, Venus, Earth, Mars, Jupiter, Saturn, " +
            "Uranus and Neptune. 🪐"
        );

    }


    // GRAVITY

    if (
        hasAny(text, [
            "what is gravity",
            "explain gravity",
            "why things fall",
            "why do things fall"
        ])
    ) {

        return (
            "Gravity is a force of attraction between objects " +
            "that have mass. 🌍 It is why objects fall toward " +
            "Earth and why planets stay in orbit."
        );

    }


    // LIGHT

    if (
        hasAny(text, [
            "speed of light",
            "how fast is light"
        ])
    ) {

        return (
            "Light travels through empty space at about " +
            "300,000 kilometres per second. 💡"
        );

    }


    // WATER

    if (
        hasAny(text, [
            "what is water",
            "water formula",
            "chemical formula of water"
        ])
    ) {

        return (
            "Water is a compound made from hydrogen and oxygen. 💧 " +
            "Its chemical formula is H₂O."
        );

    }


    // OXYGEN

    if (
        hasAny(text, [
            "what is oxygen",
            "oxygen"
        ])
        &&
        !text.includes("oxygen level")
    ) {

        return (
            "Oxygen is a chemical element with the symbol O. " +
            "It is essential for human respiration and many " +
            "other biological processes."
        );

    }


    // CARBON DIOXIDE

    if (
        hasAny(text, [
            "what is carbon dioxide",
            "co2",
            "carbon dioxide"
        ])
    ) {

        return (
            "Carbon dioxide, or CO₂, is a gas made from carbon " +
            "and oxygen. Plants use it during photosynthesis."
        );

    }


    // PHOTOSYNTHESIS

    if (
        hasAny(text, [
            "what is photosynthesis",
            "explain photosynthesis"
        ])
    ) {

        return (
            "Photosynthesis is the process by which green plants " +
            "use light energy, water and carbon dioxide to make " +
            "food and release oxygen. 🌱"
        );

    }


    // CELL

    if (
        hasAny(text, [
            "what is a cell",
            "what is cell",
            "cell in biology"
        ])
    ) {

        return (
            "A cell is the basic structural and functional unit " +
            "of living organisms. 🔬"
        );

    }


    // DNA

    if (
        hasAny(text, [
            "what is dna",
            "dna"
        ])
    ) {

        return (
            "DNA is a molecule that stores genetic information " +
            "in living organisms. 🧬"
        );

    }


    // HUMAN BODY

    if (
        hasAny(text, [
            "how many bones",
            "bones in human body"
        ])
    ) {

        return (
            "A typical adult human skeleton has 206 bones. 🦴"
        );

    }


    // HEART

    if (
        hasAny(text, [
            "what does the heart do",
            "function of heart",
            "what is heart"
        ])
    ) {

        return (
            "The heart is a muscular organ that pumps blood " +
            "around the body. ❤️"
        );

    }


    // BRAIN

    if (
        hasAny(text, [
            "what does the brain do",
            "function of brain",
            "what is brain"
        ])
    ) {

        return (
            "The brain is the main control organ of the nervous " +
            "system. It helps control movement, senses, thinking, " +
            "memory and many automatic body functions. 🧠"
        );

    }


    // ==================================================
    // PHYSICS
    // ==================================================


    if (
        hasAny(text, [
            "what is force",
            "define force"
        ])
    ) {

        return (
            "Force is a push or pull that can change an object's " +
            "motion or shape."
        );

    }


    if (
        hasAny(text, [
            "what is energy",
            "define energy"
        ])
    ) {

        return (
            "Energy is the ability to do work or cause change. ⚡"
        );

    }


    if (
        hasAny(text, [
            "what is friction",
            "friction"
        ])
    ) {

        return (
            "Friction is a force that opposes relative motion " +
            "between surfaces in contact."
        );

    }


    if (
        hasAny(text, [
            "what is pressure",
            "define pressure"
        ])
    ) {

        return (
            "Pressure describes how much force acts over a given " +
            "area. In simple terms, pressure = force ÷ area."
        );

    }


    // ==================================================
    // CHEMISTRY
    // ==================================================


    if (
        hasAny(text, [
            "what is an atom",
            "define atom"
        ])
    ) {

        return (
            "An atom is the basic unit of an element. It contains " +
            "a nucleus with protons and neutrons, surrounded by electrons."
        );

    }


    if (
        hasAny(text, [
            "what is an element",
            "define element"
        ])
    ) {

        return (
            "A chemical element is a pure substance whose atoms " +
            "have the same number of protons."
        );

    }


    if (
        hasAny(text, [
            "what is a compound",
            "define compound"
        ])
    ) {

        return (
            "A compound is a substance formed when atoms of two " +
            "or more different elements chemically combine."
        );

    }


    if (
        hasAny(text, [
            "what is a mixture",
            "define mixture"
        ])
    ) {

        return (
            "A mixture contains two or more substances that are " +
            "physically combined rather than chemically bonded."
        );

    }


    // ==================================================
    // MATHEMATICS
    // ==================================================


    if (
        hasAny(text, [
            "what is pi",
            "value of pi"
        ])
    ) {

        return (
            "π (pi) is the ratio of a circle's circumference " +
            "to its diameter. Its approximate value is 3.14159."
        );

    }


    if (
        hasAny(text, [
            "what is prime number",
            "define prime number"
        ])
    ) {

        return (
            "A prime number is a whole number greater than 1 " +
            "that has exactly two positive factors: 1 and itself."
        );

    }


    if (
        hasAny(text, [
            "what is fraction",
            "define fraction"
        ])
    ) {

        return (
            "A fraction represents a part of a whole and is " +
            "usually written using a numerator and denominator."
        );

    }


    if (
        hasAny(text, [
            "what is percentage",
            "define percentage"
        ])
    ) {

        return (
            "A percentage is a way of expressing a number as " +
            "a fraction of 100. The symbol is %."
        );

    }


    // ==================================================
    // TECHNOLOGY
    // ==================================================


    if (
        hasAny(text, [
            "what is ai",
            "what is artificial intelligence",
            "artificial intelligence"
        ])
    ) {

        return (
            "Artificial intelligence, or AI, is technology that " +
            "allows computers to perform tasks that normally " +
            "require human-like intelligence."
        );

    }


    if (
        hasAny(text, [
            "what is internet",
            "how does internet work"
        ])
    ) {

        return (
            "The Internet is a global network of connected " +
            "computers and devices that communicate using " +
            "standard networking protocols."
        );

    }


    if (
        hasAny(text, [
            "what is website",
            "what is a website"
        ])
    ) {

        return (
            "A website is a collection of related web pages and " +
            "resources that can be accessed through the Internet."
        );

    }


    if (
        hasAny(text, [
            "what is html",
            "html"
        ])
    ) {

        return (
            "HTML stands for HyperText Markup Language. It is " +
            "used to structure content on web pages."
        );

    }


    if (
        hasAny(text, [
            "what is css",
            "css"
        ])
    ) {

        return (
            "CSS stands for Cascading Style Sheets. It controls " +
            "the appearance and layout of web pages."
        );

    }


    if (
        hasAny(text, [
            "what is javascript",
            "javascript"
        ])
    ) {

        return (
            "JavaScript is a programming language commonly used " +
            "to make websites interactive and dynamic."
        );

    }


    // ==================================================
    // WORLD
    // ==================================================


    if (
        hasAny(text, [
            "capital of india",
            "capital city of india"
        ])
    ) {

        return "The capital of India is New Delhi. 🇮🇳";

    }


    if (
        hasAny(text, [
            "largest ocean",
            "biggest ocean"
        ])
    ) {

        return (
            "The Pacific Ocean is the largest ocean on Earth. 🌊"
        );

    }


    if (
        hasAny(text, [
            "largest continent",
            "biggest continent"
        ])
    ) {

        return (
            "Asia is the largest continent by both area and population."
        );

    }


    // ==================================================
    // FUN
    // ==================================================


    if (
        hasAny(text, [
            "tell me a fact",
            "random fact",
            "fun fact"
        ])
    ) {

        return randomAnswer([
            "Octopuses have three hearts. 🐙",
            "A day on Venus is longer than a Venusian year. 🪐",
            "Honey can remain edible for a very long time when stored properly. 🍯",
            "Lightning can heat the surrounding air to extremely high temperatures. ⚡"
        ]);

    }


    if (
        hasAny(text, [
            "tell me a joke",
            "joke"
        ])
    ) {

        return randomAnswer([
            "Why did the computer go to the doctor? Because it had a virus! 😂",
            "Why was the math book sad? Because it had too many problems! 😄",
            "What do computers eat? Microchips! 🤖"
        ]);

    }


    // ==================================================
    // UNKNOWN
    // ==================================================

    return (
        "I understand what you're asking, but I don't have " +
        "that knowledge stored yet. 🧠\n\n" +
        "Don't worry — Project Brilliant's knowledge engine " +
        "will keep expanding toward 1000+ questions."
    );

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
            ${escapeHTML(text)}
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

// ======================================================
// PROJECT BRILLIANT
// PART 9 — STABLE INTERACTIVE AI
// ======================================================

// ------------------------------
// GET HTML ELEMENTS
// ------------------------------

const input = document.getElementById("userInput");
const sendButton = document.getElementById("sendButton");
const chatBox = document.getElementById("chatBox");

const questionMode = document.getElementById("questionMode");
const repeatMode = document.getElementById("repeatMode");

const micButton = document.getElementById("micButton");
const statusText = document.getElementById("status");


// ------------------------------
// CHECK ELEMENTS
// ------------------------------

if (!input || !sendButton || !chatBox) {
    console.error("Project Brilliant: Required HTML elements are missing.");
}


// ------------------------------
// VARIABLES
// ------------------------------

let currentMode = "question";
let lastTopic = "";
let conversationMemory = [];


// ======================================================
// MODE SYSTEM
// ======================================================

if (questionMode) {

    questionMode.addEventListener("click", function () {

        currentMode = "question";

        questionMode.classList.add("active");

        if (repeatMode) {
            repeatMode.classList.remove("active");
        }

        setStatus("Question Mode");

    });

}


if (repeatMode) {

    repeatMode.addEventListener("click", function () {

        currentMode = "repeat";

        repeatMode.classList.add("active");

        if (questionMode) {
            questionMode.classList.remove("active");
        }

        setStatus("Repeat Mode");

    });

}


// ======================================================
// SEND MESSAGE
// ======================================================

function sendMessage() {

    if (!input) return;

    const text = input.value.trim();

    if (text === "") return;

    addUserMessage(text);

    input.value = "";

    conversationMemory.push({
        user: text
    });

    if (conversationMemory.length > 20) {
        conversationMemory.shift();
    }

    setStatus("Brilliant is thinking...");

    setTimeout(function () {

        let answer;

        if (currentMode === "repeat") {

            answer = text;

        } else {

            answer = brilliantAnswer(text);

        }

        addAIMessage(answer);

        conversationMemory.push({
            ai: answer
        });

        setStatus("Brilliant is ready");

        speak(answer);

    }, 300);

}


// ======================================================
// SEND BUTTON
// ======================================================

if (sendButton) {

    sendButton.addEventListener("click", sendMessage);

}


// ======================================================
// ENTER KEY
// ======================================================

if (input) {

    input.addEventListener("keydown", function (event) {

        if (event.key === "Enter") {

            event.preventDefault();

            sendMessage();

        }

    });

}


// ======================================================
// STATUS
// ======================================================

function setStatus(text) {

    if (statusText) {
        statusText.textContent = text;
    }

}


// ======================================================
// CLEAN TEXT
// ======================================================

function cleanText(text) {

    return text
        .toLowerCase()
        .replace(/[?!.,;:'"]/g, "")
        .replace(/\s+/g, " ")
        .trim();

}


// ======================================================
// KEYWORD CHECK
// ======================================================

function containsAny(text, words) {

    for (const word of words) {

        if (text.includes(word)) {
            return true;
        }

    }

    return false;

}


// ======================================================
// RANDOM ANSWER
// ======================================================

function randomAnswer(list) {

    return list[
        Math.floor(Math.random() * list.length)
    ];

}


// ======================================================
// KNOWLEDGE DATABASE
// ======================================================

const knowledge = [

    // ------------------------------
    // SCIENCE
    // ------------------------------

    {
        topic: "gravity",
        words: ["gravity", "what is gravity"],
        answer:
            "Gravity is the force of attraction between objects with mass. Earth's gravity pulls objects toward the ground."
    },

    {
        topic: "force",
        words: ["force", "what is force"],
        answer:
            "A force is a push or pull that can change an object's motion or shape."
    },

    {
        topic: "energy",
        words: ["energy", "what is energy"],
        answer:
            "Energy is the ability to cause change or do work. It can exist in forms such as kinetic, potential, thermal and chemical energy."
    },

    {
        topic: "light",
        words: ["light", "what is light"],
        answer:
            "Light is electromagnetic radiation. In a vacuum, light travels at about 300,000 kilometres per second."
    },

    {
        topic: "sound",
        words: ["sound", "what is sound"],
        answer:
            "Sound is a mechanical wave produced by vibrations. It needs a medium such as air, water or a solid to travel."
    },

    {
        topic: "friction",
        words: ["friction", "what is friction"],
        answer:
            "Friction is a force that opposes relative motion between surfaces that are touching."
    },

    {
        topic: "speed",
        words: ["speed", "what is speed"],
        answer:
            "Speed tells us how quickly an object covers distance. Speed equals distance divided by time."
    },

    {
        topic: "mass",
        words: ["mass", "what is mass"],
        answer:
            "Mass is a measure of the amount of matter in an object."
    },

    {
        topic: "weight",
        words: ["weight", "what is weight"],
        answer:
            "Weight is the force with which gravity acts on an object's mass."
    },


    // ------------------------------
    // SPACE
    // ------------------------------

    {
        topic: "sun",
        words: ["sun", "what is the sun"],
        answer:
            "The Sun is the star at the center of our Solar System. It provides most of the energy that supports life on Earth."
    },

    {
        topic: "moon",
        words: ["moon", "what is the moon"],
        answer:
            "The Moon is Earth's natural satellite. It orbits Earth and reflects sunlight."
    },

    {
        topic: "earth",
        words: ["earth", "what is earth", "planet earth"],
        answer:
            "Earth is the third planet from the Sun and is currently the only known planet to support life."
    },

    {
        topic: "mars",
        words: ["mars", "red planet"],
        answer:
            "Mars is the fourth planet from the Sun and is often called the Red Planet."
    },

    {
        topic: "jupiter",
        words: ["jupiter", "largest planet", "biggest planet"],
        answer:
            "Jupiter is the largest planet in our Solar System and is a gas giant."
    },

    {
        topic: "saturn",
        words: ["saturn", "rings of saturn"],
        answer:
            "Saturn is a gas giant famous for its extensive ring system."
    },

    {
        topic: "solar system",
        words: ["solar system", "how many planets"],
        answer:
            "Our Solar System has eight recognized planets: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus and Neptune."
    },

    {
        topic: "black hole",
        words: ["black hole", "black holes"],
        answer:
            "A black hole is a region of space where gravity is extremely strong. Beyond its event horizon, light cannot escape."
    },


    // ------------------------------
    // BIOLOGY
    // ------------------------------

    {
        topic: "cell",
        words: ["cell", "what is a cell", "basic unit of life"],
        answer:
            "A cell is the basic structural and functional unit of living organisms."
    },

    {
        topic: "dna",
        words: ["dna", "genetic material"],
        answer:
            "DNA is a molecule that stores genetic information in living organisms."
    },

    {
        topic: "photosynthesis",
        words: ["photosynthesis", "plants make food"],
        answer:
            "Photosynthesis is the process by which green plants use light energy, water and carbon dioxide to make food and release oxygen."
    },

    {
        topic: "heart",
        words: ["heart", "function of heart"],
        answer:
            "The heart is a muscular organ that pumps blood throughout the body."
    },

    {
        topic: "brain",
        words: ["brain", "function of brain"],
        answer:
            "The brain is the main control center of the nervous system. It is involved in thinking, memory, movement and many body functions."
    },

    {
        topic: "lungs",
        words: ["lungs", "function of lungs"],
        answer:
            "The lungs exchange oxygen and carbon dioxide between the air and blood."
    },

    {
        topic: "blood",
        words: ["blood", "what is blood"],
        answer:
            "Blood transports oxygen, nutrients, hormones and waste products around the body."
    },


    // ------------------------------
    // CHEMISTRY
    // ------------------------------

    {
        topic: "atom",
        words: ["atom", "what is an atom"],
        answer:
            "An atom is the basic unit of a chemical element. It contains a nucleus and electrons."
    },

    {
        topic: "element",
        words: ["chemical element", "what is an element"],
        answer:
            "A chemical element is a pure substance whose atoms have the same number of protons."
    },

    {
        topic: "compound",
        words: ["compound", "chemical compound"],
        answer:
            "A compound is a substance formed when atoms of two or more different elements chemically combine."
    },

    {
        topic: "mixture",
        words: ["mixture", "what is a mixture"],
        answer:
            "A mixture contains two or more substances that are physically combined rather than chemically bonded."
    },

    {
        topic: "water",
        words: ["water", "h2o", "formula of water"],
        answer:
            "Water is a compound made from hydrogen and oxygen. Its chemical formula is H₂O."
    },

    {
        topic: "oxygen",
        words: ["oxygen", "what is oxygen"],
        answer:
            "Oxygen is a chemical element represented by O. It is important for respiration and many chemical reactions."
    },


    // ------------------------------
    // MATHEMATICS
    // ------------------------------

    {
        topic: "pi",
        words: ["pi", "value of pi"],
        answer:
            "Pi, written as π, is the ratio of a circle's circumference to its diameter. Its approximate value is 3.14159."
    },

    {
        topic: "prime number",
        words: ["prime number", "what is a prime number"],
        answer:
            "A prime number is a whole number greater than 1 with exactly two positive factors: 1 and itself."
    },

    {
        topic: "fraction",
        words: ["fraction", "what is a fraction"],
        answer:
            "A fraction represents a part of a whole and normally has a numerator and denominator."
    },

    {
        topic: "percentage",
        words: ["percentage", "percent", "what is percentage"],
        answer:
            "A percentage expresses a number as a fraction of 100."
    },

    {
        topic: "algebra",
        words: ["algebra", "what is algebra"],
        answer:
            "Algebra uses symbols and variables to represent numbers and relationships."
    },

    {
        topic: "triangle",
        words: ["triangle", "what is a triangle"],
        answer:
            "A triangle is a polygon with three sides and three angles."
    },


    // ------------------------------
    // TECHNOLOGY
    // ------------------------------

    {
        topic: "ai",
        words: ["ai", "artificial intelligence", "what is ai"],
        answer:
            "Artificial intelligence, or AI, is technology designed to perform tasks involving abilities such as recognizing patterns, processing language and making decisions."
    },

    {
        topic: "computer",
        words: ["computer", "what is a computer"],
        answer:
            "A computer is an electronic machine that processes data according to instructions."
    },

    {
        topic: "internet",
        words: ["internet", "what is internet"],
        answer:
            "The Internet is a worldwide network of connected computer networks and devices."
    },

    {
        topic: "website",
        words: ["website", "what is a website"],
        answer:
            "A website is a collection of related web pages and resources that can be accessed through the Internet."
    },

    {
        topic: "html",
        words: ["html", "what is html"],
        answer:
            "HTML stands for HyperText Markup Language and is used to structure content on web pages."
    },

    {
        topic: "css",
        words: ["css", "what is css"],
        answer:
            "CSS stands for Cascading Style Sheets and controls the appearance and layout of web pages."
    },

    {
        topic: "javascript",
        words: ["javascript", "what is javascript", "js"],
        answer:
            "JavaScript is a programming language commonly used to make websites interactive."
    },


    // ------------------------------
    // GENERAL KNOWLEDGE
    // ------------------------------

    {
        topic: "india",
        words: ["india", "what is india"],
        answer:
            "India is a country in South Asia and one of the world's most populous countries."
    },

    {
        topic: "capital of india",
        words: ["capital of india", "india capital"],
        answer:
            "The capital of India is New Delhi."
    },

    {
        topic: "continents",
        words: ["continents", "how many continents"],
        answer:
            "The commonly taught model has seven continents: Asia, Africa, North America, South America, Antarctica, Europe and Australia."
    },

    {
        topic: "oceans",
        words: ["oceans", "how many oceans"],
        answer:
            "The commonly recognized five oceans are the Pacific, Atlantic, Indian, Southern and Arctic Oceans."
    },

    {
        topic: "rainbow",
        words: ["rainbow", "how rainbow forms"],
        answer:
            "A rainbow forms when sunlight is refracted, reflected and dispersed by water droplets."
    },

    {
        topic: "sky",
        words: ["why sky blue", "why is the sky blue", "blue sky"],
        answer:
            "The sky usually appears blue because Earth's atmosphere scatters shorter blue wavelengths of sunlight more strongly than longer wavelengths."
    }

];


// ======================================================
// HUMAN CONVERSATION
// ======================================================

const conversationPatterns = [

    {
        words: ["hello", "hi", "hey", "hii"],
        answers: [
            "Hey! What's on your mind?",
            "Hello! What would you like to talk about?",
            "Hi! I'm ready to chat."
        ]
    },

    {
        words: ["how are you", "how r u", "how are u"],
        answers: [
            "I'm doing great! What are you thinking about?",
            "I'm doing well and ready to help!",
            "I'm ready for our next conversation."
        ]
    },

    {
        words: ["im bored", "i am bored", "im so bored", "i am so bored"],
        answers: [
            "Boredom detected! Want a riddle, quiz, fact or challenge?",
            "Let's fix that! Pick a topic and I'll make it interesting.",
            "How about a brain challenge?"
        ]
    },

    {
        words: ["im happy", "i am happy", "feeling happy"],
        answers: [
            "That's great! What's making you happy?",
            "Awesome! Tell me about it.",
            "Nice! I want to hear what happened."
        ]
    },

    {
        words: ["im excited", "i am excited", "so excited"],
        answers: [
            "Awesome! What are you excited about?",
            "Nice! Tell me what's happening.",
            "I can feel the excitement! What's going on?"
        ]
    },

    {
        words: ["im tired", "i am tired", "feeling tired"],
        answers: [
            "Sounds like you've had a long day. What made you tired?",
            "Maybe a short break would help. Want to chat?",
            "Sounds tiring. Tell me about your day."
        ]
    },

    {
        words: ["im confused", "i am confused", "i dont understand", "i don't understand"],
        answers: [
            "No problem. Tell me which part is confusing.",
            "Let's break it down step by step.",
            "That's okay. Give me the question and I'll explain it simply."
        ]
    },

    {
        words: ["im sad", "i am sad", "feeling sad", "bad day"],
        answers: [
            "I'm sorry you're having a rough day. Want to talk about it?",
            "That doesn't sound like a great day. I'm here to listen.",
            "If you want, tell me what happened."
        ]
    },

    {
        words: ["im angry", "i am angry", "im mad", "i am mad"],
        answers: [
            "Sounds like something really annoyed you. What happened?",
            "I hear you. Want to tell me what made you angry?",
            "Take a moment. You can tell me what happened."
        ]
    },

    {
        words: ["thank you", "thanks", "thank u"],
        answers: [
            "You're welcome!",
            "Anytime!",
            "Glad I could help!"
        ]
    },

    {
        words: ["cool", "thats cool", "that's cool", "awesome"],
        answers: [
            "Glad you think so!",
            "Right? Pretty interesting!",
            "Absolutely!"
        ]
    },

    {
        words: ["thats interesting", "that's interesting", "interesting"],
        answers: [
            "Glad you found it interesting!",
            "There's actually more to it.",
            "Exactly! Want to explore it further?"
        ]
    },

    {
        words: ["really", "seriously", "no way", "wow"],
        answers: [
            "Yep! Pretty interesting, right?",
            "I know! There's a lot to discover.",
            "Surprising, isn't it?"
        ]
    },

    {
        words: ["lol", "lmao", "haha", "hahaha"],
        answers: [
            "Haha!",
            "Glad you're enjoying it!",
            "That made me smile."
        ]
    },

    {
        words: ["i dont know", "i don't know", "idk", "not sure"],
        answers: [
            "That's okay. We can figure it out together.",
            "No problem. Let's start with the basics.",
            "That's completely fine."
        ]
    },

    {
        words: ["okay", "ok", "alright", "got it"],
        answers: [
            "Great!",
            "Perfect!",
            "Awesome. What's next?"
        ]
    },

    {
        words: ["talk to me", "lets talk", "let's talk", "can we talk"],
        answers: [
            "Absolutely. Pick any topic!",
            "Sure! What's on your mind?",
            "Of course. Let's talk!"
        ]
    },

    {
        words: ["tell me something interesting", "tell me a fact", "random fact"],
        answers: [
            "Fun fact: a day on Venus is longer than its year.",
            "Fun fact: octopuses have three hearts.",
            "Fun fact: lightning can heat the surrounding air to extremely high temperatures."
        ]
    }

];


// ======================================================
// FIND CONVERSATION RESPONSE
// ======================================================

function findConversation(text) {

    for (const pattern of conversationPatterns) {

        for (const word of pattern.words) {

            if (text.includes(word)) {

                return randomAnswer(pattern.answers);

            }

        }

    }

    return null;

}


// ======================================================
// FIND KNOWLEDGE ANSWER
// ======================================================

function findKnowledge(text) {

    let best = null;
    let bestScore = 0;

    for (const item of knowledge) {

        let score = 0;

        for (const word of item.words) {

            if (text.includes(word)) {

                score += word.length;

            }

        }

        if (score > bestScore) {

            bestScore = score;
            best = item;

        }

    }

    if (best) {

        lastTopic = best.topic;

        return best.answer;

    }

    return null;

}


// ======================================================
// CONTEXT ANSWERS
// ======================================================

function contextAnswer(text) {

    if (
        text === "why" ||
        text === "but why" ||
        text === "why is that"
    ) {

        if (lastTopic === "gravity") {

            return "Because Earth has mass, it produces gravity, which attracts objects toward its center.";

        }

        if (lastTopic === "sky") {

            return "Because Earth's atmosphere scatters blue light from sunlight more strongly than many other visible wavelengths.";

        }

        if (lastTopic === "photosynthesis") {

            return "Because photosynthesis allows plants to convert light energy into chemical energy stored in food.";

        }

        return "Good question. Tell me which part you mean and I'll explain the reason.";

    }


    if (
        text === "how" ||
        text === "how does that work" ||
        text === "how so"
    ) {

        if (lastTopic === "gravity") {

            return "Gravity is the attractive interaction between masses. Earth's mass creates a gravitational field around it.";

        }

        if (lastTopic === "rainbow") {

            return "Sunlight enters water droplets, bends, reflects inside them and separates into different wavelengths.";

        }

        return "I can explain how it works. Tell me which part you'd like to understand.";

    }


    if (
        text.includes("tell me more") ||
        text.includes("explain more") ||
        text.includes("more about it")
    ) {

        if (lastTopic) {

            return "Sure! We were talking about " +
                formatTopic(lastTopic) +
                ". Ask me what you'd like to know next.";

        }

        return "Sure! Tell me which topic you'd like me to explain.";

    }

    return null;

}


// ======================================================
// MAIN AI
// ======================================================

function brilliantAnswer(message) {

    const text = cleanText(message);


    // ------------------------------
    // NAME
    // ------------------------------

    if (
        containsAny(text, [
            "your name",
            "who are you",
            "what is your name",
            "what are you called"
        ])
    ) {

        return "I'm Brilliant — the AI inside Project Brilliant.";

    }


    // ------------------------------
    // PROJECT
    // ------------------------------

    if (
        text.includes("project brilliant")
    ) {

        return "Project Brilliant is an interactive AI project designed to answer questions, understand conversation, repeat messages and grow into a larger knowledge system.";

    }


    // ------------------------------
    // CAPABILITIES
    // ------------------------------

    if (
        containsAny(text, [
            "what can you do",
            "what do you do",
            "how can you help",
            "your features"
        ])
    ) {

        return "I can answer questions, chat with you, remember the recent topic, handle follow-up questions, use Repeat Mode and use voice features when supported.";

    }


    // ------------------------------
    // GOODBYE
    // ------------------------------

    if (
        text === "bye" ||
        text === "goodbye" ||
        text.includes("see you")
    ) {

        return "Bye! Come back whenever you want to talk.";

    }


    // ------------------------------
    // FOLLOW-UP CONTEXT
    // ------------------------------

    const context = contextAnswer(text);

    if (context) {
        return context;
    }


    // ------------------------------
    // HUMAN CONVERSATION
    // ------------------------------

    const humanResponse = findConversation(text);

    if (humanResponse) {
        return humanResponse;
    }


    // ------------------------------
    // KNOWLEDGE
    // ------------------------------

    const knowledgeAnswer = findKnowledge(text);

    if (knowledgeAnswer) {
        return knowledgeAnswer;
    }


    // ------------------------------
    // UNKNOWN
    // ------------------------------

    return "I'm not completely sure about that yet. Try asking the question in another way, or give me a little more context.";

}


// ======================================================
// FORMAT TOPIC
// ======================================================

function formatTopic(topic) {

    return topic
        .replace(/_/g, " ")
        .replace(/\b\w/g, function(letter) {
            return letter.toUpperCase();
        });

}


// ======================================================
// SHOW USER MESSAGE
// ======================================================

function addUserMessage(text) {

    const message =
        document.createElement("div");

    message.className =
        "message user-message";

    message.innerHTML =
        '<div class="bubble">' +
        escapeHTML(text) +
        '</div>';

    chatBox.appendChild(message);

    scrollChat();

}


// ======================================================
// SHOW AI MESSAGE
// ======================================================

function addAIMessage(text) {

    const message =
        document.createElement("div");

    message.className =
        "message ai-message";

    // No robot emoji here.

    message.innerHTML =
        '<div class="avatar"></div>' +
        '<div class="bubble">' +
        escapeHTML(text).replace(/\n/g, "<br>") +
        '</div>';

    chatBox.appendChild(message);

    scrollChat();

}


// ======================================================
// SCROLL
// ======================================================

function scrollChat() {

    chatBox.scrollTop =
        chatBox.scrollHeight;

}


// ======================================================
// TEXT TO SPEECH
// ======================================================

function speak(text) {

    if (!("speechSynthesis" in window)) {
        return;
    }

    window.speechSynthesis.cancel();

    const speech =
        new SpeechSynthesisUtterance(text);

    speech.rate = 1;
    speech.pitch = 1;

    window.speechSynthesis.speak(speech);

}


// ======================================================
// VOICE INPUT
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


if (recognition && micButton) {

    recognition.lang = "en-IN";

    recognition.continuous = false;

    recognition.interimResults = false;


    recognition.onstart = function() {

        setStatus("Listening...");

    };


    recognition.onresult = function(event) {

        input.value =
            event.results[0][0].transcript;

        setStatus("Got it! Press send.");

    };


    recognition.onerror = function() {

        setStatus("Couldn't hear that.");

    };


    recognition.onend = function() {

        if (
            statusText &&
            statusText.textContent === "Listening..."
        ) {

            setStatus("Brilliant is ready");

        }

    };


    micButton.addEventListener(
        "click",
        function() {

            recognition.start();

        }
    );

}


// ======================================================
// HTML SECURITY
// ======================================================

function escapeHTML(text) {

    const div =
        document.createElement("div");

    div.textContent = text;

    return div.innerHTML;

}


// ======================================================
// STARTUP
// ======================================================

setStatus("Question Mode");

console.log(
    "Project Brilliant Part 9 loaded successfully."
);

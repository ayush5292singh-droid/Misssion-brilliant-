// ======================================================
// PROJECT BRILLIANT
// PART 6 — SMART HUMAN CONVERSATION ENGINE
// ROBOT EMOJI REMOVED
// ======================================================

const input = document.getElementById("userInput");
const sendButton = document.getElementById("sendButton");
const chatBox = document.getElementById("chatBox");

const questionMode = document.getElementById("questionMode");
const repeatMode = document.getElementById("repeatMode");

const micButton = document.getElementById("micButton");
const statusText = document.getElementById("status");

let currentMode = "question";
let conversation = [];
let lastUserMessage = "";
let lastAIMessage = "";
let lastTopic = "";
let pendingQuestion = null;
let responseHistory = [];

const MAX_MEMORY = 12;


// ======================================================
// MODE SWITCHING
// ======================================================

questionMode.addEventListener("click", function () {

    currentMode = "question";

    questionMode.classList.add("active");
    repeatMode.classList.remove("active");

    statusText.textContent = "Question Mode";

});


repeatMode.addEventListener("click", function () {

    currentMode = "repeat";

    repeatMode.classList.add("active");
    questionMode.classList.remove("active");

    statusText.textContent = "Repeat Mode";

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

    lastUserMessage = text;

    conversation.push({
        role: "user",
        message: text
    });

    trimMemory();

    statusText.textContent = "Brilliant is thinking...";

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

        lastAIMessage = answer;

        trimMemory();

        rememberResponse(answer);

        statusText.textContent = "Brilliant is ready...";

        speak(answer);

    }, 400);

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
// KEYWORD HELPER
// ======================================================

function hasAny(text, words) {

    return words.some(function (word) {

        return text.includes(word);

    });

}


// ======================================================
// MEMORY
// ======================================================

function trimMemory() {

    if (conversation.length > MAX_MEMORY) {

        conversation =
            conversation.slice(
                conversation.length - MAX_MEMORY
            );

    }

}


// ======================================================
// RESPONSE MEMORY
// ======================================================

function rememberResponse(answer) {

    responseHistory.push(answer);

    if (responseHistory.length > 10) {

        responseHistory.shift();

    }

}


// ======================================================
// RANDOM RESPONSE
// ======================================================

function randomAnswer(answers) {

    const unused =
        answers.filter(function (answer) {

            return !responseHistory.includes(answer);

        });

    const pool =
        unused.length > 0
            ? unused
            : answers;

    const index =
        Math.floor(
            Math.random() * pool.length
        );

    return pool[index];

}


// ======================================================
// KNOWLEDGE DATABASE
// ======================================================

const knowledge = [

    {
        topic: "sun",

        keywords: [
            "sun",
            "what is the sun",
            "tell me about the sun"
        ],

        answer:
            "The Sun is the star at the center of our solar system. It provides energy that makes life on Earth possible."
    },

    {
        topic: "moon",

        keywords: [
            "moon",
            "what is the moon",
            "tell me about the moon"
        ],

        answer:
            "The Moon is Earth's natural satellite. It orbits Earth and reflects sunlight."
    },

    {
        topic: "earth",

        keywords: [
            "earth",
            "planet earth",
            "our planet",
            "what is earth"
        ],

        answer:
            "Earth is the third planet from the Sun. It has liquid water and is currently the only known planet with life."
    },

    {
        topic: "mars",

        keywords: [
            "mars",
            "red planet",
            "planet mars"
        ],

        answer:
            "Mars is the fourth planet from the Sun. It is often called the Red Planet because of its reddish appearance."
    },

    {
        topic: "jupiter",

        keywords: [
            "jupiter",
            "largest planet",
            "biggest planet"
        ],

        answer:
            "Jupiter is the largest planet in our solar system. It is a gas giant."
    },

    {
        topic: "saturn",

        keywords: [
            "saturn",
            "rings of saturn",
            "planet with rings"
        ],

        answer:
            "Saturn is a gas giant famous for its extensive ring system."
    },

    {
        topic: "solar_system",

        keywords: [
            "solar system",
            "how many planets",
            "planets in solar system"
        ],

        answer:
            "Our solar system has eight recognized planets: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus and Neptune."
    },

    {
        topic: "black_hole",

        keywords: [
            "black hole",
            "black holes"
        ],

        answer:
            "A black hole is a region of space where gravity is extremely strong. Beyond its event horizon, even light cannot escape."
    },

    {
        topic: "galaxy",

        keywords: [
            "galaxy",
            "what is a galaxy"
        ],

        answer:
            "A galaxy is a huge system containing stars, gas, dust and other matter held together by gravity."
    },

    {
        topic: "milky_way",

        keywords: [
            "milky way",
            "our galaxy"
        ],

        answer:
            "The Milky Way is the galaxy containing our Solar System."
    },


    // ==================================================
    // PHYSICS
    // ==================================================

    {
        topic: "gravity",

        keywords: [
            "gravity",
            "why things fall",
            "why do things fall",
            "things fall down"
        ],

        answer:
            "Gravity is an attractive force between objects with mass. Earth's gravity pulls objects toward the ground."
    },

    {
        topic: "force",

        keywords: [
            "force",
            "what is force",
            "push or pull"
        ],

        answer:
            "A force is a push or pull that can change an object's motion or shape."
    },

    {
        topic: "energy",

        keywords: [
            "energy",
            "what is energy"
        ],

        answer:
            "Energy is the ability to cause change or do work. It can appear in forms such as kinetic, potential, thermal and chemical energy."
    },

    {
        topic: "friction",

        keywords: [
            "friction",
            "what is friction"
        ],

        answer:
            "Friction is a force that opposes relative motion between surfaces in contact."
    },

    {
        topic: "speed",

        keywords: [
            "speed",
            "what is speed"
        ],

        answer:
            "Speed tells us how quickly an object covers distance. Speed equals distance divided by time."
    },

    {
        topic: "velocity",

        keywords: [
            "velocity",
            "what is velocity"
        ],

        answer:
            "Velocity describes an object's speed together with its direction."
    },

    {
        topic: "mass",

        keywords: [
            "mass",
            "what is mass"
        ],

        answer:
            "Mass measures the amount of matter in an object."
    },

    {
        topic: "weight",

        keywords: [
            "weight",
            "what is weight"
        ],

        answer:
            "Weight is the force with which gravity acts on an object's mass."
    },

    {
        topic: "light",

        keywords: [
            "light",
            "what is light"
        ],

        answer:
            "Light is electromagnetic radiation that can travel through space. In a vacuum, it travels at about 300,000 km/s."
    },


    // ==================================================
    // CHEMISTRY
    // ==================================================

    {
        topic: "atom",

        keywords: [
            "atom",
            "what is an atom",
            "atoms"
        ],

        answer:
            "An atom is the basic unit of a chemical element. It contains a nucleus and electrons."
    },

    {
        topic: "element",

        keywords: [
            "chemical element",
            "what is an element",
            "define element"
        ],

        answer:
            "A chemical element is a pure substance whose atoms have the same number of protons."
    },

    {
        topic: "compound",

        keywords: [
            "compound",
            "chemical compound",
            "what is a compound"
        ],

        answer:
            "A compound is a substance formed when atoms of two or more different elements chemically combine."
    },

    {
        topic: "mixture",

        keywords: [
            "mixture",
            "what is a mixture"
        ],

        answer:
            "A mixture contains two or more substances that are physically combined rather than chemically bonded."
    },

    {
        topic: "water",

        keywords: [
            "water",
            "h2o",
            "formula of water",
            "water formula"
        ],

        answer:
            "Water is a compound made from hydrogen and oxygen. Its chemical formula is H₂O."
    },

    {
        topic: "oxygen",

        keywords: [
            "oxygen",
            "what is oxygen"
        ],

        answer:
            "Oxygen is a chemical element represented by O. It is important for respiration and many chemical reactions."
    },


    // ==================================================
    // BIOLOGY
    // ==================================================

    {
        topic: "cell",

        keywords: [
            "cell",
            "what is a cell",
            "basic unit of life"
        ],

        answer:
            "A cell is the basic structural and functional unit of living organisms."
    },

    {
        topic: "dna",

        keywords: [
            "dna",
            "genetic information",
            "genetic material"
        ],

        answer:
            "DNA is a molecule that stores genetic information in living organisms."
    },

    {
        topic: "photosynthesis",

        keywords: [
            "photosynthesis",
            "plants make food",
            "how plants make food"
        ],

        answer:
            "Photosynthesis is the process by which green plants use light energy, water and carbon dioxide to make food and release oxygen."
    },

    {
        topic: "heart",

        keywords: [
            "heart",
            "function of heart",
            "what does heart do"
        ],

        answer:
            "The heart is a muscular organ that pumps blood throughout the body."
    },

    {
        topic: "brain",

        keywords: [
            "brain",
            "function of brain",
            "what does brain do"
        ],

        answer:
            "The brain is the main control center of the nervous system. It helps with thinking, memory, movement and many body functions."
    },

    {
        topic: "lungs",

        keywords: [
            "lungs",
            "what do lungs do",
            "function of lungs"
        ],

        answer:
            "The lungs help exchange oxygen and carbon dioxide between the air and blood."
    },

    {
        topic: "bones",

        keywords: [
            "bones",
            "human bones",
            "how many bones"
        ],

        answer:
            "A typical adult human skeleton has 206 bones."
    },

    {
        topic: "blood",

        keywords: [
            "blood",
            "what is blood",
            "function of blood"
        ],

        answer:
            "Blood transports oxygen, nutrients, hormones and waste products around the body."
    },


    // ==================================================
    // MATHEMATICS
    // ==================================================

    {
        topic: "pi",

        keywords: [
            "pi",
            "value of pi",
            "what is pi"
        ],

        answer:
            "π, or pi, is the ratio of a circle's circumference to its diameter. Its approximate value is 3.14159."
    },

    {
        topic: "prime_number",

        keywords: [
            "prime number",
            "what is a prime number"
        ],

        answer:
            "A prime number is a whole number greater than 1 with exactly two positive factors: 1 and itself."
    },

    {
        topic: "fraction",

        keywords: [
            "fraction",
            "what is a fraction"
        ],

        answer:
            "A fraction represents a part of a whole and is normally written with a numerator and denominator."
    },

    {
        topic: "percentage",

        keywords: [
            "percentage",
            "percent",
            "what is percentage"
        ],

        answer:
            "A percentage expresses a number as a fraction of 100. The symbol is %."
    },

    {
        topic: "algebra",

        keywords: [
            "algebra",
            "what is algebra"
        ],

        answer:
            "Algebra uses symbols and variables to represent numbers and relationships."
    },

    {
        topic: "triangle",

        keywords: [
            "triangle",
            "what is a triangle"
        ],

        answer:
            "A triangle is a polygon with three sides and three angles."
    },


    // ==================================================
    // TECHNOLOGY
    // ==================================================

    {
        topic: "ai",

        keywords: [
            "ai",
            "artificial intelligence",
            "what is ai"
        ],

        answer:
            "Artificial intelligence, or AI, is technology designed to perform tasks that can involve abilities such as recognizing patterns, understanding language and making decisions."
    },

    {
        topic: "internet",

        keywords: [
            "internet",
            "what is internet"
        ],

        answer:
            "The Internet is a worldwide network of connected computers and devices that communicate using networking protocols."
    },

    {
        topic: "website",

        keywords: [
            "website",
            "what is a website"
        ],

        answer:
            "A website is a collection of related web pages and resources that can be accessed through the Internet."
    },

    {
        topic: "html",

        keywords: [
            "html",
            "what is html"
        ],

        answer:
            "HTML stands for HyperText Markup Language and is used to structure content on web pages."
    },

    {
        topic: "css",

        keywords: [
            "css",
            "what is css"
        ],

        answer:
            "CSS stands for Cascading Style Sheets and controls the appearance and layout of web pages."
    },

    {
        topic: "javascript",

        keywords: [
            "javascript",
            "what is javascript",
            "js"
        ],

        answer:
            "JavaScript is a programming language commonly used to make websites interactive."
    },

    {
        topic: "algorithm",

        keywords: [
            "algorithm",
            "what is algorithm"
        ],

        answer:
            "An algorithm is a step-by-step procedure for solving a problem or completing a task."
    }

];


// ======================================================
// HUMAN CONVERSATION
// ======================================================

const conversationPatterns = [

    {
        keywords: [
            "hello",
            "hi",
            "hey",
            "hii",
            "good morning",
            "good afternoon",
            "good evening"
        ],

        replies: [
            "Hey! What's on your mind?",
            "Hello! Ready to chat?",
            "Hi! What would you like to talk about?"
        ]
    },

    {
        keywords: [
            "how are you",
            "how r u",
            "how are u",
            "are you okay"
        ],

        replies: [
            "I'm doing great! Thanks for asking.",
            "I'm doing well! What should we talk about?",
            "I'm ready to help! What are you thinking about?"
        ]
    },

    {
        keywords: [
            "im bored",
            "i am bored",
            "so bored",
            "nothing to do"
        ],

        replies: [
            "Boredom detected! Want a brain teaser, fact, joke or challenge?",
            "Let's fix that! Give me a random topic and I'll make it interesting.",
            "How about a challenge? Ask me something difficult."
        ]
    },

    {
        keywords: [
            "im confused",
            "i am confused",
            "i dont understand",
            "i don't understand"
        ],

        replies: [
            "No problem. Tell me the exact part you're confused about.",
            "Let's break it down into smaller pieces. What part is confusing?",
            "That's okay! Give me the question and I'll explain it simply."
        ]
    },

    {
        keywords: [
            "im happy",
            "i am happy",
            "feeling happy"
        ],

        replies: [
            "That's great! What's making you happy?",
            "Awesome! Tell me what happened."
        ]
    },

    {
        keywords: [
            "im excited",
            "i am excited",
            "so excited"
        ],

        replies: [
            "That's awesome! What are you excited about?",
            "I can feel the excitement! Tell me about it."
        ]
    },

    {
        keywords: [
            "thank you",
            "thanks",
            "thank u"
        ],

        replies: [
            "You're welcome!",
            "Anytime!",
            "Glad I could help!"
        ]
    },

    {
        keywords: [
            "you are smart",
            "you're smart",
            "you are awesome",
            "you're awesome",
            "good job",
            "well done"
        ],

        replies: [
            "Thanks!",
            "I appreciate that!",
            "Haha, thank you!"
        ]
    },

    {
        keywords: [
            "lol",
            "lmao",
            "haha",
            "hahaha"
        ],

        replies: [
            "Glad you're enjoying it!",
            "Haha!",
            "Mission accomplished: laughter detected."
        ]
    }

];


// ======================================================
// SEARCH KNOWLEDGE
// ======================================================

function searchKnowledge(text) {

    let bestMatch = null;
    let bestScore = 0;

    for (const item of knowledge) {

        let score = 0;

        for (const keyword of item.keywords) {

            if (text.includes(keyword)) {

                score += keyword.length;

            }

        }

        if (score > bestScore) {

            bestScore = score;
            bestMatch = item;

        }

    }

    if (bestMatch) {

        lastTopic = bestMatch.topic;

        return bestMatch.answer;

    }

    return null;

}


// ======================================================
// SEARCH CONVERSATION
// ======================================================

function searchConversation(text) {

    for (const pattern of conversationPatterns) {

        for (const keyword of pattern.keywords) {

            if (text.includes(keyword)) {

                return randomAnswer(
                    pattern.replies
                );

            }

        }

    }

    return null;

}


// ======================================================
// CONTEXT ENGINE
// ======================================================

function contextAnswer(text) {

    // WHY?

    if (
        text === "why" ||
        text === "but why" ||
        text === "why is that"
    ) {

        if (lastTopic === "gravity") {

            return (
                "Because Earth has mass, it produces gravity. " +
                "That gravitational attraction pulls objects toward Earth."
            );

        }

        if (lastTopic === "photosynthesis") {

            return (
                "Plants need photosynthesis because it allows them " +
                "to produce sugars that provide usable food energy."
            );

        }

        if (lastTopic === "sun") {

            return (
                "The Sun shines because energy is produced by nuclear " +
                "fusion reactions in its core."
            );

        }

        if (lastTopic === "moon") {

            return (
                "We see the Moon because sunlight reflects from its surface."
            );

        }

        if (lastTopic === "earth") {

            return (
                "Earth can support life because it has conditions such " +
                "as liquid water and a suitable atmosphere."
            );

        }

        return (
            "Good question! Tell me which part you mean by 'why' " +
            "and I'll explain it."
        );

    }


    // HOW?

    if (
        text === "how" ||
        text === "how so" ||
        text === "how does that work"
    ) {

        if (lastTopic === "gravity") {

            return (
                "Gravity acts as an attraction between masses. Earth's " +
                "large mass creates a gravitational field around it."
            );

        }

        if (lastTopic === "photosynthesis") {

            return (
                "Plants use light energy to drive chemical reactions " +
                "that convert water and carbon dioxide into sugars, " +
                "while oxygen is released."
            );

        }

        if (lastTopic === "ai") {

            return (
                "AI systems can process data, identify patterns and " +
                "produce outputs based on the methods they were trained or programmed to use."
            );

        }

        return (
            "I can explain how it works. Tell me which part you'd " +
            "like to explore."
        );

    }


    // TELL ME MORE

    if (
        hasAny(text, [
            "tell me more",
            "explain more",
            "more about that",
            "more about it",
            "go deeper"
        ])
    ) {

        if (lastTopic) {

            return (
                "Sure! We were discussing " +
                formatTopic(lastTopic) +
                ". Ask me what part you want to explore next."
            );

        }

        return (
            "Sure! Tell me which topic you'd like to explore."
        );

    }


    // YES

    if (
        text === "yes" ||
        text === "yeah" ||
        text === "yep" ||
        text === "sure"
    ) {

        if (pendingQuestion) {

            const answer =
                pendingQuestion.yes;

            pendingQuestion = null;

            return answer;

        }

        return (
            "Great! What would you like to do next?"
        );

    }


    // NO

    if (
        text === "no" ||
        text === "nope" ||
        text === "nah"
    ) {

        if (pendingQuestion) {

            const answer =
                pendingQuestion.no;

            pendingQuestion = null;

            return answer;

        }

        return "No problem!";

    }


    return null;

}


// ======================================================
// MAIN AI
// ======================================================

function brilliantAnswer(message) {

    const text = normalize(message);

    // ==================================================
    // IDENTITY
    // ==================================================

    if (
        hasAny(text, [
            "your name",
            "who are you",
            "what are you called",
            "what is your name"
        ])
    ) {

        return (
            "I'm Brilliant — the AI inside Project Brilliant."
        );

    }


    // ==================================================
    // CREATOR / PROJECT
    // ==================================================

    if (
        hasAny(text, [
            "what is project brilliant",
            "project brilliant",
            "what is brilliant",
            "tell me about brilliant"
        ])
    ) {

        return (
            "Project Brilliant is an interactive AI project designed " +
            "to understand questions, continue conversations, repeat " +
            "messages and gradually grow into a much larger knowledge system."
        );

    }


    // ==================================================
    // CAPABILITIES
    // ==================================================

    if (
        hasAny(text, [
            "what can you do",
            "what do you do",
            "your features",
            "how can you help",
            "what are your abilities",
            "what are your functions"
        ])
    ) {

        return (
            "I can answer questions, understand simple follow-up questions, " +
            "remember recent conversation context, chat with you, repeat " +
            "your words, explain topics and use voice features when supported."
        );

    }


    // ==================================================
    // GREETING
    // ==================================================

    const conversationAnswer =
        searchConversation(text);

    if (conversationAnswer) {

        return conversationAnswer;

    }


    // ==================================================
    // CONTEXT QUESTIONS
    // ==================================================

    const context =
        contextAnswer(text);

    if (context) {

        return context;

    }


    // ==================================================
    // KNOWLEDGE QUESTIONS
    // ==================================================

    const knowledgeAnswer =
        searchKnowledge(text);

    if (knowledgeAnswer) {

        return knowledgeAnswer;

    }


    // ==================================================
    // SMART FOLLOW-UP
    // ==================================================

    if (
        hasAny(text, [
            "what about that",
            "what about it",
            "tell me more",
            "explain more",
            "go deeper",
            "more about it"
        ])
    ) {

        if (lastTopic) {

            return (
                "Sure. We were talking about " +
                formatTopic(lastTopic) +
                ". " +
                "Ask me what you want to know next."
            );

        }

    }


    // ==================================================
    // QUESTION DETECTION
    // ==================================================

    const isQuestion =
        text.startsWith("what ") ||
        text.startsWith("why ") ||
        text.startsWith("how ") ||
        text.startsWith("when ") ||
        text.startsWith("where ") ||
        text.startsWith("who ") ||
        text.startsWith("which ") ||
        text.startsWith("can ") ||
        text.startsWith("is ") ||
        text.startsWith("are ") ||
        text.startsWith("does ") ||
        text.startsWith("do ") ||
        text.startsWith("will ") ||
        text.startsWith("should ");


    if (isQuestion) {

        return (
            "That's a good question. I don't have a confident answer " +
            "for that topic in my current knowledge yet. " +
            "Try asking it another way, or give me more context."
        );

    }


    // ==================================================
    // GENERAL UNKNOWN MESSAGE
    // ==================================================

    return (
        "I'm not completely sure what you mean yet. " +
        "You can ask me a question, tell me something, or ask me " +
        "to explain a topic."
    );

}

    const text = normalize(message);


    // IDENTITY

    if (
        hasAny(text, [
            "your name",
            "who are you",
            "what are you called"
        ])
    ) {

        return (
            "I'm Brilliant — the AI inside Project Brilliant."
        );

    }


    // CAPABILITIES

    if (
        hasAny(text, [
            "what can you do",
            "what do you do",
            "your features",
            "how can you help"
        ])
    ) {

        return (
            "I can answer questions, remember recent conversation " +
            "context, chat with you, repeat your words, explain " +
            "school topics, use voice features when supported and " +
            "continue getting smarter as we add more knowledge."
        );

    }


    // GOODBYE

    if (
        text === "bye" ||
        text === "goodbye" ||
        text.includes("see you")
    ) {

        return (
            "Bye! Come back whenever you want to talk."
        );

    }


    // CONTEXT

    const context =
        contextAnswer(text);

    if (context) {

        return context;

    }


    // CONVERSATION

    const conversationAnswer =
        searchConversation(text);

    if (conversationAnswer) {

        return conversationAnswer;

    }


    // KNOWLEDGE

    const knowledgeAnswer =
        searchKnowledge(text);

    if (knowledgeAnswer) {

        return knowledgeAnswer;

    }


    // LAST TOPIC

    if (
        text.includes("what about it") ||
        text.includes("and it") ||
        text.includes("what about that")
    ) {

        if (lastTopic) {

            return (
                "You're referring to " +
                formatTopic(lastTopic) +
                ". Ask me what you'd like to know about it."
            );

        }

    }


    // UNKNOWN

    return (
        "Hmm, I don't have a confident answer for that yet.\n\n" +
        "Try asking it another way, or give me a little more context."
    );

}


// ======================================================
// FORMAT TOPIC
// ======================================================

function formatTopic(topic) {

    return topic
        .replace(/_/g, " ")
        .replace(/\b\w/g, function (letter) {
            return letter.toUpperCase();
        });

}


// ======================================================
// DISPLAY USER MESSAGE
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
// DISPLAY AI MESSAGE
// ======================================================

function addAIMessage(text) {

    const message =
        document.createElement("div");

    message.className =
        "message ai-message";

    message.innerHTML = `
        <div class="avatar"></div>

        <div class="bubble">
            ${escapeHTML(text).replace(/\n/g, "<br>")}
        </div>
    `;

    chatBox.appendChild(message);

    scrollChat();

}


// ======================================================
// SCROLL CHAT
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
            "Listening...";

    };


    recognition.onresult = function (event) {

        input.value =
            event.results[0][0].transcript;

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
            "Listening..."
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
                "Voice recognition is not supported " +
                "by this browser."
            );

        }
    );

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

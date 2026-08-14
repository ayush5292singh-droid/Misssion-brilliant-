// ======================================================
// PROJECT BRILLIANT
// PART 5 — LARGE KNOWLEDGE DATABASE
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
let lastTopic = "";


// ======================================================
// MODE
// ======================================================

questionMode.addEventListener("click", () => {

    currentMode = "question";

    questionMode.classList.add("active");
    repeatMode.classList.remove("active");

    statusText.textContent = "Question Mode 🧠";

});


repeatMode.addEventListener("click", () => {

    currentMode = "repeat";

    repeatMode.classList.add("active");
    questionMode.classList.remove("active");

    statusText.textContent = "Repeat Mode 🔁";

});


// ======================================================
// SEND
// ======================================================

function sendMessage() {

    const text = input.value.trim();

    if (!text) return;

    addUserMessage(text);

    input.value = "";

    conversation.push({
        role: "user",
        message: text
    });

    statusText.textContent =
        "Brilliant is thinking...";


    setTimeout(() => {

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

    }, 400);

}


sendButton.addEventListener(
    "click",
    sendMessage
);


input.addEventListener(
    "keydown",
    event => {

        if (event.key === "Enter") {
            sendMessage();
        }

    }
);


// ======================================================
// TEXT PROCESSING
// ======================================================

function normalize(text) {

    return text
        .toLowerCase()
        .replace(/[?!.,;:'"]/g, "")
        .replace(/\s+/g, " ")
        .trim();

}


function hasAny(text, words) {

    return words.some(word =>
        text.includes(word)
    );

}


// ======================================================
// KNOWLEDGE DATABASE
// ======================================================

const knowledge = [

    // --------------------------------------------------
    // SPACE
    // --------------------------------------------------

    {
        topic: "sun",
        keywords: [
            "sun",
            "star at center",
            "what is the sun"
        ],
        answer:
            "The Sun is the star at the center of our solar system. ☀️ It provides most of the energy that makes life on Earth possible."
    },

    {
        topic: "moon",
        keywords: [
            "moon",
            "natural satellite",
            "what is the moon"
        ],
        answer:
            "The Moon is Earth's natural satellite. 🌙 It orbits Earth and reflects sunlight."
    },

    {
        topic: "earth",
        keywords: [
            "earth",
            "planet earth",
            "our planet"
        ],
        answer:
            "Earth is the third planet from the Sun. 🌍 It has liquid water and is the only planet currently known to support life."
    },

    {
        topic: "mars",
        keywords: [
            "mars",
            "red planet",
            "planet mars"
        ],
        answer:
            "Mars is the fourth planet from the Sun and is often called the Red Planet because of its reddish appearance. 🔴"
    },

    {
        topic: "jupiter",
        keywords: [
            "jupiter",
            "largest planet"
        ],
        answer:
            "Jupiter is the largest planet in our solar system. 🪐 It is a gas giant."
    },

    {
        topic: "saturn",
        keywords: [
            "saturn",
            "planet rings",
            "rings of saturn"
        ],
        answer:
            "Saturn is a gas giant famous for its beautiful ring system. 🪐"
    },

    {
        topic: "solar_system",
        keywords: [
            "solar system",
            "our planets",
            "planets in solar system",
            "how many planets"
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
            "The Milky Way is the galaxy that contains our Solar System. 🌌"
    },


    // --------------------------------------------------
    // PHYSICS
    // --------------------------------------------------

    {
        topic: "gravity",
        keywords: [
            "gravity",
            "why things fall",
            "objects fall",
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
            "Force is a push or pull that can change an object's motion or shape."
    },

    {
        topic: "energy",
        keywords: [
            "energy",
            "what is energy"
        ],
        answer:
            "Energy is the ability to cause change or do work. It can exist in many forms, such as kinetic, potential, thermal and chemical energy."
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
        topic: "pressure",
        keywords: [
            "pressure",
            "what is pressure"
        ],
        answer:
            "Pressure describes force distributed over an area. In simple terms, pressure equals force divided by area."
    },

    {
        topic: "speed",
        keywords: [
            "speed",
            "what is speed"
        ],
        answer:
            "Speed describes how quickly an object covers distance. Speed is commonly calculated as distance divided by time."
    },

    {
        topic: "velocity",
        keywords: [
            "velocity",
            "what is velocity"
        ],
        answer:
            "Velocity describes speed in a particular direction."
    },

    {
        topic: "mass",
        keywords: [
            "mass",
            "what is mass"
        ],
        answer:
            "Mass is a measure of the amount of matter in an object."
    },

    {
        topic: "weight",
        keywords: [
            "weight",
            "what is weight"
        ],
        answer:
            "Weight is the force caused by gravity acting on an object's mass."
    },

    {
        topic: "light",
        keywords: [
            "light",
            "what is light",
            "speed of light"
        ],
        answer:
            "Light is electromagnetic radiation that can travel through space. In a vacuum, light travels at about 300,000 kilometres per second."
    },


    // --------------------------------------------------
    // CHEMISTRY
    // --------------------------------------------------

    {
        topic: "atom",
        keywords: [
            "atom",
            "what is an atom",
            "atoms"
        ],
        answer:
            "An atom is the basic unit of a chemical element. It contains a nucleus and electrons around it."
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
            "Water is a compound made from hydrogen and oxygen. Its chemical formula is H₂O. 💧"
    },

    {
        topic: "oxygen",
        keywords: [
            "oxygen",
            "what is oxygen"
        ],
        answer:
            "Oxygen is a chemical element with the symbol O. It is important for respiration and many chemical reactions."
    },

    {
        topic: "carbon_dioxide",
        keywords: [
            "carbon dioxide",
            "co2",
            "what is co2"
        ],
        answer:
            "Carbon dioxide, or CO₂, is a gas containing carbon and oxygen. Plants use it during photosynthesis."
    },

    {
        topic: "periodic_table",
        keywords: [
            "periodic table",
            "what is periodic table"
        ],
        answer:
            "The periodic table organizes chemical elements according to their properties and atomic structure."
    },


    // --------------------------------------------------
    // BIOLOGY
    // --------------------------------------------------

    {
        topic: "cell",
        keywords: [
            "cell",
            "what is a cell",
            "basic unit of life"
        ],
        answer:
            "A cell is the basic structural and functional unit of living organisms. 🔬"
    },

    {
        topic: "dna",
        keywords: [
            "dna",
            "genetic information",
            "genetic material"
        ],
        answer:
            "DNA is a molecule that stores genetic information in living organisms. 🧬"
    },

    {
        topic: "photosynthesis",
        keywords: [
            "photosynthesis",
            "plants make food",
            "how plants make food"
        ],
        answer:
            "Photosynthesis is the process by which green plants use light energy, water and carbon dioxide to make food and release oxygen. 🌱"
    },

    {
        topic: "heart",
        keywords: [
            "heart",
            "function of heart",
            "what does heart do"
        ],
        answer:
            "The heart is a muscular organ that pumps blood throughout the body. ❤️"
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
            "The lungs are organs of the respiratory system. They help exchange oxygen and carbon dioxide between the air and blood."
    },

    {
        topic: "bones",
        keywords: [
            "bones",
            "how many bones",
            "human bones"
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
            "Blood is a fluid tissue that transports oxygen, nutrients, hormones and waste products around the body."
    },

    {
        topic: "digestive_system",
        keywords: [
            "digestive system",
            "digestion",
            "how digestion works"
        ],
        answer:
            "The digestive system breaks food into nutrients that the body can absorb and use."
    },

    {
        topic: "respiration",
        keywords: [
            "respiration",
            "cellular respiration",
            "what is respiration"
        ],
        answer:
            "Cellular respiration is a process cells use to release usable energy from food."
    },


    // --------------------------------------------------
    // MATHEMATICS
    // --------------------------------------------------

    {
        topic: "pi",
        keywords: [
            "pi",
            "value of pi",
            "what is pi"
        ],
        answer:
            "π (pi) is the ratio of a circle's circumference to its diameter. Its approximate value is 3.14159."
    },

    {
        topic: "prime_number",
        keywords: [
            "prime number",
            "what is a prime number"
        ],
        answer:
            "A prime number is a whole number greater than 1 that has exactly two positive factors: 1 and itself."
    },

    {
        topic: "fraction",
        keywords: [
            "fraction",
            "what is a fraction"
        ],
        answer:
            "A fraction represents a part of a whole and is usually written using a numerator and denominator."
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
            "Algebra is a branch of mathematics that uses symbols and variables to represent numbers and relationships."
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

    {
        topic: "pythagorean_theorem",
        keywords: [
            "pythagorean theorem",
            "pythagoras theorem"
        ],
        answer:
            "For a right triangle, the Pythagorean theorem is a² + b² = c², where c is the hypotenuse."
    },

    {
        topic: "prime_numbers",
        keywords: [
            "first prime number",
            "smallest prime number"
        ],
        answer:
            "The smallest prime number is 2. It is also the only even prime number."
    },


    // --------------------------------------------------
    // TECHNOLOGY
    // --------------------------------------------------

    {
        topic: "ai",
        keywords: [
            "ai",
            "artificial intelligence",
            "what is ai"
        ],
        answer:
            "Artificial intelligence, or AI, is technology that allows computers to perform tasks that can require human-like abilities such as recognizing patterns and understanding language."
    },

    {
        topic: "internet",
        keywords: [
            "internet",
            "what is internet",
            "how does internet work"
        ],
        answer:
            "The Internet is a worldwide network of connected computers and devices that communicate using standard networking protocols."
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
            "what is html",
            "html meaning"
        ],
        answer:
            "HTML stands for HyperText Markup Language. It is used to structure content on web pages."
    },

    {
        topic: "css",
        keywords: [
            "css",
            "what is css",
            "css meaning"
        ],
        answer:
            "CSS stands for Cascading Style Sheets. It controls the appearance and layout of web pages."
    },

    {
        topic: "javascript",
        keywords: [
            "javascript",
            "what is javascript",
            "js"
        ],
        answer:
            "JavaScript is a programming language commonly used to make websites interactive and dynamic."
    },

    {
        topic: "computer",
        keywords: [
            "computer",
            "what is computer"
        ],
        answer:
            "A computer is an electronic machine that processes data according to instructions called programs."
    },

    {
        topic: "algorithm",
        keywords: [
            "algorithm",
            "what is algorithm"
        ],
        answer:
            "An algorithm is a step-by-step procedure for solving a problem or completing a task."
    },


    // --------------------------------------------------
    // WORLD
    // --------------------------------------------------

    {
        topic: "india_capital",
        keywords: [
            "capital of india",
            "india capital",
            "capital city of india"
        ],
        answer:
            "The capital of India is New Delhi. 🇮🇳"
    },

    {
        topic: "largest_ocean",
        keywords: [
            "largest ocean",
            "biggest ocean"
        ],
        answer:
            "The Pacific Ocean is the largest ocean on Earth."
    },

    {
        topic: "largest_continent",
        keywords: [
            "largest continent",
            "biggest continent"
        ],
        answer:
            "Asia is the largest continent by both area and population."
    },

    {
        topic: "equator",
        keywords: [
            "equator",
            "what is equator"
        ],
        answer:
            "The Equator is an imaginary line around Earth halfway between the North and South Poles."
    },

    {
        topic: "continents",
        keywords: [
            "how many continents",
            "continents"
        ],
        answer:
            "A commonly used model recognizes seven continents: Asia, Africa, North America, South America, Antarctica, Europe and Australia."
    },


    // --------------------------------------------------
    // GENERAL
    // --------------------------------------------------

    {
        topic: "fact",
        keywords: [
            "random fact",
            "fun fact",
            "interesting fact"
        ],
        answer:
            "Here's a fun fact: Octopuses have three hearts. 🐙"
    },

    {
        topic: "joke",
        keywords: [
            "joke",
            "tell me a joke",
            "make me laugh"
        ],
        answer:
            "Why was the math book sad? Because it had too many problems! 😂"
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
            "Hey! 👋 What's on your mind?",
            "Hello! 🤖 Ready to chat?",
            "Hi! 😊 What would you like to talk about?"
        ]
    },

    {
        keywords: [
            "how are you",
            "how r u",
            "how are u"
        ],

        replies: [
            "I'm doing great! ⚡ Thanks for asking.",
            "I'm excellent! 🤖 What should we talk about?",
            "I'm doing well! How can I help?"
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
            "Let's fix that! 😎 Ask me for a challenge, fact, joke, puzzle or game idea.",
            "Boredom detected! 🤖 Want a brain teaser or an interesting fact?",
            "Let's do something interesting. 🧠 Try asking me a random question."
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
            "No problem. 🧠 Tell me which part is confusing and I'll break it down.",
            "Let's simplify it together. What exactly don't you understand?",
            "That's okay! Give me the question and I'll explain it step-by-step."
        ]
    },

    {
        keywords: [
            "im happy",
            "i am happy",
            "feeling happy"
        ],

        replies: [
            "That's awesome! 😄 What's making you happy?",
            "Great to hear! ⭐ Tell me what happened."
        ]
    },

    {
        keywords: [
            "im excited",
            "i am excited",
            "so excited"
        ],

        replies: [
            "That's awesome! 🔥 What are you excited about?",
            "I can feel the excitement! 😎 Tell me what's happening."
        ]
    },

    {
        keywords: [
            "thank you",
            "thanks",
            "thank u"
        ],

        replies: [
            "You're welcome! 😊",
            "Anytime! 🤝",
            "Glad I could help! ⭐"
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
            "Thanks! 🤖 That made my circuits happy.",
            "Haha, thank you! 😄",
            "I appreciate that! ⭐"
        ]
    }

];


// ======================================================
// FIND DATABASE ANSWER
// ======================================================

function searchKnowledge(text) {

    let bestMatch = null;

    let bestScore = 0;


    for (const item of knowledge) {

        let score = 0;


        for (const keyword of item.keywords) {

            if (text.includes(keyword)) {

                // Longer phrases get more importance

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
// CONVERSATION SEARCH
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
// MAIN AI
// ======================================================

function brilliantAnswer(message) {

    const text = normalize(message);


    // -------------------------------
    // BASIC IDENTITY
    // -------------------------------

    if (
        hasAny(text, [
            "your name",
            "who are you",
            "what are you called"
        ])
    ) {

        return (
            "I'm Brilliant 🤖 — the interactive AI " +
            "inside Project Brilliant."
        );

    }


    // -------------------------------
    // CAPABILITIES
    // -------------------------------

    if (
        hasAny(text, [
            "what can you do",
            "what do you do",
            "your features",
            "how can you help"
        ])
    ) {

        return (
            "I can answer knowledge questions, chat with you, " +
            "repeat what you say, use voice input when supported, " +
            "speak answers, explain school topics and much more. 🤖"
        );

    }


    // -------------------------------
    // GOODBYE
    // -------------------------------

    if (
        text === "bye" ||
        text === "goodbye" ||
        text.includes("see you")
    ) {

        return "Bye! 👋 Come back whenever you want to chat.";

    }


    // -------------------------------
    // CONVERSATION
    // -------------------------------

    const conversationAnswer =
        searchConversation(text);


    if (conversationAnswer) {

        return conversationAnswer;

    }


    // -------------------------------
    // KNOWLEDGE
    // -------------------------------

    const knowledgeAnswer =
        searchKnowledge(text);


    if (knowledgeAnswer) {

        return knowledgeAnswer;

    }


    // -------------------------------
    // CONTEXTUAL QUESTIONS
    // -------------------------------

    if (
        hasAny(text, [
            "tell me more",
            "explain more",
            "more about it",
            "more about that",
            "go deeper"
        ])
    ) {

        if (lastTopic) {

            return (
                "Sure! 🧠 We were talking about " +
                formatTopic(lastTopic) +
                ". Ask me a specific part and I'll explain it further."
            );

        }

        return (
            "Sure! Tell me which topic you'd like me to explain more."
        );

    }


    // -------------------------------
    // UNKNOWN
    // -------------------------------

    return (
        "I don't have a confident answer for that yet. 🤔\n\n" +
        "Try asking in a slightly different way. " +
        "My knowledge base is being expanded toward 1000+ questions."
    );

}


// ======================================================
// FORMAT TOPIC
// ======================================================

function formatTopic(topic) {

    return topic
        .replace(/_/g, " ")
        .replace(/\b\w/g, letter =>
            letter.toUpperCase()
        );

}


// ======================================================
// RANDOM
// ======================================================

function randomAnswer(answers) {

    return answers[
        Math.floor(
            Math.random() * answers.length
        )
    ];

}


// ======================================================
// USER MESSAGE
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
// AI MESSAGE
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


if (recognition) {

    recognition.lang = "en-IN";

    recognition.continuous = false;

    recognition.interimResults = false;


    recognition.onstart = function () {

        statusText.textContent =
            "Listening... 🎤";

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
            "Listening... 🎤"
        ) {

            statusText.textContent =
                "Brilliant is ready...";

        }

    };


    micButton.addEventListener(
        "click",
        () => recognition.start()
    );

}

else {

    micButton.addEventListener(
        "click",
        () => {

            alert(
                "Voice recognition is not supported " +
                "by this browser."
            );

        }
    );

}


// ======================================================
// SCROLL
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

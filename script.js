/* =========================================================
   PROJECT BRILLIANT
   COMPLETE SCRIPT.JS
   PARTS 1–14
   ========================================================= */


/* =========================================================
   1. ELEMENTS
   ========================================================= */

const input = document.getElementById("userInput");
const sendButton = document.getElementById("sendButton");
const chatBox = document.getElementById("chatBox");

const questionModeButton = document.getElementById("questionMode");
const repeatModeButton = document.getElementById("repeatMode");

const micButton = document.getElementById("micButton");
const status = document.getElementById("status");


/* =========================================================
   2. STATE
   ========================================================= */

let mode = "question";
let lastTopic = "";
let lastQuestion = "";

let history = [];


/* =========================================================
   3. BASIC UTILITIES
   ========================================================= */

function clean(text) {
    return String(text)
        .toLowerCase()
        .replace(/[?!.,;:'"()[\]{}]/g, " ")
        .replace(/\s+/g, " ")
        .trim();
}


function randomItem(array) {
    return array[Math.floor(Math.random() * array.length)];
}


function escapeHTML(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
}


function setStatus(text) {
    if (status) {
        status.textContent = text;
    }
}


function scrollChat() {
    if (chatBox) {
        chatBox.scrollTop = chatBox.scrollHeight;
    }
}


/* =========================================================
   4. CHAT DISPLAY
   ========================================================= */

function addUserMessage(text) {

    if (!chatBox) return;

    const div = document.createElement("div");

    div.className = "message user-message";

    div.innerHTML =
        `<div class="bubble">${escapeHTML(text)}</div>`;

    chatBox.appendChild(div);

    scrollChat();
}


function addAIMessage(text) {

    if (!chatBox) return;

    const div = document.createElement("div");

    div.className = "message ai-message";

    div.innerHTML =
        `<div class="avatar"></div>
         <div class="bubble">${escapeHTML(text).replace(/\n/g, "<br>")}</div>`;

    chatBox.appendChild(div);

    scrollChat();
}


/* =========================================================
   5. MODES
   ========================================================= */

function setMode(newMode) {

    mode = newMode;

    if (questionModeButton) {
        questionModeButton.classList.toggle(
            "active",
            mode === "question"
        );
    }

    if (repeatModeButton) {
        repeatModeButton.classList.toggle(
            "active",
            mode === "repeat"
        );
    }

    setStatus(
        mode === "question"
            ? "Question Mode"
            : "Repeat Mode"
    );
}


if (questionModeButton) {
    questionModeButton.addEventListener(
        "click",
        () => setMode("question")
    );
}


if (repeatModeButton) {
    repeatModeButton.addEventListener(
        "click",
        () => setMode("repeat")
    );
}


/* =========================================================
   6. PROJECT BRILLIANT KNOWLEDGE
   ========================================================= */

const knowledge = [

    /* ---------- SCIENCE ---------- */

    {
        topic: "gravity",
        words: [
            "gravity",
            "what is gravity",
            "gravitational force",
            "explain gravity",
            "force of gravity"
        ],
        answer:
            "Gravity is the attractive force between objects that have mass. Earth's gravity pulls objects toward the ground."
    },

    {
        topic: "force",
        words: [
            "force",
            "what is force",
            "explain force",
            "types of force"
        ],
        answer:
            "A force is a push or pull that can change an object's motion, direction or shape."
    },

    {
        topic: "energy",
        words: [
            "energy",
            "what is energy",
            "explain energy"
        ],
        answer:
            "Energy is the ability to do work or cause change. Common forms include kinetic, potential, thermal and chemical energy."
    },

    {
        topic: "motion",
        words: [
            "motion",
            "what is motion",
            "explain motion"
        ],
        answer:
            "Motion is a change in an object's position relative to a reference point over time."
    },

    {
        topic: "speed",
        words: [
            "speed",
            "what is speed",
            "formula of speed"
        ],
        answer:
            "Speed tells us how fast something moves. Speed = distance ÷ time."
    },

    {
        topic: "velocity",
        words: [
            "velocity",
            "what is velocity"
        ],
        answer:
            "Velocity is speed in a particular direction."
    },

    {
        topic: "acceleration",
        words: [
            "acceleration",
            "what is acceleration"
        ],
        answer:
            "Acceleration is the rate at which velocity changes with time."
    },

    {
        topic: "friction",
        words: [
            "friction",
            "what is friction",
            "explain friction"
        ],
        answer:
            "Friction is a force that opposes relative motion between surfaces that are touching."
    },

    {
        topic: "pressure",
        words: [
            "pressure",
            "what is pressure"
        ],
        answer:
            "Pressure is force acting per unit area."
    },

    {
        topic: "density",
        words: [
            "density",
            "what is density"
        ],
        answer:
            "Density describes how much mass is contained in a certain volume."
    },

    {
        topic: "heat",
        words: [
            "heat",
            "what is heat"
        ],
        answer:
            "Heat is energy transferred from a hotter object or region to a colder one."
    },

    {
        topic: "temperature",
        words: [
            "temperature",
            "what is temperature"
        ],
        answer:
            "Temperature is a measure related to the average kinetic energy of particles in a substance."
    },

    {
        topic: "light",
        words: [
            "light",
            "what is light",
            "explain light"
        ],
        answer:
            "Light is electromagnetic radiation that can be detected by the human eye."
    },

    {
        topic: "sound",
        words: [
            "sound",
            "what is sound"
        ],
        answer:
            "Sound is produced by vibrations and travels through a medium as a mechanical wave."
    },


    /* ---------- SPACE ---------- */

    {
        topic: "solar system",
        words: [
            "solar system",
            "our solar system",
            "how many planets"
        ],
        answer:
            "Our Solar System has eight recognized planets orbiting the Sun."
    },

    {
        topic: "sun",
        words: [
            "sun",
            "what is the sun"
        ],
        answer:
            "The Sun is a star at the center of our Solar System and provides most of Earth's energy."
    },

    {
        topic: "moon",
        words: [
            "moon",
            "what is the moon"
        ],
        answer:
            "The Moon is Earth's natural satellite and orbits our planet."
    },

    {
        topic: "mercury",
        words: [
            "mercury",
            "planet mercury"
        ],
        answer:
            "Mercury is the closest planet to the Sun and the smallest planet in our Solar System."
    },

    {
        topic: "venus",
        words: [
            "venus",
            "planet venus"
        ],
        answer:
            "Venus is the second planet from the Sun and has a very thick atmosphere."
    },

    {
        topic: "earth",
        words: [
            "earth",
            "planet earth"
        ],
        answer:
            "Earth is the third planet from the Sun and the only world currently known to support life."
    },

    {
        topic: "mars",
        words: [
            "mars",
            "red planet"
        ],
        answer:
            "Mars is the fourth planet from the Sun and is commonly called the Red Planet."
    },

    {
        topic: "jupiter",
        words: [
            "jupiter",
            "biggest planet",
            "largest planet"
        ],
        answer:
            "Jupiter is the largest planet in our Solar System."
    },

    {
        topic: "saturn",
        words: [
            "saturn",
            "rings of saturn"
        ],
        answer:
            "Saturn is a gas giant famous for its extensive ring system."
    },

    {
        topic: "black hole",
        words: [
            "black hole",
            "black holes",
            "what is a black hole"
        ],
        answer:
            "A black hole is a region of space where gravity is extremely strong. Beyond its event horizon, light cannot escape."
    },

    {
        topic: "galaxy",
        words: [
            "galaxy",
            "what is a galaxy"
        ],
        answer:
            "A galaxy is a huge system containing stars, gas, dust and other matter held together by gravity."
    },

    {
        topic: "milky way",
        words: [
            "milky way",
            "milky way galaxy"
        ],
        answer:
            "The Milky Way is the galaxy containing our Solar System."
    },


    /* ---------- BIOLOGY ---------- */

    {
        topic: "cell",
        words: [
            "cell",
            "what is a cell",
            "basic unit of life"
        ],
        answer:
            "A cell is the basic structural and functional unit of living organisms."
    },

    {
        topic: "dna",
        words: [
            "dna",
            "what is dna",
            "genetic material"
        ],
        answer:
            "DNA is a molecule that stores genetic information used by living organisms."
    },

    {
        topic: "gene",
        words: [
            "gene",
            "what is a gene"
        ],
        answer:
            "A gene is a section of DNA containing biological information."
    },

    {
        topic: "photosynthesis",
        words: [
            "photosynthesis",
            "what is photosynthesis",
            "explain photosynthesis"
        ],
        answer:
            "Photosynthesis is the process in which green plants use light energy, water and carbon dioxide to make food and release oxygen."
    },

    {
        topic: "respiration",
        words: [
            "respiration",
            "cellular respiration"
        ],
        answer:
            "Cellular respiration is a process cells use to release usable energy from food."
    },

    {
        topic: "heart",
        words: [
            "heart",
            "function of heart"
        ],
        answer:
            "The heart is a muscular organ that pumps blood throughout the body."
    },

    {
        topic: "brain",
        words: [
            "brain",
            "function of brain"
        ],
        answer:
            "The brain is the main control center of the nervous system and is involved in thinking, memory, movement and many body functions."
    },

    {
        topic: "lungs",
        words: [
            "lungs",
            "function of lungs"
        ],
        answer:
            "The lungs exchange oxygen and carbon dioxide between the air and blood."
    },

    {
        topic: "blood",
        words: [
            "blood",
            "what is blood"
        ],
        answer:
            "Blood transports oxygen, nutrients, hormones and waste products around the body."
    },


    /* ---------- CHEMISTRY ---------- */

    {
        topic: "atom",
        words: [
            "atom",
            "what is an atom"
        ],
        answer:
            "An atom is the basic unit of a chemical element. It contains a nucleus and electrons."
    },

    {
        topic: "proton",
        words: [
            "proton",
            "what is a proton"
        ],
        answer:
            "A proton is a positively charged subatomic particle found in an atomic nucleus."
    },

    {
        topic: "neutron",
        words: [
            "neutron",
            "what is a neutron"
        ],
        answer:
            "A neutron is a subatomic particle with no electric charge found in an atomic nucleus."
    },

    {
        topic: "electron",
        words: [
            "electron",
            "what is an electron"
        ],
        answer:
            "An electron is a negatively charged subatomic particle found around an atomic nucleus."
    },

    {
        topic: "element",
        words: [
            "chemical element",
            "what is an element"
        ],
        answer:
            "A chemical element is a pure substance whose atoms have the same number of protons."
    },

    {
        topic: "compound",
        words: [
            "compound",
            "chemical compound"
        ],
        answer:
            "A compound is a substance formed when atoms of two or more different elements chemically combine."
    },

    {
        topic: "mixture",
        words: [
            "mixture",
            "what is a mixture"
        ],
        answer:
            "A mixture contains two or more substances that are physically combined rather than chemically bonded."
    },

    {
        topic: "water",
        words: [
            "water",
            "h2o",
            "formula of water"
        ],
        answer:
            "Water is a compound made from hydrogen and oxygen. Its chemical formula is H₂O."
    },


    /* ---------- MATHS ---------- */

    {
        topic: "pi",
        words: [
            "pi",
            "value of pi"
        ],
        answer:
            "Pi, written as π, is the ratio of a circle's circumference to its diameter. Its approximate value is 3.14159."
    },

    {
        topic: "prime number",
        words: [
            "prime number",
            "what is a prime number"
        ],
        answer:
            "A prime number is a whole number greater than 1 with exactly two positive factors: 1 and itself."
    },

    {
        topic: "fraction",
        words: [
            "fraction",
            "what is a fraction"
        ],
        answer:
            "A fraction represents a part of a whole and normally has a numerator and denominator."
    },

    {
        topic: "percentage",
        words: [
            "percentage",
            "percent",
            "what is percentage"
        ],
        answer:
            "A percentage expresses a quantity as a fraction out of 100."
    },

    {
        topic: "algebra",
        words: [
            "algebra",
            "what is algebra"
        ],
        answer:
            "Algebra uses numbers, variables and mathematical operations to represent relationships and solve problems."
    },

    {
        topic: "triangle",
        words: [
            "triangle",
            "what is a triangle"
        ],
        answer:
            "A triangle is a polygon with three sides and three angles."
    },

    {
        topic: "pythagoras",
        words: [
            "pythagoras",
            "pythagorean theorem",
            "pythagoras theorem"
        ],
        answer:
            "The Pythagorean theorem states that in a right triangle, a² + b² = c², where c is the hypotenuse."
    },


    /* ---------- TECHNOLOGY ---------- */

    {
        topic: "ai",
        words: [
            "ai",
            "artificial intelligence",
            "what is ai"
        ],
        answer:
            "Artificial intelligence, or AI, is technology designed to perform tasks involving abilities such as recognizing patterns, processing language and making decisions."
    },

    {
        topic: "machine learning",
        words: [
            "machine learning",
            "what is machine learning"
        ],
        answer:
            "Machine learning is a type of AI in which systems learn patterns from data and use those patterns to make predictions or decisions."
    },

    {
        topic: "computer",
        words: [
            "computer",
            "what is a computer"
        ],
        answer:
            "A computer is an electronic machine that processes data according to instructions."
    },

    {
        topic: "internet",
        words: [
            "internet",
            "what is internet"
        ],
        answer:
            "The Internet is a worldwide network of connected computer networks and devices."
    },

    {
        topic: "html",
        words: [
            "html",
            "what is html"
        ],
        answer:
            "HTML stands for HyperText Markup Language and is used to structure content on web pages."
    },

    {
        topic: "css",
        words: [
            "css",
            "what is css"
        ],
        answer:
            "CSS stands for Cascading Style Sheets and controls the appearance and layout of web pages."
    },

    {
        topic: "javascript",
        words: [
            "javascript",
            "what is javascript",
            "js"
        ],
        answer:
            "JavaScript is a programming language commonly used to make websites interactive."
    },


    /* ---------- GENERAL ---------- */

    {
        topic: "india",
        words: [
            "india",
            "what is india"
        ],
        answer:
            "India is a country in South Asia with a rich history and great cultural and geographical diversity."
    },

    {
        topic: "capital of india",
        words: [
            "capital of india",
            "india capital"
        ],
        answer:
            "The capital of India is New Delhi."
    },

    {
        topic: "continents",
        words: [
            "continents",
            "how many continents"
        ],
        answer:
            "The commonly taught model has seven continents: Asia, Africa, North America, South America, Antarctica, Europe and Australia."
    },

    {
        topic: "oceans",
        words: [
            "oceans",
            "how many oceans"
        ],
        answer:
            "The commonly recognized five oceans are the Pacific, Atlantic, Indian, Southern and Arctic Oceans."
    },

    {
        topic: "rainbow",
        words: [
            "rainbow",
            "how rainbow forms",
            "how is rainbow formed"
        ],
        answer:
            "A rainbow forms when sunlight is refracted, reflected and dispersed by water droplets."
    },

    {
        topic: "blue sky",
        words: [
            "why sky blue",
            "why is the sky blue",
            "blue sky"
        ],
        answer:
            "The sky usually appears blue because Earth's atmosphere scatters shorter blue wavelengths of sunlight more strongly."
    }

];


/* =========================================================
   7. HUMAN INTERACTION
   ========================================================= */

const conversations = [

    {
        words: ["hi", "hello", "hey", "hii", "hiii"],
        answers: [
            "Hey! What's on your mind?",
            "Hello! What would you like to talk about?",
            "Hi! I'm ready to chat."
        ]
    },

    {
        words: ["how are you", "how r u", "how are u"],
        answers: [
            "I'm doing great and ready to help!",
            "I'm doing well. What's happening with you?"
        ]
    },

    {
        words: ["i am bored", "im bored", "bored"],
        answers: [
            "Let's fix that! Want a riddle, quiz, fact or challenge?",
            "Boredom detected. Pick a topic and let's make it interesting."
        ]
    },

    {
        words: ["i am happy", "im happy", "feeling happy"],
        answers: [
            "That's great! What's making you happy?",
            "Awesome! Tell me about it."
        ]
    },

    {
        words: ["i am excited", "im excited", "so excited"],
        answers: [
            "Awesome! What are you excited about?",
            "Nice! Tell me what's happening."
        ]
    },

    {
        words: ["i am confused", "im confused", "i dont understand", "i don't understand"],
        answers: [
            "No problem. Tell me which part is confusing.",
            "That's okay. Let's break it down step by step."
        ]
    },

    {
        words: ["i am tired", "im tired", "feeling tired"],
        answers: [
            "Sounds like you've had a long day.",
            "Sounds tiring. Want to chat?"
        ]
    },

    {
        words: ["help me study", "i need to study", "lets study", "let's study"],
        answers: [
            "Study mode activated! Tell me the subject.",
            "Absolutely. Give me the topic and we'll work through it."
        ]
    },

    {
        words: ["motivate me", "i need motivation", "give me motivation"],
        answers: [
            "Focus on progress, not perfection. Start with one small step.",
            "You don't have to finish everything at once. Just start."
        ]
    },

    {
        words: ["tell me a joke", "make me laugh", "joke please"],
        answers: [
            "Why was the maths book sad? It had too many problems.",
            "Why did the computer go to the doctor? Because it had a virus!"
        ]
    },

    {
        words: ["tell me a fact", "give me a fact", "random fact", "fun fact"],
        answers: [
            "Fun fact: a day on Venus is longer than its year.",
            "Fun fact: octopuses have three hearts."
        ]
    },

    {
        words: ["quiz me", "give me a quiz", "test me"],
        answers: [
            "Let's test your brain! Pick maths, science, space or general knowledge.",
            "Ready! Choose a subject."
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
        words: ["you are smart", "you are amazing", "good job", "nice job"],
        answers: [
            "Thanks! Let's keep building Project Brilliant.",
            "I appreciate that!"
        ]
    },

    {
        words: ["bye", "goodbye", "see you"],
        answers: [
            "Bye! Come back whenever you want to talk.",
            "See you later!"
        ]
    }

];


/* =========================================================
   8. CONVERSATION MATCHING
   ========================================================= */

function findConversation(text) {

    const value = clean(text);

    for (const item of conversations) {

        for (const phrase of item.words) {

            const p = clean(phrase);

            if (
                value === p ||
                value.includes(p)
            ) {
                return randomItem(item.answers);
            }
        }
    }

    return null;
}


/* =========================================================
   9. KNOWLEDGE MATCHING
   ========================================================= */

function findKnowledge(text) {

    const value = clean(text);

    let best = null;
    let bestScore = 0;

    for (const item of knowledge) {

        for (const keyword of item.words) {

            const key = clean(keyword);

            let score = 0;

            if (value === key) {
                score = 100;
            }

            else if (value.includes(key)) {
                score = 90;
            }

            else if (key.includes(value)) {
                score = 70;
            }

            else {

                const words = value.split(" ");
                const keyWords = key.split(" ");

                let matches = 0;

                for (const word of words) {

                    if (
                        word.length > 2 &&
                        keyWords.includes(word)
                    ) {
                        matches++;
                    }
                }

                if (matches > 0) {

                    score =
                        (matches /
                        Math.max(
                            words.length,
                            keyWords.length
                        )) * 100;
                }
            }

            if (score > bestScore) {

                bestScore = score;
                best = item;
            }
        }
    }

    if (
        best &&
        bestScore >= 40
    ) {

        lastTopic = best.topic;

        return best.answer;
    }

    return null;
}


/* =========================================================
   10. FOLLOW-UP SYSTEM
   ========================================================= */

function followUp(text) {

    if (!lastTopic) return null;

    const value = clean(text);


    if (
        value === "why" ||
        value === "but why"
    ) {

        const answers = {

            gravity:
                "Because objects with mass attract each other through gravity.",

            photosynthesis:
                "Because photosynthesis allows plants to produce food using light energy and supports much of the food chain.",

            friction:
                "Because surfaces resist relative motion when they interact.",

            sound:
                "Because sound is created by vibrations that travel through a medium."

        };

        if (answers[lastTopic]) {
            return answers[lastTopic];
        }
    }


    if (
        value === "how" ||
        value === "how does it work" ||
        value === "how does that work"
    ) {

        const answers = {

            gravity:
                "Gravity is an attractive interaction between masses. Near Earth, it causes objects to accelerate toward the ground.",

            photosynthesis:
                "Plants use light energy to help convert water and carbon dioxide into sugars while releasing oxygen.",

            rainbow:
                "Light enters water droplets, bends, reflects inside them and separates into different wavelengths."

        };

        if (answers[lastTopic]) {
            return answers[lastTopic];
        }
    }


    if (
        value === "more" ||
        value.includes("tell me more") ||
        value.includes("explain more")
    ) {

        return "Sure. We're still talking about " +
            lastTopic +
            ". Ask me what you want to know next.";
    }


    if (
        value === "example" ||
        value.includes("give me an example")
    ) {

        const examples = {

            gravity:
                "For example, when you drop a ball, Earth's gravity pulls it toward the ground.",

            force:
                "For example, kicking a football applies a force that changes its motion.",

            friction:
                "For example, friction between your shoes and the ground helps prevent slipping.",

            photosynthesis:
                "For example, a green plant uses sunlight to help make food."

        };

        if (examples[lastTopic]) {
            return examples[lastTopic];
        }
    }

    return null;
}


/* =========================================================
   11. MAIN AI BRAIN
   ========================================================= */

function brilliantAnswer(text) {

    const value = clean(text);


    /* NAME */

    if (
        value.includes("your name") ||
        value.includes("who are you")
    ) {

        return "I'm Brilliant, the AI inside Project Brilliant.";
    }


    /* PROJECT */

    if (
        value.includes("project brilliant")
    ) {

        return "Project Brilliant is an interactive AI project designed to answer questions, chat naturally, repeat messages and become smarter as we build it.";
    }


    /* CAPABILITIES */

    if (
        value.includes("what can you do") ||
        value.includes("what are your features")
    ) {

        return "I can answer questions, have conversations, remember the current topic, handle follow-up questions, repeat messages and use voice features when supported by your browser.";
    }


    /* FOLLOW-UP */

    const follow =
        followUp(text);

    if (follow) {
        return follow;
    }


    /* HUMAN CONVERSATION */

    const human =
        findConversation(text);

    if (human) {
        return human;
    }


    /* KNOWLEDGE */

    const answer =
        findKnowledge(text);

    if (answer) {
        return answer;
    }


    /* UNKNOWN */

    return "I don't know that one yet. Try asking it another way or give me a little more detail.";
}


/* =========================================================
   12. TEXT TO SPEECH
   ========================================================= */

function speak(text) {

    if (
        !window.speechSynthesis
    ) {
        return;
    }

    window.speechSynthesis.cancel();

    const speech =
        new SpeechSynthesisUtterance(text);

    speech.lang = "en-IN";
    speech.rate = 1;
    speech.pitch = 1;

    window.speechSynthesis.speak(
        speech
    );
}


/* =========================================================
   13. SEND
   ========================================================= */

function sendMessage() {

    if (!input) {

        console.error(
            "Project Brilliant: userInput element was not found."
        );

        return;
    }


    const text =
        input.value.trim();


    if (!text) {
        return;
    }


    addUserMessage(text);

    input.value = "";

    lastQuestion = text;


    history.push({
        type: "user",
        text: text
    });


    let answer;


    /* REPEAT MODE */

    if (mode === "repeat") {

        answer = text;

    }


    /* QUESTION MODE */

    else {

        answer =
            brilliantAnswer(text);

    }


    history.push({
        type: "ai",
        text: answer
    });


    addAIMessage(answer);

    speak(answer);


    setStatus(
        mode === "question"
            ? "Question Mode"
            : "Repeat Mode"
    );
}


/* =========================================================
   14. BUTTON
   ========================================================= */

if (sendButton) {

    sendButton.addEventListener(
        "click",
        sendMessage
    );
}


/* =========================================================
   15. ENTER KEY
   ========================================================= */

if (input) {

    input.addEventListener(
        "keydown",
        function(event) {

            if (
                event.key === "Enter"
            ) {

                event.preventDefault();

                sendMessage();
            }

        }
    );
}


/* =========================================================
   16. VOICE INPUT
   ========================================================= */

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


if (
    recognition &&
    micButton
) {

    recognition.lang = "en-IN";

    recognition.continuous = false;

    recognition.interimResults = false;


    recognition.onstart =
        function() {

            setStatus(
                "Listening..."
            );
        };


    recognition.onresult =
        function(event) {

            if (!input) return;

            input.value =
                event.results[0][0].transcript;

            setStatus(
                "Voice captured"
            );
        };


    recognition.onerror =
        function() {

            setStatus(
                "Voice input unavailable"
            );
        };


    recognition.onend =
        function() {

            if (
                status &&
                status.textContent ===
                "Listening..."
            ) {

                setStatus(
                    "Question Mode"
                );
            }
        };


    micButton.addEventListener(
        "click",
        function() {

            try {

                recognition.start();

            }

            catch(error) {

                console.log(
                    "Voice recognition already running."
                );
            }

        }
    );
}


/* =========================================================
   17. STARTUP
   ========================================================= */

setMode("question");


console.log(
    "PROJECT BRILLIANT — SCRIPT LOADED"
);

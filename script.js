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


// ======================================================
// PROJECT BRILLIANT
// PART 10 — EXPANDED KNOWLEDGE BANK
// ======================================================

const knowledge = [

    // ==================================================
    // SCIENCE
    // ==================================================

    {
        topic: "gravity",
        words: ["gravity", "what is gravity", "gravitational force"],
        answer: "Gravity is a force of attraction between objects with mass. Earth's gravity pulls objects toward its surface."
    },

    {
        topic: "force",
        words: ["force", "what is force"],
        answer: "A force is a push or pull that can change an object's motion, direction or shape."
    },

    {
        topic: "energy",
        words: ["energy", "what is energy"],
        answer: "Energy is the ability to do work or cause change. Common forms include kinetic, potential, thermal and chemical energy."
    },

    {
        topic: "motion",
        words: ["motion", "what is motion"],
        answer: "Motion is a change in an object's position with respect to a reference point over time."
    },

    {
        topic: "speed",
        words: ["speed", "what is speed"],
        answer: "Speed tells us how fast an object moves. Speed equals distance divided by time."
    },

    {
        topic: "velocity",
        words: ["velocity", "what is velocity"],
        answer: "Velocity is speed in a particular direction."
    },

    {
        topic: "acceleration",
        words: ["acceleration", "what is acceleration"],
        answer: "Acceleration is the rate at which velocity changes with time."
    },

    {
        topic: "friction",
        words: ["friction", "what is friction"],
        answer: "Friction is a force that opposes relative motion between surfaces in contact."
    },

    {
        topic: "pressure",
        words: ["pressure", "what is pressure"],
        answer: "Pressure is the force acting per unit area."
    },

    {
        topic: "density",
        words: ["density", "what is density"],
        answer: "Density is the amount of mass contained in a given volume."
    },

    {
        topic: "mass",
        words: ["mass", "what is mass"],
        answer: "Mass measures the amount of matter in an object."
    },

    {
        topic: "weight",
        words: ["weight", "what is weight"],
        answer: "Weight is the gravitational force acting on an object."
    },

    {
        topic: "light",
        words: ["light", "what is light"],
        answer: "Light is electromagnetic radiation that can be detected by the human eye."
    },

    {
        topic: "reflection",
        words: ["reflection", "what is reflection"],
        answer: "Reflection is the bouncing back of light or another wave after it strikes a surface."
    },

    {
        topic: "refraction",
        words: ["refraction", "what is refraction"],
        answer: "Refraction is the bending of light when it passes from one medium into another."
    },

    {
        topic: "sound",
        words: ["sound", "what is sound"],
        answer: "Sound is produced by vibrations and travels through a medium as a mechanical wave."
    },

    {
        topic: "heat",
        words: ["heat", "what is heat"],
        answer: "Heat is energy transferred from a hotter object or region to a colder one."
    },

    {
        topic: "temperature",
        words: ["temperature", "what is temperature"],
        answer: "Temperature indicates how hot or cold something is and is related to the average kinetic energy of its particles."
    },

    {
        topic: "electricity",
        words: ["electricity", "what is electricity"],
        answer: "Electricity involves the presence and movement of electric charges."
    },

    {
        topic: "magnet",
        words: ["magnet", "what is a magnet"],
        answer: "A magnet is an object that produces a magnetic field and can attract certain magnetic materials."
    },


    // ==================================================
    // SPACE
    // ==================================================

    {
        topic: "solar system",
        words: ["solar system", "our solar system", "how many planets"],
        answer: "Our Solar System has eight recognized planets orbiting the Sun."
    },

    {
        topic: "sun",
        words: ["sun", "what is the sun", "the sun"],
        answer: "The Sun is a star at the center of our Solar System. It provides most of Earth's energy."
    },

    {
        topic: "moon",
        words: ["moon", "what is the moon", "earth moon"],
        answer: "The Moon is Earth's natural satellite and orbits our planet."
    },

    {
        topic: "mercury",
        words: ["mercury", "planet mercury"],
        answer: "Mercury is the closest planet to the Sun and the smallest planet in our Solar System."
    },

    {
        topic: "venus",
        words: ["venus", "planet venus"],
        answer: "Venus is the second planet from the Sun and has a very thick atmosphere dominated by carbon dioxide."
    },

    {
        topic: "earth",
        words: ["earth", "planet earth"],
        answer: "Earth is the third planet from the Sun and has conditions that support known life."
    },

    {
        topic: "mars",
        words: ["mars", "red planet"],
        answer: "Mars is the fourth planet from the Sun and is commonly called the Red Planet."
    },

    {
        topic: "jupiter",
        words: ["jupiter", "largest planet", "biggest planet"],
        answer: "Jupiter is the largest planet in our Solar System and is a gas giant."
    },

    {
        topic: "saturn",
        words: ["saturn", "rings of saturn"],
        answer: "Saturn is a gas giant famous for its extensive ring system."
    },

    {
        topic: "uranus",
        words: ["uranus", "planet uranus"],
        answer: "Uranus is an ice giant and rotates with an extreme axial tilt."
    },

    {
        topic: "neptune",
        words: ["neptune", "planet neptune"],
        answer: "Neptune is the eighth and farthest recognized planet from the Sun."
    },

    {
        topic: "black hole",
        words: ["black hole", "black holes"],
        answer: "A black hole is a region of spacetime with gravity so strong that beyond its event horizon, light cannot escape."
    },

    {
        topic: "galaxy",
        words: ["galaxy", "what is a galaxy"],
        answer: "A galaxy is a huge system containing stars, gas, dust and other matter held together by gravity."
    },

    {
        topic: "milky way",
        words: ["milky way", "milky way galaxy"],
        answer: "The Milky Way is the galaxy that contains our Solar System."
    },

    {
        topic: "asteroid",
        words: ["asteroid", "what is an asteroid"],
        answer: "An asteroid is a rocky or metallic object that orbits the Sun."
    },

    {
        topic: "comet",
        words: ["comet", "what is a comet"],
        answer: "A comet is an icy object that can develop a glowing coma and tail when it approaches the Sun."
    },


    // ==================================================
    // BIOLOGY
    // ==================================================

    {
        topic: "cell",
        words: ["cell", "what is a cell", "basic unit of life"],
        answer: "A cell is the basic structural and functional unit of living organisms."
    },

    {
        topic: "dna",
        words: ["dna", "what is dna", "genetic material"],
        answer: "DNA is a molecule that stores genetic information used by living organisms."
    },

    {
        topic: "gene",
        words: ["gene", "what is a gene"],
        answer: "A gene is a section of DNA that contains information contributing to a biological trait or function."
    },

    {
        topic: "photosynthesis",
        words: ["photosynthesis", "what is photosynthesis"],
        answer: "Photosynthesis is the process by which plants use light energy, water and carbon dioxide to produce food and release oxygen."
    },

    {
        topic: "respiration",
        words: ["respiration", "cellular respiration"],
        answer: "Cellular respiration is a process cells use to release usable energy from food."
    },

    {
        topic: "heart",
        words: ["heart", "function of heart"],
        answer: "The heart is a muscular organ that pumps blood throughout the body."
    },

    {
        topic: "brain",
        words: ["brain", "function of brain"],
        answer: "The brain is the main control center of the nervous system and is involved in thinking, memory, movement and many body functions."
    },

    {
        topic: "lungs",
        words: ["lungs", "function of lungs"],
        answer: "The lungs exchange oxygen and carbon dioxide between the air and blood."
    },

    {
        topic: "blood",
        words: ["blood", "what is blood"],
        answer: "Blood transports oxygen, nutrients, hormones and waste products around the body."
    },

    {
        topic: "red blood cells",
        words: ["red blood cells", "rbc", "red blood cell"],
        answer: "Red blood cells mainly transport oxygen using a protein called haemoglobin."
    },

    {
        topic: "white blood cells",
        words: ["white blood cells", "wbc", "white blood cell"],
        answer: "White blood cells help the immune system defend the body against infections and other threats."
    },

    {
        topic: "skeleton",
        words: ["skeleton", "human skeleton", "bones"],
        answer: "The skeleton provides support, helps protect internal organs and works with muscles to produce movement."
    },

    {
        topic: "muscles",
        words: ["muscles", "muscle", "what are muscles"],
        answer: "Muscles are tissues that contract to produce movement and help maintain posture."
    },

    {
        topic: "digestive system",
        words: ["digestive system", "digestion", "digestive"],
        answer: "The digestive system breaks food into smaller substances that the body can absorb and use."
    },

    {
        topic: "immune system",
        words: ["immune system", "immunity"],
        answer: "The immune system is the body's defense system against pathogens and other harmful substances."
    },


    // ==================================================
    // CHEMISTRY
    // ==================================================

    {
        topic: "atom",
        words: ["atom", "what is an atom"],
        answer: "An atom is the basic unit of a chemical element. It contains a nucleus and electrons."
    },

    {
        topic: "proton",
        words: ["proton", "what is a proton"],
        answer: "A proton is a positively charged particle found in an atomic nucleus."
    },

    {
        topic: "neutron",
        words: ["neutron", "what is a neutron"],
        answer: "A neutron is a particle with no electric charge found in an atomic nucleus."
    },

    {
        topic: "electron",
        words: ["electron", "what is an electron"],
        answer: "An electron is a negatively charged subatomic particle found around an atomic nucleus."
    },

    {
        topic: "element",
        words: ["chemical element", "what is an element"],
        answer: "A chemical element is a pure substance whose atoms have the same number of protons."
    },

    {
        topic: "compound",
        words: ["compound", "chemical compound"],
        answer: "A compound is a substance formed when atoms of two or more different elements chemically combine."
    },

    {
        topic: "mixture",
        words: ["mixture", "what is a mixture"],
        answer: "A mixture contains two or more substances that are physically combined rather than chemically bonded."
    },

    {
        topic: "water",
        words: ["water", "h2o", "formula of water"],
        answer: "Water is a compound made of hydrogen and oxygen. Its chemical formula is H₂O."
    },

    {
        topic: "oxygen",
        words: ["oxygen", "what is oxygen"],
        answer: "Oxygen is a chemical element represented by O and is important for respiration and many chemical reactions."
    },

    {
        topic: "carbon dioxide",
        words: ["carbon dioxide", "co2"],
        answer: "Carbon dioxide is a compound containing one carbon atom and two oxygen atoms. Its formula is CO₂."
    },


    // ==================================================
    // MATHEMATICS
    // ==================================================

    {
        topic: "pi",
        words: ["pi", "value of pi"],
        answer: "Pi, written as π, is the ratio of a circle's circumference to its diameter. Its approximate value is 3.14159."
    },

    {
        topic: "prime number",
        words: ["prime number", "what is a prime number"],
        answer: "A prime number is a whole number greater than 1 with exactly two positive factors: 1 and itself."
    },

    {
        topic: "composite number",
        words: ["composite number", "what is composite number"],
        answer: "A composite number is a whole number greater than 1 that has more than two positive factors."
    },

    {
        topic: "fraction",
        words: ["fraction", "what is a fraction"],
        answer: "A fraction represents a part of a whole and is usually written with a numerator over a denominator."
    },

    {
        topic: "percentage",
        words: ["percentage", "percent", "what is percentage"],
        answer: "A percentage expresses a quantity as a fraction out of 100."
    },

    {
        topic: "algebra",
        words: ["algebra", "what is algebra"],
        answer: "Algebra uses variables, numbers and mathematical operations to represent relationships and solve problems."
    },

    {
        topic: "equation",
        words: ["equation", "what is an equation"],
        answer: "An equation is a mathematical statement that says two expressions are equal."
    },

    {
        topic: "triangle",
        words: ["triangle", "what is a triangle"],
        answer: "A triangle is a polygon with three sides and three angles."
    },

    {
        topic: "circle",
        words: ["circle", "what is a circle"],
        answer: "A circle is a set of points in a plane that are all the same distance from a fixed center."
    },

    {
        topic: "pythagoras",
        words: ["pythagoras", "pythagorean theorem", "pythagoras theorem"],
        answer: "The Pythagorean theorem states that in a right triangle, a² + b² = c², where c is the hypotenuse."
    },


    // ==================================================
    // TECHNOLOGY
    // ==================================================

    {
        topic: "artificial intelligence",
        words: ["ai", "artificial intelligence", "what is ai"],
        answer: "Artificial intelligence is technology that enables computers to perform tasks involving abilities such as pattern recognition, language processing and decision-making."
    },

    {
        topic: "machine learning",
        words: ["machine learning", "what is machine learning"],
        answer: "Machine learning is a type of AI in which systems learn patterns from data and use those patterns to make predictions or decisions."
    },

    {
        topic: "computer",
        words: ["computer", "what is a computer"],
        answer: "A computer is an electronic machine that processes data according to instructions."
    },

    {
        topic: "internet",
        words: ["internet", "what is internet"],
        answer: "The Internet is a worldwide network of interconnected computer networks and devices."
    },

    {
        topic: "website",
        words: ["website", "what is a website"],
        answer: "A website is a collection of related web pages and resources that can be accessed through the Internet."
    },

    {
        topic: "html",
        words: ["html", "what is html"],
        answer: "HTML stands for HyperText Markup Language and is used to structure content on web pages."
    },

    {
        topic: "css",
        words: ["css", "what is css"],
        answer: "CSS stands for Cascading Style Sheets and controls the appearance and layout of web pages."
    },

    {
        topic: "javascript",
        words: ["javascript", "what is javascript", "js"],
        answer: "JavaScript is a programming language commonly used to make websites interactive."
    },

    {
        topic: "github",
        words: ["github", "what is github"],
        answer: "GitHub is a platform used to host, collaborate on and manage software projects using Git."
    },


    // ==================================================
    // GENERAL KNOWLEDGE
    // ==================================================

    {
        topic: "india",
        words: ["india", "what is india"],
        answer: "India is a country in South Asia with a rich history, diverse cultures and many languages."
    },

    {
        topic: "capital of india",
        words: ["capital of india", "india capital"],
        answer: "The capital of India is New Delhi."
    },

    {
        topic: "continents",
        words: ["continents", "how many continents"],
        answer: "The commonly taught model has seven continents: Asia, Africa, North America, South America, Antarctica, Europe and Australia."
    },

    {
        topic: "oceans",
        words: ["oceans", "how many oceans"],
        answer: "The commonly recognized five oceans are the Pacific, Atlantic, Indian, Southern and Arctic Oceans."
    },

    {
        topic: "rainbow",
        words: ["rainbow", "how rainbow forms", "how is rainbow formed"],
        answer: "A rainbow forms when sunlight is refracted, reflected and dispersed by water droplets."
    },

    {
        topic: "blue sky",
        words: ["why sky blue", "why is the sky blue", "blue sky"],
        answer: "The sky usually appears blue because Earth's atmosphere scatters shorter blue wavelengths of sunlight more strongly."
    },

    {
        topic: "water boiling point",
        words: ["boiling point of water", "when does water boil"],
        answer: "At standard atmospheric pressure, water boils at 100 degrees Celsius."
    },

    {
        topic: "water freezing point",
        words: ["freezing point of water", "when does water freeze"],
        answer: "At standard atmospheric pressure, water freezes at 0 degrees Celsius."
    },

    {
        topic: "largest ocean",
        words: ["largest ocean", "biggest ocean"],
        answer: "The Pacific Ocean is the largest ocean on Earth."
    },

    {
        topic: "largest continent",
        words: ["largest continent", "biggest continent"],
        answer: "Asia is the largest continent by area and population."
    }

];
// ======================================================
// HUMAN CONVERSATION
// ======================================================

// ======================================================
// PROJECT BRILLIANT
// PART 12 — HUMAN INTERACTION ENGINE
// ======================================================

const conversationPatterns = [

    // ==================================================
    // GREETINGS
    // ==================================================

    {
        words: [
            "hi",
            "hello",
            "hey",
            "hii",
            "hiii",
            "good morning",
            "good afternoon",
            "good evening"
        ],

        answers: [
            "Hey! What's on your mind?",
            "Hello! What would you like to talk about?",
            "Hi! I'm ready to chat.",
            "Hey there! What can we explore today?"
        ]
    },


    // ==================================================
    // HOW ARE YOU
    // ==================================================

    {
        words: [
            "how are you",
            "how r u",
            "how are u",
            "how are you doing",
            "how do you feel"
        ],

        answers: [
            "I'm doing great and ready to help!",
            "I'm doing well. What's happening with you?",
            "I'm ready for our next conversation!"
        ]
    },


    // ==================================================
    // BOREDOM
    // ==================================================

    {
        words: [
            "i am bored",
            "im bored",
            "i am so bored",
            "im so bored",
            "bored"
        ],

        answers: [
            "Let's fix that! I can give you a riddle, quiz, fact or challenge.",
            "Boredom detected. Want a brain challenge?",
            "Let's make things interesting. Pick science, space, maths, technology or a random challenge."
        ]
    },


    // ==================================================
    // HAPPINESS
    // ==================================================

    {
        words: [
            "i am happy",
            "im happy",
            "i feel happy",
            "feeling happy",
            "i am feeling good"
        ],

        answers: [
            "That's great! What's making you happy?",
            "Awesome! Tell me what happened.",
            "Nice! I want to hear about it."
        ]
    },


    // ==================================================
    // EXCITEMENT
    // ==================================================

    {
        words: [
            "i am excited",
            "im excited",
            "so excited",
            "i feel excited",
            "excited"
        ],

        answers: [
            "Awesome! What are you excited about?",
            "Nice! Tell me what's happening.",
            "I can sense the excitement! What's going on?"
        ]
    },


    // ==================================================
    // SADNESS
    // ==================================================

    {
        words: [
            "i am sad",
            "im sad",
            "feeling sad",
            "i feel sad",
            "bad day"
        ],

        answers: [
            "I'm sorry you're having a rough day. Want to talk about it?",
            "That doesn't sound like a great day. I'm here to listen.",
            "If you want, tell me what happened."
        ]
    },


    // ==================================================
    // ANGER
    // ==================================================

    {
        words: [
            "i am angry",
            "im angry",
            "i am mad",
            "im mad",
            "i am annoyed",
            "im annoyed"
        ],

        answers: [
            "Sounds like something really annoyed you. What happened?",
            "I hear you. Want to tell me what made you angry?",
            "Take a moment. You can tell me what happened."
        ]
    },


    // ==================================================
    // CONFUSION
    // ==================================================

    {
        words: [
            "i am confused",
            "im confused",
            "i don't understand",
            "i dont understand",
            "i am not understanding",
            "i don't get it",
            "i dont get it"
        ],

        answers: [
            "No problem. Tell me which part is confusing.",
            "That's okay. Let's break it down step by step.",
            "Give me the question and I'll explain it simply."
        ]
    },


    // ==================================================
    // TIRED
    // ==================================================

    {
        words: [
            "i am tired",
            "im tired",
            "feeling tired",
            "i feel tired"
        ],

        answers: [
            "Sounds like you've had a long day. What made you tired?",
            "Maybe a short break would help. Want to chat instead?",
            "Sounds tiring. Tell me about your day."
        ]
    },


    // ==================================================
    // STUDYING
    // ==================================================

    {
        words: [
            "i need to study",
            "i have to study",
            "help me study",
            "lets study",
            "let's study",
            "study with me"
        ],

        answers: [
            "Absolutely! Tell me the subject and I'll help you.",
            "Study mode activated. What subject are we working on?",
            "Let's do it. Give me your topic or question."
        ]
    },


    // ==================================================
    // HOMEWORK
    // ==================================================

    {
        words: [
            "help with homework",
            "homework help",
            "i have homework",
            "help me with homework"
        ],

        answers: [
            "Sure! Send me the question and we'll work through it.",
            "Of course. What subject is the homework?",
            "Send the problem over and let's solve it."
        ]
    },


    // ==================================================
    // MOTIVATION
    // ==================================================

    {
        words: [
            "motivate me",
            "i need motivation",
            "give me motivation",
            "motivation please",
            "motivate me to study"
        ],

        answers: [
            "You don't need to finish everything at once. Start with the next small step.",
            "Focus on progress, not perfection. One question at a time.",
            "Start for just a few minutes. Getting started is often the hardest part."
        ]
    },


    // ==================================================
    // JOKES
    // ==================================================

    {
        words: [
            "tell me a joke",
            "make me laugh",
            "joke please",
            "say a joke"
        ],

        answers: [
            "Why did the computer go to the doctor? Because it had a virus!",
            "Why was the maths book sad? It had too many problems.",
            "What do you call a computer that sings? A-Dell!"
        ]
    },


    // ==================================================
    // RIDDLES
    // ==================================================

    {
        words: [
            "give me a riddle",
            "tell me a riddle",
            "riddle",
            "brain teaser"
        ],

        answers: [
            "Here's one: I have keys but no locks, space but no room. What am I? Think about it!",
            "Brain teaser: What has hands but cannot clap?",
            "Here's a challenge: What gets wetter the more it dries?"
        ]
    },


    // ==================================================
    // FACTS
    // ==================================================

    {
        words: [
            "tell me a fact",
            "give me a fact",
            "random fact",
            "interesting fact",
            "fun fact"
        ],

        answers: [
            "Fun fact: a day on Venus is longer than its year.",
            "Fun fact: octopuses have three hearts.",
            "Fun fact: lightning can heat the surrounding air to extremely high temperatures."
        ]
    },


    // ==================================================
    // QUIZ
    // ==================================================

    {
        words: [
            "quiz me",
            "give me a quiz",
            "start a quiz",
            "test me",
            "ask me questions"
        ],

        answers: [
            "Quiz mode sounds good! Choose a topic: science, maths, space, biology or general knowledge.",
            "Let's test your brain! Pick a subject.",
            "Ready! Tell me the topic for your quiz."
        ]
    },


    // ==================================================
    // THANKS
    // ==================================================

    {
        words: [
            "thank you",
            "thanks",
            "thank u",
            "thanks brilliant"
        ],

        answers: [
            "You're welcome!",
            "Anytime!",
            "Glad I could help!",
            "That's what I'm here for."
        ]
    },


    // ==================================================
    // COMPLIMENT
    // ==================================================

    {
        words: [
            "you are smart",
            "you are amazing",
            "you are helpful",
            "brilliant is smart",
            "good job",
            "nice job"
        ],

        answers: [
            "Thanks! I'm getting better with every part of Project Brilliant.",
            "I appreciate that!",
            "Thanks! Let's keep building Brilliant."
        ]
    },


    // ==================================================
    // CONFIRMATION
    // ==================================================

    {
        words: [
            "okay",
            "ok",
            "alright",
            "got it",
            "understood",
            "i understand"
        ],

        answers: [
            "Great!",
            "Perfect!",
            "Awesome. What's next?",
            "Got it!"
        ]
    },


    // ==================================================
    // CASUAL CONVERSATION
    // ==================================================

    {
        words: [
            "talk to me",
            "lets talk",
            "let's talk",
            "can we talk",
            "i want to talk"
        ],

        answers: [
            "Absolutely. What's on your mind?",
            "Sure! Pick any topic.",
            "Of course. Let's talk!"
        ]
    },


    // ==================================================
    // GOODBYE
    // ==================================================

    {
        words: [
            "bye",
            "goodbye",
            "see you",
            "see ya",
            "i am leaving",
            "im leaving"
        ],

        answers: [
            "Bye! Come back whenever you want to talk.",
            "See you later!",
            "Take care! I'll be here when you return."
        ]
    }

];


// ======================================================
// FIND HUMAN CONVERSATION
// ======================================================

function findConversation(text) {

    const cleanText =
        normalizeQuestion(text);


    let bestResponse = null;

    let bestScore = 0;


    for (const pattern of conversationPatterns) {

        for (const phrase of pattern.words) {

            const score =
                calculateSimilarity(
                    cleanText,
                    phrase
                );


            if (score > bestScore) {

                bestScore = score;

                bestResponse = pattern;

            }

        }

    }


    if (
        bestResponse &&
        bestScore >= 60
    ) {

        return randomAnswer(
            bestResponse.answers
        );

    }


    return null;

}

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

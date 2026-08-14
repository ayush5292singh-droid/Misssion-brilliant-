// ======================================================
// PROJECT BRILLIANT
// PART 8 — LARGE KNOWLEDGE ENGINE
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
// STATE
// ======================================================

let currentMode = "question";

let conversation = [];

let lastUserMessage = "";
let lastAIMessage = "";
let lastTopic = "";

let responseHistory = [];

const MAX_MEMORY = 20;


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


        lastAIMessage = answer;


        trimMemory();

        rememberResponse(answer);


        statusText.textContent =
            "Brilliant is ready...";


        speak(answer);


    }, 350);

}


// ======================================================
// BUTTON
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
// NORMALIZE
// ======================================================

function normalize(text) {

    return text
        .toLowerCase()
        .replace(/[?!.,;:'"]/g, "")
        .replace(/\s+/g, " ")
        .trim();

}


// ======================================================
// KEYWORD CHECK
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

    if (responseHistory.length > 15) {

        responseHistory.shift();

    }

}


// ======================================================
// RANDOM RESPONSE
// ======================================================

function randomAnswer(answers) {

    const available =
        answers.filter(function (answer) {

            return !responseHistory.includes(answer);

        });


    const pool =
        available.length > 0
            ? available
            : answers;


    return pool[
        Math.floor(
            Math.random() * pool.length
        )
    ];

}


// ======================================================
// KNOWLEDGE DATABASE
// ======================================================

const knowledge = [

    // ==================================================
    // SPACE
    // ==================================================

    {
        topic: "sun",
        keywords: ["sun", "what is the sun"],
        answer: "The Sun is the star at the center of our solar system. It provides most of the energy that drives Earth's climate and supports life."
    },

    {
        topic: "moon",
        keywords: ["moon", "what is the moon"],
        answer: "The Moon is Earth's natural satellite. It orbits Earth and reflects sunlight."
    },

    {
        topic: "earth",
        keywords: ["earth", "what is earth", "planet earth"],
        answer: "Earth is the third planet from the Sun and the only planet currently known to support life."
    },

    {
        topic: "mars",
        keywords: ["mars", "red planet"],
        answer: "Mars is the fourth planet from the Sun and is often called the Red Planet."
    },

    {
        topic: "mercury",
        keywords: ["mercury", "planet mercury"],
        answer: "Mercury is the smallest planet and the closest planet to the Sun."
    },

    {
        topic: "venus",
        keywords: ["venus", "planet venus"],
        answer: "Venus is the second planet from the Sun and has a very thick, hot atmosphere."
    },

    {
        topic: "jupiter",
        keywords: ["jupiter", "largest planet", "biggest planet"],
        answer: "Jupiter is the largest planet in our solar system and is a gas giant."
    },

    {
        topic: "saturn",
        keywords: ["saturn", "rings of saturn"],
        answer: "Saturn is a gas giant famous for its large and beautiful ring system."
    },

    {
        topic: "uranus",
        keywords: ["uranus", "planet uranus"],
        answer: "Uranus is an ice giant that rotates with a very large axial tilt."
    },

    {
        topic: "neptune",
        keywords: ["neptune", "planet neptune"],
        answer: "Neptune is the eighth and farthest recognized planet from the Sun."
    },

    {
        topic: "solar system",
        keywords: ["solar system", "planets in solar system"],
        answer: "The Solar System contains the Sun, eight recognized planets, dwarf planets, moons, asteroids, comets and other objects."
    },

    {
        topic: "black hole",
        keywords: ["black hole", "black holes"],
        answer: "A black hole is a region of spacetime where gravity is so strong that, beyond its event horizon, light cannot escape."
    },

    {
        topic: "galaxy",
        keywords: ["galaxy", "what is a galaxy"],
        answer: "A galaxy is a huge system of stars, gas, dust and other matter held together by gravity."
    },

    {
        topic: "milky way",
        keywords: ["milky way", "our galaxy"],
        answer: "The Milky Way is the galaxy containing our Solar System."
    },


    // ==================================================
    // PHYSICS
    // ==================================================

    {
        topic: "gravity",
        keywords: ["gravity", "what is gravity", "why things fall"],
        answer: "Gravity is an attractive interaction between masses. Earth's gravity pulls objects toward its center."
    },

    {
        topic: "force",
        keywords: ["force", "what is force"],
        answer: "A force is a push or pull that can change an object's motion or shape."
    },

    {
        topic: "energy",
        keywords: ["energy", "what is energy"],
        answer: "Energy is the ability to cause change or do work. It exists in many forms, including kinetic, potential, thermal and chemical energy."
    },

    {
        topic: "motion",
        keywords: ["motion", "what is motion"],
        answer: "Motion is a change in an object's position over time relative to a reference point."
    },

    {
        topic: "speed",
        keywords: ["speed", "what is speed"],
        answer: "Speed tells us how quickly distance is covered. Speed equals distance divided by time."
    },

    {
        topic: "velocity",
        keywords: ["velocity", "what is velocity"],
        answer: "Velocity describes both the speed of an object and its direction of motion."
    },

    {
        topic: "acceleration",
        keywords: ["acceleration", "what is acceleration"],
        answer: "Acceleration is the rate at which velocity changes with time."
    },

    {
        topic: "friction",
        keywords: ["friction", "what is friction"],
        answer: "Friction is a force that opposes relative motion between surfaces in contact."
    },

    {
        topic: "mass",
        keywords: ["mass", "what is mass"],
        answer: "Mass is a measure of the amount of matter in an object."
    },

    {
        topic: "weight",
        keywords: ["weight", "what is weight"],
        answer: "Weight is the gravitational force acting on an object's mass."
    },

    {
        topic: "light",
        keywords: ["light", "what is light"],
        answer: "Light is electromagnetic radiation. In a vacuum, it travels at approximately 300,000 kilometres per second."
    },

    {
        topic: "sound",
        keywords: ["sound", "what is sound"],
        answer: "Sound is a mechanical wave produced by vibrations and requires a medium such as air, water or a solid to travel."
    },

    {
        topic: "temperature",
        keywords: ["temperature", "what is temperature"],
        answer: "Temperature describes how hot or cold something is and is related to the average kinetic energy of its particles."
    },

    {
        topic: "pressure",
        keywords: ["pressure", "what is pressure"],
        answer: "Pressure is force distributed over an area. It is commonly measured in pascals."
    },


    // ==================================================
    // CHEMISTRY
    // ==================================================

    {
        topic: "atom",
        keywords: ["atom", "what is an atom"],
        answer: "An atom is the basic unit of a chemical element. It contains a nucleus and electrons."
    },

    {
        topic: "element",
        keywords: ["chemical element", "what is an element"],
        answer: "A chemical element is a pure substance whose atoms have the same number of protons."
    },

    {
        topic: "compound",
        keywords: ["compound", "chemical compound"],
        answer: "A compound is a substance formed when atoms of two or more different elements chemically combine."
    },

    {
        topic: "mixture",
        keywords: ["mixture", "what is a mixture"],
        answer: "A mixture contains two or more substances that are physically combined rather than chemically bonded."
    },

    {
        topic: "water",
        keywords: ["water", "h2o", "formula of water"],
        answer: "Water is a compound made from hydrogen and oxygen. Its chemical formula is H₂O."
    },

    {
        topic: "oxygen",
        keywords: ["oxygen", "what is oxygen"],
        answer: "Oxygen is a chemical element represented by O. It is important for respiration and many chemical reactions."
    },

    {
        topic: "hydrogen",
        keywords: ["hydrogen", "what is hydrogen"],
        answer: "Hydrogen is the lightest chemical element and has the symbol H."
    },

    {
        topic: "carbon",
        keywords: ["carbon", "what is carbon"],
        answer: "Carbon is a chemical element with the symbol C. It is especially important in organic chemistry and living organisms."
    },

    {
        topic: "acid",
        keywords: ["acid", "what is an acid"],
        answer: "An acid is a substance that can donate hydrogen ions in aqueous solution and generally has a pH below 7."
    },

    {
        topic: "base",
        keywords: ["base", "what is a base"],
        answer: "A base is a substance that can accept hydrogen ions or produce hydroxide ions in water."
    },

    {
        topic: "ph",
        keywords: ["ph", "what is ph"],
        answer: "pH is a scale commonly used to describe how acidic or basic an aqueous solution is."
    },


    // ==================================================
    // BIOLOGY
    // ==================================================

    {
        topic: "cell",
        keywords: ["cell", "what is a cell", "basic unit of life"],
        answer: "A cell is the basic structural and functional unit of living organisms."
    },

    {
        topic: "dna",
        keywords: ["dna", "genetic material"],
        answer: "DNA is a molecule that stores genetic information in living organisms."
    },

    {
        topic: "photosynthesis",
        keywords: ["photosynthesis", "plants make food"],
        answer: "Photosynthesis is the process by which plants use light energy, water and carbon dioxide to produce sugars and release oxygen."
    },

    {
        topic: "respiration",
        keywords: ["respiration", "cellular respiration"],
        answer: "Cellular respiration is a set of processes cells use to release usable energy from nutrients."
    },

    {
        topic: "heart",
        keywords: ["heart", "function of heart"],
        answer: "The heart is a muscular organ that pumps blood throughout the body."
    },

    {
        topic: "brain",
        keywords: ["brain", "function of brain"],
        answer: "The brain is the main control center of the nervous system and is involved in thinking, memory, movement and many body functions."
    },

    {
        topic: "lungs",
        keywords: ["lungs", "function of lungs"],
        answer: "The lungs exchange oxygen and carbon dioxide between the air and the blood."
    },

    {
        topic: "blood",
        keywords: ["blood", "what is blood"],
        answer: "Blood transports oxygen, nutrients, hormones and waste products around the body."
    },

    {
        topic: "bones",
        keywords: ["bones", "how many bones"],
        answer: "A typical adult human skeleton has 206 bones."
    },

    {
        topic: "muscles",
        keywords: ["muscle", "muscles", "what are muscles"],
        answer: "Muscles are tissues that can contract and help produce movement and maintain posture."
    },

    {
        topic: "digestive system",
        keywords: ["digestive system", "digestion"],
        answer: "The digestive system breaks food into nutrients that the body can absorb and use."
    },

    {
        topic: "nervous system",
        keywords: ["nervous system", "what is nervous system"],
        answer: "The nervous system coordinates communication and control throughout the body using the brain, spinal cord and nerves."
    },


    // ==================================================
    // MATHEMATICS
    // ==================================================

    {
        topic: "pi",
        keywords: ["pi", "value of pi"],
        answer: "π, or pi, is the ratio of a circle's circumference to its diameter. Its approximate value is 3.14159."
    },

    {
        topic: "prime number",
        keywords: ["prime number", "what is a prime number"],
        answer: "A prime number is a whole number greater than 1 with exactly two positive factors: 1 and itself."
    },

    {
        topic: "fraction",
        keywords: ["fraction", "what is a fraction"],
        answer: "A fraction represents a part of a whole and is normally written using a numerator and denominator."
    },

    {
        topic: "percentage",
        keywords: ["percentage", "percent", "what is percentage"],
        answer: "A percentage expresses a number as a fraction of 100."
    },

    {
        topic: "algebra",
        keywords: ["algebra", "what is algebra"],
        answer: "Algebra uses symbols and variables to represent numbers and relationships."
    },

    {
        topic: "triangle",
        keywords: ["triangle", "what is a triangle"],
        answer: "A triangle is a polygon with three sides and three angles."
    },

    {
        topic: "square",
        keywords: ["square", "what is a square"],
        answer: "A square is a quadrilateral with four equal sides and four right angles."
    },

    {
        topic: "rectangle",
        keywords: ["rectangle", "what is a rectangle"],
        answer: "A rectangle is a quadrilateral with four right angles and opposite sides equal in length."
    },

    {
        topic: "circle",
        keywords: ["circle", "what is a circle"],
        answer: "A circle is a set of points in a plane that are all the same distance from a fixed center."
    },

    {
        topic: "area",
        keywords: ["area", "what is area"],
        answer: "Area measures the amount of two-dimensional surface inside a shape."
    },

    {
        topic: "perimeter",
        keywords: ["perimeter", "what is perimeter"],
        answer: "Perimeter is the total distance around the boundary of a two-dimensional shape."
    },

    {
        topic: "average",
        keywords: ["average", "mean", "what is average"],
        answer: "The arithmetic mean is found by adding all values and dividing by the number of values."
    },


    // ==================================================
    // TECHNOLOGY
    // ==================================================

    {
        topic: "ai",
        keywords: ["ai", "artificial intelligence", "what is ai"],
        answer: "Artificial intelligence is technology designed to perform tasks involving abilities such as pattern recognition, language processing and decision-making."
    },

    {
        topic: "internet",
        keywords: ["internet", "what is internet"],
        answer: "The Internet is a worldwide network of connected computer networks and devices."
    },

    {
        topic: "website",
        keywords: ["website", "what is a website"],
        answer: "A website is a collection of related web pages and resources accessible through the Internet."
    },

    {
        topic: "html",
        keywords: ["html", "what is html"],
        answer: "HTML stands for HyperText Markup Language and is used to structure content on web pages."
    },

    {
        topic: "css",
        keywords: ["css", "what is css"],
        answer: "CSS stands for Cascading Style Sheets and is used to control the appearance and layout of web pages."
    },

    {
        topic: "javascript",
        keywords: ["javascript", "what is javascript", "js"],
        answer: "JavaScript is a programming language commonly used to make websites and applications interactive."
    },

    {
        topic: "algorithm",
        keywords: ["algorithm", "what is algorithm"],
        answer: "An algorithm is a step-by-step procedure for solving a problem or completing a task."
    },

    {
        topic: "computer",
        keywords: ["computer", "what is a computer"],
        answer: "A computer is an electronic machine that processes data according to instructions."
    },

    {
        topic: "cpu",
        keywords: ["cpu", "processor", "what is cpu"],
        answer: "The CPU, or central processing unit, executes instructions and performs calculations in a computer."
    },

    {
        topic: "ram",
        keywords: ["ram", "what is ram"],
        answer: "RAM is temporary computer memory used to hold data and programs that are actively being used."
    },

    {
        topic: "storage",
        keywords: ["storage", "computer storage"],
        answer: "Computer storage keeps data for longer periods using technologies such as SSDs and hard drives."
    },


    // ==================================================
    // GENERAL KNOWLEDGE
    // ==================================================

    {
        topic: "india",
        keywords: ["india", "what is india"],
        answer: "India is a country in South Asia and is one of the world's most populous countries."
    },

    {
        topic: "capital of india",
        keywords: ["capital of india", "india capital"],
        answer: "The capital of India is New Delhi."
    },

    {
        topic: "earth continents",
        keywords: ["continents", "how many continents"],
        answer: "The commonly taught model has seven continents: Asia, Africa, North America, South America, Antarctica, Europe and Australia."
    },

    {
        topic: "oceans",
        keywords: ["oceans", "how many oceans"],
        answer: "The commonly recognized five oceans are the Pacific, Atlantic, Indian, Southern and Arctic Oceans."
    },

    {
        topic: "rain",
        keywords: ["rain", "how rain forms", "what is rain"],
        answer: "Rain forms when water vapor condenses into droplets in clouds and the droplets become heavy enough to fall."
    },

    {
        topic: "rainbow",
        keywords: ["rainbow", "how rainbow forms"],
        answer: "A rainbow forms when sunlight is refracted, reflected and dispersed by water droplets."
    },

    {
        topic: "sky",
        keywords: ["why sky blue", "why is the sky blue", "blue sky"],
        answer: "The daytime sky usually appears blue because Earth's atmosphere scatters shorter blue wavelengths of sunlight more strongly than longer wavelengths."
    },

    {
        topic: "day night",
        keywords: ["day and night", "why day night", "day night happens"],
        answer: "Day and night happen because Earth rotates on its axis. The side facing the Sun experiences day."
    },

    {
        topic: "seasons",
        keywords: ["seasons", "why seasons happen"],
        answer: "Seasons occur mainly because Earth's axis is tilted as Earth orbits the Sun."
    },

    {
        topic: "calendar",
        keywords: ["calendar", "what is calendar"],
        answer: "A calendar is a system for organizing and measuring days, weeks, months and years."
    }

];
// ======================================================
// HUMAN CONVERSATION ENGINE
// ======================================================

const conversationPatterns = [

    // --------------------------------------------------
    // GREETINGS
    // --------------------------------------------------

    {
        keywords: [
            "hello",
            "hi",
            "hey",
            "hii",
            "helo",
            "good morning",
            "good afternoon",
            "good evening"
        ],

        replies: [
            "Hey! What's on your mind?",
            "Hello! What would you like to talk about?",
            "Hi! I'm ready. What's up?",
            "Hey! How's your day going?"
        ]
    },


    // --------------------------------------------------
    // HOW ARE YOU
    // --------------------------------------------------

    {
        keywords: [
            "how are you",
            "how r u",
            "how are u",
            "are you okay",
            "how are things"
        ],

        replies: [
            "I'm doing great and ready to chat!",
            "I'm doing well! What's on your mind?",
            "I'm ready to help. What should we talk about?"
        ]
    },


    // --------------------------------------------------
    // BORED
    // --------------------------------------------------

    {
        keywords: [
            "im bored",
            "i am bored",
            "so bored",
            "nothing to do",
            "bored"
        ],

        replies: [
            "Boredom detected! Want a brain teaser, interesting fact, joke or challenge?",
            "Let's fix that. Pick one: quiz, riddle, fact or challenge.",
            "How about a random challenge? Ask me something difficult!"
        ]
    },


    // --------------------------------------------------
    // HAPPY
    // --------------------------------------------------

    {
        keywords: [
            "im happy",
            "i am happy",
            "feeling happy",
            "im so happy",
            "i am so happy"
        ],

        replies: [
            "That's great! What's making you happy?",
            "Awesome! Tell me what happened.",
            "Nice! I want to hear about it."
        ]
    },


    // --------------------------------------------------
    // EXCITED
    // --------------------------------------------------

    {
        keywords: [
            "im excited",
            "i am excited",
            "so excited",
            "feeling excited"
        ],

        replies: [
            "That's awesome! What are you excited about?",
            "I can tell! What's happening?",
            "Nice! Tell me what you're excited about."
        ]
    },


    // --------------------------------------------------
    // TIRED
    // --------------------------------------------------

    {
        keywords: [
            "im tired",
            "i am tired",
            "feeling tired",
            "so tired"
        ],

        replies: [
            "Sounds like you could use a little break. Want to chat about something relaxing?",
            "Take things one step at a time. What made you tired?",
            "Sounds like you've had a long day."
        ]
    },


    // --------------------------------------------------
    // CONFUSED
    // --------------------------------------------------

    {
        keywords: [
            "im confused",
            "i am confused",
            "i dont understand",
            "i don't understand",
            "confused"
        ],

        replies: [
            "No problem. Tell me exactly which part is confusing.",
            "Let's break it down step by step.",
            "That's okay. Give me the question and I'll explain it simply."
        ]
    },


    // --------------------------------------------------
    // SAD / HAVING A BAD DAY
    // --------------------------------------------------

    {
        keywords: [
            "im sad",
            "i am sad",
            "feeling sad",
            "bad day",
            "terrible day",
            "rough day"
        ],

        replies: [
            "I'm sorry you're having a rough day. Want to talk about what's bothering you?",
            "That doesn't sound like a great day. I'm here to listen.",
            "Sometimes a bad day can really drain you. Want to tell me about it?"
        ]
    },


    // --------------------------------------------------
    // ANGRY
    // --------------------------------------------------

    {
        keywords: [
            "im angry",
            "i am angry",
            "im mad",
            "i am mad",
            "feeling angry"
        ],

        replies: [
            "Sounds like something really annoyed you. What happened?",
            "I hear you. Want to tell me what made you angry?",
            "Take a moment. If you want, you can tell me what happened."
        ]
    },


    // --------------------------------------------------
    // SURPRISED
    // --------------------------------------------------

    {
        keywords: [
            "no way",
            "really",
            "really?",
            "seriously",
            "seriously?",
            "wow",
            "woah"
        ],

        replies: [
            "Yep! Pretty interesting, right?",
            "I know, right? There's a lot to discover.",
            "Surprising, isn't it?"
        ]
    },


    // --------------------------------------------------
    // INTEREST
    // --------------------------------------------------

    {
        keywords: [
            "thats interesting",
            "that's interesting",
            "interesting",
            "very interesting",
            "that is interesting"
        ],

        replies: [
            "Glad you found it interesting!",
            "There's actually a lot more to that topic.",
            "Exactly! Want to explore it further?"
        ]
    },


    // --------------------------------------------------
    // COOL
    // --------------------------------------------------

    {
        keywords: [
            "cool",
            "thats cool",
            "that's cool",
            "pretty cool",
            "awesome"
        ],

        replies: [
            "Glad you think so!",
            "Right? Science and technology can be pretty amazing.",
            "Absolutely!"
        ]
    },


    // --------------------------------------------------
    // THANK YOU
    // --------------------------------------------------

    {
        keywords: [
            "thank you",
            "thanks",
            "thank u",
            "thx"
        ],

        replies: [
            "You're welcome!",
            "Anytime!",
            "Glad I could help!",
            "Of course!"
        ]
    },


    // --------------------------------------------------
    // PRAISE
    // --------------------------------------------------

    {
        keywords: [
            "you are smart",
            "you're smart",
            "you are awesome",
            "you're awesome",
            "good job",
            "well done",
            "you are great"
        ],

        replies: [
            "Thanks! I appreciate that.",
            "Thank you!",
            "Glad I'm helping!"
        ]
    },


    // --------------------------------------------------
    // DON'T KNOW
    // --------------------------------------------------

    {
        keywords: [
            "i dont know",
            "i don't know",
            "idk",
            "not sure",
            "i am not sure",
            "im not sure"
        ],

        replies: [
            "That's okay. We can figure it out together.",
            "No problem. We can start with what you do know.",
            "That's completely fine. Want me to explain the basics?"
        ]
    },


    // --------------------------------------------------
    // OKAY
    // --------------------------------------------------

    {
        keywords: [
            "okay",
            "ok",
            "alright",
            "fine",
            "got it",
            "i understand"
        ],

        replies: [
            "Great!",
            "Perfect!",
            "Awesome. What's next?",
            "Got it!"
        ]
    },


    // --------------------------------------------------
    // AGREEMENT
    // --------------------------------------------------

    {
        keywords: [
            "yes",
            "yeah",
            "yep",
            "yup",
            "sure",
            "of course"
        ],

        replies: [
            "Great!",
            "Awesome!",
            "Perfect!",
            "Let's go!"
        ]
    },


    // --------------------------------------------------
    // LAUGHTER
    // --------------------------------------------------

    {
        keywords: [
            "lol",
            "lmao",
            "haha",
            "hahaha",
            "😂"
        ],

        replies: [
            "Haha!",
            "Glad you're enjoying it!",
            "That made me smile."
        ]
    },


    // --------------------------------------------------
    // SOMETHING INTERESTING
    // --------------------------------------------------

    {
        keywords: [
            "tell me something interesting",
            "interesting fact",
            "give me a fact",
            "tell me a fact",
            "random fact"
        ],

        replies: [
            "Here's one: a day on Venus is longer than its year.",
            "Here's an interesting one: octopuses have three hearts.",
            "Fun fact: lightning can heat the surrounding air to extremely high temperatures."
        ]
    },


    // --------------------------------------------------
    // WHAT DO YOU THINK
    // --------------------------------------------------

    {
        keywords: [
            "what do you think",
            "what's your opinion",
            "whats your opinion",
            "your opinion"
        ],

        replies: [
            "I can give you a reasoned perspective. What topic are you thinking about?",
            "It depends on the topic. Tell me what you're deciding between.",
            "Interesting question. Give me the context and I'll think it through with you."
        ]
    },


    // --------------------------------------------------
    // TALK
    // --------------------------------------------------

    {
        keywords: [
            "talk to me",
            "lets talk",
            "let's talk",
            "can we talk",
            "chat with me"
        ],

        replies: [
            "Absolutely. Pick any topic!",
            "Sure! What are you thinking about?",
            "Of course. Let's talk!"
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

                // Longer keywords get higher priority.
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


    // WHY

    if (
        text === "why" ||
        text === "but why" ||
        text === "why is that"
    ) {


        if (lastTopic === "gravity") {

            return (
                "Because Earth has mass, it produces a gravitational " +
                "field that attracts objects toward Earth."
            );

        }


        if (lastTopic === "photosynthesis") {

            return (
                "Plants use photosynthesis to convert light energy " +
                "into chemical energy stored in sugars."
            );

        }


        if (lastTopic === "sky") {

            return (
                "The atmosphere scatters shorter wavelengths of sunlight " +
                "more strongly, which makes the sky appear blue during the day."
            );

        }


        if (lastTopic === "seasons") {

            return (
                "Earth's axis is tilted, so different parts of Earth " +
                "receive different amounts of sunlight during the year."
            );

        }


        return (
            "Good question. Tell me which part you mean by 'why' " +
            "and I'll explain it."
        );

    }


    // HOW

    if (
        text === "how" ||
        text === "how so" ||
        text === "how does that work"
    ) {


        if (lastTopic === "gravity") {

            return (
                "Gravity is the attractive interaction between masses. " +
                "Earth's large mass produces a gravitational field around it."
            );

        }


        if (lastTopic === "photosynthesis") {

            return (
                "Plants use light energy to drive chemical reactions " +
                "that use water and carbon dioxide to produce sugars."
            );

        }


        if (lastTopic === "rainbow") {

            return (
                "Light enters water droplets, bends, reflects inside them " +
                "and separates into different wavelengths before reaching our eyes."
            );

        }


        return (
            "I can explain how it works. Tell me which part you'd like to explore."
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
                ". Ask me which part you'd like to explore next."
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

        return (
            "Great! What would you like to explore next?"
        );

    }


    // NO

    if (
        text === "no" ||
        text === "nope" ||
        text === "nah"
    ) {

        return (
            "No problem!"
        );

    }


    return null;

}


// ======================================================
// MAIN AI
// ======================================================

function brilliantAnswer(message) {

    const text = normalize(message);


    // IDENTITY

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


    // PROJECT

    if (
        hasAny(text, [
            "what is project brilliant",
            "project brilliant",
            "tell me about project brilliant"
        ])
    ) {

        return (
            "Project Brilliant is an interactive AI project designed " +
            "to answer questions, understand conversation, repeat messages " +
            "and grow into a large knowledge system."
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
            "I can answer questions, remember recent conversation context, " +
            "handle follow-up questions, repeat your words, explain topics " +
            "and use voice features when supported."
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


    // CONTEXT FIRST

    const context =
        contextAnswer(text);

    if (context) {

        return context;

    }


    // CONVERSATION

    const conversation =
        searchConversation(text);

    if (conversation) {

        return conversation;

    }


    // KNOWLEDGE

    const answer =
        searchKnowledge(text);

    if (answer) {

        return answer;

    }


    // FOLLOW-UP

    if (
        hasAny(text, [
            "what about that",
            "what about it",
            "and it"
        ])
    ) {

        if (lastTopic) {

            return (
                "You're referring to " +
                formatTopic(lastTopic) +
                ". What would you like to know about it?"
            );

        }

    }


    // QUESTION DETECTION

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
            "for that topic in my current knowledge yet. Try asking it " +
            "another way or give me more context."
        );

    }


    return (
        "I'm not completely sure what you mean yet. " +
        "You can ask me a question, tell me something, " +
        "or ask me to explain a topic."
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
        <div class="avatar"></div>

        <div class="bubble">
            ${escapeHTML(text).replace(/\n/g, "<br>")}
        </div>
    `;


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
                "Voice recognition is not supported by this browser."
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


    div.textContent =
        text;


    return div.innerHTML;

}

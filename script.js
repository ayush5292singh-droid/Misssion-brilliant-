// ============================================
// PROJECT BRILLIANT
// PART 1
// MAIN AI ENGINE
// ============================================


// GET ELEMENTS

const input =
    document.getElementById("userInput");

const sendButton =
    document.getElementById("sendButton");

const chatBox =
    document.getElementById("chatBox");

const questionMode =
    document.getElementById("questionMode");

const repeatMode =
    document.getElementById("repeatMode");

const micButton =
    document.getElementById("micButton");

const statusText =
    document.getElementById("status");


// CURRENT MODE

let currentMode = "question";


// ============================================
// QUESTION MODE
// ============================================

questionMode.addEventListener("click", function () {

    currentMode = "question";

    questionMode.classList.add("active");

    repeatMode.classList.remove("active");

    statusText.textContent =
        "Question Mode 🧠";

});


// ============================================
// REPEAT MODE
// ============================================

repeatMode.addEventListener("click", function () {

    currentMode = "repeat";

    repeatMode.classList.add("active");

    questionMode.classList.remove("active");

    statusText.textContent =
        "Repeat Mode 🔁";

});


// ============================================
// SEND MESSAGE
// ============================================

function sendMessage() {

    const text =
        input.value.trim();

    if (text === "") {
        return;
    }


    // SHOW USER MESSAGE

    addUserMessage(text);


    // CLEAR INPUT

    input.value = "";


    // THINKING

    statusText.textContent =
        "Brilliant is thinking...";


    // CREATE RESPONSE

    setTimeout(function () {

        let answer;


        if (currentMode === "repeat") {

            answer = text;

        } else {

            answer =
                brilliantAnswer(text);

        }


        // SHOW AI MESSAGE

        addAIMessage(answer);


        // READY

        statusText.textContent =
            "Brilliant is ready...";


        // SPEAK

        speak(answer);

    }, 500);

}


// ============================================
// SEND BUTTON
// ============================================

sendButton.addEventListener(
    "click",
    sendMessage
);


// ============================================
// ENTER KEY
// ============================================

input.addEventListener(
    "keydown",
    function (event) {

        if (event.key === "Enter") {

            sendMessage();

        }

    }
);


// ============================================
// BASIC AI
// ============================================

function brilliantAnswer(message) {

    const text =
        message.toLowerCase().trim();


    // HELLO

    if (
        text === "hi" ||
        text === "hello" ||
        text === "hey" ||
        text.includes("hello brilliant")
    ) {

        return (
            "Hey! 👋 I'm Brilliant. " +
            "What would you like to talk about?"
        );

    }


    // NAME

    if (
        text.includes("your name") ||
        text.includes("who are you")
    ) {

        return (
            "I'm Brilliant 🤖 — " +
            "your interactive AI assistant."
        );

    }


    // HOW ARE YOU

    if (
        text.includes("how are you") ||
        text.includes("how r u")
    ) {

        return (
            "I'm doing great! ⚡ " +
            "I'm ready to chat with you."
        );

    }


    // THANKS

    if (
        text.includes("thank you") ||
        text.includes("thanks")
    ) {

        return (
            "You're welcome! 😊"
        );

    }


    // BYE

    if (
        text === "bye" ||
        text.includes("goodbye")
    ) {

        return (
            "Bye! 👋 Come back whenever " +
            "you want to talk."
        );

    }


    // HELP

    if (
        text === "help" ||
        text.includes("help me")
    ) {

        return (
            "Of course! 🤝 Ask me a question " +
            "or try Repeat Mode."
        );

    }


    // DEFAULT

    return (
        "That's an interesting question! 🤔 " +
        "My knowledge system is still being " +
        "built. Part 2 will make me much smarter!"
    );

}


// ============================================
// ADD USER MESSAGE
// ============================================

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


// ============================================
// ADD AI MESSAGE
// ============================================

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


// ============================================
// TEXT TO SPEECH
// ============================================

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


// ============================================
// VOICE RECOGNITION
// ============================================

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


// ============================================
// SCROLL CHAT
// ============================================

function scrollChat() {

    chatBox.scrollTop =
        chatBox.scrollHeight;

}


// ============================================
// SECURITY
// ============================================

function escapeHTML(text) {

    const div =
        document.createElement("div");

    div.textContent = text;

    return div.innerHTML;

}

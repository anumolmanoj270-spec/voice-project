const statusText = document.getElementById("status");
const output = document.getElementById("output");

const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

const recognition = new SpeechRecognition();
recognition.lang = "en-US";

function speak(text) {
    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = "en-US";
    window.speechSynthesis.speak(speech);
}

function startListening() {
    statusText.textContent = "Listening...";
    recognition.start();
}

recognition.onresult = function (event) {
    const query = event.results[0][0].transcript.toLowerCase();
    output.innerHTML = `<b>You said:</b> ${query}`;
    handleCommand(query);
};

function handleCommand(query) {

    if (query.includes("hello") || query.includes("hi")) {
        speak("Hello! How can I help you?");
    }

    else if (query.includes("time")) {
        const time = new Date().toLocaleTimeString();
        speak("The time is " + time);
    }

    else if (query.includes("open youtube")) {
        speak("Opening YouTube");
        window.open("https://www.youtube.com", "_blank");
    }

    else if (query.includes("open google")) {
        speak("Opening Google");
        window.open("https://www.google.com", "_blank");
    }

    else if (query.includes("wikipedia")) {
        const topic = query.replace("wikipedia", "").trim();
        speak("Searching Wikipedia for " + topic);
        window.open(`https://en.wikipedia.org/wiki/${topic}`, "_blank");
    }

    else if (query.includes("where is")) {
        const place = query.replace("where is", "").trim();
        speak("Locating " + place);
        window.open(`https://www.google.com/maps/place/${place}`, "_blank");
    }

    else if (query.includes("joke")) {
        speak("Why do programmers hate nature? It has too many bugs.");
    }

    else if (query.includes("who are you")) {
        speak("I am Jarvis, your virtual assistant.");
    }

    else if (query.includes("exit") || query.includes("stop")) {
        speak("Goodbye!");
    }

    else {
        speak("Sorry, I didn't understand that.");
    }
}

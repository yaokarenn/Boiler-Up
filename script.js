const wordBank = [
    {
        "word": "Amelia Earhart",
        "meaning": "Pioneering pilot and Purdue career adviser",
        "definition": "Earhart joined Purdue in 1935 as a career counselor for women and an adviser in aeronautics. During campus visits, she stayed in South Hall, now called Duhme Hall. She encouraged women to pursue careers in fields such as aviation. In 1937, she and navigator Fred Noonan disappeared during an attempt to fly around the world."
    },
    {
        "word": "Neil Armstrong",
        "meaning": "Purdue engineering grad and first person on the Moon",
        "definition": "Armstrong graduated from Purdue in 1955 with a degree in aeronautical engineering. He played baritone in the All-American Marching Band and co-directed a student musical. In 1969, he became the first person to walk on the Moon during Apollo 11. Purdue dedicated its Neil Armstrong Hall of Engineering in 2007."
    },
    {
        "word": "World's Largest Drum",
        "meaning": "Giant bass drum in Purdue's marching band",
        "definition": "Purdue's Big Bass Drum dates to 1921 and still uses its original eight-foot frame. It stands about ten feet tall on its field carriage and takes a six-person crew to handle it. Fans can spot it at All-American Marching Band performances."
    },
    {
        "word": "Purdue Pete",
        "meaning": "Hammer-carrying Purdue sports mascot",
        "definition": "Purdue Pete began as a University Book Store advertising character and later became a familiar face at Purdue athletic events. His oversized head, hard hat, and hammer give him the look of a boilermaker. The Boilermaker Special is Purdue's official university mascot."
    },
    {
        "word": "Clapping Circle",
        "meaning": "Campus circle where claps echo like chirps",
        "definition": "Stand in the middle of this circle near Stewart Center and clap. Sound bouncing off the surrounding steps comes back as a high-pitched chirp."
    },
    {
        "word": "WALC",
        "meaning": "Popular campus study spot with a huge atrium",
        "definition": "The Wilmeth Active Learning Center houses classrooms, study spaces, and the Library of Engineering and Science. Students use its open atrium and study areas for everything from group projects to exam prep."
    },
    {
        "word": "Den Pop",
        "meaning": "Mix-your-own fountain soda from the Discount Den",
        "definition": "A Den Pop is a fountain drink from the Discount Den. Part of the fun is mixing different sodas to make your own flavor combination."
    },
    {
        "word": "Boiler Gold Rush",
        "meaning": "Purdue's welcome week for new students",
        "definition": "Boiler Gold Rush, or BGR, helps new students get to know campus, meet their classmates, and learn Purdue traditions before classes begin."
    },
    {
        "word": "Bike in a Tree",
        "meaning": "Campus prank that leaves a bike in the branches",
        "definition": "Bicycles occasionally turn up in trees around Purdue, an odd campus sight the university has featured in its videos about Purdue traditions."
    },
    {
        "word": "Lion Head Fountain",
        "meaning": "Campus fountain with water spouting from lions' mouths",
        "definition": "This Purdue landmark gets its name from the sculpted lion heads that serve as its water spouts."
    },
    {
        "word": "Dead Week",
        "meaning": "Last week of classes before finals",
        "definition": "Students call the week before final exams Dead Week. It's often spent wrapping up projects, reviewing notes, and getting ready for exams."
    },
    {
        "word": "Mitch Daniels",
        "meaning": "Former Indiana governor who served twice as Purdue president",
        "definition": "Daniels led Purdue from 2013 to 2022, when the university kept undergraduate tuition flat. He returned as interim president in July 2026, with Jay B. Silveria scheduled to take over on February 1, 2027."
    },
    {
        "word": "Tarkington Hall",
        "meaning": "The dorm famous for no AC in the rooms",
        "definition": "Tarkington is a Purdue residence hall known for dorm rooms without AC. The central lounges have AC, so they're a place to cool off and hang out."
    },
    {
        "word": "Wiley Dining Court",
        "meaning": "The dining court everyone talks about on steak night",
        "definition": "Wiley serves pizza, comfort food, and Mexican dishes at La Fonda. Steak shows up on the rotating menu and is a favorite among students."
    },
    {
        "word": "Hillenbrand Dining Court",
        "meaning": "Dining court inside Hillenbrand Hall",
        "definition": "Hillenbrand is one of Purdue's five residential dining courts, located inside the residence hall that shares its name."
    },
    {
        "word": "Harrison Grill",
        "meaning": "Late-night Dining Dollars spot in Harrison's basement",
        "definition": "Students head downstairs in Harrison Hall to grab food with Dining Dollars and hang out with friends. Purdue's dining site lists the spot as Shenye at Harrison Grill."
    },
    {
        "word": "Pete's Za",
        "meaning": "Grab-and-go pizza at Tarkington",
        "definition": "Pete's Za is a Quick Bite spot at Tarkington Hall where students can pick up pizza with a meal swipe."
    },
    {
        "word": "Earhart Dining Court",
        "meaning": "Dining court inside the dorm named for Amelia Earhart",
        "definition": "Earhart Dining Court is located in Earhart Hall and also has an On-the-GO! location for students picking up a meal to take with them."
    },
    {
        "word": "Purdue Memorial Union",
        "meaning": "Campus gathering spot with food and a hotel",
        "definition": "The Purdue Memorial Union, or PMU, is a campus gathering place with restaurants, event spaces, and the Union Club Hotel."
    },
    {
        "word": "1bowl",
        "meaning": "Grab-and-go rice and entrée bowls at Meredith",
        "definition": "1bowl at Meredith Hall serves made-to-order hot and cold entrée bowls on a rotating menu that students can get with a meal swipe."
    },
    {
        "word": "Sushi Boss",
        "meaning": "Build-your-own sushi rolls on campus",
        "definition": "At Sushi Boss, students can choose a signature roll or pick their own ingredients and have a roll made to order."
    },
    {
        "word": "Ford Dining Court",
        "meaning": "Dining court near Cary Quad and Ross-Ade",
        "definition": "Ford is a residential dining court on the north side of campus, near Cary Quadrangle and Ross-Ade Stadium."
    },
    {
        "word": "Windsor Dining Court",
        "meaning": "Dining court in the Windsor Halls complex",
        "definition": "Windsor Dining Court serves students in the Windsor Halls area and has a separate On-the-GO! option."
    },
    {
        "word": "Veo Ride",
        "meaning": "App rental for a scooter ride across campus",
        "definition": "Veo lets riders use an app to unlock a shared scooter for short trips around campus and West Lafayette."
    },
    {
        "word": "shlobb",
        "meaning": "Shreve lobby hangout and study spot",
        "definition": "Shlobb is the nickname for the Shreve Hall lobby, where students hang out with friends or study. Shreve also has private study rooms and conference spaces."
    },
    {
        "word": "Greek Life",
        "meaning": "Purdue's fraternities and sororities",
        "definition": "Greek Life is the campus community of fraternities and sororities, whose chapters organize social activities, service, and philanthropy."
    },
    {
        "word": "Jedi Room",
        "meaning": "The round Star Wars-looking room on Beering's seventh floor",
        "definition": "Officially the Vision 21 Conference Room, it gets its nickname from the round layout and wraparound windows that make it look like the Jedi Council chamber."
    },
    {
        "word": "Chipmunks",
        "meaning": "Tiny striped rodents around campus",
        "definition": "Chipmunks are small rodents with stripes along their backs, often seen darting between bushes and walkways."
    },
    {
        "word": "Mad Mushroom",
        "meaning": "West Lafayette pizza spot known for cheesestix",
        "definition": "Mad Mushroom serves pizza and its signature cheesestix, cheesy breadsticks served with dipping sauce."
    },
    {
        "word": "AJ's",
        "meaning": "Campus-area spot for burgers and loaded fries",
        "definition": "AJ's is a West Lafayette restaurant near Purdue serving burgers, fries, and other casual comfort food."
    },
    {
        "word": "Tsaocaa",
        "meaning": "Bubble tea spot with milk teas and fruit teas",
        "definition": "Tsaocaa is a tea shop near Purdue where students can order bubble tea, fruit tea, and drinks with customizable toppings."
    },
    {
        "word": "Feng Cha",
        "meaning": "Bubble tea shop known for Dirty Boba",
        "definition": "Feng Cha serves fruit teas, milk teas, and specialty drinks such as Dirty Boba, a brown sugar boba drink."
    },
    {
        "word": "Purdue University Airport",
        "meaning": "First university-owned airport in the United States",
        "definition": "Established in 1930, Purdue University Airport is part of the university's aviation history and serves as a base for flight training."
    },
    {
        "word": "Boilermaker Special",
        "meaning": "Purdue's official mascot, a train that drives around campus",
        "definition": "The Boilermaker Special is built to look like a steam train and drives on roads around campus. The Purdue Reamer Club takes care of it and brings it to university events."
    },
    {
        "word": "Boilermaker Market",
        "meaning": "Campus markets for grab-and-go food and snacks",
        "definition": "Boilermaker Markets sell quick meals, snacks, and drinks at several campus locations. Students can use leftover meal swipes for eligible items at participating locations."
    },
    {
        "word": "Pilk",
        "meaning": "Blue Powerade mixed with milk",
        "definition": "A Purdue dining court concoction that students mix and chug. Some students remember trying it during Boiler Gold Rush."
    },
];

const screens = document.querySelectorAll(".screen");
const wordDisplay = document.querySelector("#word");
const timerDisplay = document.querySelector("#timer");
const testControls = document.querySelector("#test-controls");
const actionScreen = document.querySelector("#action-screen");
const actionText = document.querySelector("#action-text");

let deck = [];
let currentWord = null;
let answers = [];
let lastWord = "";
let state = "loading";
let endTime = 0;
let roundTimer = null;

function showScreen(id) {
    screens.forEach((screen) => {
        screen.hidden = screen.id !== id;
    });
}

function wait(milliseconds) {
    return new Promise((resolve) => {
        setTimeout(resolve, milliseconds);
    });
}

function shuffle(items) {
    const shuffled = [...items];

    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    return shuffled;
}

function nextWord() {
    if (deck.length === 0) {
        deck = shuffle(wordBank);

        // Avoid repeating the previous word at a deck boundary.
        if (deck.length > 1 && deck[0].word === lastWord) {
            [deck[0], deck[1]] = [deck[1], deck[0]];
        }
    }

    currentWord = deck.shift();
    lastWord = currentWord.word;
    wordDisplay.textContent = currentWord.word;
    document.querySelector("#meaning").textContent = currentWord.meaning;
    document.querySelector("#meaning").hidden = false;
}

async function startRound() {
    if (state !== "home" && state !== "results") {
        return;
    }

    answers = [];
    deck = [];
    lastWord = "";
    currentWord = null;
    state = "ready";

    showScreen("ready-screen");

    const hammer = document.querySelector("#hammer");
    hammer.classList.remove("swing");
    void hammer.getBoundingClientRect();
    hammer.classList.add("swing");

    await wait(1200);

    showScreen("round-screen");
    testControls.hidden = true;
    timerDisplay.textContent = "";
    document.querySelector("#meaning").hidden = true;

    for (let count = 3; count >= 1; count--) {
        wordDisplay.textContent = "Starting in " + count;
        await wait(1000);
    }

    nextWord();
    timerDisplay.textContent = "1:00";
    testControls.hidden = false;

    state = "playing";
    endTime = Date.now() + 60000;
    roundTimer = setInterval(updateTimer, 100);
}

function updateTimer() {
    const secondsLeft = Math.max(
        0,
        Math.ceil((endTime - Date.now()) / 1000)
    );

    const minutes = Math.floor(secondsLeft / 60);
    const seconds = String(secondsLeft % 60).padStart(2, "0");

    timerDisplay.textContent = minutes + ":" + seconds;

    if (secondsLeft === 0) {
        finishRound();
    }
}

async function recordAnswer(correct) {
    if (state !== "playing") {
        return;
    }

    if (Date.now() >= endTime) {
        finishRound();
        return;
    }

    answers.push({
        ...currentWord,
        correct: correct
    });

    state = "action";

    actionScreen.classList.toggle("correct", correct);
    actionScreen.classList.toggle("pass", !correct);
    actionText.textContent = correct ? "HAMMER DOWN" : "PASS";

    showScreen("action-screen");

    // A quick action flash; the round timer keeps running.
    await wait(350);

    if (state !== "action") {
        return;
    }

    if (Date.now() >= endTime) {
        finishRound();
        return;
    }

    nextWord();
    showScreen("round-screen");
    state = "playing";
}

function finishRound() {
    if (state !== "playing" && state !== "action") {
        return;
    }

    if (state === "playing" && currentWord) {
    answers.push({ ...currentWord, correct: false });
    }

    clearInterval(roundTimer);
    state = "results";

    const correctCount = answers.filter((answer) => {
        return answer.correct;
    }).length;

    document.querySelector("#score").textContent =
        correctCount + " correct · " +
        (answers.length - correctCount) + " passed";

    const resultsList = document.querySelector("#results-list");
    resultsList.replaceChildren();

    answers.forEach((answer) => {
        const item = document.createElement("li");
        const title = document.createElement("strong");
        const definition = document.createElement("p");

        title.textContent =
            answer.word + " — " +
            (answer.correct ? "Correct" : "Passed");

        definition.textContent = answer.meaning;

        item.append(title, definition);
        resultsList.append(item);
    });

    // Include the word that was still on screen when time ran out.
    if (currentWord && answers.length > 0) {
        const lastAnswer = answers[answers.length - 1];

        if (lastAnswer.word === currentWord.word && state === "results") {
            // Answered words are already included above.
        }
    }

    showScreen("results-screen");
}

document.querySelector("#start-button").addEventListener(
    "click",
    startRound
);

document.querySelector("#again-button").addEventListener(
    "click",
    startRound
);

document.querySelector("#correct-button").addEventListener("click", () => {
    recordAnswer(true);
});

document.querySelector("#pass-button").addEventListener("click", () => {
    recordAnswer(false);
});

document.querySelector("#home-button").addEventListener("click", () => {
    state = "home";
    showScreen("home-screen");
});

// Temporary keyboard controls for testing on your Mac.
document.addEventListener("keydown", (event) => {
    if (state !== "playing" || event.repeat) {
        return;
    }

    if (event.key === "ArrowDown") {
        event.preventDefault();
        recordAnswer(true);
    } else if (event.key === "ArrowUp") {
        event.preventDefault();
        recordAnswer(false);
    }
});

// Initial loading animation.
let progress = 0;

const loadingTimer = setInterval(() => {
    progress += 2;

    document.querySelector("#loading-fill").style.width =
        progress + "%";

    if (progress >= 100) {
        clearInterval(loadingTimer);
        state = "home";
        showScreen("home-screen");
    }
}, 30);
const exitButton = document.createElement("button");

exitButton.id = "exit-button";
exitButton.type = "button";
exitButton.textContent = "Exit";
exitButton.setAttribute("aria-label", "Exit round and return home");

// Appears with the gameplay controls after the countdown.
testControls.append(exitButton);

exitButton.addEventListener("click", () => {
    if (state !== "playing") {
        return;
    }

    clearInterval(roundTimer);
    state = "home";
    showScreen("home-screen");
});

// IPHONE TILT CONTROLS

// Tilt settings easy to adjust later.
const TILT_ANGLE = 25;
const RESET_ANGLE = 20;
const TILT_HOLD_MS = 80;
const RESET_HOLD_MS = 100;

const tiltButton = document.createElement("button");
tiltButton.type = "button";
tiltButton.textContent = "Enable Tilt Controls";

const tiltStatus = document.createElement("p");
tiltStatus.style.maxWidth = "320px";
tiltStatus.style.lineHeight = "1.5";
tiltStatus.textContent =
    "Enable tilt, then hold your phone sideways to play.";

document.querySelector("#home-screen").append(
    tiltButton,
    tiltStatus
);

let tiltEnabled = false;
let tiltArmed = false;
let tiltReceivedData = false;

let tiltNeutralSince = null;
let tiltCandidate = null;
let tiltCandidateSince = null;

function handleTilt(event) {
    if (
        !Number.isFinite(event.beta) ||
        !Number.isFinite(event.gamma)
    ) {
        return;
    }

    if (!tiltReceivedData) {
        tiltReceivedData = true;
        tiltStatus.textContent =
            "Tilt is ready. Hold the phone sideways against your forehead.";
    }

    // Ignore movement outside an active round.
    if (state !== "playing") {
        tiltArmed = false;
        tiltNeutralSince = null;
        tiltCandidate = null;
        tiltCandidateSince = null;
        return;
    }

    const now = performance.now();

    const beta = event.beta * Math.PI / 180;
    const gamma = event.gamma * Math.PI / 180;

    const screenDirection = Math.cos(beta) * Math.cos(gamma);
    const triggerThreshold = Math.sin(TILT_ANGLE * Math.PI / 180);
    const resetThreshold = Math.sin(RESET_ANGLE * Math.PI / 180);

    // Hold approximately upright briefly to prepare the next tilt.
    if (Math.abs(screenDirection) <= resetThreshold) {
        tiltCandidate = null;
        tiltCandidateSince = null;

        if (tiltNeutralSince === null) {
            tiltNeutralSince = now;
        }

        if (now - tiltNeutralSince >= RESET_HOLD_MS) {
            tiltArmed = true;
        }

        return;
    }

    tiltNeutralSince = null;

    if (!tiltArmed) {
        return;
    }

    let direction = null;

    if (screenDirection < -triggerThreshold) {
        direction = "correct";
    } else if (screenDirection > triggerThreshold) {
        direction = "pass";
    }

    // The movement hasn't reached the required angle.
    if (direction === null) {
        tiltCandidate = null;
        tiltCandidateSince = null;
        return;
    }

    // Begin checking whether this is a deliberate tilt.
    if (tiltCandidate !== direction) {
        tiltCandidate = direction;
        tiltCandidateSince = now;
        return;
    }

    // Register one answer, then require an upright reset.
    if (now - tiltCandidateSince >= TILT_HOLD_MS) {
        tiltArmed = false;
        tiltCandidate = null;
        tiltCandidateSince = null;

        recordAnswer(direction === "correct");
    }
}

tiltButton.addEventListener("click", async () => {
    if (tiltEnabled) {
        return;
    }

    if (!window.isSecureContext) {
        tiltStatus.textContent =
            "Open the HTTPS game link to enable tilt.";
        return;
    }

    if (typeof DeviceOrientationEvent === "undefined") {
        tiltStatus.textContent =
            "Motion controls are unavailable in this browser. Use the buttons.";
        return;
    }

    tiltButton.disabled = true;

    try {
        if (
            typeof DeviceOrientationEvent.requestPermission === "function"
        ) {
            const permission =
                await DeviceOrientationEvent.requestPermission();

            if (permission !== "granted") {
                tiltStatus.textContent =
                    "Motion permission was not allowed. You can still use the buttons.";
                return;
            }
        }

        window.addEventListener("deviceorientation", handleTilt);

        tiltEnabled = true;
        tiltButton.textContent = "Tilt Enabled";
        tiltStatus.textContent = "Waiting for motion sensors...";

        setTimeout(() => {
            if (!tiltReceivedData) {
                tiltStatus.textContent =
                    "No motion data received. Try Safari on your iPhone, or use the buttons.";
            }
        }, 5000);
    } catch (error) {
        tiltStatus.textContent =
            "Could not enable motion. Try again or use the buttons.";
    } finally {
        tiltButton.disabled = tiltEnabled;
    }
});

// PAUSE AND RESUME

const pauseButton = document.createElement("button");
pauseButton.id = "pause-button";
pauseButton.type = "button";
pauseButton.textContent = "Pause";
pauseButton.setAttribute("aria-pressed", "false");
testControls.append(pauseButton);

const correctButton = document.querySelector("#correct-button");
const passButton = document.querySelector("#pass-button");

let pausedTimeLeft = 0;

function resetTiltAfterPause() {
    tiltArmed = false;
    tiltNeutralSince = null;
    tiltCandidate = null;
    tiltCandidateSince = null;
}

pauseButton.addEventListener("click", () => {
    if (state === "playing") {
        pausedTimeLeft = endTime - Date.now();

        if (pausedTimeLeft <= 0) {
            finishRound();
            return;
        }

        clearInterval(roundTimer);
        state = "paused";

        resetTiltAfterPause();
        wordDisplay.textContent = "PAUSED";
        document.querySelector("#meaning").hidden = true;
        pauseButton.textContent = "Resume";
        pauseButton.setAttribute("aria-pressed", "true");

        correctButton.disabled = true;
        passButton.disabled = true;
    } else if (state === "paused") {
        endTime = Date.now() + pausedTimeLeft;
        resetTiltAfterPause();

        wordDisplay.textContent = currentWord.word;
        document.querySelector("#meaning").hidden = false;
        pauseButton.textContent = "Pause";
        pauseButton.setAttribute("aria-pressed", "false");

        correctButton.disabled = false;
        passButton.disabled = false;

        state = "playing";
        updateTimer();
        roundTimer = setInterval(updateTimer, 100);
    }
});

// Allow Exit to work while paused, too.
exitButton.addEventListener("click", () => {
    if (state === "paused") {
        clearInterval(roundTimer);
        state = "home";
        showScreen("home-screen");
    }

    pausedTimeLeft = 0;
    pauseButton.textContent = "Pause";
    pauseButton.setAttribute("aria-pressed", "false");

    correctButton.disabled = false;
    passButton.disabled = false;
});
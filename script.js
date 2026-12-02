
// =============================================
// IDC. - A QUIZ FOR THE UNBOTHERED
// COMPLETE UPGRADED JAVASCRIPT
// =============================================

const quiz = document.getElementById("quiz");
const dots = document.querySelectorAll(".dot");

let currentStep = 0;

// =============================================
// 1. UPDATE PROGRESS INDICATOR
// =============================================

function updateProgress(step) {
    dots.forEach((dot, index) => {
        dot.classList.toggle("active", index <= step);
    });
}

// =============================================
// 2. DISPLAY QUIZ SCREENS
// =============================================

function showScreen(content) {
    quiz.innerHTML = content;

    quiz.classList.remove("screen");

    void quiz.offsetWidth;

    quiz.classList.add("screen");
}

// =============================================
// 3. FIRST SCREEN
// =============================================

function startQuiz() {
    currentStep = 0;

    updateProgress(0);

    showScreen(`
        <div class="big-logo">idc.</div>

        <div class="tagline">
            A QUIZ FOR THE UNBOTHERED
        </div>

        <h1>
            Do you really think I'm reading all of this?
        </h1>

        <button class="primary" onclick="firstQuestion()">
            Next →
        </button>
    `);
}

// =============================================
// 4. FIRST QUESTION
// YES BUTTON RUNS AWAY
// =============================================

function firstQuestion() {
    currentStep = 1;

    updateProgress(1);

    showScreen(`
        <h1>
            No, like... do you <em>really</em>
            think I'm reading all of that?
        </h1>

        <div class="button-area">

            <button class="secondary runaway" id="yesButton">
                Yes
            </button>

            <button class="primary" onclick="correctAnswer()">
                No
            </button>

        </div>

        <p class="hint">
            (choose wisely)
        </p>
    `);

    makeButtonRunAway("yesButton");
}

// =============================================
// 5. RUNAWAY BUTTON SYSTEM
// LONGER JUMPS - 180 PIXELS
// =============================================

function makeButtonRunAway(buttonId) {

    const button = document.getElementById(buttonId);

    const area = button.parentElement;

    if (!button || !area) return;

    // Give the button more room to escape.

    area.style.width = "min(520px, 100%)";
    area.style.height = "190px";
    area.style.position = "relative";

    button.style.position = "absolute";
    button.style.left = "0px";
    button.style.top = "0px";

    button.style.transition =
        "left 0.18s ease, top 0.18s ease";

    button.style.zIndex = "10";

    // Prevent accidental touch scrolling on the button.

    button.style.touchAction = "none";

    let lastX = 0;
    let lastY = 0;
    let hasMoved = false;

    function escapeButton(event) {

        if (event) {
            event.preventDefault();
        }

        const areaRect = area.getBoundingClientRect();

        const buttonWidth = button.offsetWidth;
        const buttonHeight = button.offsetHeight;

        const maxX = Math.max(
            0,
            area.clientWidth - buttonWidth
        );

        const maxY = Math.max(
            0,
            area.clientHeight - buttonHeight
        );

        // Find a position far from the previous one.

        const minimumDistance = 180;

        let bestX = 0;
        let bestY = 0;
        let bestDistance = -1;

        const currentX = lastX;
        const currentY = lastY;

        // Try multiple random positions.

        for (let i = 0; i < 80; i++) {

            const randomX = Math.random() * maxX;
            const randomY = Math.random() * maxY;

            const distance = Math.hypot(
                randomX - currentX,
                randomY - currentY
            );

            // Keep the farthest available position.

            if (distance > bestDistance) {

                bestDistance = distance;

                bestX = randomX;
                bestY = randomY;

            }

            if (distance >= minimumDistance) {
                break;
            }
        }

        // Move the button.

        button.style.left = bestX + "px";
        button.style.top = bestY + "px";

        lastX = bestX;
        lastY = bestY;

        hasMoved = true;
    }

    // When a mouse approaches the button.

    button.addEventListener("pointerenter", function(event) {

        if (event.pointerType === "mouse") {
            escapeButton(event);
        }

    });

    // When she tries to touch or click it.

    button.addEventListener("pointerdown", function(event) {

        escapeButton(event);

    });

    // Extra protection against a successful click.

    button.addEventListener("click", function(event) {

        event.preventDefault();

        escapeButton(event);

    });

}

// =============================================
// 6. CORRECT ANSWER
// =============================================

function correctAnswer() {

    currentStep = 2;

    updateProgress(2);

    showScreen(`
        <div style="font-size: 38px;">
            🎉
        </div>

        <h1>
            You're right!<br>
            You're just wasting your time.
        </h1>

        <p class="subtitle">
            Absolutely nobody asked for that essay.
        </p>

        <button class="primary" onclick="sliderQuestion()">
            Continue 💀
        </button>
    `);

}

// =============================================
// 7. SLIDER QUESTION
// WORKING RETURN-TO-BOTTOM SLIDER
// =============================================

function sliderQuestion() {

    currentStep = 3;

    updateProgress(3);

    showScreen(`
        <h1>
            On a scale of "don't care at all"
            to "care sooo much"...
        </h1>

        <p class="subtitle">
            How much do I actually care about your message?
        </p>

        <div class="slider-area">

            <div class="slider-label top">
                I CARE SOOO MUCH 🥺
            </div>

            <input
                type="range"
                class="slider"
                id="careSlider"
                min="0"
                max="100"
                value="0"
                step="1"
            >

            <div class="slider-label bottom">
                I DON'T CARE AT ALL 😌
            </div>

        </div>

        <button class="primary" onclick="lastQuestion()">
            DING DING DING 🔔
        </button>
    `);

    const slider = document.getElementById("careSlider");

    let returnTimer;

    function returnSlider() {

        clearTimeout(returnTimer);

        returnTimer = setTimeout(function() {

            slider.value = 0;

        }, 350);

    }

    // Allow her to drag freely.

    slider.addEventListener("input", function() {

        clearTimeout(returnTimer);

    });

    // Return after she releases the slider.

    slider.addEventListener("change", returnSlider);

    slider.addEventListener("pointerup", returnSlider);

    slider.addEventListener("pointercancel", returnSlider);

    slider.addEventListener("keyup", returnSlider);

}

// =============================================
// 8. LAST QUESTION
// NO BUTTON RUNS AWAY
// =============================================

function lastQuestion() {

    currentStep = 4;

    updateProgress(4);

    showScreen(`
        <h1>
            Can you please stop texting me?
        </h1>

        <div class="button-area">

            <button class="primary" onclick="finishQuiz()">
                Yes
            </button>

            <button class="secondary runaway" id="noButton">
                No
            </button>

        </div>

        <p class="hint">
            (we both know the answer)
        </p>
    `);

    makeButtonRunAway("noButton");

}

// =============================================
// 9. FINAL SCREEN
// THANK GOD
// =============================================

function finishQuiz() {

    updateProgress(4);

    showScreen(`
        <div class="thank-you">
            THANK GOD
        </div>

        <div class="hands">
            🙌🙌🙌
        </div>

        <p class="subtitle">
            Glad we could clear that up.
            Have the day you deserve!
        </p>

        <div class="final-buttons">

            <button class="primary" onclick="shareQuiz()">
                Share with a friend ♡
            </button>

            <button class="secondary" onclick="startQuiz()">
                Replay ↻
            </button>

        </div>

        <p class="small-text">
            Finally, someone who understands.
            <br>
            Made with 💗
        </p>
    `);

    createConfetti();

}

// =============================================
// 10. CONFETTI ANIMATION
// =============================================

function createConfetti() {

    const colors = [
        "#e91687",
        "#ffb6d9",
        "#ffd166",
        "#c77dff",
        "#ff69b4"
    ];

    for (let i = 0; i < 80; i++) {

        const piece = document.createElement("div");

        piece.classList.add("confetti");

        piece.style.left =
            Math.random() * 100 + "vw";

        piece.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];

        piece.style.animationDelay =
            Math.random() * 1.5 + "s";

        piece.style.transform =
            `rotate(${Math.random() * 360}deg)`;

        document.body.appendChild(piece);

        setTimeout(function() {

            piece.remove();

        }, 5000);

    }

}

// =============================================
// 11. SHARE WEBSITE
// =============================================

async function shareQuiz() {

    const shareData = {

        title: "idc. - A Quiz for the Unbothered",

        text: "I made you a little quiz 😂💗",

        url: window.location.href

    };

    try {

        if (navigator.share) {

            await navigator.share(shareData);

        } else {

            await navigator.clipboard.writeText(
                window.location.href
            );

            alert("Link copied! Share it with your friend 💗");

        }

    } catch (error) {

        if (error.name !== "AbortError") {

            alert("Copy the website link and share it 💗");

        }

    }

}

// =============================================
// 12. START THE WEBSITE
// =============================================

startQuiz();

// =============================================
// END OF JAVASCRIPT
// =============================================

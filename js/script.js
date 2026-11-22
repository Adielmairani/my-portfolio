
// =================================
// PORTFOLIO GLOBAL JAVASCRIPT
// =================================

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

// Mobile navigation
if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("open");

        const isOpen = navLinks.classList.contains("open");

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.textContent = isOpen ? "×" : "☰";
    });
}

// Highlight the current page
const currentPage = window.location.pathname
    .split("/")
    .pop() || "index.html";

document.querySelectorAll(".nav-links a").forEach(link => {
    const linkPage = link.getAttribute("href");

    if (linkPage === currentPage) {
        link.classList.add("active");
        link.setAttribute("aria-current", "page");
    }
});

// =================================
// CONTINUOUS TYPEWRITER ANIMATION
// =================================

const typingText = document.getElementById("typingText");

if (typingText) {

    const phrases = [
        "Building Ideas.\nEngineering Solutions.",
        "Exploring Technology.\nCreating Possibilities.",
        "Engineering the Future.\nOne Project at a Time."
    ];

    let phraseIndex = 0;
    let characterIndex = 0;
    let deleting = false;

    function typeWriter() {

        const currentPhrase = phrases[phraseIndex];
        typingText.classList.remove("orange", "green");

typingText.classList.add(
    phraseIndex % 2 === 0 ? "orange" : "green"
);

        if (!deleting) {

            characterIndex++;

            typingText.textContent =
                currentPhrase.substring(0, characterIndex);

            if (characterIndex === currentPhrase.length) {

                deleting = true;

                setTimeout(typeWriter, 2000);
                return;
            }

            setTimeout(typeWriter, 85);

        } else {

            characterIndex--;

            typingText.textContent =
                currentPhrase.substring(0, characterIndex);

            if (characterIndex === 0) {

                deleting = false;

                phraseIndex =
                    (phraseIndex + 1) % phrases.length;

                setTimeout(typeWriter, 500);
                return;
            }

            setTimeout(typeWriter, 40);
        }
    }

    typeWriter();
}

// =================================
// ABOUT PAGE BOUNCING TYPEWRITER
// =================================


const aboutLineOne = document.getElementById("aboutLineOne");
const aboutLineTwo = document.getElementById("aboutLineTwo");

if (aboutLineOne && aboutLineTwo) {
    const lines = [
        { element: aboutLineOne, text: "More Than a Name." },
        { element: aboutLineTwo, text: "A Journey of Innovation." }
    ];

    function typeLine(line, callback) {
        let index = 0;

        function typeNext() {
            if (index >= line.text.length) {
                callback();
                return;
            }

            const character = line.text[index];

            if (character === " ") {
                line.element.appendChild(document.createTextNode(" "));
            } else {
                const letter = document.createElement("span");
                letter.className = "bounce-letter";
                letter.textContent = character;
                line.element.appendChild(letter);
            }

            index++;
            setTimeout(typeNext, 95);
        }

        typeNext();
    }

    function eraseLines() {
        const eraseNext = () => {
            const second = aboutLineTwo.lastChild;
            const first = aboutLineOne.lastChild;

            if (second) {
                aboutLineTwo.removeChild(second);
            } else if (first) {
                aboutLineOne.removeChild(first);
            } else {
                setTimeout(startAnimation, 500);
                return;
            }

            setTimeout(eraseNext, 35);
        };

        eraseNext();
    }

    function startAnimation() {
        typeLine(lines[0], () => {
            setTimeout(() => {
                typeLine(lines[1], () => {
                    setTimeout(eraseLines, 2200);
                });
            }, 350);
        });
    }

    startAnimation();
}

/* ENGINEERING PAGE ROTATING TYPEWRITER */

const engineeringTyping = document.getElementById("engineeringTyping");

if (engineeringTyping) {
    const engineeringWords = [
        "Electricity.",
        "Communication.",
        "Innovation.",
        "Technology."
    ];

    let wordIndex = 0;

    function rotateTypeWord() {
        const word = engineeringWords[wordIndex];
        let letterIndex = 0;

        engineeringTyping.innerHTML = "";

        function addLetter() {
            if (letterIndex >= word.length) {
                setTimeout(eraseWord, 1800);
                return;
            }

            const letter = document.createElement("span");
            letter.className = "rotate-letter";
            letter.textContent = word[letterIndex];

            engineeringTyping.appendChild(letter);

            letterIndex++;
            setTimeout(addLetter, 120);
        }

        function eraseWord() {
            const letters = engineeringTyping.querySelectorAll(".rotate-letter");

            if (letters.length > 0) {
                letters[letters.length - 1].remove();
                setTimeout(eraseWord, 65);
            } else {
                wordIndex = (wordIndex + 1) % engineeringWords.length;
                setTimeout(rotateTypeWord, 350);
            }
        }

        addLetter();
    }

    rotateTypeWord();
}
/* SOFTWARE PAGE ROTATING TYPEWRITER */

const softwareTyping = document.getElementById("softwareTyping");

if (softwareTyping) {
    const softwareWords = [
        "Digital Solutions.",
        "Web Applications.",
        "Creative Software.",
        "New Possibilities."
    ];

    let softwareWordIndex = 0;

    function rotateSoftwareWord() {
        const word = softwareWords[softwareWordIndex];
        let letterIndex = 0;

        softwareTyping.innerHTML = "";

        function addLetter() {
            if (letterIndex >= word.length) {
                setTimeout(eraseWord, 1800);
                return;
            }

            const letter = document.createElement("span");
            letter.className = "rotate-letter";
            letter.textContent = word[letterIndex];

            softwareTyping.appendChild(letter);

            letterIndex++;
            setTimeout(addLetter, 120);
        }

        function eraseWord() {
            const letters = softwareTyping.querySelectorAll(".rotate-letter");

            if (letters.length > 0) {
                letters[letters.length - 1].remove();
                setTimeout(eraseWord, 65);
            } else {
                softwareWordIndex =
                    (softwareWordIndex + 1) % softwareWords.length;

                setTimeout(rotateSoftwareWord, 350);
            }
        }

        addLetter();
    }

    rotateSoftwareWord();
}

// EDUCATION PAGE TYPING ANIMATION

const educationTyping = document.getElementById("educationTyping");

if (educationTyping) {
    const educationPhrases = [
        "Building Knowledge.",
        "Developing Ideas.",
        "Creating Possibilities."
    ];

    let educationPhraseIndex = 0;

    function typeEducationPhrase() {
        const phrase = educationPhrases[educationPhraseIndex];
        let letterIndex = 0;

        educationTyping.textContent = "";
        educationTyping.className =
            educationPhraseIndex % 2 === 0 ? "orange" : "green";

        function addEducationLetter() {
            if (letterIndex < phrase.length) {
                educationTyping.textContent += phrase[letterIndex];
                letterIndex++;
                setTimeout(addEducationLetter, 100);
            } else {
                setTimeout(eraseEducationPhrase, 1800);
            }
        }

        function eraseEducationPhrase() {
            if (educationTyping.textContent.length > 0) {
                educationTyping.textContent =
                    educationTyping.textContent.slice(0, -1);

                setTimeout(eraseEducationPhrase, 45);
            } else {
                educationPhraseIndex =
                    (educationPhraseIndex + 1) % educationPhrases.length;

                setTimeout(typeEducationPhrase, 350);
            }
        }

        addEducationLetter();
    }

    typeEducationPhrase();
}
// PROJECTS PAGE TYPING ANIMATION
const projectsTyping = document.getElementById("projectsTyping");

if (projectsTyping) {
    const projectPhrases = [
        "Ideas into Reality.",
        "Building Through Code.",
        "Learning by Creating."
    ];

    let projectPhraseIndex = 0;
    let projectLetterIndex = 0;
    let projectDeleting = false;

    function typeProjects() {
        const currentPhrase = projectPhrases[projectPhraseIndex];

        projectsTyping.textContent = currentPhrase.substring(
            0,
            projectLetterIndex
        );

        projectsTyping.classList.toggle(
            "orange",
            projectPhraseIndex % 2 === 0
        );

        projectsTyping.classList.toggle(
            "green",
            projectPhraseIndex % 2 !== 0
        );

        if (!projectDeleting) {
            projectLetterIndex++;

            if (projectLetterIndex > currentPhrase.length) {
                projectDeleting = true;
                setTimeout(typeProjects, 1300);
                return;
            }
        } else {
            projectLetterIndex--;

            if (projectLetterIndex < 0) {
                projectDeleting = false;
                projectPhraseIndex =
                    (projectPhraseIndex + 1) % projectPhrases.length;
                projectLetterIndex = 0;
            }
        }

        setTimeout(typeProjects, projectDeleting ? 45 : 85);
    }

    typeProjects();
}

// SKILLS PAGE TYPING ANIMATION
const skillsTyping = document.getElementById("skillsTyping");

if (skillsTyping) {
    const skillPhrases = [
        "Developing Skills.",
        "Learning by Building.",
        "Growing Through Practice."
    ];

    let phraseIndex = 0;
    let letterIndex = 0;
    let deleting = false;

    function typeSkills() {
        const phrase = skillPhrases[phraseIndex];

        skillsTyping.textContent = phrase.substring(0, letterIndex);

        skillsTyping.classList.toggle(
            "orange",
            phraseIndex % 2 === 0
        );

        skillsTyping.classList.toggle(
            "green",
            phraseIndex % 2 !== 0
        );

        if (!deleting) {
            letterIndex++;

            if (letterIndex > phrase.length) {
                deleting = true;
                setTimeout(typeSkills, 1200);
                return;
            }
        } else {
            letterIndex--;

            if (letterIndex < 0) {
                deleting = false;
                phraseIndex = (phraseIndex + 1) % skillPhrases.length;
                letterIndex = 0;
            }
        }

        setTimeout(typeSkills, deleting ? 45 : 85);
    }

    typeSkills();
}

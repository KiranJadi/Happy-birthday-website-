 // Reasons database
 const reasons = [
    { 
        text: "You’re such a kind and wonderful person, and I feel lucky to share such a good bond with you. 💖", 
        emoji: "🌟",
        gif: "gif1.gif"
    },
    { 
        text: "May your day be filled with love, laughter, and endless joy. 🌸 ", 
        emoji: "💗",
        gif: "gif2.gif"
    },
    { 
        text: "Wishing you success, happiness, and everything your heart desires. ✨ ", 
        emoji: "💕",
        gif: "gif1.gif"
    },
    { 
        text: "Stay the amazing girl you are—always spreading positivity around. Have the happiest year ahead! 🥳 ", 
        emoji: "🌟",
        gif: "gif2.gif"
    }
];

let currentReasonIndex = 0;
const reasonsContainer = document.getElementById('reasons-container');
const shuffleButton = document.querySelector('.shuffle-button');
const reasonCounter = document.querySelector('.reason-counter');
const progressFill = document.querySelector('.progress-fill');
const teddyHug = document.querySelector('.teddy-hug');
const endingText = document.querySelector('.ending-text');
let isTransitioning = false;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function createReasonCard(reason) {
    const card = document.createElement('div');
    card.className = 'reason-card';
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', 'Reveal memory');
    
    const text = document.createElement('div');
    text.className = 'reason-text';
    text.innerHTML = `${reason.emoji} ${reason.text}`;
    
    const gifOverlay = document.createElement('div');
    gifOverlay.className = 'gif-overlay';
    gifOverlay.innerHTML = `<img src="${reason.gif}" alt="Friendship Memory">`;
    
    card.append(text, gifOverlay);
    
    if (window.gsap && !reduceMotion) {
        gsap.from(card, {
            opacity: 0,
            y: 36,
            scale: 0.97,
            duration: 0.65,
            ease: 'back.out(1.35)'
        });
    }

    return card;
}

function displayNewReason() {
    if (isTransitioning) return;
    isTransitioning = true;

    if (currentReasonIndex < reasons.length) {
        const card = createReasonCard(reasons[currentReasonIndex]);
        reasonsContainer.appendChild(card);
        
        reasonCounter.textContent = `Wish ${currentReasonIndex + 1} of ${reasons.length}`;
        progressFill.style.width = `${((currentReasonIndex + 1) / reasons.length) * 100}%`;
        shuffleButton.setAttribute('aria-label', `${reasons.length - currentReasonIndex - 1} wishes remaining`);
        
        currentReasonIndex++;

        if (currentReasonIndex === reasons.length) {
            finishReveal();
        }

        createFloatingElement();
        
        setTimeout(() => {
            isTransitioning = false;
        }, reduceMotion ? 50 : 500);
    }
}

function createFloatingElement() {
    if (reduceMotion) return;

    const elements = ['🌸', '✨', '💖', '🦋', '⭐'];
    const element = document.createElement('div');
    element.className = 'floating';
    element.textContent = elements[Math.floor(Math.random() * elements.length)];
    element.style.left = `${Math.random() * 100}%`;
    element.style.top = `${30 + Math.random() * 55}%`;
    element.style.fontSize = (Math.random() * 20 + 10) + 'px';
    document.body.appendChild(element);

    gsap.to(element, {
        y: -(280 + Math.random() * 320),
        x: (Math.random() - 0.5) * 100,
        rotation: Math.random() * 30 - 15,
        duration: 8 + Math.random() * 5,
        opacity: 0,
        onComplete: () => element.remove()
    });
}

function finishReveal() {
    if (window.gsap && !reduceMotion) {
        gsap.to(teddyHug, {
            scale: 1,
            delay: 0.25,
            duration: 0.8,
            ease: 'back.out(1.7)'
        });
        gsap.to(endingText, {
            opacity: 1,
            y: 0,
            delay: 0.45,
            duration: 0.7,
            ease: 'power3.out'
        });
        gsap.to(shuffleButton, {
            scale: 1.08,
            duration: 0.5,
            ease: 'elastic.out'
        });
    } else {
        teddyHug.style.transform = 'scale(1)';
        endingText.style.opacity = '1';
    }

    shuffleButton.innerHTML = 'Enter our storylane <span aria-hidden="true">✦</span>';
    shuffleButton.classList.add('story-mode');
    shuffleButton.setAttribute('aria-label', 'Enter the storylane');
}

function revealOrNavigate() {
    if (currentReasonIndex >= reasons.length) {
        enterStorylane();
        return;
    }

    if (window.gsap && !reduceMotion) {
        gsap.to(shuffleButton, {
            scale: 0.94,
            duration: 0.12,
            yoyo: true,
            repeat: 1
        });
    }
    displayNewReason();
}

function enterStorylane() {
    if (window.gsap && !reduceMotion) {
        gsap.to('.container', {
            opacity: 0,
            y: -18,
            duration: 0.75,
            ease: 'power2.in',
            onComplete: () => {
                window.location.href = 'last.html';
            }
        });
    } else {
        window.location.href = 'last.html';
    }
}

shuffleButton.addEventListener('click', revealOrNavigate);

const cursor = document.querySelector('.custom-cursor');
if (cursor && window.matchMedia('(hover: hover)').matches) {
    document.addEventListener('mousemove', (event) => {
        gsap.to(cursor, {
            x: event.clientX - 13,
            y: event.clientY - 13,
            duration: 0.18,
            overwrite: true
        });
    });
}

if (!reduceMotion) {
    setInterval(createFloatingElement, 2200);
}
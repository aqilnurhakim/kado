// ===============================
// PREMIUM ANIMATION EFFECTS
// ===============================

// FLOATING BALLOONS 🎈

function createBalloon() {

    const balloon = document.createElement('div');

    balloon.innerHTML = '🎈';

    balloon.style.position = 'fixed';
    balloon.style.left = Math.random() * 100 + 'vw';
    balloon.style.bottom = '-50px';
    balloon.style.fontSize = (Math.random() * 30 + 20) + 'px';
    balloon.style.zIndex = '999';
    balloon.style.pointerEvents = 'none';
    balloon.style.animation = `
        floatUp ${Math.random() * 5 + 5}s linear forwards
    `;

    document.body.appendChild(balloon);

    setTimeout(() => {
        balloon.remove();
    }, 10000);

}

// BALLOON LOOP
setInterval(createBalloon, 1200);

// ===============================
// SPARKLE EFFECT ✨
// ===============================

function createSparkle(e) {

    const sparkle = document.createElement('div');

    sparkle.innerHTML = '✨';

    sparkle.style.position = 'fixed';
    sparkle.style.left = e.clientX + 'px';
    sparkle.style.top = e.clientY + 'px';
    sparkle.style.pointerEvents = 'none';
    sparkle.style.fontSize = '20px';
    sparkle.style.zIndex = '9999';
    sparkle.style.animation = 'sparkleAnim 1s ease forwards';

    document.body.appendChild(sparkle);

    setTimeout(() => {
        sparkle.remove();
    }, 1000);

}

// MOUSE EFFECT
document.addEventListener('mousemove', createSparkle);

// ===============================
// TYPING TEXT EFFECT
// ===============================

const typingText = document.querySelector('.hero h1');

if (typingText) {

    const text = typingText.innerText;

    typingText.innerText = '';

    let i = 0;

    function typeWriter() {

        if (i < text.length) {

            typingText.innerHTML += text.charAt(i);

            i++;

            setTimeout(typeWriter, 120);

        }

    }

    typeWriter();

}

// ===============================
// PARALLAX EFFECT
// ===============================

window.addEventListener('scroll', () => {

    const scroll = window.scrollY;

    document.querySelector('.hero').style.backgroundPositionY =
        scroll * 0.5 + 'px';

});

// ===============================
// AUTO FADE ANIMATION
// ===============================

const fadeElements = document.querySelectorAll('.fade-up');

const showScroll = () => {

    fadeElements.forEach(el => {

        const top = el.getBoundingClientRect().top;

        if (top < window.innerHeight - 100) {

            el.classList.add('show');

        }

    });

};

window.addEventListener('scroll', showScroll);

showScroll();

// ===============================
// HEART CLICK EFFECT ❤️
// ===============================

document.addEventListener('click', (e) => {

    const heart = document.createElement('div');

    heart.innerHTML = '💖';

    heart.style.position = 'fixed';
    heart.style.left = e.clientX + 'px';
    heart.style.top = e.clientY + 'px';
    heart.style.fontSize = '24px';
    heart.style.pointerEvents = 'none';
    heart.style.zIndex = '9999';
    heart.style.animation = 'heartFly 1.5s ease forwards';

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 1500);

});

// ===============================
// OPEN INVITATION EFFECT
// ===============================

openBtn.addEventListener('click', () => {

    opening.style.transition = '1.5s';

    opening.style.opacity = '0';

    opening.style.visibility = 'hidden';

    music.play();

});

// ===============================
// CSS ANIMATION VIA JS
// ===============================

const style = document.createElement('style');

style.innerHTML = `

@keyframes floatUp {

    0%{
        transform:translateY(0) rotate(0deg);
        opacity:1;
    }

    100%{
        transform:translateY(-120vh) rotate(360deg);
        opacity:0;
    }

}

@keyframes sparkleAnim {

    0%{
        transform:scale(0);
        opacity:1;
    }

    100%{
        transform:scale(2);
        opacity:0;
    }

}

@keyframes heartFly {

    0%{
        transform:translateY(0) scale(1);
        opacity:1;
    }

    100%{
        transform:translateY(-100px) scale(2);
        opacity:0;
    }

}

.hero h1{

    animation:
    glow 2s infinite alternate,
    floatText 4s ease-in-out infinite;

}

@keyframes glow {

    from{
        text-shadow:0 0 10px #ffd369;
    }

    to{
        text-shadow:
        0 0 20px #ffd369,
        0 0 40px #ff9f43;
    }

}

@keyframes floatText {

    0%{
        transform:translateY(0);
    }

    50%{
        transform:translateY(-10px);
    }

    100%{
        transform:translateY(0);
    }

}

.gallery img{

    transition:.5s;

}

.gallery img:hover{

    transform:
    scale(1.05)
    rotate(2deg);

}

button:hover{

    transform:scale(1.08);

}

`;

document.head.appendChild(style);

// ===============================
// MUSIC VOLUME SMOOTH
// ===============================

music.volume = 0;

function fadeMusic() {

    if (music.volume < 1) {

        music.volume += 0.05;

        setTimeout(fadeMusic, 200);

    }

}

openBtn.addEventListener('click', fadeMusic);

// ===============================
// CONSOLE MESSAGE
// ===============================

console.log(`

🎂 PREMIUM HAPPY BIRTHDAY WEBSITE 🎂

✨ Animated Version Enabled
💖 Floating Hearts Activated
🎈 Balloon Effects Running

`);

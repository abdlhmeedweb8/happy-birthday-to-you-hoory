// --- العداد ---
function getNextBirthday(month, day) {
    const now = new Date();
    let year = now.getFullYear();
    let next = new Date(year, month - 1, day);
    if (now > next) {
        next = new Date(year + 1, month - 1, day);
    }
    return next.getTime();
}

const birthday = getNextBirthday(12, 18);

// --- عناصر الصوت ---
const bgMusic = document.getElementById("bgMusic");
const celebrationMusic = new Audio("celebration.mp3"); // اغنية جديدة بعد العد

const countdownEl = document.getElementById("countdown");

const timer = setInterval(() => {
    const now = new Date().getTime();
    const diff = birthday - now;

    // --- عند العد التنازلي يصل صفر ---
    if (diff <= 0) {
        clearInterval(timer);
        countdownEl.innerHTML = "عيد ميلاد سعيد 🎉🎂";

    // إيقاف الموسيقى القديمة
        bgMusic.pause();
        bgMusic.currentTime = 0;

    // تشغيل الموسيقى الجديدة
        celebrationMusic.play();

    // تشغيل Confetti
        startConfetti();

    // إضافة توهج حول رقم 18
        const bigNumber = document.querySelector(".big-number");
        bigNumber.style.transition = "text-shadow 1s ease-in-out";
        bigNumber.style.textShadow = "0 0 20px gold, 0 0 30px gold, 0 0 50px orange";
        return;
    }


    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    countdownEl.innerHTML =
        `${days} يوم - ${hours} ساعة - ${minutes} دقيقة - ${seconds} ثانية`;
}, 1000);

// --- زر المفاجأة ---
function playVoice() {
    const voiceMsg = document.getElementById("voiceMsg");
    voiceMsg.play();
}

function startConfetti() {
    const canvas = document.getElementById("confetti");
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });

    const confettiCount = 120;
    const confetti = [];

    for (let i = 0; i < confettiCount; i++) {
        confetti.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            r: Math.random() * 6 + 2,
            d: Math.random() * confettiCount,
            color: `hsl(${Math.random() * 360}, 70%, 60%)`,
            tilt: Math.random() * 10 - 10
        });
    }

    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        confetti.forEach((c, i) => {
            ctx.beginPath();
            ctx.lineWidth = c.r;
            ctx.strokeStyle = c.color;
            ctx.moveTo(c.x + c.tilt, c.y);
            ctx.lineTo(c.x + c.tilt + c.r, c.y + c.r);
            ctx.stroke();

            c.y += (Math.cos(0.01 + c.d) + 3 + c.r / 2) / 2;
            c.x += Math.sin(0.01);
            if (c.y > canvas.height) {
                confetti[i] = { ...c, y: -10, x: Math.random() * canvas.width };
            }
        });
        requestAnimationFrame(draw);
    }
    draw();
}

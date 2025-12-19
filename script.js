const roles = [
    { name: "مستذئب", icon: "🐺", color: "linear-gradient(135deg, #4b0000, #990000)" },
    { name: "قروي", icon: "🧑‍🌾", color: "linear-gradient(135deg, #134e5e, #71b280)" },
    { name: "ساحرة", icon: "🧙‍♀️", color: "linear-gradient(135deg, #42275a, #734b6d)" },
    { name: "صياد", icon: "🏹", color: "linear-gradient(135deg, #5d4157, #a8caba)" }
];

function revealRole() {
    const cardInner = document.getElementById('cardInner');
    const roleIcon = document.getElementById('roleIcon');
    const roleName = document.getElementById('roleName');
    const cardBack = document.querySelector('.card-back');

    // اختيار عشوائي
    const randomRole = roles[Math.floor(Math.random() * roles.length)];

    // تحديث المحتوى
    roleIcon.innerText = randomRole.icon;
    roleName.innerText = randomRole.name;
    cardBack.style.background = randomRole.color;

    // تفعيل الأنيميشن
    cardInner.classList.add('is-flipped');
}

function resetCard() {
    document.getElementById('cardInner').classList.remove('is-flipped');
}
let isPlaying = false;
const music = document.getElementById('bgMusic');
const btn = document.getElementById('musicToggle');

function toggleMusic() {
    if (isPlaying) {
        music.pause();
        btn.innerText = "تشغيل الموسيقى 🎵";
    } else {
        music.play();
        btn.innerText = "إيقاف الموسيقى 🔇";
    }
    isPlaying = !isPlaying;
}

// متغيرات التحكم بالوقت
let countdown; 
let timeLeft = 300; // 5 دقائق بالثواني
let isRunning = false;

// دالة لتنسيق الوقت (تحويل الثواني إلى 00:00)
function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

// دالة تحديث الشاشة
function updateDisplay() {
    const display = document.getElementById('timerDisplay');
    display.innerText = formatTime(timeLeft);
    
    // تغيير الشكل إذا بقي أقل من 30 ثانية
    if (timeLeft <= 30 && timeLeft > 0) {
        display.classList.add('low-time');
    } else {
        display.classList.remove('low-time');
    }
}

// دالة التشغيل
function startTimer() {
    if (isRunning) return; // إذا كان يعمل لا تفعل شيئاً
    
    isRunning = true;
    document.getElementById('startBtn').disabled = true;
    document.getElementById('startBtn').innerText = "جاري العد... ⏱️";

    countdown = setInterval(() => {
        if (timeLeft <= 0) {
            clearInterval(countdown);
            isRunning = false;
            document.getElementById('startBtn').disabled = false;
            document.getElementById('startBtn').innerText = "ابدأ النقاش ⏳";
            alert("انتهى وقت النقاش! صوتوا الآن!");
        } else {
            timeLeft--;
            updateDisplay();
        }
    }, 1000);
}

// دالة إعادة الضبط
function resetTimer() {
    clearInterval(countdown);
    isRunning = false;
    timeLeft = 300; // إعادة لـ 5 دقائق
    updateDisplay();
    
    const startBtn = document.getElementById('startBtn');
    startBtn.disabled = false;
    startBtn.innerText = "ابدأ النقاش ⏳";
}

// تأكد من تحديث الشاشة فور تحميل الصفحة
window.onload = updateDisplay;
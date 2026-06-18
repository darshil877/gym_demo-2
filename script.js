// Nav scroll effect
window.addEventListener('scroll', () => {
    const nav = document.getElementById('nav');
    if (!nav) return;
    nav.classList.toggle('scrolled', window.scrollY > 60);
});

// Modal
function openModal() {
    const modal = document.getElementById('modal');
    if (!modal) return;
    modal.classList.add('open');
}

function closeModal() {
    const modal = document.getElementById('modal');
    if (!modal) return;
    modal.classList.remove('open');
    const mForm = document.getElementById('mForm');
    const mDone = document.getElementById('mDone');
    if (mForm) mForm.style.display = 'block';
    if (mDone) mDone.classList.remove('show');
}

window.openModal = openModal;
window.closeModal = closeModal;

const modalEl = document.getElementById('modal');
if (modalEl) {
    modalEl.addEventListener('click', (e) => {
        if (e.target === modalEl) closeModal();
    });
}

function submitForge() {
    const mForm = document.getElementById('mForm');
    const mDone = document.getElementById('mDone');
    if (mForm) mForm.style.display = 'none';
    if (mDone) mDone.classList.add('show');
}
window.submitForge = submitForge;

// Today's WOD date label
(() => {
    const d = new Date();
    const todayWOD = document.getElementById('todayWOD');
    const todayDate = document.getElementById('todayDate');
    if (todayWOD) {
        todayWOD.textContent = d.toLocaleDateString('en', { weekday: 'short' }).toUpperCase();
    }
    if (todayDate) {
        todayDate.textContent = String(d.getDate()).padStart(2, '0');
    }
})();

// Leaderboard
let scores = [
    { name: 'Aryan P.', score: '6+15', type: 'RX' },
    { name: 'Sneha R.', score: '5+22', type: 'RX' },
    { name: 'Ravi K.', score: '5+8', type: 'SC' },
    { name: 'Neha D.', score: '4+18', type: 'SC' },
];
const medals = ['gold', 'silver', 'bronze'];

function renderLB() {
    const lb = document.getElementById('leaderboard');
    if (!lb) return;
    lb.innerHTML = scores
        .slice(0, 6)
        .map(
            (s, i) =>
                `<div class="lb-entry"><div class="lb-rank ${medals[i] || ''}">${i + 1}</div><div class="lb-name">${s.name}</div><div class="lb-time">${s.score}</div><div class="lb-rx">${s.type}</div></div>`
        )
        .join('');
}

function submitScore() {
    const n = (document.getElementById('lbName')?.value || '').trim();
    const s = (document.getElementById('lbScore')?.value || '').trim();
    if (!n || !s) return;
    scores.push({ name: n, score: s, type: 'SC' });

    const lbName = document.getElementById('lbName');
    const lbScore = document.getElementById('lbScore');
    if (lbName) lbName.value = '';
    if (lbScore) lbScore.value = '';
    renderLB();
}

window.submitScore = submitScore;
renderLB();

// ===== Calorie Calculator (replacement for removed section area) =====
// Simple calorie estimation:
// - Mode: activity selector (Very Light, Light, Moderate, Active)
// - Uses Mifflin-St Jeor BMR
function calcCalories() {
    const heightCm = parseFloat(document.getElementById('heightCm')?.value);
    const weightKg = parseFloat(document.getElementById('weightKg')?.value);
    const ageYears = parseFloat(document.getElementById('ageYears')?.value);
    const gender = document.getElementById('genderCalc')?.value;
    const activity = document.getElementById('activityLevel')?.value;

    if (!heightCm || !weightKg || !ageYears || !gender || !activity) return;

    const h = heightCm;
    const w = weightKg;
    const a = ageYears;

    // Mifflin-St Jeor
    // male: BMR = 10w + 6.25h - 5a + 5
    // female: BMR = 10w + 6.25h - 5a - 161
    let bmr = 10 * w + 6.25 * h - 5 * a;
    if (gender === 'Male') bmr += 5;
    else bmr -= 161;

    const activityFactorMap = {
        'Very Light (Sedentary)': 1.2,
        'Light (1-3 days/week)': 1.375,
        'Moderate (3-5 days/week)': 1.55,
        'Active (6-7 days/week)': 1.725,
    };
    const factor = activityFactorMap[activity] || 1.2;

    const tdee = bmr * factor;

    const maintain = Math.round(tdee);
    const lose = Math.round(tdee - 500); // ~0.5kg/week
    const gain = Math.round(tdee + 250); // lean gain

    document.getElementById('calMaint').textContent = String(maintain);
    document.getElementById('calLose').textContent = String(lose);
    document.getElementById('calGain').textContent = String(gain);
    document.getElementById('calResult')?.classList.add('show');
}

window.calcCalories = calcCalories;

// Intersection reveal
const obs = new IntersectionObserver(
    (entries) =>
        entries.forEach((e) => {
            if (e.isIntersecting) e.target.classList.add('visible');
        }),
    { threshold: 0.1 }
);

document.querySelectorAll('.reveal').forEach((el) => obs.observe(el));


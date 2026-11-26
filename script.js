let lang = localStorage.getItem('lang') === 'ar' ? 'ar' : 'en';

const MSG = {
    fillAll: { en: 'Please fill all fields', ar: 'من فضلك املأ جميع الحقول' },
    fillRequired: { en: 'Please fill required fields', ar: 'من فضلك املأ الحقول المطلوبة' },
    badEmail: { en: 'Please enter a valid email', ar: 'من فضلك أدخل بريداً إلكترونياً صحيحاً' },
    signing: { en: 'Signing in...', ar: 'جاري الدخول...' },
    redirect: { en: 'Redirecting to ', ar: 'جاري التحويل إلى ' },
    soon: { en: 'Registration coming soon!', ar: 'التسجيل قريباً!' },
    sending: { en: 'Sending...', ar: 'جاري الإرسال...' },
    sent: { en: 'Message Sent!', ar: 'تم الإرسال!' },
    sentToast: { en: "Message sent successfully! I'll reply within 24 hours.", ar: 'تم إرسال رسالتك بنجاح! سأرد خلال 24 ساعة.' }
};
const tr = key => MSG[key][lang];
const isValidEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

document.getElementById('year').textContent = new Date().getFullYear();

function setThemeIcon() {
    document.getElementById('themeIcon').className =
        document.body.classList.contains('dark') ? 'uil uil-sun' : 'uil uil-moon';
}
function toggleTheme() {
    document.body.classList.toggle('dark');
    setThemeIcon();
    localStorage.setItem('theme', document.body.classList.contains('dark') ? 'dark' : 'light');
}
if (localStorage.getItem('theme') === 'dark') document.body.classList.add('dark');
setThemeIcon();

function applyLanguage() {
    const isAr = lang === 'ar';
    document.body.classList.toggle('rtl', isAr);
    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('dir', isAr ? 'rtl' : 'ltr');
    document.getElementById('langBtn').textContent = isAr ? 'English' : 'عربي';

    document.querySelectorAll('[data-' + lang + ']').forEach(el => {
        const val = el.getAttribute('data-' + lang);
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
            el.placeholder = val;
        } else {
            el.innerHTML = val;
        }
    });
}
function toggleLanguage() {
    lang = lang === 'en' ? 'ar' : 'en';
    localStorage.setItem('lang', lang);
    applyLanguage();
}
if (lang === 'ar') applyLanguage();

const nav = document.getElementById('mainNav');
const menuToggle = document.getElementById('menuToggle');
const menuIcon = document.getElementById('menuIcon');

function setMenu(open) {
    nav.classList.toggle('open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuIcon.className = open ? 'uil uil-multiply' : 'uil uil-bars';
}
menuToggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('click', e => {
    if (!e.target.closest('.nav-wrap')) setMenu(false);
});
window.addEventListener('resize', () => { if (window.innerWidth > 992) setMenu(false); });

document.getElementById('navLogin').addEventListener('click', e => {
    e.preventDefault();
    openModal();
});

const loginModal = document.getElementById('loginModal');
const loginSubmitBtn = document.getElementById('loginSubmitBtn');

function openModal() {
    loginModal.classList.add('open');
    document.body.style.overflow = 'hidden';
    setTimeout(() => document.getElementById('mEmail').focus(), 50);
}
function closeModal() {
    loginModal.classList.remove('open');
    document.body.style.overflow = '';
    setTimeout(() => {
        document.getElementById('loginView').style.display = 'block';
        document.getElementById('successView').style.display = 'none';
        document.getElementById('mEmail').value = '';
        document.getElementById('mPass').value = '';
        loginSubmitBtn.disabled = false;
        loginSubmitBtn.textContent = loginSubmitBtn.dataset[lang];
    }, 400);
}
loginModal.addEventListener('click', e => { if (e.target === loginModal) closeModal(); });

function handleLogin() {
    const email = document.getElementById('mEmail').value.trim();
    const pass = document.getElementById('mPass').value.trim();
    if (!email || !pass) { showToast(tr('fillAll')); return; }
    if (!isValidEmail(email)) { showToast(tr('badEmail')); return; }
    loginSubmitBtn.textContent = tr('signing');
    loginSubmitBtn.disabled = true;
    setTimeout(() => {
        document.getElementById('loginView').style.display = 'none';
        document.getElementById('successView').style.display = 'block';
        setTimeout(closeModal, 2500);
    }, 1200);
}
function handleSocialLogin(platform) {
    showToast(tr('redirect') + platform + '...');
    setTimeout(closeModal, 1500);
}
function switchToRegister() { showToast(tr('soon')); }

const submitBtn = document.getElementById('submitBtn');
const submitDefaultHTML = submitBtn.innerHTML;

function sendMessage() {
    const fname = document.getElementById('fname').value.trim();
    const email = document.getElementById('cemail').value.trim();
    const msg = document.getElementById('cmessage').value.trim();
    if (!fname || !email || !msg) { showToast(tr('fillRequired')); return; }
    if (!isValidEmail(email)) { showToast(tr('badEmail')); return; }

    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="uil uil-spinner-alt spin"></i> <span>' + tr('sending') + '</span>';

    setTimeout(() => {
        submitBtn.innerHTML = '<i class="uil uil-check"></i> <span>' + tr('sent') + '</span>';
        submitBtn.style.background = '#27ae60';
        showToast(tr('sentToast'));
        ['fname', 'lname', 'cemail', 'csubject', 'cmessage'].forEach(id => {
            document.getElementById(id).value = '';
        });
        setTimeout(() => {
            submitBtn.disabled = false;
            submitBtn.innerHTML = submitDefaultHTML;
            submitBtn.style.background = '';
            applyLanguage();
        }, 4000);
    }, 1400);
}

let toastTimer;
function showToast(msg, duration = 3500) {
    const t = document.getElementById('toast');
    document.getElementById('toastMsg').textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), duration);
}

const reveals = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(el => observer.observe(el));

    const skillObs = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.querySelectorAll('.skill-bar-fill').forEach(bar => {
                    bar.style.width = bar.getAttribute('data-width');
                });
                skillObs.unobserve(e.target);
            }
        });
    }, { threshold: 0.2 });
    document.querySelectorAll('#skills').forEach(el => skillObs.observe(el));
} else {

    reveals.forEach(el => el.classList.add('visible'));
    document.querySelectorAll('.skill-bar-fill').forEach(bar => {
        bar.style.width = bar.getAttribute('data-width');
    });
}

document.getElementById('mPass').addEventListener('keydown', e => { if (e.key === 'Enter') handleLogin(); });
document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeModal(); setMenu(false); }
});
// Elements
const navbar = document.getElementById('navbar');
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');
const links = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('section[id]');
const typedEl = document.getElementById('typed');
const grid = document.getElementById('skillGrid');
const filters = document.querySelectorAll('.filter');
const toTop = document.getElementById('toTop');
const items = document.querySelectorAll('.item');
const contactForm = document.getElementById('contactForm');
const phoneInput = document.getElementById('cPhone');
const sendBtn = document.getElementById('sendBtn');
const formNote = document.getElementById('formNote');

// Data
const roles = ['Full-Stack Developer', 'Ethical Hacker • Learner', 'Django Developer'];

const skills = [
    { name: 'HTML5 / CSS3', icon: '🌐', percent: 85, cat: 'frontend' },
    { name: 'JavaScript (ES6+)', icon: '🟨', percent: 25, cat: 'frontend' },
    { name: 'React.js', icon: '⚛️', percent: 0, cat: 'frontend' },
    { name: 'Tailwind CSS', icon: '🎨', percent: 50, cat: 'frontend' },
    { name: 'Node.js', icon: '🟢', percent: 0, cat: 'backend' },
    { name: 'Django', icon: 'Dj', percent: 30, cat: 'backend' },
    { name: 'Express.js', icon: '🚂', percent: 0, cat: 'backend' },
    { name: 'REST APIs', icon: '🔗', percent: 0, cat: 'backend' },
    { name: 'MongoDB', icon: '🍃', percent: 0, cat: 'backend' },
    { name: 'Python', icon: '🐍', percent: 70, cat: 'languages' },
    { name: 'C / C++', icon: '💻', percent: 65, cat: 'languages' },
    { name: 'Java', icon: '☕', percent: 50, cat: 'languages' },
    { name: 'AI Tools / Prompting', icon: '🤖', percent: 40, cat: 'ai' },
    { name: 'Machine Learning', icon: '🧠', percent: 0, cat: 'ai' },
    { name: 'Git & GitHub', icon: '🐙', percent: 60, cat: 'tools' },
    { name: 'VS Code', icon: '🛠️', percent: 80, cat: 'tools' },
    { name: 'Cloud Basics', icon: '☁️', percent: 40, cat: 'tools' },
    { name: 'Problem Solving', icon: '🧩', percent: 70, cat: 'soft' },
    { name: 'Teamwork', icon: '🤝', percent: 60, cat: 'soft' },
    { name: 'Communication', icon: '💬', percent: 80, cat: 'soft' }
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;
let skillsVisible = false;
let lockUntil = 0;

// Functions
function handleScroll() {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
    toTop.classList.toggle('show', window.scrollY > 300);

    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    if (atBottom && Date.now() >= lockUntil) setActiveLink('contact');
}

function toggleMenu() {
    menuBtn.classList.toggle('open');
    navLinks.classList.toggle('open');
}

function closeMenu() {
    menuBtn.classList.remove('open');
    navLinks.classList.remove('open');
}

function setActiveLink(id) {
    links.forEach(link => link.classList.toggle('active', link.getAttribute('href') === '#' + id));
}

function goTo(id) {
    const target = document.getElementById(id);
    if (!target) return;

    const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - navbar.offsetHeight);

    lockUntil = Date.now() + 1500;
    setActiveLink(id);
    window.scrollTo({ top, behavior: 'smooth' });
}

function typeEffect() {
    const current = roles[roleIndex];
    charIndex += deleting ? -1 : 1;
    typedEl.textContent = current.slice(0, charIndex);

    let delay = deleting ? 50 : 100;

    if (!deleting && charIndex === current.length) {
        deleting = true;
        delay = 1500;
    } else if (deleting && charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
    }

    setTimeout(typeEffect, delay);
}

function showBars() {
    grid.querySelectorAll('.skill-card').forEach(card => card.classList.add('show'));
}

function renderSkills(filter) {
    const list = filter === 'all' ? skills : skills.filter(skill => skill.cat === filter);

    grid.innerHTML = list.map(skill => `
        <div class="skill-card" style="--w:${skill.percent}%">
            <div class="skill-head">
                <div class="skill-name"><span class="ico">${skill.icon}</span>${skill.name}</div>
                <span class="skill-percent">${skill.percent}%</span>
            </div>
            <div class="bar"><div class="fill"></div></div>
        </div>
    `).join('');

    if (skillsVisible) setTimeout(showBars, 80);
}

async function sendMessage(event) {
    event.preventDefault();

    sendBtn.disabled = true;
    sendBtn.textContent = 'Sending...';
    formNote.className = 'form-note';
    formNote.textContent = '';

    try {
        const response = await fetch(contactForm.action, {
            method: 'POST',
            body: new FormData(contactForm),
            headers: { 'Accept': 'application/json' }
        });

        if (!response.ok) throw new Error('Request failed');

        formNote.textContent = 'Message sent! I will reply soon.';
        formNote.classList.add('ok');
        contactForm.reset();
    } catch (error) {
        formNote.textContent = 'Something went wrong. Please try again or email me directly.';
    } finally {
        sendBtn.disabled = false;
        sendBtn.textContent = 'Send Message';
    }
}

// Events
window.addEventListener('scroll', handleScroll);
menuBtn.addEventListener('click', toggleMenu);
toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', event => {
        const id = link.getAttribute('href').slice(1);
        if (!id) return;
        event.preventDefault();
        closeMenu();
        goTo(id);
        history.pushState(null, '', '#' + id);
    });
});

filters.forEach(button => button.addEventListener('click', () => {
    filters.forEach(item => item.classList.remove('active'));
    button.classList.add('active');
    renderSkills(button.dataset.filter);
}));

if (contactForm) contactForm.addEventListener('submit', sendMessage);

if (phoneInput) {
    phoneInput.addEventListener('input', () => {
        phoneInput.value = phoneInput.value.replace(/\D/g, '').slice(0, 10);
    });
}

// Observers
const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting && Date.now() >= lockUntil) setActiveLink(entry.target.id);
    });
}, { rootMargin: '-45% 0px -50% 0px' });

const skillObserver = new IntersectionObserver((entries, observer) => {
    if (entries[0].isIntersecting) {
        skillsVisible = true;
        showBars();
        observer.disconnect();
    }
}, { threshold: 0.2 });

const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.2 });

// Start
renderSkills('all');
sections.forEach(section => sectionObserver.observe(section));
items.forEach(item => revealObserver.observe(item));
skillObserver.observe(grid);
document.getElementById('year').textContent = new Date().getFullYear();
handleScroll();
typeEffect();
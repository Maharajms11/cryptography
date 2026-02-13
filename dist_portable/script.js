// Main Router and App Controller
window.CryptoModules = window.CryptoModules || {};


const routes = {
    home: renderHome,
    ancient: renderAncient,
    classical: renderClassical,
    mechanical: renderMechanical,
    modern: renderModern,
    current: renderCurrent
};

// State
let currentState = {
    activeModule: 'home'
};

document.addEventListener('DOMContentLoaded', () => {
    initNavigation();

    // Check initial router state or default to home
    // In a real router we'd check window.location.hash
    router.load('home');
});

const router = {
    load: (moduleName) => {
        if (routes[moduleName]) {
            // Update UI state
            document.querySelectorAll('.nav-btn').forEach(btn => {
                btn.classList.remove('active');
                if (btn.dataset.module === moduleName) {
                    btn.classList.add('active');
                }
            });

            // Render Content
            const mainContent = document.getElementById('main-content');
            mainContent.innerHTML = ''; // Clear current
            routes[moduleName](mainContent);

            currentState.activeModule = moduleName;
        }
    }
};

// Expose router to window for inline onclicks (simple approach)
window.router = router;

function initNavigation() {
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const module = e.target.dataset.module;
            router.load(module);
        });
    });
}

// --- Module Renderers (Placeholders for now) ---

// --- Module Renderers (Global Scope) ---

function renderHome(container) {
    container.innerHTML = `
    <section id="hero" class="hero-section">
            <h2>The Evolution of Secrecy</h2>
            <p>From Scytales to Quantum Encryption. Explore how humanity has hidden information throughout history.</p>
            <div style="display: flex; gap: 2rem; justify-content: center; margin-top: 4rem;">
                <div class="timeline-step">
                    <h3 style="color: var(--primary-cyan)">500 BC</h3>
                    <p style="font-family: var(--font-mono); margin-top: 0.5rem;">Ancient</p>
                </div>
                <div class="timeline-step">
                    <h3 style="color: var(--primary-magenta)">1500s</h3>
                    <p style="font-family: var(--font-mono); margin-top: 0.5rem;">Classical</p>
                </div>
                <div class="timeline-step">
                    <h3 style="color: var(--accent-yellow)">1940s</h3>
                    <p style="font-family: var(--font-mono); margin-top: 0.5rem;">Mechanical</p>
                </div>
                <div class="timeline-step">
                    <h3 style="color: var(--accent-green)">1970s+</h3>
                    <p style="font-family: var(--font-mono); margin-top: 0.5rem;">Modern</p>
                </div>
            </div>
            <br><br>
            <button class="cta-btn" onclick="router.load('ancient')">Start Journey</button>
        </section>
    `;
}

function loadModule(name, container) {
    if (window.CryptoModules && window.CryptoModules[name]) {
        window.CryptoModules[name](container);
    } else {
        container.innerHTML = `<p style="color:red">Error: Module '${name}' not loaded. Check index.html script tags.</p>`;
        console.error(`Module ${name} not found in window.CryptoModules`);
    }
}

function renderAncient(container) { loadModule('ancient', container); }
function renderClassical(container) { loadModule('classical', container); }
function renderMechanical(container) { loadModule('mechanical', container); }
function renderModern(container) { loadModule('modern', container); }
function renderCurrent(container) { loadModule('current', container); }

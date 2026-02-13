window.CryptoModules = window.CryptoModules || {};
window.CryptoModules.ancient = function (container) {
    container.innerHTML = `
        <div class="module-container">
            <header class="module-header">
                <h2>Ancient Cryptography</h2>
                <p style="font-family: var(--font-mono); color: var(--accent-yellow);">The Caesar Cipher</p>
            </header>
            
            <div class="module-content">
                <div class="module-explanation">
                    <p>One of the simplest and most widely known encryption techniques. It is a type of substitution cipher in which each letter in the plaintext is replaced by a letter some fixed number of positions down the alphabet.</p>
                </div>

                <div class="interactive-area" style="background: rgba(10, 10, 31, 0.8); border-color: var(--accent-yellow);">
                    <details>
                        <summary style="cursor: pointer; color: var(--accent-yellow); font-weight: bold; padding: 0.5rem 0;">
                            THEORY LAB: THE BIRTH OF CRYPTANALYSIS (CLICK TO EXPAND)
                        </summary>
                        
                        <div style="margin-top: 1rem; border-top: 1px solid rgba(255, 255, 255, 0.1); padding-top: 1rem;">
                            <h4 style="color: var(--primary-cyan); margin-bottom: 0.5rem;">1. The General Monoalphabetic Cipher</h4>
                            <p style="font-size: 0.9rem; color: var(--text-muted); margin-bottom: 1rem;">
                                A monoalphabetic substitution cipher replaces each letter of the plaintext with a fixed partner from the ciphertext alphabet. 
                                The <b>Key Space</b> is the total number of possible ways to scramble the 26 letters of the alphabet.
                            </p>
                            <div style="background: #000; padding: 1rem; border-radius: 4px; font-family: monospace; color: var(--accent-green); margin-bottom: 1rem;">
                                Permutations = 26! (26 factorial)<br>
                                ≈ 403,291,461,126,605,635,584,000,000<br>
                                ≈ 4.03 x 10<sup>26</sup> keys
                            </div>
                            <p style="font-size: 0.9rem; color: var(--text-muted);">
                                <b>Why is it weak?</b> Despite this massive number (far more than the number of grains of sand on Earth), the <i>structure</i> of the language remains visible.
                                Caesar (25 keys) and Atbash (1 key) are just tiny, predictable subsets of this vast space.
                            </p>

                            <br>

                            <h4 style="color: var(--primary-cyan); margin-bottom: 0.5rem;">2. The Birth of Cryptanalysis: Abu Yusuf Al-Kindi</h4>
                            <p style="font-size: 0.9rem; color: var(--text-muted); margin-bottom: 1rem;">
                                In the 9th Century, the <b>Abbasid Caliphate</b> was a beacon of trade, science, and administration. The need to secure communication across vast trade routes and court documents led <b>Al-Kindi</b>, a court mathematician and polymath, to a breakthrough.
                            </p>
                             <p style="font-size: 0.9rem; color: var(--text-muted); margin-bottom: 1rem;">
                                While studying the Quran, he realized that certain letters appear much more frequently than others (e.g., 'A' and 'L' in Arabic, 'E' in English). He postulated that even if you change the symbols (encryption), you cannot hide the <i>statistical signature</i> of the language. This was the birth of <b>Frequency Analysis</b>.
                            </p>

                            <br>

                            <h4 style="color: var(--primary-cyan); margin-bottom: 0.5rem;">3. Historical Application: Mary Queen of Scots</h4>
                            <p style="font-size: 0.9rem; color: var(--text-muted); margin-bottom: 1rem;">
                                In 1586, <b>Mary Queen of Scots</b> conspired to assassinate Queen Elizabeth I (The Babington Plot). She used a complex <b>Nomenclator Cipher</b>—a mix of substitution alphabet, special symbols for common words, and "nulls" to confuse breakers.
                            </p>
                             <p style="font-size: 0.9rem; color: var(--text-muted); margin-bottom: 1rem;">
                                Elizabeth's spymaster, Francis Walsingham, intercepted the letters. His cryptanalyst, <b>Thomas Phelippes</b>, used Al-Kindi's method. He spotted that a specific symbol (a loop with a tail) appeared most often—identifying it as 'E'. From there, the cipher unraveled, leading to Mary's execution.
                            </p>
                            
                            <div class="controls-row">
                                <div class="input-group">
                                    <label>ANALYZE TEXT FREQUENCY</label>
                                    <input type="text" id="freq-input" placeholder="Type a long sentence here..." value="The quick brown fox jumps over the lazy dog to eat a giant sandwich.">
                                </div>
                            </div>
                            
                            <div id="freq-chart" style="display: flex; align-items: flex-end; height: 150px; gap: 2px; margin-top: 1rem; border-bottom: 1px solid var(--text-muted);">
                                <!-- Bars will be injected here -->
                            </div>
                            <div id="freq-labels" style="display: flex; justify-content: space-between; margin-top: 5px; font-family: monospace; font-size: 0.7rem; color: var(--text-muted);">
                                <!-- Labels A-Z -->
                            </div>

                            <br>

                            <h4 style="color: var(--primary-cyan); margin-bottom: 0.5rem;">4. Academic References & Further Reading</h4>
                            <ul style="font-size: 0.85rem; color: var(--text-muted); padding-left: 1.2rem;">
                                <li style="margin-bottom: 0.5rem;">
                                    <b>Al-Kindi & Frequency Analysis:</b> 
                                    <i>Broemeling, L. D. (2011). "An Account of Early Statistical Inference in Arab Cryptology".</i> 
                                    <a href="https://macsorter.com/Al-Kindi-Cryptanalysis" target="_blank" style="color: var(--accent-yellow); text-decoration: none;">[Muslim Heritage Summary]</a>
                                    <a href="https://mathshistory.st-andrews.ac.uk/Biographies/Al-Kindi/" target="_blank" style="color: var(--accent-yellow); text-decoration: none;">[MacTutor Biography]</a>
                                </li>
                                <li style="margin-bottom: 0.5rem;">
                                    <b>The Babington Plot (1586):</b> 
                                    <i>The National Archives (UK). "Ciphers used by Mary Queen of Scots".</i>
                                    <a href="https://www.nationalarchives.gov.uk/education/resources/elizabeth-monarchy/ciphers-used-by-mary-queen-of-scots/" target="_blank" style="color: var(--accent-yellow); text-decoration: none;">[Archive Resource]</a>
                                </li>
                                <li>
                                    <b>General History:</b> 
                                    <i>Singh, S. (1999). "The Code Book". Fourth Estate.</i>
                                </li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="interactive-area">
                    <div class="controls-row">
                        <div class="input-group">
                            <label>SHIFT (KEY)</label>
                            <input type="number" id="caesar-shift" value="3" min="0" max="25">
                        </div>
                    </div>
                    
                    <div class="controls-row">
                        <div class="input-group">
                            <label>PLAINTEXT</label>
                            <input type="text" id="caesar-input" placeholder="TYPE MESSAGE">
                        </div>
                        <div class="input-group">
                            <label>CIPHERTEXT</label>
                            <div id="caesar-output" class="output-display"></div>
                        </div>
                    </div>

                    <div style="text-align: center; margin-top: 1rem;">
                        <svg width="300" height="60" style="overflow: visible;">
                            <!-- Visualization Placeholder -->
                            <text x="0" y="20" fill="var(--text-muted)" font-family="monospace">A B C D E F G H I J K L M</text>
                             <text x="0" y="45" fill="var(--primary-cyan)" font-family="monospace">↓ ↓ ↓ ↓ ↓ ↓ ↓ ↓ ↓ ↓ ↓ ↓ ↓</text>
                            <text x="0" y="70" fill="var(--accent-green)" font-family="monospace" id="shifted-viz">D E F G H I J K L M N O P</text>
                        </svg>
                    </div>
                </div>
            </div>
            
            <div style="margin-top: 2rem; display: flex; justify-content: flex-end;">
                <button class="cta-btn" onclick="router.load('classical')">Next Era →</button>
            </div>
        </div>
    `;

    // Attach Event Listeners
    const input = document.getElementById('caesar-input');
    const shiftInput = document.getElementById('caesar-shift');
    const output = document.getElementById('caesar-output');
    const viz = document.getElementById('shifted-viz');

    // Helper: Standardize output (5-letter blocks, X padding)
    // Helper: Standardize output (5-letter blocks, X padding)
    function formatCiphertext(text) {
        let clean = text.toUpperCase().replace(/[^A-Z]/g, '');
        const remainder = clean.length % 5;
        if (remainder !== 0) {
            clean += "X".repeat(5 - remainder);
        }
        // Group into blocks of 5
        return clean.match(/.{1,5}/g)?.join(' ') || "";
    }

    function encrypt() {
        const text = input.value.toUpperCase();
        const shift = parseInt(shiftInput.value) || 0;
        let result = "";

        for (let i = 0; i < text.length; i++) {
            let charCode = text.charCodeAt(i);
            // check if A-Z
            if (charCode >= 65 && charCode <= 90) {
                let shifted = ((charCode - 65 + shift) % 26) + 65;
                result += String.fromCharCode(shifted);
            } else {
                result += text[i];
            }
        }
        // Apply standard formatting
        output.textContent = formatCiphertext(result);

        // Update simple Viz
        updateViz(shift);
    }

    function updateViz(shift) {
        const alpha = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        const vizStr = alpha.slice(0, 13).split('').map(c => {
            let code = c.charCodeAt(0);
            let s = ((code - 65 + shift) % 26) + 65;
            return String.fromCharCode(s);
        }).join(' ');
        if (viz) viz.textContent = vizStr;
    }

    input.addEventListener('input', encrypt);
    shiftInput.addEventListener('input', encrypt);

    // Initial Run for Caesar
    encrypt();

    // --- Scytale Logic ---
    const scytaleContainer = document.createElement('div');
    scytaleContainer.className = 'interactive-area';
    scytaleContainer.style.marginTop = '2rem';
    scytaleContainer.innerHTML = `
        <h3 style="color: var(--primary-magenta); margin-bottom: 1rem;">The Scytale</h3>
        <p style="color: var(--text-muted); margin-bottom: 1rem;">The Spartans used a cylinder with a strip of parchment wound around it. The diameter of the cylinder acted as the key.</p>
        
        <div class="controls-row">
            <div class="input-group">
                <label>DIAMETER (FACES)</label>
                <input type="number" id="scytale-faces" value="4" min="2" max="10">
            </div>
        </div>

        <div class="controls-row">
            <div class="input-group">
                <label>PLAINTEXT</label>
                <input type="text" id="scytale-input" placeholder="TYPE MESSAGE">
            </div>
            <div class="input-group">
                <label>CIPHERTEXT</label>
                <div id="scytale-output" class="output-display"></div>
            </div>
        </div>
        
        <canvas id="scytale-canvas" width="600" height="150" style="border: 1px solid var(--text-muted); background: #222; width: 100%;"></canvas>
    `;

    // Insert before the footer/navigation buttons
    container.querySelector('.module-content').appendChild(scytaleContainer);

    // Scytale Vars
    const sInput = scytaleContainer.querySelector('#scytale-input');
    const sFaces = scytaleContainer.querySelector('#scytale-faces');
    const sOutput = scytaleContainer.querySelector('#scytale-output');
    const canvas = scytaleContainer.querySelector('#scytale-canvas');
    const ctx = canvas.getContext('2d');

    function updateScytale() {
        const text = sInput.value.toUpperCase().replace(/\s/g, ''); // Remove all whitespace
        const faces = parseInt(sFaces.value) || 4;

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        if (!text) {
            sOutput.textContent = "";
            return;
        }

        // Logic based on User Feedback:
        // 1. "Number of faces is the number of rows" -> numRows = faces.
        // 2. "Number of columns is the length" -> numCols = calculated.
        // 3. "Encrypted text is read by rows" -> ciphertext = read row-by-row.
        // Implies: Plaintext must be written Column-by-Column (Around the rod).

        const numRows = faces;
        const numCols = Math.ceil(text.length / numRows);

        // 1. Create Grid
        // Fill 'null' to distinuish empty slots
        let grid = Array(numRows).fill(null).map(() => Array(numCols).fill(''));

        // 2. Write Plaintext Column-by-Column (Filling 'Around' the rod)
        let charIdx = 0;
        for (let c = 0; c < numCols; c++) {
            for (let r = 0; r < numRows; r++) {
                if (charIdx < text.length) {
                    grid[r][c] = text[charIdx++];
                }
            }
        }

        // 3. Read Ciphertext Row-by-Row (Reading 'Along' the rod faces)
        let ciphertext = "";
        for (let r = 0; r < numRows; r++) {
            for (let c = 0; c < numCols; c++) {
                if (grid[r][c]) ciphertext += grid[r][c];
            }
        }
        sOutput.textContent = formatCiphertext(ciphertext);

        // 4. Visualization
        const style = getComputedStyle(document.body);
        const colorText = style.getPropertyValue('--text-main').trim() || '#e0e0e0';
        const colorGrid = style.getPropertyValue('--text-muted').trim() || '#444';

        // Draw logic... matches the grid structure 1:1
        // Calc visual cell size
        // We want to fit 'numCols' in width, but if it's too few, don't stretch massive.
        // If it's too many, shrink.

        let cellW = canvas.width / numCols;
        let cellH = canvas.height / numRows;

        // Optional: Cap max width to keep it looking like a grid if text is short
        if (numCols < 5) cellW = canvas.width / 10;

        // Total visual columns: either the text length or the full canvas width
        const renderCols = Math.max(numCols, Math.floor(canvas.width / cellW));

        ctx.font = `${Math.min(20, cellH * 0.6)}px monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        for (let r = 0; r < numRows; r++) {
            for (let c = 0; c < renderCols; c++) {
                // Get char if within bounds
                let char = '';
                if (c < numCols) {
                    char = grid[r][c];
                }

                // Draw Grid
                ctx.lineWidth = 2;
                if (c < numCols) {
                    ctx.strokeStyle = colorGrid;
                    ctx.fillStyle = colorText;
                } else {
                    // Empty part of rod
                    ctx.strokeStyle = 'rgba(68, 68, 68, 0.3)';
                    ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
                }

                ctx.strokeRect(c * cellW, r * cellH, cellW, cellH);

                if (char) {
                    ctx.fillText(char, c * cellW + cellW / 2, r * cellH + cellH / 2);
                }
            }
        }
    }

    sInput.addEventListener('input', updateScytale);
    sFaces.addEventListener('input', updateScytale);

    // Initial Run
    updateScytale();

    // --- Atbash Cipher Logic ---
    const atbashContainer = document.createElement('div');
    atbashContainer.className = 'interactive-area';
    atbashContainer.style.marginTop = '2rem';
    atbashContainer.innerHTML = `
        <h3 style="color: var(--primary-magenta); margin-bottom: 1rem;">The Atbash Cipher</h3>
        <p style="color: var(--text-muted); margin-bottom: 1rem;">A monoalphabetic substitution cipher originally used to encode the Hebrew alphabet. It maps the first letter to the last, the second to the second-to-last, and so on.</p>
        
        <div class="controls-row">
            <div class="input-group">
                <label>INPUT TEXT</label>
                <input type="text" id="atbash-input" placeholder="TYPE MESSAGE">
            </div>
            <div class="input-group">
                <label>CIPHERTEXT (REFLECTED)</label>
                <div id="atbash-output" class="output-display"></div>
            </div>
        </div>
        
        <div style="text-align: center; font-family: monospace; color: var(--accent-green); margin-top: 1rem; opacity: 0.8;">
            A B C D E F G H I J K L M<br>
            ↕ ↕ ↕ ↕ ↕ ↕ ↕ ↕ ↕ ↕ ↕ ↕ ↕<br>
            Z Y X W V U T S R Q P O N
        </div>
    `;
    container.querySelector('.module-content').appendChild(atbashContainer);

    const aInput = atbashContainer.querySelector('#atbash-input');
    const aOutput = atbashContainer.querySelector('#atbash-output');

    aInput.addEventListener('input', () => {
        const text = aInput.value.toUpperCase();
        let out = "";
        for (let i = 0; i < text.length; i++) {
            const code = text.charCodeAt(i);
            if (code >= 65 && code <= 90) {
                out += String.fromCharCode(155 - code); // 65+90 = 155. A(65)->Z(90), Z(90)->A(65)
            } else {
                out += text[i];
            }
        }
        aOutput.textContent = formatCiphertext(out);
    });

    // --- Steganography (Null Cipher) Logic ---
    const stegContainer = document.createElement('div');
    stegContainer.className = 'interactive-area';
    stegContainer.style.marginTop = '2rem';
    stegContainer.innerHTML = `
        <h3 style="color: var(--accent-yellow); margin-bottom: 1rem;">Steganography (Null Cipher)</h3>
        <p style="color: var(--text-muted); margin-bottom: 1rem;">Hiding a secret message inside a "Cover" message. In this Null Cipher, only the <b>first letter</b> of each word counts.</p>
        
        <div class="controls-row">
            <div class="input-group">
                <label>HIDDEN WORD (GOAL)</label>
                <input type="text" id="steg-goal" value="ESCAPE" placeholder="SECRET">
            </div>
        </div>

        <div class="controls-row">
             <div class="input-group">
                <label>COVER MESSAGE (TYPE SENTENCE)</label>
                <input type="text" id="steg-cover" placeholder="e.g. Every Soldier Can Always Proclaim Ease" style="width: 100%;">
            </div>
        </div>
        
        <div class="input-group">
             <label>DECODED HIDDEN MESSAGE</label>
             <div id="steg-output" class="output-display" style="min-height: 40px;"></div>
        </div>
    `;
    container.querySelector('.module-content').appendChild(stegContainer);

    const stegGoal = stegContainer.querySelector('#steg-goal');
    const stegCover = stegContainer.querySelector('#steg-cover');
    const stegOutput = stegContainer.querySelector('#steg-output');

    function updateSteg() {
        // Goal
        const goal = stegGoal.value.toUpperCase().replace(/[^A-Z]/g, '');

        // Cover analysis
        const words = stegCover.value.trim().split(/\s+/);
        let extracted = "";
        let html = "";

        words.forEach((w, idx) => {
            if (!w) return;
            const firstLetter = w.charAt(0).toUpperCase();
            extracted += firstLetter;

            // Check if matches goal at this position
            const matches = (idx < goal.length && firstLetter === goal[idx]);
            const color = matches ? 'var(--accent-green)' : (idx < goal.length ? 'var(--primary-magenta)' : 'var(--text-muted)');

            html += `<span style="color: ${color}; font-weight: bold;">${firstLetter}</span>${w.slice(1)} `;
        });

        // Visual feedback extracted vs goal
        if (extracted === goal && goal.length > 0) {
            stegOutput.innerHTML = `<span style="color: var(--accent-green)">SUCCESS: ${extracted}</span>`;
        } else {
            stegOutput.innerHTML = extracted + (extracted.length < goal.length ? "..." : "");
        }
    }

    stegGoal.addEventListener('input', updateSteg);
    stegCover.addEventListener('input', updateSteg);

    // --- Theory Lab: Frequency Analysis Logic ---
    const freqInput = container.querySelector('#freq-input');
    const freqChart = container.querySelector('#freq-chart');
    const freqLabels = container.querySelector('#freq-labels');

    // Standard English Frequencies (approx percentages)
    const standardFreq = {
        'E': 12.7, 'T': 9.1, 'A': 8.2, 'O': 7.5, 'I': 7.0, 'N': 6.7, 'S': 6.3, 'H': 6.1, 'R': 6.0, 'D': 4.3,
        'L': 4.0, 'C': 2.8, 'U': 2.8, 'M': 2.4, 'W': 2.4, 'F': 2.2, 'G': 2.0, 'Y': 2.0, 'P': 1.9, 'B': 1.5,
        'V': 1.0, 'K': 0.8, 'J': 0.15, 'X': 0.15, 'Q': 0.10, 'Z': 0.07
    };

    function updateFreqChart() {
        if (!freqInput) return; // Guard
        const text = freqInput.value.toUpperCase().replace(/[^A-Z]/g, '');
        const total = text.length || 1;
        const counts = {};

        // Zero init
        for (let i = 65; i <= 90; i++) counts[String.fromCharCode(i)] = 0;

        // Count
        for (let i = 0; i < text.length; i++) counts[text[i]]++;

        // Render Bars
        let chartHTML = "";
        let labelsHTML = "";
        const alpha = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

        for (let char of alpha) {
            const pct = (counts[char] / total) * 100;
            const stdPct = standardFreq[char] || 0;

            // Visual: Height = pct. 
            // Scale factor to make small samples visible? Let's just do direct percentage mapping but cap at 100
            // Actually, scaling x4 makes it readable for short text
            const height = Math.min(100, pct * 3);

            const isHighFreq = ['E', 'T', 'A', 'O', 'I', 'N'].includes(char);
            const barColor = isHighFreq ? 'var(--primary-cyan)' : 'var(--primary-magenta)';

            chartHTML += `
                <div style="flex: 1; background: ${barColor}; height: ${height}%; position: relative; transition: height 0.3s;" title="${char}: ${pct.toFixed(1)}% (Std: ${stdPct}%)">
                    <div style="position: absolute; bottom: 0; left: 0; right: 0; background: rgba(255,255,255,0.2); height: ${stdPct * 3}%; pointer-events: none;"></div>
                </div>
            `;
            labelsHTML += `<div style="flex: 1; text-align: center;">${char}</div>`;
        }

        if (freqChart) freqChart.innerHTML = chartHTML;
        if (freqLabels) freqLabels.innerHTML = labelsHTML;
    }

    if (freqInput) {
        freqInput.addEventListener('input', updateFreqChart);
        // Initial Draw
        updateFreqChart();
    }
}

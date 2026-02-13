window.CryptoModules = window.CryptoModules || {};
window.CryptoModules.classical = function (container) {
    container.innerHTML = `
        <div class="module-container">
            <header class="module-header">
                <h2>Classical Cryptography</h2>
                <p style="font-family: var(--font-mono); color: var(--primary-magenta);">The Vigenère Cipher</p>
            </header>
            
            <div class="module-content">
                <div class="module-explanation">
                    <p>The Vigenère cipher is a method of encrypting alphabetic text by using a series of interwoven Caesar ciphers, based on the letters of a keyword. It is a form of polyalphabetic substitution.</p>
                </div>

                <!-- Theory Lab -->
                <div class="interactive-area" style="background: rgba(10, 10, 31, 0.8); border-color: var(--primary-magenta); margin-bottom: 2rem;">
                    <details>
                        <summary style="cursor: pointer; color: var(--primary-magenta); font-weight: bold; padding: 0.5rem 0;">
                            THEORY LAB: POLYALPHABETIC SECURITY (CLICK TO EXPAND)
                        </summary>
                         <div style="margin-top: 1rem; border-top: 1px solid rgba(255, 255, 255, 0.1); padding-top: 1rem;">
                            <h4 style="color: var(--primary-cyan); margin-bottom: 0.5rem;">Why Vigenère was 'Le Chiffre Indéchiffrable'</h4>
                            <p style="font-size: 0.9rem; color: var(--text-muted); margin-bottom: 1rem;">
                                For centuries, the Vigenère cipher was considered unbreakable. Unlike Caesar (which shifts every letter by the <i>same</i> amount), Vigenère shifts every letter by a <i>different</i> amount based on the keyword.
                            </p>
                            <p style="font-size: 0.9rem; color: var(--text-muted); margin-bottom: 1rem;">
                                This flattens the distinct frequency spikes (like 'E') that Al-Kindi discovered. The graph below shows how 'E' can be encrypted as 'X', 'T', 'A', etc., depending on its position.
                            </p>

                            <h4 style="color: var(--primary-cyan); margin-bottom: 0.5rem;">Breaking the Unbreakable (1854)</h4>
                            <p style="font-size: 0.9rem; color: var(--text-muted); margin-bottom: 1rem;">
                                In 1854, the British polymath <b>Charles Babbage</b> (father of the computer) secretly broke the Vigenère cipher. However, because of the ongoing <b>Crimean War</b>, British Intelligence kept his discovery a state secret to maintain their advantage over Russian communications.
                            </p>
                            <p style="font-size: 0.9rem; color: var(--text-muted); margin-bottom: 1rem;">
                                It wasn't until 1863 that a Prussian officer, <b>Friedrich Kasiski</b>, independently discovered and published the method (now called the <i>Kasiski Examination</i>), finally revealing to the world that the "indecipherable" cipher was flawed.
                            </p>
                            
                            <h4 style="color: var(--primary-cyan); margin-bottom: 0.5rem;">The Index of Coincidence (IoC)</h4>
                            <p style="font-size: 0.9rem; color: var(--text-muted); margin-bottom: 1rem;">
                                In 1920, William Friedman invented the <b>Index of Coincidence</b>. It measures how "rough" or "flat" the frequency distribution is.
                            </p>
                            <ul style="font-size: 0.9rem; color: var(--text-muted); margin-left: 1.5rem;">
                                <li><b>Standard English IoC:</b> ≈ 0.067 (Spiky, uneven)</li>
                                <li><b>Random Garbage (Polyalphabetic):</b> ≈ 0.038 (Flat, uniform)</li>
                            </ul>
                            <p style="font-size: 0.9rem; color: var(--text-muted);">
                                By calculating the IoC, cryptanalysts can tell <i>if</i> a Vigenère cipher is used and even guess the <b>Length of the Keyword</b>.
                            </p>

                            <br>
                            <h4 style="color: var(--primary-cyan); margin-bottom: 0.5rem;">Academic References & Further Reading</h4>
                            <ul style="font-size: 0.85rem; color: var(--text-muted); padding-left: 1.2rem;">
                                <li style="margin-bottom: 0.5rem;">
                                    <b>The Definitive History:</b> 
                                    <i>Kahn, David. (1996). "The Codebreakers". Scribner. (Chapter 6: Polyalphabetic).</i>
                                </li>
                                <li style="margin-bottom: 0.5rem;">
                                    <b>Breaking Vigenère (1863):</b> 
                                    <i>Kasiski, Friedrich W. "Die Geheimschriften und die Dechiffrir-Kunst".</i>
                                    <a href="https://en.wikipedia.org/wiki/Kasiski_examination" target="_blank" style="color: var(--accent-yellow); text-decoration: none;">[Method Summary]</a>
                                </li>
                                <li style="margin-bottom: 0.5rem;">
                                    <b>Babbage's Secret Discovery (1854):</b> 
                                    <i>Franksen, O. I. (1985). "Mr. Babbage's Secret: The Tale of a Cypher".</i>
                                </li>
                                <li>
                                    <b>Statistical Cryptanalysis (1920):</b> 
                                    <i>Friedman, William F. "The Index of Coincidence and Its Applications in Cryptography". Riverbank Labs.</i>
                                    <a href="https://www.nsa.gov/portals/75/documents/news-features/declassified-documents/friedman-documents/publications-folder/1920_index_of_coincidence.pdf" target="_blank" style="color: var(--accent-yellow); text-decoration: none;">[NSA Archive PDF]</a>
                                </li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="interactive-area">
                    <h3 style="color: var(--primary-cyan); margin-bottom: 1rem;">Vigenère Cipher (The Tabula Recta)</h3>
                    <ul style="color: var(--text-muted); font-size: 0.85rem; margin-bottom: 1rem; padding-left: 1.2rem; border-left: 2px solid var(--primary-cyan);">
                        <li><b>Step 1:</b> Choose a Keyword (e.g., "LEMON").</li>
                        <li><b>Step 2:</b> Repeat the Keyword until it matches the length of the message.</li>
                        <li><b>Step 3:</b> Find the Plaintext letter on the Top Row and the Key letter on the Left Column.</li>
                        <li><b>Step 4:</b> The intersection is your Ciphertext letter.</li>
                    </ul>
                    <div class="controls-row">
                        <div class="input-group">
                            <label>KEYWORD</label>
                            <input type="text" id="vig-key" value="LEMON" placeholder="KEYWORD">
                        </div>
                    </div>
                    
                    <div class="controls-row">
                        <div class="input-group">
                            <label>PLAINTEXT</label>
                            <input type="text" id="vig-input" placeholder="TYPE MESSAGE" value="ATTACKATDAWN">
                        </div>
                        <div class="input-group">
                            <label>CIPHERTEXT</label>
                            <div id="vig-output" class="output-display"></div>
                        </div>
                    </div>

                    <!-- Visualization: Interactive Tabula Recta -->
                    <div style="margin-top: 1rem; display: flex; gap: 1rem; flex-wrap: wrap;">
                        <div style="flex: 1; min-width: 300px;">
                             <label style="font-size: 0.8rem; color: var(--text-muted); display: block; margin-bottom: 0.5rem;">TABULA RECTA (LIVE HIGHLIGHT)</label>
                             <div id="tabula-recta" style="
                                display: grid; 
                                grid-template-columns: repeat(27, 1fr); 
                                font-family: monospace; 
                                font-size: 0.6rem; 
                                gap: 1px;
                                background: #111;
                                border: 1px solid #333;
                                padding: 2px;
                             ">
                                <!-- Grid injected by JS -->
                             </div>
                        </div>
                        <div style="flex: 1; min-width: 250px;">
                             <label style="font-size: 0.8rem; color: var(--text-muted); display: block; margin-bottom: 0.5rem;">CURRENT STEP</label>
                             <div id="vig-current-step" style="
                                background: rgba(0,0,0,0.5); 
                                border: 1px solid var(--primary-cyan); 
                                padding: 1rem; 
                                border-radius: 4px;
                                font-family: var(--font-mono);
                             ">
                                <p style="color: var(--text-muted); font-size: 0.8rem;">Click a letter in the text to see the lookup.</p>
                             </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <div style="margin-top: 2rem; display: flex; justify-content: space-between;">
                <button class="cta-btn" onclick="router.load('ancient')">← Back to Ancient</button>
                <button class="cta-btn" onclick="router.load('mechanical')">Next Era →</button>
            </div>
        </div>
    `;

    const input = document.getElementById('vig-input');
    const keyInput = document.getElementById('vig-key');
    const output = document.getElementById('vig-output');
    const stepsDiv = document.getElementById('vig-steps');

    const tabulaParams = {
        grid: document.getElementById('tabula-recta'),
        stepDisplay: document.getElementById('vig-current-step')
    };

    // 1. Build Tabula Recta Grid
    function buildTabulaRecta() {
        const grid = tabulaParams.grid;
        grid.innerHTML = '';
        const alpha = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

        // Header Row (Plaintext)
        let headerHtml = `<div style="color: var(--text-muted)">#</div>`; // Corner
        for (let c of alpha) headerHtml += `<div style="color: var(--primary-cyan); font-weight: bold; text-align: center;">${c}</div>`;

        // Body
        for (let r = 0; r < 26; r++) {
            // Key Col
            let rowHtml = `<div style="color: var(--primary-magenta); font-weight: bold; text-align: center;">${alpha[r]}</div>`;
            for (let c = 0; c < 26; c++) {
                const shift = (c + r) % 26;
                const char = alpha[shift];
                rowHtml += `<div class="tr-cell" id="cell-${alpha[r]}-${alpha[c]}" style="text-align: center; color: #555;">${char}</div>`;
            }
            headerHtml += rowHtml;
        }
        grid.innerHTML = headerHtml;
    }

    // Call once
    buildTabulaRecta();

    // --- Vigenère Logic ---
    let vigMode = 'encrypt';
    const vigToggle = document.createElement('button');
    vigToggle.textContent = "Switch to DECRYPT";
    vigToggle.className = "nav-btn";
    vigToggle.style.fontSize = "0.7rem";
    vigToggle.style.marginBottom = "1rem";
    vigToggle.style.borderColor = "var(--primary-cyan)";

    // Insert Toggle
    const vigControls = container.querySelector('#vig-key').closest('.controls-row');
    vigControls.parentNode.insertBefore(vigToggle, vigControls);

    vigToggle.onclick = () => {
        vigMode = vigMode === 'encrypt' ? 'decrypt' : 'encrypt';
        vigToggle.textContent = vigMode === 'encrypt' ? "Switch to DECRYPT" : "Switch to ENCRYPT";
        vigToggle.style.borderColor = vigMode === 'encrypt' ? "var(--primary-cyan)" : "var(--accent-green)";
        vigToggle.style.color = vigMode === 'encrypt' ? "#fff" : "var(--accent-green)";

        // Swap Labels
        // Input Label (vig-input)
        const inLabel = input.previousElementSibling;
        const outLabel = output.previousElementSibling;
        if (inLabel) inLabel.textContent = vigMode === 'encrypt' ? "PLAINTEXT" : "CIPHERTEXT";
        if (outLabel) outLabel.textContent = vigMode === 'encrypt' ? "CIPHERTEXT" : "DECRYPTED PLAINTEXT";

        updateVig();
    };

    function updateVig() {
        // Clear previous
        document.querySelectorAll('.tr-cell').forEach(el => {
            el.style.backgroundColor = 'transparent';
            el.style.color = '#555';
        });

        const text = input.value.toUpperCase().replace(/[^A-Z]/g, '');
        let key = keyInput.value.toUpperCase().replace(/[^A-Z]/g, '');
        if (key.length === 0) key = "A";

        let result = "";

        for (let i = 0, j = 0; i < text.length; i++) {
            const charCode = text.charCodeAt(i);
            const keyChar = key[j % key.length];
            const keyCode = keyChar.charCodeAt(0);

            let shifted;
            if (vigMode === 'encrypt') {
                shifted = ((charCode - 65) + (keyCode - 65)) % 26 + 65;
            } else {
                // Decrypt: (Cipher - Key + 26) % 26
                shifted = ((charCode - 65) - (keyCode - 65) + 26) % 26 + 65;
            }

            const cipherChar = String.fromCharCode(shifted);
            result += cipherChar;
            j++;
        }
        output.textContent = result;

        // Visualize LAST char
        if (text.length > 0) {
            const lastIdx = text.length - 1;
            const char = text[lastIdx];
            const kChar = key[lastIdx % key.length];

            // For highlight logic: 
            // Encrypt: Plain(Col) + Key(Row) -> Intersection
            // Decrypt: Find Key(Row), Scan to Cipher (Intersection), Up to Plain(Col)
            // But for simple visual highlight, distinct logic is complex. 
            // We will just highlight the intersection again but update text.

            if (vigMode === 'encrypt') {
                highlightTabula(char, kChar); // char is Plain
            } else {
                // char is Cipher. We need to find Plain.
                const cCode = char.charCodeAt(0) - 65;
                const kCode = kChar.charCodeAt(0) - 65;
                const pCode = (cCode - kCode + 26) % 26;
                const pChar = String.fromCharCode(pCode + 65);
                highlightTabula(pChar, kChar);
            }
        }
    }

    input.addEventListener('input', updateVig);
    // Trigger highlight on keyup so users see it as they type
    input.addEventListener('keyup', updateVig);
    keyInput.addEventListener('input', updateVig);

    // Initial
    updateVig();

    // --- PLAYFAIR CIPHER IMPLEMENTATION ---
    const playfairContainer = document.createElement('div');
    playfairContainer.className = 'interactive-area';
    playfairContainer.style.marginTop = '2rem';
    playfairContainer.innerHTML = `
        <h3 style="color: var(--accent-yellow); margin-bottom: 1rem;">The Playfair Cipher</h3>
        <p style="color: var(--text-muted); margin-bottom: 0.5rem;">
            A digraph substitution cipher. It encrypts pairs of letters using a 5x5 grid generated from a keyword. 
        </p>
        <ul style="color: var(--text-muted); font-size: 0.85rem; margin-bottom: 1rem; padding-left: 1.2rem; border-left: 2px solid var(--accent-green);">
            <li><b>Step 1:</b> Break message into <b>Digraphs</b> (pairs of 2 letters).</li>
            <li><b>Step 2:</b> If a pair has the same letter (e.g., 'EE'), insert 'X' to separate them ('EX', 'E...').</li>
            <li><b>Step 3:</b> If the message has an odd number of letters, pad the end with 'X'.</li>
            <li><b>Step 4:</b> Locate pairs in the grid and apply the shift rules.</li>
        </ul>
        
        <div style="display: flex; gap: 2rem; flex-wrap: wrap;">
            <!-- Left: Controls -->
            <div style="flex: 1; min-width: 300px;">
                <div class="controls-row">
                    <div class="input-group">
                        <label>KEYWORD</label>
                        <input type="text" id="pf-key" value="MONARCHY" placeholder="KEYWORD">
                    </div>
                </div>
                <div class="controls-row">
                    <div class="input-group">
                        <label>PLAINTEXT</label>
                        <input type="text" id="pf-input" placeholder="TYPE MESSAGE" value="INSTRUMENTS">
                    </div>
                </div>
                <div class="controls-row">
                    <div class="input-group">
                        <label>CIPHERTEXT</label>
                        <div id="pf-output" class="output-display" style="font-family: monospace; letter-spacing: 2px;"></div>
                    </div>
                </div>
                
                <div style="margin-top: 1rem; padding: 1rem; border: 1px solid var(--text-muted); border-radius: 4px;">
                    <label style="color: var(--text-muted); font-size: 0.8rem;">CURRENT PAIR</label>
                    <div id="pf-status" style="margin-top: 0.5rem; font-family: monospace;">-</div>
                </div>
            </div>

            <!-- Right: 5x5 Matrix -->
            <div style="flex: 0 0 250px;">
                <label style="color: var(--text-muted); font-size: 0.8rem; display: block; margin-bottom: 0.5rem;">KEY MATRIX (5x5)</label>
                <div id="pf-grid" style="
                    display: grid;
                    grid-template-columns: repeat(5, 1fr);
                    gap: 4px;
                    background: #222;
                    padding: 4px;
                    width: 250px;
                    height: 250px;
                "></div>
            </div>
        </div>
    `;

    // Insert into content
    container.querySelector('.module-content').appendChild(playfairContainer);

    // Playfair Logic
    const pfKey = playfairContainer.querySelector('#pf-key');
    const pfInput = playfairContainer.querySelector('#pf-input');
    const pfOutput = playfairContainer.querySelector('#pf-output');
    const pfGrid = playfairContainer.querySelector('#pf-grid');
    const pfStatus = playfairContainer.querySelector('#pf-status');

    let matrix = [];

    function generateMatrix(key) {
        // Prepare key: uppercase, replace J with I, remove non-alpha
        let cleanKey = key.toUpperCase().replace(/J/g, 'I').replace(/[^A-Z]/g, '');
        let alphabet = "ABCDEFGHIKLMNOPQRSTUVWXYZ"; // No J
        let seen = new Set();
        let grid = [];

        // Add Key Chars
        for (let char of cleanKey) {
            if (!seen.has(char)) {
                seen.add(char);
                grid.push(char);
            }
        }
        // Fill rest
        for (let char of alphabet) {
            if (!seen.has(char)) {
                seen.add(char);
                grid.push(char);
            }
        }
        return grid;
    }

    function renderGrid(gridArray, highlights = []) {
        pfGrid.innerHTML = '';
        gridArray.forEach((char, idx) => {
            const el = document.createElement('div');
            el.textContent = char;
            el.style.display = 'flex';
            el.style.alignItems = 'center';
            el.style.justifyContent = 'center';
            el.style.background = '#000';
            el.style.color = 'var(--text-main)';
            el.style.fontFamily = 'monospace';
            el.style.fontSize = '1.2rem';
            el.style.border = '1px solid #444';

            // Highlights: [index1, index2]
            if (highlights.includes(idx)) {
                el.style.borderColor = 'var(--accent-yellow)';
                el.style.color = 'var(--accent-yellow)';
                el.style.fontWeight = 'bold';
                el.style.boxShadow = '0 0 8px rgba(255, 215, 0, 0.3)';
            }

            pfGrid.appendChild(el);
        });
    }

    function findPos(char, grid) {
        const idx = grid.indexOf(char);
        return { r: Math.floor(idx / 5), c: idx % 5, idx: idx };
    }

    let pfMode = 'encrypt';
    const pfToggle = document.createElement('button');
    pfToggle.textContent = "Switch to DECRYPT";
    pfToggle.className = "nav-btn";
    pfToggle.style.fontSize = "0.7rem";
    pfToggle.style.marginBottom = "1rem";
    pfToggle.style.borderColor = "var(--primary-magenta)";

    // Insert Toggle
    const pfControls = pfKey.closest('.controls-row');
    pfControls.parentNode.insertBefore(pfToggle, pfControls);

    pfToggle.onclick = () => {
        pfMode = pfMode === 'encrypt' ? 'decrypt' : 'encrypt';
        pfToggle.textContent = pfMode === 'encrypt' ? "Switch to DECRYPT" : "Switch to ENCRYPT";
        pfToggle.style.borderColor = pfMode === 'encrypt' ? "var(--primary-magenta)" : "var(--accent-green)";
        pfToggle.style.color = pfMode === 'encrypt' ? "#fff" : "var(--accent-green)";

        // Swap Labels
        const inLabel = pfInput.previousElementSibling;
        // Output is NOT an input, it's a sibling of default Label "CIPHERTEXT" or we find it differently
        // Structure: <div class="input-group"> <label>CIPHERTEXT</label> <div id="pf-output">...
        const outLabel = pfOutput.previousElementSibling;

        if (inLabel) inLabel.textContent = pfMode === 'encrypt' ? "PLAINTEXT" : "CIPHERTEXT";
        if (outLabel) outLabel.textContent = pfMode === 'encrypt' ? "CIPHERTEXT" : "DECRYPTED PLAINTEXT";

        playfairEncrypt(); // Trigger update
    };

    function playfairEncrypt() {
        matrix = generateMatrix(pfKey.value || "MONARCHY");

        let text = pfInput.value.toUpperCase().replace(/J/g, 'I').replace(/[^A-Z]/g, '');
        let digraphs = [];

        for (let i = 0; i < text.length; i += 2) {
            let a = text[i];
            let b = text[i + 1];

            if (!b) {
                b = 'X';
                i--;
            } else if (a === b) {
                b = 'X';
                i--;
            }
            digraphs.push(a + b);
        }

        let resultText = "";
        let lastPairIndices = [];
        let ruleDesc = "";

        digraphs.forEach(pair => {
            let p1 = findPos(pair[0], matrix);
            let p2 = findPos(pair[1], matrix);
            let c1, c2;

            if (p1.r === p2.r) {
                // Row
                if (pfMode === 'encrypt') {
                    c1 = matrix[p1.r * 5 + (p1.c + 1) % 5];
                    c2 = matrix[p2.r * 5 + (p2.c + 1) % 5];
                    ruleDesc = "SAME ROW: Shift Right";
                } else {
                    c1 = matrix[p1.r * 5 + (p1.c - 1 + 5) % 5];
                    c2 = matrix[p2.r * 5 + (p2.c - 1 + 5) % 5];
                    ruleDesc = "SAME ROW: Shift Left (Decrypt)";
                }
            } else if (p1.c === p2.c) {
                // Col
                if (pfMode === 'encrypt') {
                    c1 = matrix[((p1.r + 1) % 5) * 5 + p1.c];
                    c2 = matrix[((p2.r + 1) % 5) * 5 + p2.c];
                    ruleDesc = "SAME COLUMN: Shift Down";
                } else {
                    c1 = matrix[((p1.r - 1 + 5) % 5) * 5 + p1.c];
                    c2 = matrix[((p2.r - 1 + 5) % 5) * 5 + p2.c];
                    ruleDesc = "SAME COLUMN: Shift Up (Decrypt)";
                }
            } else {
                // Rect (Swap always same)
                c1 = matrix[p1.r * 5 + p2.c];
                c2 = matrix[p2.r * 5 + p1.c];
                ruleDesc = "RECTANGLE: Swap Corners";
            }

            resultText += c1 + c2 + " ";

            if (pair === digraphs[digraphs.length - 1]) {
                lastPairIndices = [p1.idx, p2.idx];
                pfStatus.innerHTML = `
                    <span style="color: var(--primary-cyan)">Pair: ${pair}</span> 
                    → <span style="color: var(--accent-green)">${c1 + c2}</span>
                    <br><span style="color: var(--text-muted); font-size: 0.8rem;">Rule: ${ruleDesc}</span>
                `;
            }
        });

        pfOutput.textContent = resultText;
        renderGrid(matrix, lastPairIndices);
    }

    pfKey.addEventListener('input', playfairEncrypt);
    pfInput.addEventListener('input', playfairEncrypt);

    // Initial Run
    playfairEncrypt();

    // --- COLUMNAR TRANSPOSITION IMPLEMENTATION ---
    const colContainer = document.createElement('div');
    colContainer.className = 'interactive-area';
    colContainer.style.marginTop = '2rem';
    colContainer.innerHTML = `
        <h3 style="color: var(--primary-magenta); margin-bottom: 1rem;">Columnar Transposition</h3>
        <p style="color: var(--text-muted); margin-bottom: 0.5rem;">
            A transposition cipher that rearranges the <i>order</i> of letters. 
        </p>
        <ul style="color: var(--text-muted); font-size: 0.85rem; margin-bottom: 1rem; padding-left: 1.2rem; border-left: 2px solid var(--primary-magenta);">
            <li><b>Step 1:</b> Write the plaintext in rows under the keyword.</li>
            <li><b>Step 2:</b> If the last row is incomplete, pad it with 'X'.</li>
            <li><b>Step 3:</b> Determine column order alphabetically based on the keyword letters.</li>
            <li><b>Step 4:</b> Read off the columns in that numerical order.</li>
        </ul>

        <div class="controls-row">
            <div class="input-group">
                <label>KEYWORD</label>
                <input type="text" id="col-key" value="ZEBRA" placeholder="KEYWORD">
            </div>
            <div class="input-group">
                <label>PLAINTEXT</label>
                <input type="text" id="col-input" value="WE ARE DISCOVERED FLEE AT ONCE" placeholder="TYPE MESSAGE">
            </div>
        </div>
        
        <div class="input-group">
            <label>CIPHERTEXT</label>
            <div id="col-output" class="output-display" style="font-family: monospace; letter-spacing: 2px;"></div>
        </div>

        <div style="margin-top: 1rem; overflow-x: auto;">
            <label style="color: var(--text-muted); font-size: 0.8rem; display: block; margin-bottom: 0.5rem;">TRANSPOSITION GRID</label>
            <div id="col-grid" style="
                display: inline-block;
                background: #111;
                border: 1px solid #444;
                padding: 1rem;
                font-family: monospace;
            ">
                <!-- Grid injected here -->
            </div>
        </div>
    `;
    container.querySelector('.module-content').appendChild(colContainer);

    const cKey = colContainer.querySelector('#col-key');
    const cInput = colContainer.querySelector('#col-input');
    const cOutput = colContainer.querySelector('#col-output');
    const cGrid = colContainer.querySelector('#col-grid');

    let colMode = 'encrypt';
    const colToggle = document.createElement('button');
    colToggle.textContent = "Switch to DECRYPT";
    colToggle.className = "nav-btn";
    colToggle.style.fontSize = "0.7rem";
    colToggle.style.marginBottom = "1rem";
    colToggle.style.borderColor = "var(--primary-magenta)";

    // Insert Toggle
    const colControls = cKey.closest('.controls-row');
    colControls.parentNode.insertBefore(colToggle, colControls);

    colToggle.onclick = () => {
        colMode = colMode === 'encrypt' ? 'decrypt' : 'encrypt';
        colToggle.textContent = colMode === 'encrypt' ? "Switch to DECRYPT" : "Switch to ENCRYPT";
        colToggle.style.borderColor = colMode === 'encrypt' ? "var(--primary-magenta)" : "var(--accent-green)";
        colToggle.style.color = colMode === 'encrypt' ? "#fff" : "var(--accent-green)";

        // Swap Labels
        const inLabel = cInput.previousElementSibling;
        // Output label is in own input-group
        const outLabelGroup = cOutput.closest('.input-group');
        const outLabel = outLabelGroup ? outLabelGroup.querySelector('label') : null;

        if (inLabel) inLabel.textContent = colMode === 'encrypt' ? "PLAINTEXT" : "CIPHERTEXT";
        if (outLabel) outLabel.textContent = colMode === 'encrypt' ? "CIPHERTEXT" : "DECRYPTED PLAINTEXT";

        columnarUpdate();
    };


    function columnarUpdate() {
        const text = cInput.value.toUpperCase().replace(/[^A-Z]/g, '');
        const key = cKey.value.toUpperCase().replace(/[^A-Z]/g, '');

        if (!key || !text) return;

        const numCols = key.length;
        // Padding for encryption
        let workingText = text;
        let numRows;

        if (colMode === 'encrypt') {
            numRows = Math.ceil(text.length / numCols);
            const totalLen = numCols * numRows;
            while (workingText.length < totalLen) workingText += 'X';
        } else {
            // For decryption, the input text is already the ciphertext,
            // and its length determines the grid size.
            numRows = Math.ceil(text.length / numCols);
        }

        // Key Order
        let keyObjs = key.split('').map((char, i) => ({ char, i }));
        keyObjs.sort((a, b) => a.char.localeCompare(b.char) || a.i - b.i);

        // Grid Init
        let grid = Array(numRows).fill(null).map(() => Array(numCols).fill(''));

        if (colMode === 'encrypt') {
            // Fill Rows
            for (let r = 0; r < numRows; r++) {
                grid[r] = workingText.slice(r * numCols, (r + 1) * numCols).split('');
            }
        } else {
            // DECRYPT: Fill Columns based on Key Order
            // Assuming full rectangular grid (padded)
            let currentIdx = 0;
            keyObjs.forEach(obj => {
                const colIdx = obj.i;
                for (let r = 0; r < numRows; r++) {
                    if (currentIdx < workingText.length) {
                        grid[r][colIdx] = workingText[currentIdx++];
                    }
                }
            });
        }

        // Render Grid HTML
        let html = '<table style="border-collapse: collapse; text-align: center;">';

        // Header
        html += '<tr>';
        for (let char of key) {
            html += `<td style="padding: 4px 8px; color: var(--primary-magenta); font-weight: bold; border-bottom: 1px solid #555;">${char}</td>`;
        }
        html += '</tr>';

        // Order
        html += '<tr>';
        let readOrderMap = Array(numCols).fill(0);
        keyObjs.forEach((obj, rank) => { readOrderMap[obj.i] = rank + 1; });
        for (let rank of readOrderMap) {
            html += `<td style="padding: 2px 8px; color: var(--accent-green); font-size: 0.8rem; border-bottom: 2px solid #555;">${rank}</td>`;
        }
        html += '</tr>';

        // Grid
        grid.forEach(row => {
            html += '<tr>';
            row.forEach(char => {
                // Simple color logic
                html += `<td style="padding: 4px 8px; border: 1px solid #333; color: var(--text-main);">${char || ''}</td>`;
            });
            html += '</tr>';
        });
        html += '</table>';
        cGrid.innerHTML = html;

        // Output Generation
        let result = "";
        if (colMode === 'encrypt') {
            // Read Columns
            keyObjs.forEach(obj => {
                const colIdx = obj.i;
                for (let r = 0; r < numRows; r++) {
                    result += grid[r][colIdx];
                }
            });
        } else {
            // Decrypt: Read Rows
            for (let r = 0; r < numRows; r++) {
                for (let c = 0; c < numCols; c++) {
                    result += grid[r][c];
                }
            }
        }

        cOutput.textContent = result.match(/.{1,5}/g)?.join(' ') || "";
    }

    cKey.addEventListener('input', columnarUpdate);
    cInput.addEventListener('input', columnarUpdate);
    columnarUpdate(); // Init

    // --- RESTORED HELPER ---
    function highlightTabula(pChar, kChar) {
        if (!pChar || !kChar) return;
        const cellId = `cell-${kChar}-${pChar}`;
        const targetCell = document.getElementById(cellId);
        if (targetCell) {
            targetCell.style.backgroundColor = 'var(--accent-green)';
            targetCell.style.color = '#000';
            targetCell.style.fontWeight = 'bold';

            const pIndex = pChar.charCodeAt(0) - 65;
            const kIndex = kChar.charCodeAt(0) - 65;
            const cIndex = (pIndex + kIndex) % 26;
            const cChar = String.fromCharCode(cIndex + 65);

            tabulaParams.stepDisplay.innerHTML = `
                <div><span style="color:var(--primary-cyan)">Plaintext: ${pChar}</span> (Col)</div>
                <div><span style="color:var(--primary-magenta)">Key: ${kChar}</span> (Row)</div>
                <hr style="border-color: #333; margin: 0.5rem 0;">
                <div>Intersection: <span style="color:var(--accent-green); font-size: 1.2rem; font-weight: bold;">${cChar}</span></div>
            `;
        }
    }
}


window.CryptoModules = window.CryptoModules || {};
window.CryptoModules.mechanical = function (container) {
    container.innerHTML = `
        <div class="module-container">
            <header class="module-header">
                <h2>The Mechanical Era (1467 - 1945)</h2>
                <p style="font-family: var(--font-mono); color: var(--accent-yellow);">From Disks to Enigma</p>
            </header>

            <div class="module-content">
                <div class="module-explanation">
                    <p>
                        As cryptography evolved, reliance on simple hand-ciphers became a weakness. 
                        The need for polyalphabetic substitution led to the invention of <b>Mechanical Cipher Devices</b>.
                    </p>
                    <p style="margin-top: 1rem; color: var(--primary-cyan); border-left: 2px solid var(--primary-cyan); padding-left: 1rem;">
                        <b>Note:</b> All devices in this era are <b>Symmetric Ciphers</b>. This means the sender and receiver 
                        must share the <i>exact same key</i> (and machine settings) beforehand. This reliance creates the 
                        <b>"Key Distribution Problem"</b>—how do you safely get the key to the general on the front line?
                    </p>
                </div>

                <!-- SECTION 1: Pre-Enigma Devices -->
                <div class="interactive-area" style="border-color: var(--accent-yellow);">
                    <h3 style="color: var(--accent-yellow); margin-bottom: 1rem;">1. The Fathers of the Machine</h3>
                    
                    <!-- SCYTALE RECAP -->
                    <div style="margin-bottom: 2rem; padding-bottom: 1rem; border-bottom: 1px solid #333;">
                        <h4 style="color: var(--text-main);">The Ancestor: The Scytale</h4>
                        <p style="font-size: 0.9rem; color: var(--text-muted);">
                            Remember the Spartan Scytale? It was the first "hardware" cipher. The mechanics (diameter of the rod) 
                            determined the key. This physical dependency paved the way for future devices.
                        </p>
                    </div>

                    <!-- ALBERTI DISK -->
                    <div style="margin-bottom: 2rem; padding-bottom: 1rem; border-bottom: 1px solid #333;">
                        <h4 style="color: var(--text-main);">The Alberti Cipher Disk (1467)</h4>
                        <p style="font-size: 0.9rem; color: var(--text-muted); margin-bottom: 1rem;">
                            Leon Battista Alberti, the "Father of Western Cryptology", invented the first polyalphabetic device. 
                            It consists of two concentric disks. Rotating the inner disk changes the alphabet mapping.
                        </p>
                        
                        <div style="display: flex; justify-content: center; align-items: center; margin: 2rem 0;">
                            <!-- Outer Disk -->
                            <div id="alberti-outer" style="
                                width: 300px; height: 300px; 
                                border-radius: 50%; 
                                background: #222; 
                                border: 2px solid var(--accent-yellow);
                                position: relative;
                                box-shadow: 0 0 15px rgba(255, 215, 0, 0.2);
                            ">
                                <!-- Inner Disk -->
                                <div id="alberti-inner" style="
                                    width: 220px; height: 220px; 
                                    border-radius: 50%; 
                                    background: #444; 
                                    border: 1px solid #666;
                                    position: absolute;
                                    top: 50%; left: 50%;
                                    transform: translate(-50%, -50%);
                                    cursor: grab;
                                    transition: transform 0.3s cubic-bezier(0.4, 2.08, 0.55, 0.44);
                                ">

                                </div>
                                
                                <!-- Indicator -->
                                <div style="
                                    position: absolute; top: -10px; left: 50%; transform: translateX(-50%);
                                    width: 4px; height: 15px; background: var(--accent-yellow);
                                    z-index: 10;
                                "></div>
                            </div>
                        </div>
                         
                        <div class="controls-row">
                            <button id="btn-rotate-left" class="nav-btn" style="flex:1; border-color: var(--text-muted); color: var(--text-muted);">↺ Rotate Left</button>
                            <button id="btn-rotate-right" class="nav-btn" style="flex:1; border-color: var(--text-muted); color: var(--text-muted);">Rotate Right ↻</button>
                        </div>
                    </div>

                    <!-- JEFFERSON DISK (5-WHEEL DEMO) -->
                    <div style="margin-bottom: 2rem; padding-bottom: 1rem; border-bottom: 1px solid #333;">
                        <h4 style="color: var(--text-main);">The Jefferson Disk (Wheel Cypher)</h4>
                         <p style="font-size: 0.9rem; color: var(--text-muted); margin-bottom: 1rem;">
                            Thomas Jefferson invented this device using 36 wooden disks on a spindle. 
                            To encrypt, you align your message in one row, then send the scrambled letters from <i>any other row</i>.
                            <br><br>
                            <b>Try it below (5-Wheel Version):</b> We'll chunk the input into 5 letters.
                        </p>
                        
                        <div class="controls-row">
                            <div class="input-group">
                                <label>MESSAGE (5 LETTERS)</label>
                                <input type="text" id="jeff-input" maxlength="5" value="HELLO" style="font-family: monospace; letter-spacing: 2px; text-transform: uppercase;">
                            </div>
                            <button id="jeff-btn" class="nav-btn" style="height: 40px; margin-top: 24px;">Align Wheels</button>
                        </div>

                        <div id="jeff-wheels" style="
                            display: flex; justify-content: center; gap: 4px; 
                            background: #111; padding: 10px; border: 4px solid #5a3e1b; box-shadow: inset 0 0 10px #000;
                            height: 160px; overflow: hidden; position: relative;
                        ">
                            <!-- Helper line -->
                             <div style="
                                position: absolute; top: 50%; left: 0; right: 0; height: 26px; 
                                background: rgba(255, 215, 0, 0.15); border-top: 1px solid var(--accent-yellow); border-bottom: 1px solid var(--accent-yellow);
                                transform: translateY(-50%); pointer-events: none;
                            "></div>
                            <!-- Wheels injected here -->
                        </div>
                        <p style="font-size: 0.8rem; color: #666; margin-top: 0.5rem; text-align: center;">
                            The yellow row is your Plaintext. Read any *other* row to get the Ciphertext!
                        </p>
                    </div>
                </div>

                <!-- SECTION 2: THE ENIGMA MACHINE -->
                <div class="interactive-area" style="border-color: var(--primary-magenta); margin-top: 3rem;">
                    <h3 style="color: var(--primary-magenta); margin-bottom: 1rem;">2. The Enigma Machine (1918)</h3>
                    <p style="color: var(--text-muted); margin-bottom: 1rem;">
                        Invented by Arthur Scherbius, the Enigma used rotating wheels (rotors) to scramble messages. 
                        Germany used several variants: the <b>Wehrmacht</b> (Army) and <b>Luftwaffe</b> (Air Force) used the 3-rotor "Enigma I", 
                        while the <b>Kriegsmarine</b> (Navy) used the more complex 4-rotor "M4" (Shark).
                    </p>
                    <p style="color: var(--text-muted); margin-bottom: 2rem;">
                        <b>The Secret Key:</b> Security relied on the "Initial Settings". Detailed in codebooks, these changed daily:
                        <br>1. <b>Rotor Order</b> (Which wheels in which slot, e.g., IV-II-I).
                        <br>2. <b>Ring Settings</b> (The offset of the wiring inside the rotor).
                        <br>3. <b>Plugboard Connections</b> (Swapping pairs of letters, e.g., A/Z).
                    </p>

                    <div style="background: #1a1a1a; padding: 1.5rem; border-radius: 8px; border: 1px solid #444; position: relative;">
                        <h4 style="text-align: center; color: var(--text-muted); font-size: 0.9rem; letter-spacing: 2px; margin-bottom: 1rem;">WEHRMACHT ENIGMA I (SIMULATOR)</h4>
                        
                        <div style="background: #222; border: 1px solid var(--accent-yellow); padding: 5px 10px; margin-bottom: 1rem; border-radius: 4px; font-family: monospace; font-size: 0.85rem; color: var(--accent-yellow); text-align: center;">
                            <b>CURRENT SESSION KEY:</b> <span id="enigma-key-string">III-II-I | AAA | No Plugs</span>
                        </div>

                        <!-- ROTORS -->
                        <div style="display: flex; justify-content: center; gap: 1rem; margin-bottom: 1.5rem;">
                            <!-- Rotor 1 (Left) -->
                            <div class="rotor-group" style="text-align: center;">
                                <div class="rotor-window" style="background: #000; border: 2px solid #666; width: 40px; height: 50px; display: flex; align-items: center; justify-content: center; font-family: monospace; font-size: 1.5rem; color: #fff; margin-bottom: 0.5rem;" id="rotor-1-val">A</div>
                                <div style="display: flex; flex-direction: column; gap: 2px;">
                                    <button class="rotor-btn" data-r="0" data-d="1">▲</button>
                                    <button class="rotor-btn" data-r="0" data-d="-1">▼</button>
                                </div>
                                <span style="font-size: 0.7rem; color: #666;">I (Fast)</span>
                            </div>
                            <!-- Rotor 2 (Middle) -->
                            <div class="rotor-group" style="text-align: center;">
                                <div class="rotor-window" style="background: #000; border: 2px solid #666; width: 40px; height: 50px; display: flex; align-items: center; justify-content: center; font-family: monospace; font-size: 1.5rem; color: #fff; margin-bottom: 0.5rem;" id="rotor-2-val">A</div>
                                <div style="display: flex; flex-direction: column; gap: 2px;">
                                    <button class="rotor-btn" data-r="1" data-d="1">▲</button>
                                    <button class="rotor-btn" data-r="1" data-d="-1">▼</button>
                                </div>
                                <span style="font-size: 0.7rem; color: #666;">II (Mid)</span>
                            </div>
                            <!-- Rotor 3 (Right) -->
                            <div class="rotor-group" style="text-align: center;">
                                <div class="rotor-window" style="background: #000; border: 2px solid #666; width: 40px; height: 50px; display: flex; align-items: center; justify-content: center; font-family: monospace; font-size: 1.5rem; color: #fff; margin-bottom: 0.5rem;" id="rotor-3-val">A</div>
                                <div style="display: flex; flex-direction: column; gap: 2px;">
                                    <button class="rotor-btn" data-r="2" data-d="1">▲</button>
                                    <button class="rotor-btn" data-r="2" data-d="-1">▼</button>
                                </div>
                                <span style="font-size: 0.7rem; color: #666;">III (Slow)</span>
                            </div>
                        </div>

                        <!-- LAMPBOARD -->
                        <div id="lampboard" style="display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; max-width: 400px; margin: 0 auto 1.5rem auto;">
                            <!-- Injected by JS -->
                        </div>

                        <!-- KEYBOARD -->
                        <div id="keyboard" style="display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; max-width: 450px; margin: 0 auto; border-top: 1px solid #333; padding-top: 1rem;">
                            <!-- Injected by JS -->
                        </div>
                        
                        <!-- I/O TAPE -->
                        <div class="enigma-tape" style="margin-top: 1.5rem; background: #e0e0e0; color: #222; padding: 0.8rem; font-family: monospace; border-radius: 2px; border: 2px solid #555; position: relative; max-width: 500px; margin-left: auto; margin-right: auto; box-shadow: inset 0 0 5px rgba(0,0,0,0.2);">
                            <div style="font-size: 0.7rem; color: #555; margin-bottom: 0.5rem; text-transform: uppercase; letter-spacing: 1px; border-bottom: 1px solid #ccc; padding-bottom: 4px;">Message Log (Paper Tape)</div>
                            <div style="display: flex; margin-bottom: 4px;"><span style="width: 50px; font-weight: bold; color: #444;">IN:</span> <span id="enigma-input-log" style="word-break: break-all; font-size: 1.1rem; letter-spacing: 2px;"></span></div>
                            <div style="display: flex;"><span style="width: 50px; font-weight: bold; color: #444;">OUT:</span> <span id="enigma-output-log" style="word-break: break-all; font-weight: bold; color: #b91c1c; font-size: 1.1rem; letter-spacing: 2px;"></span></div>
                            
                            <button id="enigma-clear-btn" style="position: absolute; top: 8px; right: 8px; font-size: 0.7rem; padding: 2px 8px; cursor: pointer; border: 1px solid #888; background: #fff; color: #333;">CLEAR LOG</button>
                        </div>
                        <p style="text-align: center; font-size: 0.85rem; color: var(--accent-yellow); margin-top: 0.5rem;">
                            <span style="font-size: 1.2rem; vertical-align: middle;">💡</span> <b>Decryption Mode:</b> Enigma is reciprocal! To decrypt, reset the rotors to the starting key and type the ciphertext.
                        </p>
                        
                        <!-- PLUGBOARD TOGGLE -->
                        <div style="text-align: center; margin-top: 1.5rem;">
                            <button id="toggle-plugboard" class="nav-btn" style="font-size: 0.8rem; padding: 4px 8px;">Configure Plugboard (0 Pairs)</button>
                            <div id="plugboard-ui" style="display: none; background: #222; padding: 1rem; border: 1px solid #444; margin-top: 0.5rem; border-radius: 4px;">
                                <p style="font-size:0.8rem; color:#aaa; margin-bottom:0.5rem;">Click two letters to swap them. (Max 10 pairs)</p>
                                <div id="pb-keys" style="display: flex; flex-wrap: wrap; justify-content: center; gap: 4px;"></div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- SECTION 2.5: JAPANESE MACHINES -->
                <div class="interactive-area" style="border-color: #ff5555; margin-top: 3rem;">
                    <h3 style="color: #ff5555; margin-bottom: 1rem;">2.5 The Pacific Theater: Japan's "Purple"</h3>
                    <p style="color: var(--text-muted); margin-bottom: 1rem;">
                        While Germany relied on rotors, Japan developed the <b>Type 97 Cypher Machine</b> (codenamed <b>"Purple"</b> by the US).
                        Instead of rotors, it used "stepping switches" (like old telephone exchanges) to scramble signals.
                        <br><br>
                        It was broken not by Bletchley Park, but by the <b>US Army (SIS)</b> led by William Friedman. 
                        They built a replica machine ("Magician") without ever seeing the original!
                    </p>
                </div>

                <!-- SECTION 3: BLETCHLEY PARK -->
                <div class="interactive-area" style="border-color: var(--accent-green); margin-top: 3rem;">
                    <h3 style="color: var(--accent-green); margin-bottom: 1rem;">3. The Codebreakers (Bletchley Park)</h3>
                    <p style="color: var(--text-muted); margin-bottom: 1rem;">
                        Breaking Enigma was considered impossible. The number of possible keys was staggering: <b>158,962,555,217,826,360,000</b> (158 Quintillion).
                    </p>
                    <div style="display: flex; gap: 2rem; flex-wrap: wrap;">
                         <div style="flex: 1; min-width: 300px;">
                            <h4 style="color: var(--text-main);">The Heroes</h4>
                            <ul style="font-size: 0.9rem; color: var(--text-muted);">
                                <li><b>Marian Rejewski (Poland):</b> Used math to deduce the wiring of the rotors before the war. Passed his work to the British in 1939.</li>
                                <li><b>Alan Turing (UK):</b> Designed the <i>Bombe</i>, a machine that searched for rotor settings by eliminating contradictions.</li>
                                <li><b>Gordon Welchman (UK):</b> Added the "diagonal board" to the Bombe, making it powerful enough to break Enigma daily.</li>
                            </ul>
                        </div>
                         <div style="flex: 1; min-width: 300px;">
                            <h4 style="color: var(--text-main);">How the Bombe Worked</h4>
                            <p style="font-size: 0.9rem; color: var(--text-muted);">
                                It didn't "crack" the code by brute force (checking every key would take millions of years). 
                                Instead, it used <b>Cribs</b>—guessed snippets of plaintext (like "WETTER" for weather report). 
                                It checked if a rotor setting <i>could</i> produce that crib. If a contradiction appeared (e.g., A maps to A, which Enigma cannot do), it rejected that setting.
                            </p>
                        </div>
                    </div>
                </div>

                </div>
                
                <!-- SECTION 4: REFERENCES -->
                <div style="margin-top: 3rem; border-top: 1px solid #333; padding-top: 1rem;">
                    <h4 style="color: var(--primary-cyan); margin-bottom: 0.5rem;">4. Academic References & Further Reading</h4>
                    <ul style="font-size: 0.85rem; color: var(--text-muted); padding-left: 1.2rem;">
                        <li style="margin-bottom: 0.5rem;">
                            <b>The Definitive History:</b> 
                            <i>Kahn, D. (1996). "The Codebreakers: The Story of Secret Writing".</i> Scribner.
                        </li>
                        <li style="margin-bottom: 0.5rem;">
                            <b>Enigma & Turing:</b> 
                            <i>Hodges, A. (1983). "Alan Turing: The Enigma".</i> Vintage.
                        </li>
                         <li style="margin-bottom: 0.5rem;">
                            <b>Breaking the Code:</b> 
                            <i>Welchman, G. (1982). "The Hut Six Story: Breaking the Enigma Codes".</i> 
                            (First-hand account by the architect of the Bombe's diagonal board).
                        </li>
                        <li style="margin-bottom: 0.5rem;">
                            <b>Technical Details:</b> 
                            <a href="https://www.cryptomuseum.com/crypto/enigma/" target="_blank" style="color: var(--accent-yellow); text-decoration: none;">[Crypto Museum: Enigma Variants]</a>
                            <a href="https://bletchleypark.org.uk/" target="_blank" style="color: var(--accent-yellow); text-decoration: none; margin-left:10px;">[Bletchley Park Official]</a>
                        </li>
                    </ul>
                </div>

            </div>
            
            <div style="margin-top: 2rem; display: flex; justify-content: space-between;">
                <button class="cta-btn" onclick="router.load('classical')">← Back to Classical</button>
                <button class="cta-btn" onclick="router.load('modern')">Next Era →</button>
            </div>
        </div>
    `;

    // --- ENIGMA LOGIC ---
    // 1. Config
    const ROTOR_WIRINGS = {
        I: "EKMFLGDQVZNTOWYHXUSPAIBRCJ",
        II: "AJDKSIRUXBLHWTMCQGZNPYFVOE",
        III: "BDFHJLCPRTXVZNYEIWGAKMUSQO",
        // Reflector B (Wide)
        UKW: "YRUHQSLDPXNGOKMIEBFZCWVJAT"
    };
    const NOTCHES = { I: 'Q', II: 'E', III: 'V' }; // Royal Road tech (Royal - R not used here?) Actually Q, E, V

    // State
    const state = {
        rotors: [0, 0, 0], // Left, Middle, Right (Indices 0-25)
        rings: [0, 0, 0], // Not fully UI exposed for simplicity, assume 0 (AAA)
        plugboard: {}, // Map 'A' -> 'B', 'B' -> 'A'
        pbSelection: null // For UI selection
    };

    // UI Refs
    const rotorDisplays = [
        container.querySelector('#rotor-1-val'),
        container.querySelector('#rotor-2-val'),
        container.querySelector('#rotor-3-val')
    ];
    const lampboard = container.querySelector('#lampboard');
    const keyboard = container.querySelector('#keyboard');
    const plugboardUI = container.querySelector('#plugboard-ui');
    const pbKeysParams = container.querySelector('#pb-keys');
    const keyDisplay = container.querySelector('#enigma-key-string');
    const inLog = container.querySelector('#enigma-input-log');
    const outLog = container.querySelector('#enigma-output-log');
    const clearBtn = container.querySelector('#enigma-clear-btn');

    if (clearBtn) {
        clearBtn.onclick = () => {
            if (inLog) inLog.textContent = '';
            if (outLog) outLog.textContent = '';
        };
    }

    function updateKeyDisplay() {
        const alpha = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        // Rotors: Left(0)-Mid(1)-Right(2)
        const rotorsPos = state.rotors.map(r => alpha[r]).join('-');

        // Plugboard Pairs
        const pairs = [];
        const seen = new Set();
        Object.keys(state.plugboard).sort().forEach(k => {
            if (!seen.has(k)) {
                const v = state.plugboard[k];
                pairs.push(k + v);
                seen.add(k); seen.add(v);
            }
        });
        const plugStr = pairs.length > 0 ? pairs.join(' ') : 'No Plugs';

        if (keyDisplay) keyDisplay.textContent = `Rotors: ${rotorsPos} | Plugs: ${plugStr}`;
    }

    // Init UI
    const QWERTY = "QWERTZUIOASDFGHJKPYXCVBNML"; // Enigma Layout

    // Gen Keys
    QWERTY.split('').forEach(char => {
        // Lamp
        const lamp = document.createElement('div');
        lamp.className = 'enigma-lamp';
        lamp.id = `lamp-${char}`;
        lamp.textContent = char;
        lamp.style.cssText = `
            width: 36px; height: 36px; border-radius: 50%; background: #333; color: #555;
            display: flex; align-items: center; justify-content: center; font-weight: bold;
            box-shadow: inset 0 0 5px #000; transition: all 0.1s;
        `;
        lampboard.appendChild(lamp);

        // Key
        const key = document.createElement('button');
        key.className = 'enigma-key';
        key.textContent = char;
        key.style.cssText = `
            width: 36px; height: 36px; border-radius: 50%; background: #ddd; color: #333;
            border: 2px solid #999; font-weight: bold; cursor: pointer;
            box-shadow: 0 4px 0 #999; transition: transform 0.1s;
        `;
        key.onmousedown = () => {
            key.style.transform = "translateY(4px)";
            key.style.boxShadow = "none";
            handleEnigmaInput(char);
        };
        key.onmouseup = () => {
            key.style.transform = "translateY(0)";
            key.style.boxShadow = "0 4px 0 #999";
            clearLamps();
        };
        // Mouse leave too
        key.onmouseleave = () => {
            key.style.transform = "translateY(0)";
            key.style.boxShadow = "0 4px 0 #999";
            clearLamps();
        };
        keyboard.appendChild(key);
    });

    // Rotor Controls
    container.querySelectorAll('.rotor-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const rIdx = parseInt(e.target.dataset.r);
            const dir = parseInt(e.target.dataset.d);
            state.rotors[rIdx] = (state.rotors[rIdx] + dir + 26) % 26;
            updateRotorUI();
            updateKeyDisplay();
        });
    });

    function updateRotorUI() {
        const alpha = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        state.rotors.forEach((val, idx) => {
            rotorDisplays[idx].textContent = alpha[val];
        });
    }

    function clearLamps() {
        document.querySelectorAll('.enigma-lamp').forEach(l => {
            l.style.background = '#333';
            l.style.color = '#555';
            l.style.boxShadow = 'inset 0 0 5px #000';
            l.style.textShadow = 'none';
        });
    }

    function lightUp(char) {
        const lamp = document.getElementById(`lamp-${char}`);
        if (lamp) {
            lamp.style.background = '#f9c74f'; // Yellow glow
            lamp.style.color = '#fff';
            lamp.style.boxShadow = '0 0 15px #f9c74f, 0 0 30px #f9c74f';
            lamp.style.textShadow = '0 0 5px #fff';
        }
    }

    // --- ENIGMA CORE ---
    function handleEnigmaInput(char) {
        // 1. Step Rotors
        stepRotors();
        updateRotorUI(); // Show movement

        // 2. Encrypt
        let signal = char.charCodeAt(0) - 65;

        // Path:
        // Plugboard IN
        signal = applyPlugboard(signal);

        // Rotors (Right -> Mid -> Left)
        signal = applyRotor(signal, 2, 'forward'); // Right
        signal = applyRotor(signal, 1, 'forward'); // Mid
        signal = applyRotor(signal, 0, 'forward'); // Left

        // Reflector
        signal = applyReflector(signal);

        // Rotors (Left -> Mid -> Right)
        signal = applyRotor(signal, 0, 'backward');
        signal = applyRotor(signal, 1, 'backward');
        signal = applyRotor(signal, 2, 'backward');

        // Plugboard OUT
        signal = applyPlugboard(signal);

        // Display
        const outChar = String.fromCharCode(signal + 65);
        lightUp(outChar);

        // Update Tape
        if (inLog && outLog) {
            const currentLen = inLog.textContent.replace(/ /g, '').length;
            const prefix = (currentLen > 0 && currentLen % 5 === 0) ? ' ' : '';
            inLog.textContent += prefix + char;
            outLog.textContent += prefix + outChar;
        }
    }

    function stepRotors() {
        // Logic for "Double Stepping" anomaly of Enigma is complex.
        // Simplified mechanical model:
        // Right rotor always steps.
        // If Right passes notch -> Mid steps.
        // If Mid passes notch -> Left steps. 
        // Real enigma double stepping: Mid steps if it is ON notch point when Right steps OR if pushed by Left.

        // Simplified for this intro:
        const rRight = 2;
        const rMid = 1;
        const rLeft = 0;

        let rotRight = state.rotors[rRight];
        let rotMid = state.rotors[rMid];
        // let rotLeft = state.rotors[rLeft];

        const alpha = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

        // Check notches BEFORE step
        const rightNotch = NOTCHES['III']; // V
        const midNotch = NOTCHES['II'];   // E
        // Note: Rotor I notch is Q.

        // Is Right on Notch? (Char at TOP position triggers turn of next)
        const rightIsAtNotch = alpha[rotRight] === rightNotch;
        const midIsAtNotch = alpha[rotMid] === midNotch;

        // Stepping
        // 1. Right always moves
        state.rotors[rRight] = (state.rotors[rRight] + 1) % 26;

        // 2. If Right was at notch, move Mid
        if (rightIsAtNotch) {
            state.rotors[rMid] = (state.rotors[rMid] + 1) % 26;

            // Double stepping: If mid moves, does it move left?
            // Standard: If Mid is at its notch, it also moves Left.
            // AND the unique "Double Step": If Mid is at notch, it steps ITSELF again.
            // Let's stick to standard carry for clarity unless requested.
            // Actually, without double stepping, some patterns fail. 
            // Let's implement simple cascade: Right->Mid->Left
            if (midIsAtNotch) {
                state.rotors[rLeft] = (state.rotors[rLeft] + 1) % 26;
            }
        }
        // Wait, Real Enigma: Mid rotor steps if Right crosses notch, OR if Mid is at notch (pushes Left and self).
        else if (midIsAtNotch) {
            state.rotors[rMid] = (state.rotors[rMid] + 1) % 26;
            state.rotors[rLeft] = (state.rotors[rLeft] + 1) % 26;
        }
    }

    function applyPlugboard(signal) {
        const char = String.fromCharCode(signal + 65);
        if (state.plugboard[char]) {
            return state.plugboard[char].charCodeAt(0) - 65;
        }
        return signal;
    }

    function applyRotor(signal, rotorIdx, dir) { // rotorIdx 0=Left, 1=Mid, 2=Right
        // Wiring
        const wiring = [ROTOR_WIRINGS.I, ROTOR_WIRINGS.II, ROTOR_WIRINGS.III][rotorIdx];
        const offset = state.rotors[rotorIdx];
        const alpha = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

        if (dir === 'forward') {
            // Formula: (Wiring[(In + Offset)%26] - Offset)%26
            const entrance = (signal + offset) % 26;
            const mappedChar = wiring[entrance];
            const mappedCode = mappedChar.charCodeAt(0) - 65;
            const exit = (mappedCode - offset + 26) % 26;
            return exit;
        } else {
            // Backward: Inverse Mapping
            // Find Index in Wiring where char == (In + Offset)%26
            const entrance = (signal + offset) % 26;
            const entranceChar = String.fromCharCode(entrance + 65);
            const wiringIdx = wiring.indexOf(entranceChar);
            const exit = (wiringIdx - offset + 26) % 26;
            return exit;
        }
    }

    function applyReflector(signal) {
        // Reflector B
        const wiring = ROTOR_WIRINGS.UKW;
        const char = wiring[signal];
        return char.charCodeAt(0) - 65;
    }

    // Plugboard UI Logic
    const pbToggle = container.querySelector('#toggle-plugboard');
    let pbOpen = false;

    pbToggle.onclick = () => {
        pbOpen = !pbOpen;
        plugboardUI.style.display = pbOpen ? 'block' : 'none';
        renderPlugboard();
    };

    function renderPlugboard() {
        pbKeysParams.innerHTML = '';
        const alpha = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        for (let c of alpha) {
            const btn = document.createElement('div');
            btn.textContent = c;

            // Check connection
            const connectedTo = state.plugboard[c];

            btn.style.cssText = `
                width: 30px; height: 30px; 
                border: 1px solid #555; 
                display:flex; align-items:center; justify-content:center;
                cursor: pointer; font-size: 0.8rem;
                background: ${connectedTo ? 'var(--primary-magenta)' : '#333'};
                color: ${connectedTo ? '#fff' : '#aaa'};
            `;

            if (state.pbSelection === c) {
                btn.style.borderColor = '#fff';
                btn.style.boxShadow = '0 0 5px #fff';
            }

            btn.onclick = () => {
                // If clicking same, cancel
                if (state.pbSelection === c) {
                    state.pbSelection = null;
                } else if (state.pbSelection) {
                    // Create Pair
                    const a = state.pbSelection;
                    const b = c;

                    // Remove old connections if any
                    if (state.plugboard[a]) delete state.plugboard[state.plugboard[a]];
                    if (state.plugboard[b]) delete state.plugboard[state.plugboard[b]];

                    state.plugboard[a] = b;
                    state.plugboard[b] = a;
                    state.pbSelection = null;
                } else {
                    // Select first
                    state.pbSelection = c;
                }
                renderPlugboard();

                // Count pairs
                const count = Object.keys(state.plugboard).length / 2;
                pbToggle.textContent = `Configure Plugboard (${count} Pairs)`;
            };

            pbKeysParams.appendChild(btn);
        }
        updateKeyDisplay();
    }


    // --- ALBERTI DISK LOGIC ---
    const outerDisk = container.querySelector('#alberti-outer');
    const innerDisk = container.querySelector('#alberti-inner');
    const btnLeft = container.querySelector('#btn-rotate-left');
    const btnRight = container.querySelector('#btn-rotate-right');

    const alphaUpper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const alphaLower = "abcdefghijklmnopqrstuvwxyz"; // Alberti often used mixed, but standard for clarity

    // Draw Letters on Outer Disk
    for (let i = 0; i < 26; i++) {
        const theta = (i * 360) / 26;
        const radius = 135; // 300/2 - padding
        const char = alphaUpper[i];

        const el = document.createElement('div');
        el.textContent = char;
        el.style.position = 'absolute';
        el.style.left = '50%';
        el.style.top = '50%';
        el.style.height = '14px';
        el.style.width = '14px';
        el.style.textAlign = 'center';
        el.style.color = 'var(--text-main)';
        el.style.fontWeight = 'bold';
        // Trigonometry to place around circle
        // Rotate -90deg so A is at top (0 deg is usually right)
        el.style.transform = `translate(-50%, -50%) rotate(${theta}deg) translateY(-${radius}px)`;

        outerDisk.appendChild(el);
    }

    // Draw Letters on Inner Disk
    // Needs to handle rotation
    const innerContainer = document.createElement('div');
    innerContainer.style.width = '100%';
    innerContainer.style.height = '100%';
    innerContainer.style.position = 'relative';
    innerDisk.appendChild(innerContainer);

    for (let i = 0; i < 26; i++) {
        const theta = (i * 360) / 26;
        const radius = 95; // 220/2 - padding
        const char = alphaLower[i];

        const el = document.createElement('div');
        el.textContent = char;
        el.style.position = 'absolute';
        el.style.left = '50%';
        el.style.top = '50%';
        el.style.color = 'var(--accent-yellow)';
        el.style.transform = `translate(-50%, -50%) rotate(${theta}deg) translateY(-${radius}px)`;

        innerContainer.appendChild(el);
    }

    let currentRotation = 0;

    function rotateDisk(deg) {
        currentRotation += deg;
        innerDisk.style.transform = `translate(-50%, -50%) rotate(${currentRotation}deg)`;
    }

    btnLeft.addEventListener('click', () => rotateDisk(-360 / 26));
    btnRight.addEventListener('click', () => rotateDisk(360 / 26));

    // --- JEFFERSON DISK LOGIC ---
    const jeffInput = container.querySelector('#jeff-input');
    const jeffBtn = container.querySelector('#jeff-btn');
    const jeffContainer = container.querySelector('#jeff-wheels');

    function renderJefferson() {
        const text = jeffInput.value.toUpperCase().replace(/[^A-Z]/g, 'X').padEnd(5, 'X').slice(0, 5);
        jeffInput.value = text; // sync back valid chars

        // Clear existing wheels
        // Keep the helper line (first child)
        if (jeffContainer.firstElementChild) {
            const helperLine = jeffContainer.firstElementChild.cloneNode(true);
            jeffContainer.innerHTML = '';
            jeffContainer.appendChild(helperLine);
        } else {
            jeffContainer.innerHTML = '<div style="position: absolute; top: 50%; left: 0; right: 0; height: 26px; background: rgba(255, 215, 0, 0.15); border-top: 1px solid var(--accent-yellow); border-bottom: 1px solid var(--accent-yellow); transform: translateY(-50%); pointer-events: none;"></div>';
        }


        const alpha = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

        // Create 5 wheels
        for (let i = 0; i < 5; i++) {
            const targetChar = text[i];

            // Create a random wheel alphabet
            let wheelChars = alpha.split('').sort(() => Math.random() - 0.5).join('');

            // Start logic to center targetChar
            const targetIdx = wheelChars.indexOf(targetChar);
            const shiftedChars = wheelChars.slice(targetIdx) + wheelChars.slice(0, targetIdx);

            // We want indices relative to the NEW 0 (Target)
            // Visible: -2, -1, 0, 1, 2
            // In a circular 26-char string:
            // -1 is index 25, -2 is index 24.
            const indices = [24, 25, 0, 1, 2];

            const wheelDiv = document.createElement('div');
            wheelDiv.style.cssText = `
                width: 30px; 
                background: #e0cca4; color: #3e2723;
                border: 1px solid #111;
                display: flex; flex-direction: column;
                font-family: monospace; font-weight: bold;
                border-radius: 2px;
                z-index: 1; 
            `;

            // Draw visible headers
            indices.forEach(idx => {
                const char = shiftedChars[idx];
                const cell = document.createElement('div');
                cell.textContent = char;
                cell.style.cssText = `
                    height: 26px; line-height: 26px; text-align: center;
                    border-bottom: 1px solid rgba(0,0,0,0.1);
                    ${idx === 0 ? 'background: rgba(255,215,0,0.4); font-weight:900;' : ''}
               `;
                wheelDiv.appendChild(cell);
            });

            jeffContainer.appendChild(wheelDiv);
        }
    }

    if (jeffBtn) {
        jeffBtn.addEventListener('click', renderJefferson);
        // Initial Draw
        setTimeout(renderJefferson, 100); // Small delay to ensure DOM readiness if needed
    }
}

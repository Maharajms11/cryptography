
window.CryptoModules = window.CryptoModules || {};
window.CryptoModules.modern = function (container) {
    container.innerHTML = `
        <div class="module-container">
            <header class="module-header">
                <h2>The Modern Era (1976 - Present)</h2>
                <p style="font-family: var(--font-mono); color: var(--accent-green);">The Key Distribution Problem & Public Key Crypto</p>
            </header>

            <div class="module-content">
                
                <!-- SECTION 1: THE KEY DISTRIBUTION PROBLEM -->
                <div class="interactive-area" style="border-color: #ff5555;">
                    <h3 style="color: #ff5555; margin-bottom: 1rem;">1. The Key Distribution Problem</h3>
                    <p style="color: var(--text-muted); margin-bottom: 1rem;">
                        Up until 1976, all cryptography was <b>Symmetric</b>. Both sides needed the <i>same key</i>.
                        But securely sharing a key over an insecure channel is a paradox.
                    </p>
                    
                    <div style="background: #222; padding: 1.5rem; border-radius: 8px; border: 1px dashed #555; text-align: center;">
                        <h4 style="color: var(--text-main); margin-bottom: 1rem;">Interactive Challenge: The Double Lock Protocol</h4>
                        <p style="font-size: 0.9rem; color: #aaa; margin-bottom: 2rem;">
                            <b>Goal:</b> Get the secret message to Bob securely. Eve is watching the channel.
                            <br>Alice has Lock A. Bob has Lock B. They never exchange keys.
                        </p>
                        
                        <div style="display: flex; justify-content: space-around; align-items: center; margin-bottom: 2rem; position: relative;">
                            <!-- ALICE -->
                            <div style="text-align: center; width: 100px;">
                                <div style="font-size: 2.5rem;">👩</div>
                                <div style="color: var(--primary-cyan); font-weight: bold;">Alice</div>
                                <div style="font-size: 0.7rem; color: #666;">Has Lock A 🔒</div>
                            </div>

                            <!-- CHANNEL -->
                            <div style="flex: 1; border-bottom: 2px solid #444; position: relative; margin: 0 1rem; height: 1px; display: flex; justify-content: center;">
                                <div style="position: absolute; top: -25px; font-size: 0.7rem; color: #ff5555;">
                                    INSECURE CHANNEL (EVE 👀)
                                </div>
                                
                                <!-- THE BOX (Moves around) -->
                                <div id="kdp-box" style="background: #333; color: #fff; padding: 5px 10px; border: 1px solid #777; border-radius: 4px; position: absolute; top: -15px; font-size: 1.2rem; transition: left 1s ease, transform 1s ease;">
                                    📦
                                </div>
                            </div>

                            <!-- BOB -->
                            <div style="text-align: center; width: 100px;">
                                <div style="font-size: 2.5rem;">👨</div>
                                <div style="color: var(--accent-green); font-weight: bold;">Bob</div>
                                <div style="font-size: 0.7rem; color: #666;">Has Lock B 🔒</div>
                            </div>
                        </div>

                        <!-- STATE & FEEDBACK -->
                        <div id="kdp-status" style="margin-bottom: 1rem; height: 1.5em; color: var(--accent-yellow); font-weight: bold;">Current State: Alice has the box.</div>
                        <div id="kdp-feedback" style="margin-bottom: 1.5rem; min-height: 1.5em; color: #ff5555; font-style: italic; font-size: 0.9rem;"></div>

                        <!-- DYNAMIC CONTROLS -->
                        <div id="kdp-actions" style="display: flex; justify-content: center; gap: 1rem; flex-wrap: wrap;">
                            <!-- Injected by JS -->
                        </div>
                    </div>
                </div>

                <!-- SECTION 2: DIFFIE-HELLMAN VISUAL -->
                <div class="interactive-area" style="border-color: var(--primary-cyan); margin-top: 3rem;">
                    <h3 style="color: var(--primary-cyan); margin-bottom: 1rem;">2. Diffie-Hellman: The Visual Analogy</h3>
                    <p style="color: var(--text-muted); margin-bottom: 1rem;">
                        Whitfield Diffie and Martin Hellman (1976) solved this using math. 
                        The visual analogy is <b>Mixing Paint</b>. It's easy to mix two colors, but impossible to "un-mix" them to find the secret ingredients.
                    </p>

                    <!-- COLOR MIXING DEMO -->
                    <div style="background: #1a1a1a; padding: 1.5rem; border-radius: 8px; border: 1px solid #444;">
                        <h4 style="text-align: center; color: var(--text-muted); font-size: 0.9rem; letter-spacing: 2px; margin-bottom: 1rem;">INTERACTIVE PROTOCOL: COLOR EXCHANGE</h4>
                        
                        <!-- 1. SELECTION PANEL -->
                        <div id="dh-selection" style="text-align: center; margin-bottom: 2rem;">
                            <div id="dh-prompt" style="margin-bottom: 10px; color: #fff;">Choose a <b>Public Color</b> (Shared by everyone):</div>
                            <div id="dh-palette" style="display: flex; justify-content: center; gap: 10px;">
                                <!-- Generated JS -->
                            </div>
                        </div>

                        <!-- 2. BEAKERS DISPLAY -->
                        <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 1rem; text-align: center; height: 250px; align-items: end; position: relative;">
                            
                            <!-- LABELS -->
                            <div style="position:absolute; top: 0; width: 100%; display: grid; grid-template-columns: 1fr 1fr 1fr; font-size: 0.8rem; font-weight: bold;">
                                <div style="color: var(--primary-cyan);">ALICE</div>
                                <div style="color: #ff5555;">PUBLIC CHANNEL</div>
                                <div style="color: var(--accent-green);">BOB</div>
                            </div>

                            <!-- ALICE BEAKER -->
                            <div class="beaker-container" style="justify-self: center;">
                                <div class="beaker" id="beaker-alice">
                                    <div class="liquid" id="liquid-alice"></div>
                                </div>
                                <div class="beaker-label">Alice's Mix</div>
                            </div>

                            <!-- PUBLIC BEAKER (EVE) -->
                            <div class="beaker-container" style="justify-self: center;">
                                <div class="beaker" id="beaker-public">
                                    <div class="liquid" id="liquid-public"></div>
                                </div>
                                <div class="beaker-label">Public Paint</div>
                            </div>

                            <!-- BOB BEAKER -->
                            <div class="beaker-container" style="justify-self: center;">
                                <div class="beaker" id="beaker-bob">
                                    <div class="liquid" id="liquid-bob"></div>
                                </div>
                                <div class="beaker-label">Bob's Mix</div>
                            </div>
                            
                            <div id="dh-exchange-arrow" style="grid-column: 1/4; margin-top: -20px; font-size: 0.8rem; color: #666; height: 1.2em;"></div>
                        </div>

                        <!-- CONTROL -->
                        <div style="text-align: center; margin-top: 1.5rem;">
                            <button class="cta-btn" id="btn-dh-action" disabled>Start Mixing</button>
                            <div id="dh-status" style="margin-top: 1rem; color: #888; font-style: italic; min-height: 1.2em;"></div>
                        </div>

                    </div>
                </div>

                <!-- SECTION 3: DIFFIE-HELLMAN MATH -->
                <div class="interactive-area" style="border-color: var(--accent-green); margin-top: 3rem;">
                    <h3 style="color: var(--accent-green); margin-bottom: 1rem;">3. The Mathematics: Modular Arithmetic</h3>
                    <p style="color: var(--text-muted); margin-bottom: 1rem;">
                        Real encryption uses numbers, not paint. We need a <b>One-Way Function</b>: easy to calculate forward, hard to reverse.
                        In math, this is <b>Modular Exponentiation</b> (Discrete Logarithm Problem).
                    </p>
                    
                    <div style="background: #222; padding: 1.5rem; border-radius: 8px; border: 1px solid #444;">
                        <h4 style="color: #fff; margin-bottom: 1rem;">Interactive Math Lab</h4>
                        
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem;">
                            <!-- INPUTS -->
                            <div>
                                <h5 style="color: var(--text-muted);">1. Public Parameters (The Clock)</h5>
                                <div class="input-group" style="margin-bottom: 0.5rem;">
                                    <label>Prime Modulus (p):</label>
                                    <input type="number" id="math-p" value="23" style="width: 60px; background: #333; color: var(--accent-yellow); border: 1px solid #555;">
                                </div>
                                <div class="input-group">
                                    <label>Generator (g):</label>
                                    <input type="number" id="math-g" value="5" style="width: 60px; background: #333; color: var(--accent-yellow); border: 1px solid #555;">
                                </div>
                            </div>

                            <div>
                                <h5 style="color: var(--text-muted);">2. Private Secrets</h5>
                                <div class="input-group" style="margin-bottom: 0.5rem;">
                                    <label>Alice's Secret (a):</label>
                                    <input type="number" id="math-a" value="6" style="width: 60px; background: #333; color: var(--primary-cyan); border: 1px solid #555;">
                                </div>
                                <div class="input-group">
                                    <label>Bob's Secret (b):</label>
                                    <input type="number" id="math-b" value="15" style="width: 60px; background: #333; color: var(--accent-green); border: 1px solid #555;">
                                </div>
                            </div>
                        </div>

                        <hr style="border-color: #444; margin: 1.5rem 0;">
                        
                        <!-- CALCULATIONS -->
                        <h5 style="color: var(--text-muted);">3. The Exchange (Calculated Live)</h5>
                        
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; font-family: monospace;">
                            <!-- ALICE SIDE -->
                            <div>
                                <div style="color: var(--primary-cyan); font-weight: bold;">Alice</div>
                                <div style="margin-top: 10px;">
                                    <span style="color: #888;">Step A1: Compute Public Key A</span><br>
                                    $A = g^a \\mod p$<br>
                                    $A = $<span id="calc-g">5</span>^<span id="calc-a">6</span> $\\mod$ <span id="calc-p1">23</span> = <b id="res-A" style="color: var(--accent-yellow); font-size: 1.2rem;">8</b>
                                </div>
                                
                                <div style="margin-top: 20px;">
                                    <span style="color: #888;">Step A2: Compute Shared Secret</span><br>
                                    $S = B^a \\mod p$<br>
                                    $S = $<span id="calc-B_for_A">19</span>^<span id="calc-a2">6</span> $\\mod$ <span id="calc-p3">23</span> = <b id="res-S_A" style="color: #fff; font-size: 1.3rem; border: 1px solid #fff; padding: 2px 5px;">2</b>
                                </div>
                            </div>

                            <!-- BOB SIDE -->
                            <div style="text-align: right;">
                                <div style="color: var(--accent-green); font-weight: bold;">Bob</div>
                                <div style="margin-top: 10px;">
                                    <span style="color: #888;">Step B1: Compute Public Key B</span><br>
                                    $B = g^b \\mod p$<br>
                                    $B = $<span id="calc-g2">5</span>^<span id="calc-b">15</span> $\\mod$ <span id="calc-p2">23</span> = <b id="res-B" style="color: var(--accent-yellow); font-size: 1.2rem;">19</b>
                                </div>
                                
                                <div style="margin-top: 20px;">
                                    <span style="color: #888;">Step B2: Compute Shared Secret</span><br>
                                    $S = A^b \\mod p$<br>
                                    $S = $<span id="calc-A_for_B">8</span>^<span id="calc-b2">15</span> $\\mod$ <span id="calc-p4">23</span> = <b id="res-S_B" style="color: #fff; font-size: 1.3rem; border: 1px solid #fff; padding: 2px 5px;">2</b>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- SECTION 4: DES VISUALIZATION -->
                <div class="interactive-area" style="border-color: #f97316; margin-top: 3rem;">
                    <h3 style="color: #f97316; margin-bottom: 1rem;">4. Symmetric Standards: DES (1977)</h3>
                    
                    <div style="margin-bottom: 1.5rem; color: var(--text-muted);">
                        <p>The <b>Data Encryption Standard (DES)</b> uses a <b>Feistel Network</b>. To understand it, we must look at the <b>BIT LEVEL</b>.</p>
                        <ul style="padding-left: 20px; line-height: 1.6; margin-top: 10px; color: #aaa;">
                            <li><b>Binary Input</b>: We process data as 0s and 1s. Real DES uses 64-bit blocks; we will use 16 bits (Simplify to learn).</li>
                            <li><b>Confusion (S-Boxes)</b>: Non-linear substitution. Changing one input bit completely changes the output bits.</li>
                            <li><b>Diffusion (P-Boxes)</b>: P-Boxes (Permutation) shuffle the bits to spread their influence.</li>
                        </ul>
                    </div>

                    <!-- FEISTEL VISUALIZER -->
                    <div style="background: #222; padding: 1.5rem; border-radius: 8px; border: 1px dashed #555; text-align: center;">
                        <h4 style="color: var(--text-main); margin-bottom: 1rem;">Pedantic DES Step-by-Step</h4>
                        
                        <div style="margin-bottom: 1.5rem;">
                            <label>Input 16 Bits (0/1):</label>
                            <input type="text" id="des-input" maxlength="16" value="1100101011110000" style="width: 200px; text-align: center; padding: 5px; background: #333; color: #fff; border: 1px solid #666; font-family: monospace; letter-spacing: 2px;">
                            <button class="cta-btn" id="btn-des-step" style="margin-left: 10px;">Start Feistel Round</button>
                        </div>

                        <!-- GRID CONTAINER FOR FEISTEL -->
                        <div style="display: grid; grid-template-columns: 1fr 120px 1fr; gap: 10px; font-family: monospace; align-items: start; min-height: 300px; position: relative;">
                            
                            <!-- HEADERS -->
                            <div style="color: var(--primary-cyan); font-weight: bold; border-bottom: 1px solid #444; padding-bottom: 5px;">Left (8 bits)</div>
                            <div style="color: #666; font-size: 0.8rem;">Round Function (F)</div>
                            <div style="color: var(--accent-green); font-weight: bold; border-bottom: 1px solid #444; padding-bottom: 5px;">Right (8 bits)</div>

                            <!-- ROW 1: SPLIT -->
                            <div id="vis-L0" style="background: #333; padding: 10px; border-radius: 4px;">00000000</div>
                            <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100%;">
                                <div style="width: 2px; height: 100%; background: #444;"></div>
                            </div>
                            <div id="vis-R0" style="background: #333; padding: 10px; border-radius: 4px;">00000000</div>

                            <!-- ROW 2: F-FUNCTION ACTION -->
                            <div></div> <!-- Left stays idle visually -->
                            <div id="vis-F-box" style="background: #2a2a2a; border: 1px solid #f97316; padding: 10px; border-radius: 6px; position: relative; font-size: 0.8rem; opacity: 0.3;">
                                <div style="color: #f97316; margin-bottom: 5px;">F-Function</div>
                                <div id="vis-SBox-status" style="margin-bottom: 5px; color: #aaa;">Waiting...</div>
                                <div id="vis-PBox-status" style="color: #aaa;"></div>
                            </div>
                            <!-- Right copy goes into F -->
                            <div style="position: relative;">
                                <div id="arrow-R-to-F" style="position: absolute; left: -60px; top: 20px; width: 50px; height: 2px; background: var(--accent-green); display: none;"></div>
                            </div>

                            <!-- ROW 3: XOR RESULT -->
                            <div id="vis-XOR" style="font-weight: bold; color: #f97316; opacity: 0;">⊕ XOR Result</div>
                            <div></div>
                            <div></div>
                            
                            <!-- ROW 4: SWAP -->
                            <div id="vis-L1" style="background: #222; border: 1px solid #555; padding: 10px; opacity: 0.5;">Next Left</div>
                            <div id="vis-swap-icon" style="font-size: 1.5rem; color: #888;">⤡</div> <!-- Swap unicode roughly -->
                            <div id="vis-R1" style="background: #222; border: 1px solid #555; padding: 10px; opacity: 0.5;">Next Right</div>

                        </div>

                        <!-- EXPLANATION BOX -->
                        <div id="des-desc" style="margin-top: 1rem; color: #fff; background: #333; padding: 10px; border-radius: 4px; border-left: 4px solid var(--accent-yellow); text-align: left; font-size: 0.9rem; min-height: 4em;">
                            <b>Ready:</b> Enter a 16-bit binary string above.
                        </div>
                    </div>
                </div>

                <!-- SECTION 5: EVOLUTION TO AES -->
                <div class="interactive-area" style="border-color: #8b5cf6; margin-top: 3rem;">
                    <h3 style="color: #8b5cf6; margin-bottom: 1rem;">5. The Evolution: 3DES & AES</h3>
                    <p style="color: var(--text-muted); margin-bottom: 1rem;">
                        DES had a fatal flaw: its <b>56-bit Key</b> was too small. By the late 90s, supercomputers could "Brute Force" check every possible key in hours.
                        <br><br>
                        We briefly used <b>3DES (Triple DES)</b>, but in 2001, <b>AES (Advanced Encryption Standard)</b> became the new standard with 128, 192, and 256-bit keys.
                    </p>
                    
                    <div style="background: #222; padding: 1.5rem; border-radius: 8px; border: 1px solid #444;">
                        <h4 style="color: #fff; margin-bottom: 1rem;">Interactive: The Scale of Security (Brute Force Calculator)</h4>
                        
                        <div style="margin-bottom: 1.5rem; display: flex; align-items: center; gap: 10px;">
                            <label style="color:#aaa;">Attacker Power:</label>
                            <select id="aes-attacker" style="background: #333; color: #fff; border: 1px solid #666; padding: 5px; border-radius: 4px;">
                                <option value="laptop">Average Laptop (10 Million keys/sec)</option>
                                <option value="super">Supercomputer (1 Trillion keys/sec)</option>
                                <option value="mining">Bitcoin Mining Network (Exa-scale)</option>
                                <option value="quantum">NSA Quantum Future (Hypothetical)</option>
                            </select>
                        </div>
                        
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin-top: 2rem;">
                            <!-- DES STATS -->
                            <div style="text-align: center;">
                                <div style="color: #f97316; font-weight: bold; font-size: 1.2rem;">DES (56-bit)</div>
                                <div style="font-size: 0.8rem; color: #666; margin-bottom: 10px;">Total Keys: ~7.2 x 10<sup>16</sup></div>
                                <div id="time-des" style="font-size: 1.5rem; color: #ff5555; font-weight: bold; min-height: 1.5em;">-</div>
                                <div style="font-size: 0.8rem; color: #aaa;">Time to Break</div>
                                <div style="margin-top: 10px; height: 10px; background: #444; border-radius: 5px; overflow: hidden;">
                                    <div id="bar-des" style="width: 100%; height: 100%; background: #ff5555;"></div>
                                </div>
                            </div>

                            <!-- AES STATS -->
                            <div style="text-align: center;">
                                <div style="color: #8b5cf6; font-weight: bold; font-size: 1.2rem;">AES (128-bit)</div>
                                <div style="font-size: 0.8rem; color: #666; margin-bottom: 10px;">Total Keys: ~3.4 x 10<sup>38</sup></div>
                                <div id="time-aes" style="font-size: 1.5rem; color: #22c55e; font-weight: bold; min-height: 1.5em;">-</div>
                                <div style="font-size: 0.8rem; color: #aaa;">Time to Break</div>
                                <div style="margin-top: 10px; height: 10px; background: #444; border-radius: 5px; overflow: hidden;">
                                    <div id="bar-aes" style="width: 100%; height: 100%; background: #22c55e;"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- SECTION 6: BEYOND BRUTE FORCE -->
                <div class="interactive-area" style="border-color: #ec4899; margin-top: 3rem;">
                    <h3 style="color: #ec4899; margin-bottom: 1rem;">6. Beyond Brute Force: Real-World Vulnerabilities</h3>
                    <p style="color: var(--text-muted); margin-bottom: 1rem;">
                        AES is mathematically secure against Brute Force, so why do we still have data breaches? 
                        Because attackers don't attack the math—they attack the <b>implementation</b> and the <b>humans</b>.
                    </p>
                    
                    <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 1rem; margin-bottom: 2rem;">
                        <div style="background: #2a2a2a; padding: 1rem; border-radius: 6px; border-top: 3px solid #f97316;">
                            <h5 style="color: #fff; margin-bottom: 0.5rem;">1. Side-Channel Attacks</h5>
                            <p style="font-size: 0.8rem; color: #aaa;">
                                Like a safe-cracker listening to the clicks. Hackers measure <b>Time</b> or <b>Power</b> usage to deduce the key bits.
                            </p>
                        </div>
                        <div style="background: #2a2a2a; padding: 1rem; border-radius: 6px; border-top: 3px solid #8b5cf6;">
                            <h5 style="color: #fff; margin-bottom: 0.5rem;">2. Quantum Threat</h5>
                            <p style="font-size: 0.8rem; color: #aaa;">
                                <b>Grover's Algorithm</b> speeds up searching unsorted lists. It effectively halves the key security (AES-128 becomes 64-bit secure).
                            </p>
                        </div>
                        <div style="background: #2a2a2a; padding: 1rem; border-radius: 6px; border-top: 3px solid #ef4444;">
                            <h5 style="color: #fff; margin-bottom: 0.5rem;">3. Human Error</h5>
                            <p style="font-size: 0.8rem; color: #aaa;">
                                Bad passwords, phishing, or "Rubber Hose Cryptanalysis" (forcing someone to give the key). The weakest link is biology, not math.
                            </p>
                        </div>
                    </div>

                    <!-- INTERACTIVE PIPELINE -->
                    <div style="background: #222; padding: 1.5rem; border-radius: 8px; border: 1px dashed #555; text-align: center;">
                        <h4 style="color: var(--text-main); margin-bottom: 1rem;">Game: The Secure Pipeline</h4>
                        <p style="font-size: 0.9rem; color: #aaa; margin-bottom: 1.5rem;">
                            Your Goal: Steal the Data from the "Perfectly Secure" Pipe.
                        </p>

                        <div style="position: relative; height: 100px; background: #111; border-radius: 50px; border: 2px solid #333; margin-bottom: 1.5rem; display: flex; align-items: center; justify-content: center; overflow: hidden;">
                            <!-- Data Flow -->
                            <div id="pipe-flow" style="position: absolute; width: 20px; height: 20px; background: var(--primary-cyan); border-radius: 50%; left: 0; box-shadow: 0 0 10px var(--primary-cyan); animation: flow 3s linear infinite;"></div>
                            
                            <!-- Key Lock -->
                            <div style="position: absolute; width: 60px; height: 100%; background: #444; display: flex; align-items: center; justify-content: center; z-index: 2;">
                                <span style="font-size: 1.5rem;">🔒</span>
                            </div>
                        </div>

                        <div id="hack-feedback" style="min-height: 1.5em; margin-bottom: 1rem; font-weight: bold; color: #aaa;">Choose an attack vector...</div>

                        <div style="display: flex; gap: 10px; justify-content: center;">
                            <button class="nav-btn" id="btn-hack-brute">Attack Math (Brute Force)</button>
                            <button class="nav-btn" id="btn-hack-side">Attack Pipeline (Side-Channel)</button>
                            <button class="nav-btn" id="btn-hack-human">Attack Human (Phishing)</button>
                        </div>
                    </div>
                </div>


                <!-- SECTION 7: RSA (PKI) -->
                <div class="interactive-area" style="border-color: #facc15; margin-top: 3rem;">
                    <h3 style="color: #facc15; margin-bottom: 1rem;">7. Public Key Cryptography: RSA</h3>
                    <p style="color: var(--text-muted); margin-bottom: 1rem;">
                        How do we send a message to someone we've never met? Or prove who we are?
                        <br>We need <b>Asymmetric Encryption</b>: Two keys. One to lock (Public), one to unlock (Private).
                    </p>

                    <div style="background: #222; padding: 1.5rem; border-radius: 8px; border: 1px dashed #555;">
                        <h4 style="color: var(--text-main); margin-bottom: 1rem;">Tool: Build Your Own RSA Keys</h4>
                        
                        <!-- STEP 1: PRIMES -->
                        <div style="margin-bottom: 1.5rem;">
                            <h5 style="color: #aaa; margin-bottom: 0.5rem;">Step 1: Pick two small Primes (p, q)</h5>
                            <div style="display: flex; gap: 1rem; align-items: center;">
                                <select id="rsa-p" style="background: #333; color: var(--primary-cyan); padding: 5px; border: 1px solid #555;">
                                    <option value="3">3</option>
                                    <option value="5">5</option>
                                    <option value="7">7</option>
                                    <option value="11" selected>11</option>
                                    <option value="13">13</option>
                                    <option value="17">17</option>
                                </select>
                                <span style="color: #666;">x</span>
                                <select id="rsa-q" style="background: #333; color: var(--accent-green); padding: 5px; border: 1px solid #555;">
                                    <option value="3" selected>3</option>
                                    <option value="5">5</option>
                                    <option value="7">7</option>
                                    <option value="11">11</option>
                                    <option value="13">13</option>
                                    <option value="17">17</option>
                                </select>
                                <span style="color: #666;">=</span>
                                <div style="color: #fff;">
                                    N = <b id="rsa-n" style="color: #facc15;">33</b>
                                    <span style="font-size: 0.8rem; color: #666; margin-left: 10px;">(Modulus)</span>
                                </div>
                            </div>
                            <div style="font-size: 0.8rem; color: #666; margin-top: 5px;">
                                Euler's Totient $\phi(N) = (p-1)(q-1) =$ <b id="rsa-phi">20</b>
                            </div>
                        </div>

                        <!-- STEP 2: PUBLIC EXPONENT -->
                        <div style="margin-bottom: 1.5rem;">
                            <h5 style="color: #aaa; margin-bottom: 0.5rem;">Step 2: Choose Public Exponent (e)</h5>
                            <select id="rsa-e" style="background: #333; color: #fff; padding: 5px; border: 1px solid #555;">
                                <!-- Populated by JS -->
                            </select>
                            <span style="font-size: 0.8rem; color: #666; margin-left: 10px;">(Must be coprime to $\phi$)</span>
                            <div style="margin-top: 10px; color: #fff;">
                                🔑 <b>Public Key (e, N)</b>: (<span id="disp-e">3</span>, <span id="disp-n1">33</span>)
                                <br><span style="font-size: 0.8rem; color: var(--accent-green);">"Share this with everyone!"</span>
                            </div>
                        </div>

                        <!-- STEP 3: PRIVATE KEY -->
                        <div style="margin-bottom: 1.5rem;">
                            <h5 style="color: #aaa; margin-bottom: 0.5rem;">Step 3: Calculate Private Key (d)</h5>
                            <div style="color: #fff;">
                                $d = e^{-1} \pmod{\phi(N)}$
                                <br>
                                🗝️ <b>Private Key (d, N)</b>: (<span id="rsa-d" style="color: #f43f5e; font-weight: bold;">7</span>, <span id="disp-n2">33</span>)
                                <br><span style="font-size: 0.8rem; color: #f43f5e;">"Keep this secret!"</span>
                            </div>
                        </div>

                        <hr style="border-color: #444; margin: 1.5rem 0;">

                        <!-- STEP 4: ENCRYPT/DECRYPT -->
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem;">
                            <!-- SENDER -->
                            <div>
                                <h5 style="color: var(--accent-green);">Sender (Encrypter)</h5>
                                <div class="input-group">
                                    <label style="width: auto;">Message (Number &lt; N):</label>
                                    <input type="number" id="rsa-msg" value="4" style="width: 60px; background: #333; color: #fff; border: 1px solid #555;">
                                </div>
                                <div style="margin-top: 10px; color: #888; font-family: monospace;">
                                    $C = M^e \pmod N$<br>
                                    $C = $<span id="calc-m">4</span>^<span id="calc-e">3</span> $\pmod$<span id="calc-n3">33</span>
                                </div>
                                <div style="margin-top: 10px; font-size: 1.2rem; color: var(--accent-green);">
                                    Ciphertext: <b id="rsa-cipher">31</b>
                                </div>
                            </div>

                            <!-- RECEIVER -->
                            <div>
                                <h5 style="color: var(--primary-cyan);">You (Decrypter)</h5>
                                <div style="margin-top: 30px; color: #888; font-family: monospace;">
                                    $M = C^d \pmod N$<br>
                                    $M = $<span id="calc-c">31</span>^<span id="calc-d">7</span> $\pmod$<span id="calc-n4">33</span>
                                </div>
                                <div style="margin-top: 10px; font-size: 1.2rem; color: var(--primary-cyan);">
                                    Decrypted: <b id="rsa-plain">4</b>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>


                <!-- SECTION 8: HASHING & SIGNATURES -->
                <div class="interactive-area" style="border-color: #06b6d4; margin-top: 3rem;">
                    <h3 style="color: #06b6d4; margin-bottom: 1rem;">8. Hashing & Digital Signatures</h3>
                    <p style="color: var(--text-muted); margin-bottom: 1rem;">
                        <b>Confidentiality</b> (Encryption) is not enough. We also need <b>Integrity</b> (Data wasn't changed) and <b>Authenticity</b> (It came from Alice).
                    </p>

                    <!-- HASHING DEMO -->
                    <div style="background: #2a2a2a; padding: 1.5rem; border-radius: 8px; border-left: 4px solid #06b6d4; margin-bottom: 2rem;">
                        <h4 style="color: #fff; margin-bottom: 1rem;">Part A: Cryptographic Hash Functions (SHA-256)</h4>
                        <p style="font-size: 0.9rem; color: #aaa; margin-bottom: 1rem;">
                            A Hash is a "digital fingerprint". It is <b>One-Way</b> (cannot undo) and <b>Deterministic</b> (same input = same fingerprint).
                            <br>Try changing even one letter below. Watch the "Avalanche Effect".
                        </p>
                        
                        <div style="margin-bottom: 1rem;">
                            <input type="text" id="hash-input" value="Hello World" placeholder="Type anything..." style="width: 100%; padding: 10px; background: #333; border: 1px solid #555; color: #fff; font-size: 1.1rem;">
                        </div>
                        <div style="font-family: monospace; word-break: break-all; background: #111; padding: 10px; border-radius: 4px; color: var(--accent-yellow);">
                            <span style="color:#666; margin-right: 10px;">SHA-256:</span>
                            <span id="hash-output">Calculating...</span>
                        </div>
                    </div>

                    <!-- DIGITAL SIGNATURE DEMO -->
                    <div style="background: #222; padding: 1.5rem; border-radius: 8px; border: 1px dashed #555;">
                        <h4 style="color: var(--text-main); margin-bottom: 1rem;">Part B: Digital Signatures (Sign & Verify)</h4>
                        <p style="font-size: 0.9rem; color: #aaa; margin-bottom: 1.5rem;">
                            To prove a message is yours, you <b><u>SIGN the Hash</u></b> with your <b>Private Key</b>.
                            <br>Anyone can <b>VERIFY</b> it with your <b>Public Key</b>.
                        </p>
                        
                        <div style="display: grid; grid-template-columns: 1fr 1px 1fr; gap: 1rem; align-items: start;">
                            
                            <!-- ALICE (SIGNER) -->
                            <div>
                                <h5 style="color: var(--primary-cyan);">Alice (Signer)</h5>
                                <div style="margin-bottom: 10px;">
                                    <textarea id="sig-msg" style="width: 100%; height: 60px; background: #333; color: #fff; border: 1px solid #555; padding: 5px;">Pay Bob $100</textarea>
                                </div>
                                <button class="nav-btn" id="btn-sign">✍️ Sign Message</button>
                                <div id="sig-status" style="margin-top: 10px; font-size: 0.8rem; color: #888; min-height: 1.2em;"></div>
                            </div>

                            <!-- CHANNEL -->
                            <div style="background: #444; height: 100%;"></div>

                            <!-- BOB (VERIFIER) -->
                            <div>
                                <h5 style="color: var(--accent-green);">Bob (Verifier)</h5>
                                <div style="margin-bottom: 10px; font-size: 0.9rem; color: #aaa;">
                                    Received Message:
                                    <div id="recv-msg-display" style="background: #111; padding: 5px; color: #fff; margin-top: 5px; border-left: 2px solid #666; font-style: italic;">(Waiting...)</div>
                                </div>
                                <div style="margin-bottom: 10px; font-size: 0.9rem; color: #aaa;">
                                    Attached Signature:
                                    <div id="recv-sig-display" style="background: #111; padding: 5px; color: var(--primary-cyan); margin-top: 5px; font-family: monospace; font-size: 0.7rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">(None)</div>
                                </div>
                                
                                <div style="display: flex; gap: 5px; margin-bottom: 10px;">
                                    <button class="nav-btn" id="btn-tamper" style="font-size: 0.8rem; padding: 5px 10px; border-color: #ef4444; color: #ef4444;">😈 Eve: Tamper</button>
                                    <button class="nav-btn" id="btn-verify" disabled>✅ Verify</button>
                                </div>
                                <div id="verify-result" style="font-weight: bold; min-height: 1.2em;"></div>
                            </div>

                        </div>
                    </div>
                </div>

            </div>

            <!-- REFERENCES -->
            <div class="reference-section" style="margin-top: 4rem; padding-top: 2rem; border-top: 1px solid #333;">
                <h3 style="color: #888; font-size: 1.2rem;">References & Further Reading</h3>
                <ul style="list-style: none; padding: 0; color: #aaa; font-size: 0.9rem; line-height: 1.6;">
                    <li style="margin-bottom: 0.5rem;">[1] <b>Diffie, W., & Hellman, M.</b> (1976). <i>New directions in cryptography</i>. IEEE Transactions on Information Theory, 22(6), 644-654. (The foundational paper of Public Key Cryptography).</li>
                    <li style="margin-bottom: 0.5rem;">[2] <b>Rivest, R. L., Shamir, A., & Adleman, L.</b> (1978). <i>A method for obtaining digital signatures and public-key cryptosystems</i>. Communications of the ACM, 21(2), 120-126. (The RSA Algorithm).</li>
                    <li style="margin-bottom: 0.5rem;">[3] <b>Daemen, J., & Rijmen, V.</b> (2002). <i>The Design of Rijndael: AES - The Advanced Encryption Standard</i>. Springer. (The book by the creators of AES).</li>
                    <li style="margin-bottom: 0.5rem;">[4] <b>Shannon, C. E.</b> (1949). <i>Communication Theory of Secrecy Systems</i>. Bell System Technical Journal, 28(4), 656-715. (Information theoretic security).</li>
                </ul>
            </div>

            <div style="margin-top: 2rem; display: flex; justify-content: space-between;">
                <button class="cta-btn" onclick="router.load('classical')">← Back to Classical</button>
                <button class="cta-btn" onclick="router.load('current')">Next: The Current Era (ECC & Bitcoin) →</button>
            </div>
        </div>
        
        <style>
            @keyframes flow { 0% { left: -20px; } 100% { left: 100%; } }
            .beaker { width: 60px; height: 80px; border: 2px solid rgba(255,255,255,0.5); border-top: none; border-radius: 0 0 10px 10px; position: relative; overflow: hidden; background: rgba(255,255,255,0.05); margin: 0 auto; }
            .liquid { position: absolute; bottom: 0; left: 0; width: 100%; height: 0%; background: transparent; transition: height 1s ease, background-color 1s ease; }
            .beaker-label { margin-top: 5px; font-size: 0.75rem; color: #aaa; }
            .color-btn { width: 30px; height: 30px; border-radius: 50%; border: 2px solid #333; cursor: pointer; transition: transform 0.2s; }
            .color-btn:hover { transform: scale(1.2); border-color: #fff; }
            .input-group label { display: inline-block; width: 140px; color: #aaa; font-size: 0.9rem; }
            input[type=number]::-webkit-inner-spin-button, input[type=number]::-webkit-outer-spin-button { filter: invert(1); margin-left: 10px; }
            input[type=number] { padding-right: 10px; padding-left: 5px; }
        </style>
    `;

    // --- LOGIC ---
    setupKeyDistLogic(container);
    setupDHKELogic(container);
    setupDHMathLogic(container);
    setupDetailedDESLogic(container);
    setupAESLogic(container);
    setupHackLogic(container);
    setupRSALogic(container);
    setupHashLogic(container);
}

// ... setupKeyDistLogic (Existing implementation) ...
function setupKeyDistLogic(container) {
    const status = container.querySelector('#kdp-status');
    const feedback = container.querySelector('#kdp-feedback');
    const actions = container.querySelector('#kdp-actions');
    const box = container.querySelector('#kdp-box');

    // Modes: 'naive' (Initial play) -> 'game' (Double Lock Protocol)
    let mode = 'naive';
    let triedLock = false;
    let triedKey = false;

    let gameState = 0;

    function moveBox(target) {
        if (target === 'alice') {
            box.style.left = '10%';
            box.style.transform = 'translate(-50%, -15px)';
        } else if (target === 'bob') {
            box.style.left = '90%';
            box.style.transform = 'translate(-50%, -15px)';
        } else { // center
            box.style.left = '50%';
            box.style.transform = 'translate(-50%, -15px)';
        }
    }

    moveBox('alice');

    function renderControls() {
        actions.innerHTML = '';

        if (mode === 'naive') {
            status.textContent = "Start: Try to send the secret to Bob.";
            box.textContent = "📦";

            const btnLock = document.createElement('button');
            btnLock.className = 'nav-btn';
            btnLock.textContent = "1. Send Locked Box";
            btnLock.onclick = () => {
                feedback.textContent = "";
                box.textContent = "📦🔒";
                actions.innerHTML = '<span style="color:#aaa;">Sending... 🚚</span>';
                moveBox('center');
                setTimeout(() => {
                    moveBox('bob');
                    status.textContent = "Bob has the box. It is locked.";
                    feedback.textContent = "Bob: 'I don't have the key! I can't open this.' (STALEMATE)";
                    feedback.style.color = "var(--accent-yellow)";
                    triedLock = true;
                    restoreNaiveBtns();
                }, 1000);
            };

            const btnKey = document.createElement('button');
            btnKey.className = 'nav-btn';
            btnKey.textContent = "2. Send Key";
            btnKey.onclick = () => {
                status.textContent = "Sending Key...";
                feedback.textContent = "";
                setTimeout(() => {
                    status.textContent = "EVE INTERCEPTED THE KEY! 🕵️‍♀️";
                    feedback.textContent = "Eve copied the key. Your channel is compromised. (FAIL)";
                    feedback.style.color = "#ff5555";
                    triedKey = true;
                    restoreNaiveBtns();
                }, 800);
            };

            const btnSwitch = document.createElement('button');
            btnSwitch.className = 'nav-btn';
            btnSwitch.style.borderColor = "var(--primary-cyan)";
            btnSwitch.style.marginTop = "10px";
            btnSwitch.style.width = "100%";
            btnSwitch.textContent = "Solution: Try Double Lock Protocol ➡️";
            btnSwitch.onclick = () => {
                mode = 'game';
                gameState = 0;
                moveBox('alice');
                box.textContent = "📦";
                feedback.textContent = "";
                status.textContent = "Protocol Started: Alice has the box.";
                renderControls();
            };

            const restoreNaiveBtns = () => {
                actions.innerHTML = '';
                actions.appendChild(btnLock);
                actions.appendChild(btnKey);
                if (triedLock && triedKey) {
                    actions.appendChild(document.createElement('br'));
                    actions.appendChild(btnSwitch);
                    feedback.textContent += " (Hint: See the new button below)";
                }
            };
            restoreNaiveBtns();
            return;
        }

        const btns = [];
        if (gameState === 0) {
            status.textContent = "State: Alice has the unlocked box.";
            btns.push({ text: "1. Lock with A & Send", correct: true, action: () => advanceState(1) });
            btns.push({ text: "Send Key A", correct: false, msg: "Don't send the key! Eve is watching. ❌" });
        } else if (gameState === 1) {
            status.textContent = "State: Bob has the box (Locked with A).";
            box.textContent = "📦🔒A";
            moveBox('bob');
            btns.push({ text: "Unlock A", correct: false, msg: "Bob doesn't have Key A! ❌" });
            btns.push({ text: "Add Lock B & Return", correct: true, action: () => advanceState(2) });
        } else if (gameState === 2) {
            status.textContent = "State: Alice has the box (Double Locked A+B).";
            box.textContent = "📦🔒A🔒B";
            moveBox('alice');
            btns.push({ text: "Unlock A & Return", correct: true, action: () => advanceState(3) });
            btns.push({ text: "Unlock B", correct: false, msg: "Alice doesn't have Key B! ❌" });
        } else if (gameState === 3) {
            status.textContent = "State: Bob has the box (Locked with B).";
            box.textContent = "📦🔒B";
            moveBox('bob');
            btns.push({ text: "Unlock B & Read", correct: true, action: () => advanceState(4) });
        } else if (gameState === 4) {
            status.textContent = "SUCCESS!";
            box.textContent = "🎉📄";
            feedback.textContent = "HOORAY! Message received without sharing keys!";
            feedback.style.color = "var(--primary-cyan)";

            const reset = document.createElement('button');
            reset.className = 'nav-btn';
            reset.textContent = "Play Again ↺";
            reset.onclick = () => {
                mode = 'naive';
                triedLock = false;
                triedKey = false;
                moveBox('alice');
                renderControls();
            };
            actions.appendChild(reset);
            return;
        }

        btns.forEach(b => {
            const btn = document.createElement('button');
            btn.className = 'nav-btn';
            btn.textContent = b.text;
            if (b.correct) {
                btn.onclick = b.action;
                btn.style.borderColor = "var(--accent-yellow)";
            } else {
                btn.onclick = () => {
                    feedback.textContent = b.msg;
                    feedback.style.color = "#ff5555";
                }
            }
            actions.appendChild(btn);
        });
    }

    function advanceState(next) {
        feedback.textContent = "";
        actions.innerHTML = '<span style="color:#aaa;">Sending... 🚚</span>';
        if (next === 1 || next === 2 || next === 3) moveBox('center');
        setTimeout(() => {
            gameState = next;
            renderControls();
        }, 1000);
    }
    renderControls();
}

function setupDHKELogic(container) {
    const palette = container.querySelector('#dh-palette');
    const prompt = container.querySelector('#dh-prompt');
    const btnAction = container.querySelector('#btn-dh-action');
    const status = container.querySelector('#dh-status');
    const publicLiquid = container.querySelector('#liquid-public');
    const aliceLiquid = container.querySelector('#liquid-alice');
    const bobLiquid = container.querySelector('#liquid-bob');

    // Colors
    const colors = [
        { hex: '#ef4444', name: 'Red' },    // Red
        { hex: '#f97316', name: 'Orange' }, // Orange
        { hex: '#eab308', name: 'Yellow' }, // Yellow
        { hex: '#22c55e', name: 'Green' },  // Green
        { hex: '#3b82f6', name: 'Blue' },   // Blue
        { hex: '#a855f7', name: 'Purple' }, // Purple
        { hex: '#ec4899', name: 'Pink' },   // Pink
        { hex: '#06b6d4', name: 'Cyan' }    // Cyan
    ];

    let selections = { public: null, alice: null, bob: null };
    let step = 0; // 0: Select Public, 1: Select Alice, 2: Select Bob, 3: Ready to Mix

    // Utility: Mix Colors (Average RGB)
    function mixHex(c1, c2) {
        const h1 = parseInt(c1.substring(1), 16);
        const h2 = parseInt(c2.substring(1), 16);
        const r = Math.floor(((h1 >> 16) + (h2 >> 16)) / 2);
        const g = Math.floor((((h1 >> 8) & 0xFF) + ((h2 >> 8) & 0xFF)) / 2);
        const b = Math.floor(((h1 & 0xFF) + (h2 & 0xFF)) / 2);
        return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
    }

    function renderPalette() {
        palette.innerHTML = '';
        colors.forEach(c => {
            const btn = document.createElement('div');
            btn.className = 'color-btn';
            btn.style.backgroundColor = c.hex;
            btn.title = c.name;

            // Constraint: Cannot pick Public Color as Secret
            if (step > 0 && c.hex === selections.public) {
                btn.style.opacity = '0.2';
                btn.style.cursor = 'not-allowed';
                btn.style.boxShadow = 'none';
                btn.title = `${c.name} is the Public Color (Cannot be Secret)`;
            } else {
                btn.onclick = () => selectColor(c.hex, c.name);
            }

            palette.appendChild(btn);
        });
    }

    function selectColor(hex, name) {
        if (step === 0) {
            selections.public = hex;
            publicLiquid.style.backgroundColor = hex;
            publicLiquid.style.height = '30%'; // Fill public beaker
            prompt.innerHTML = `Public: <b style="color:${hex}">${name}</b>. Now Alice, choose your <b>Secret Color</b>:`;
            step++;
            renderPalette();
        } else if (step === 1) {
            selections.alice = hex;
            prompt.innerHTML = `Alice: <b style="color:${hex}">Secret Picked</b>. Bob, choose your <b>Secret Color</b>:`;
            step++;
            renderPalette();
        } else if (step === 2) {
            selections.bob = hex;
            prompt.innerHTML = `Bob: <b style="color:${hex}">Secret Picked</b>. Ready to Start Protocol!`;
            palette.style.display = 'none'; // Hide palette
            btnAction.disabled = false;
            btnAction.textContent = "Step 1: Mix Public + Secret";
            step++;
        }
    }

    // Animation Sequence State
    // 3: Ready -> 4: Mixed (Local) -> 5: Exchanged -> 6: Final (Shared)

    btnAction.onclick = () => {
        if (step === 3) {
            // MIX PUBLIC + SECRET
            status.textContent = "Pouring Public Paint into Alice & Bob's beakers...";

            // 1. Fill Alice & Bob with Public (visually)
            aliceLiquid.style.height = '30%';
            aliceLiquid.style.backgroundColor = selections.public;

            bobLiquid.style.height = '30%';
            bobLiquid.style.backgroundColor = selections.public;

            setTimeout(() => {
                status.textContent = "Adding Secret Colors...";
                // 2. Mix
                const aliceMix = mixHex(selections.public, selections.alice);
                const bobMix = mixHex(selections.public, selections.bob);

                aliceLiquid.style.backgroundColor = aliceMix;
                aliceLiquid.style.height = '60%'; // More liquid

                bobLiquid.style.backgroundColor = bobMix;
                bobLiquid.style.height = '60%';

                // Store mixes
                selections.aliceMix = aliceMix;
                selections.bobMix = bobMix;

                btnAction.textContent = "Step 2: Exchange Mixtures";
                step++;
            }, 1000);
        }
        else if (step === 4) {
            // EXCHANGE
            status.textContent = "Exchanging mixes over public channel...";
            // Swap visuals? 
            // Let's animate height down then up with new color? Or just swap instantly with slide?
            // Simple swap:

            aliceLiquid.style.height = '0%';
            bobLiquid.style.height = '0%';

            setTimeout(() => {
                // Swap contents
                aliceLiquid.style.backgroundColor = selections.bobMix; // Alice gets Bob's
                bobLiquid.style.backgroundColor = selections.aliceMix; // Bob gets Alice's

                aliceLiquid.style.height = '60%';
                bobLiquid.style.height = '60%';

                status.textContent = "Alice has Bob's Mix. Bob has Alice's Mix.";
                btnAction.textContent = "Step 3: Add Secret Again (Final Key)";
                step++;
            }, 800);
        }
        else if (step === 5) {
            // FINAL MIX
            status.textContent = "Adding secrets one last time...";

            const finalKey = mixHex(selections.bobMix, selections.alice); // They should be same result roughly

            aliceLiquid.style.height = '90%';
            aliceLiquid.style.backgroundColor = finalKey;

            bobLiquid.style.height = '90%';
            bobLiquid.style.backgroundColor = finalKey; // Same color!

            status.textContent = "SUCCESS! Both beakers have the SAME color. Even though they never exchanged secrets.";
            status.style.color = "var(--primary-cyan)";

            btnAction.textContent = "Reset";
            step++;
        }
        else if (step === 6) {
            // Reset
            step = 0;
            selections = { public: null, alice: null, bob: null };
            publicLiquid.style.height = '0%';
            aliceLiquid.style.height = '0%';
            bobLiquid.style.height = '0%';
            palette.style.display = 'flex';
            prompt.innerHTML = "Choose a <b>Public Color</b> (Shared by everyone):";
            btnAction.textContent = "Start Mixing";
            btnAction.disabled = true;
            status.textContent = "";
            renderPalette();
        }
    };

    renderPalette();
}

function setupDHMathLogic(container) {
    const inpP = container.querySelector('#math-p');
    const inpG = container.querySelector('#math-g');
    const inpA = container.querySelector('#math-a');
    const inpB = container.querySelector('#math-b');

    // Outputs
    const outG = container.querySelector('#calc-g');
    const outG2 = container.querySelector('#calc-g2');
    const outA = container.querySelector('#calc-a');
    const outA2 = container.querySelector('#calc-a2');
    const outB = container.querySelector('#calc-b');
    const outB2 = container.querySelector('#calc-b2');

    const outP1 = container.querySelector('#calc-p1');
    const outP2 = container.querySelector('#calc-p2');
    const outP3 = container.querySelector('#calc-p3');
    const outP4 = container.querySelector('#calc-p4');

    const outResA = container.querySelector('#res-A');
    const outResB = container.querySelector('#res-B');
    const outResSA = container.querySelector('#res-S_A');
    const outResSB = container.querySelector('#res-S_B');

    const outBForA = container.querySelector('#calc-B_for_A');
    const outAForB = container.querySelector('#calc-A_for_B');

    // Helper: Modular Exponentiation (base^exp % mod)
    function powerMod(base, exp, mod) {
        let res = 1;
        base = base % mod;
        while (exp > 0) {
            if (exp % 2 === 1) res = (res * base) % mod;
            exp = Math.floor(exp / 2);
            base = (base * base) % mod;
        }
        return res;
    }

    function calculate() {
        const p = parseInt(inpP.value) || 23;
        const g = parseInt(inpG.value) || 5;
        const a = parseInt(inpA.value) || 6;
        const b = parseInt(inpB.value) || 15;

        // Update Text
        outG.textContent = g; outG2.textContent = g;
        outP1.textContent = p; outP2.textContent = p;
        outP3.textContent = p; outP4.textContent = p;
        outA.textContent = a; outA2.textContent = a;
        outB.textContent = b; outB2.textContent = b;

        // 1. Calculate Public Keys
        const pubA = powerMod(g, a, p);
        const pubB = powerMod(g, b, p);

        outResA.textContent = pubA;
        outResB.textContent = pubB;

        outAForB.textContent = pubA;
        outBForA.textContent = pubB;

        // 2. Calculate Shared Secret
        const sA = powerMod(pubB, a, p);
        const sB = powerMod(pubA, b, p);

        outResSA.textContent = sA;
        outResSB.textContent = sB;
    }

    [inpP, inpG, inpA, inpB].forEach(i => i.oninput = calculate);
    calculate();
}

function setupDetailedDESLogic(container) {
    const input = container.querySelector('#des-input');
    const btnStep = container.querySelector('#btn-des-step');
    const desc = container.querySelector('#des-desc');

    const visL0 = container.querySelector('#vis-L0');
    const visR0 = container.querySelector('#vis-R0');
    const visFBox = container.querySelector('#vis-F-box');
    const arrow = container.querySelector('#arrow-R-to-F');

    const visXOR = container.querySelector('#vis-XOR');
    const visL1 = container.querySelector('#vis-L1');
    const visR1 = container.querySelector('#vis-R1');

    // Status in F
    const sBoxStatus = container.querySelector('#vis-SBox-status');
    const pBoxStatus = container.querySelector('#vis-PBox-status');

    let step = 0;

    const SBOX = [14, 4, 13, 1, 2, 15, 11, 8, 3, 10, 6, 12, 5, 9, 0, 7]; // Classic S1 row 0

    function subNibble(nibbleVal) {
        return SBOX[nibbleVal] || 0;
    }

    function binToDec(bin) { return parseInt(bin, 2); }
    function decToBin(dec) { return dec.toString(2).padStart(4, '0'); }

    // Helper: P-Box (Permutation) 8 bits -> 8 bits
    function permute8(binStr) {
        // Simple even-odd shuffle
        const evens = [1, 3, 5, 7].map(i => binStr[i]).join('');
        const odds = [0, 2, 4, 6].map(i => binStr[i]).join('');
        return odds + evens;
    }

    function xor8(b1, b2) {
        let res = '';
        for (let i = 0; i < 8; i++) {
            res += (b1[i] === b2[i] ? '0' : '1');
        }
        return res;
    }

    function reset() {
        step = 0;
        input.disabled = false;
        btnStep.textContent = "Start Feistel Round";
        desc.innerHTML = `<b>Ready:</b> Enter a 16-bit binary string above.`;

        visL0.textContent = "00000000";
        visR0.textContent = "00000000";
        visL0.style.backgroundColor = "#333";
        visR0.style.backgroundColor = "#333";

        visFBox.style.opacity = '0.3';
        sBoxStatus.textContent = "Waiting...";
        pBoxStatus.textContent = "";

        arrow.style.display = 'none';
        visXOR.style.opacity = '0';

        visL1.textContent = "Next Left";
        visR1.textContent = "Next Right";
        visL1.style.opacity = '0.5';
        visR1.style.opacity = '0.5';
        visL1.style.backgroundColor = "#222";
    }

    btnStep.onclick = () => {
        // Validate
        let val = input.value.replace(/[^01]/g, '');
        if (val.length < 16) val = val.padEnd(16, '0');
        input.value = val;

        const L0_bits = val.substring(0, 8);
        const R0_bits = val.substring(8, 16);

        if (step === 0) {
            // STEP 1: SPLIT
            input.disabled = true;
            visL0.textContent = L0_bits;
            visR0.textContent = R0_bits;
            visL0.style.backgroundColor = "var(--primary-cyan)";
            visR0.style.backgroundColor = "var(--accent-green)";
            visL0.style.color = "#000";
            visR0.style.color = "#000";

            desc.innerHTML = `<b>Step 1: Divide into Halves</b><br>
            The 16-bit block is split into Left (${L0_bits}) and Right (${R0_bits}).
            <br>Only the Right half will go into the mangler function (F).`;

            btnStep.textContent = "Next: S-Box (Substitution)";
            step++;
        }
        else if (step === 1) {
            // STEP 2: S-BOX
            visFBox.style.opacity = '1';
            visFBox.style.borderColor = "#fff";
            arrow.style.display = 'block';

            // Calculate S-Box out
            const n1 = binToDec(R0_bits.substring(0, 4));
            const n2 = binToDec(R0_bits.substring(4, 8));
            const s1 = subNibble(n1);
            const s2 = subNibble(n2);

            sBoxStatus.innerHTML = `
                R_in: ${R0_bits}<br>
                S-Box: [${n1}→${s1}, ${n2}→${s2}]<br>
                Out: <b>${decToBin(s1)}${decToBin(s2)}</b>
            `;

            desc.innerHTML = `<b>Step 2: Confusion (S-Box)</b><br>
            We take the Right half and pass it through S-Boxes.
            <br>Example: Input ${n1} became ${s1}. This is <b>Non-Linear</b>: no simple math connects them. This destroys patterns.`;

            btnStep.textContent = "Next: P-Box (Permutation)";
            step++;
        }
        else if (step === 2) {
            // STEP 3: P-BOX
            const sOut = decToBin(subNibble(binToDec(R0_bits.substring(0, 4)))) + decToBin(subNibble(binToDec(R0_bits.substring(4, 8))));
            const pOut = permute8(sOut);

            pBoxStatus.innerHTML = `
                P-Box (Shuffle):<br>
                ${sOut} → <b>${pOut}</b>
            `;

            desc.innerHTML = `<b>Step 3: Diffusion (P-Box)</b><br>
            The S-Box output (${sOut}) is shuffled.
            <br>We reordered the bits to ${pOut}. This spreads the "confusion" to other parts of the block in the next round.`;

            btnStep.textContent = "Next: XOR with Left";
            step++;
        }
        else if (step === 3) {
            // STEP 4: XOR
            const sOut = decToBin(subNibble(binToDec(R0_bits.substring(0, 4)))) + decToBin(subNibble(binToDec(R0_bits.substring(4, 8))));
            const pOut = permute8(sOut);

            const xorRes = xor8(L0_bits, pOut);

            visXOR.style.opacity = '1';
            visXOR.innerHTML = `
                L: ${L0_bits}<br>
                ⊕ F: ${pOut}<br>
                = <span style="color:#fff; border:1px solid #fff; padding:2px;">${xorRes}</span>
            `;

            desc.innerHTML = `<b>Step 4: XOR (Mix Old Left)</b><br>
            We take the original Left half and XOR it with the F-Function result.
            <br>This creates the new Right half for the next round.`;

            btnStep.textContent = "Next: Swap & Finish";
            step++;
        }
        else if (step === 4) {
            // STEP 5: SWAP
            const sOut = decToBin(subNibble(binToDec(R0_bits.substring(0, 4)))) + decToBin(subNibble(binToDec(R0_bits.substring(4, 8))));
            const pOut = permute8(sOut);
            const xorRes = xor8(L0_bits, pOut); // This becomes R1

            // L1 = R0
            visL1.style.opacity = '1';
            visL1.textContent = R0_bits;
            visL1.style.backgroundColor = "var(--accent-green)";
            visL1.style.color = "#000";
            visL1.title = "Old R0 becomes New L1";

            // R1 = XOR Result
            visR1.style.opacity = '1';
            visR1.textContent = xorRes;
            visR1.style.backgroundColor = "var(--primary-cyan)";
            visR1.style.color = "#000";

            desc.innerHTML = `<b>Step 5: Swap</b><br>
            We cross the strands.<br>
            1. New Left = Old Right (${R0_bits})<br>
            2. New Right = XOR Result (${xorRes})<br>
            Ready for Round 2!`;

            btnStep.textContent = "Reset / Play Again";
            step++;
        }
        else {
            reset();
        }
    };
}

function setupAESLogic(container) {
    const select = container.querySelector('#aes-attacker');
    const timeDes = container.querySelector('#time-des');
    const timeAes = container.querySelector('#time-aes');
    const barDes = container.querySelector('#bar-des');
    const barAes = container.querySelector('#bar-aes');

    // Stats
    const KEYS_DES = 7.2e16; // 2^56
    const KEYS_AES = 3.4e38; // 2^128 (approx)

    const RATES = {
        'laptop': 1e7,        // 10 Million/sec
        'super': 1e12,        // 1 Trillion/sec
        'mining': 1e18,       // Exa-scale (Bitcoin networkish)
        'quantum': 1e25       // Sci-fi future
    };

    function formatTime(seconds) {
        if (seconds < 1) return "< 1 Second";
        if (seconds < 60) return Math.round(seconds) + " Seconds";
        if (seconds < 3600) return Math.round(seconds / 60) + " Minutes";
        if (seconds < 86400) return Math.round(seconds / 3600) + " Hours";
        if (seconds < 31536000) return Math.round(seconds / 86400) + " Days";

        const years = seconds / 31536000;
        if (years < 1000) return Math.round(years) + " Years";
        if (years < 1e6) return Math.round(years / 1000) + " Millennia";
        if (years < 1e9) return Math.round(years / 1e6) + " Million Years";
        if (years < 1e12) return Math.round(years / 1e9) + " Billion Years";
        return "Trillions of Years";
    }

    function update() {
        if (!select) return;
        const rate = RATES[select.value];
        const secDes = KEYS_DES / rate;
        const secAes = KEYS_AES / rate;

        timeDes.textContent = formatTime(secDes);
        timeAes.textContent = formatTime(secAes);

        if (select.value === 'laptop') {
            barDes.style.width = '100%';
            barAes.style.width = '100%';
        } else {
            if (secDes < 1) barDes.style.width = '1%';
            else barDes.style.width = '50%';

            barAes.style.width = '100%';
        }
    }

    if (select) {
        select.onchange = update;
        update();
    }
}

function setupHackLogic(container) {
    const feedback = container.querySelector('#hack-feedback');
    const btnBrute = container.querySelector('#btn-hack-brute');
    const btnSide = container.querySelector('#btn-hack-side');
    const btnHuman = container.querySelector('#btn-hack-human');

    btnBrute.onclick = () => {
        feedback.textContent = "Brute Force: Analyzing... 0%... 0.00001%... (Time remaining: 100 Billion Years). FAIL. ❌";
        feedback.style.color = "#aaa";
    };

    btnSide.onclick = () => {
        feedback.textContent = "Side-Channel: LISTENING to power consumption... Spike detected... Key inferred! SUCCESS! ✅";
        feedback.style.color = "#f97316";
    };

    btnHuman.onclick = () => {
        feedback.textContent = "Social Engineering: Sending Phishing Email... Admin clicked it. Key Stolen. GAME OVER. ✅✅";
        feedback.style.color = "#ef4444";
    };
}

function setupRSALogic(container) {
    const pSelect = container.querySelector('#rsa-p');
    const qSelect = container.querySelector('#rsa-q');
    const eSelect = container.querySelector('#rsa-e');
    const msgInput = container.querySelector('#rsa-msg');

    // Outputs
    const outN = container.querySelector('#rsa-n');
    const outPhi = container.querySelector('#rsa-phi');
    const outDispE = container.querySelector('#disp-e');
    const outDispN1 = container.querySelector('#disp-n1');
    const outDispN2 = container.querySelector('#disp-n2');
    const outD = container.querySelector('#rsa-d');

    // Calc steps
    const calcM = container.querySelector('#calc-m');
    const calcE = container.querySelector('#calc-e');
    const calcN3 = container.querySelector('#calc-n3');
    const calcN4 = container.querySelector('#calc-n4');
    const calcC = container.querySelector('#calc-c');
    const calcD = container.querySelector('#calc-d');

    const outCipher = container.querySelector('#rsa-cipher');
    const outPlain = container.querySelector('#rsa-plain');

    // 1. Math Helpers
    function gcd(a, b) {
        if (!b) return a;
        return gcd(b, a % b);
    }

    function modInverse(e, phi) {
        let m0 = phi, t, q;
        let x0 = 0, x1 = 1;
        if (phi === 1) return 0;
        while (e > 1) {
            // q is quotient
            q = Math.floor(e / phi);
            t = phi;
            // phi is remainder now, process same as Euclid's algo
            phi = e % phi, e = t;
            t = x0;
            x0 = x1 - q * x0;
            x1 = t;
        }
        if (x1 < 0) x1 += m0;
        return x1;
    }

    function powerMod(base, exp, mod) {
        let res = 1;
        base = base % mod;
        while (exp > 0) {
            if (exp % 2 === 1) res = (res * base) % mod;
            exp = Math.floor(exp / 2);
            base = (base * base) % mod;
        }
        return res;
    }

    // 2. Logic
    function updateKeys() {
        const p = parseInt(pSelect.value);
        const q = parseInt(qSelect.value);

        if (p === q) {
            // For simplicity, visual warning or just allow it (secure RSA needs distinct primes, but math work works)
            // Ideally distinct
        }

        const N = p * q;
        const phi = (p - 1) * (q - 1);

        outN.textContent = N;
        outPhi.textContent = phi;

        // Populate valid 'e' (coprime to phi)
        // We'll find a few small primes coprime to phi
        const candidates = [3, 5, 7, 11, 13, 17, 19, 23];
        const validEs = candidates.filter(k => k < phi && gcd(k, phi) === 1);

        // Save current selection if possible
        const currentE = parseInt(eSelect.value) || 0;
        eSelect.innerHTML = '';

        validEs.forEach(val => {
            const opt = document.createElement('option');
            opt.value = val;
            opt.textContent = val;
            if (val === currentE) opt.selected = true;
            eSelect.appendChild(opt);
        });

        // Force select first if empty or invalid
        if (eSelect.value === '') {
            if (validEs.length > 0) eSelect.value = validEs[0];
            else {
                // Edge case: no valid e found in small list (unlikely with our inputs)
                const opt = document.createElement('option');
                opt.value = 3; opt.textContent = "3 (Warn)";
                eSelect.appendChild(opt);
            }
        }

        calculateCrypto();
    }

    function calculateCrypto() {
        const p = parseInt(pSelect.value);
        const q = parseInt(qSelect.value);
        const N = p * q;
        const phi = (p - 1) * (q - 1);
        const e = parseInt(eSelect.value);

        // Calculate d
        const d = modInverse(e, phi);

        // Update Key Display
        outDispE.textContent = e;
        outDispN1.textContent = N;
        outDispN2.textContent = N;
        outD.textContent = d;

        // Encrypt/Decrypt
        let msg = parseInt(msgInput.value) || 0;
        if (msg >= N) {
            msg = N - 1; // Clamp for demo
            msgInput.value = msg;
            // alert("Message must be smaller than N");
        }

        const c = powerMod(msg, e, N);
        const recovered = powerMod(c, d, N);

        // Update UI
        calcM.textContent = msg;
        calcE.textContent = e;
        calcN3.textContent = N;
        outCipher.textContent = c;

        calcC.textContent = c;
        calcD.textContent = d;
        calcN4.textContent = N;
        outPlain.textContent = recovered;
    }

    pSelect.onchange = updateKeys;
    qSelect.onchange = updateKeys;
    eSelect.onchange = calculateCrypto;
    msgInput.oninput = calculateCrypto;

    // Init
    updateKeys();
}

function setupHashLogic(container) {
    // --- PART A: SHA-256 ---
    const hashInput = container.querySelector('#hash-input');
    const hashOutput = container.querySelector('#hash-output');

    async function updateHash() {
        const text = hashInput.value || "";
        const encoder = new TextEncoder();
        const data = encoder.encode(text);
        const hashBuffer = await crypto.subtle.digest('SHA-256', data);
        const hashArray = Array.from(new Uint8Array(hashBuffer));
        const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
        hashOutput.textContent = hashHex;
    }

    hashInput.oninput = updateHash;
    updateHash();

    // --- PART B: SIGNATURES ---
    const sigMsg = container.querySelector('#sig-msg');
    const btnSign = container.querySelector('#btn-sign');
    const sigStatus = container.querySelector('#sig-status');

    const recvMsgDisplay = container.querySelector('#recv-msg-display');
    const recvSigDisplay = container.querySelector('#recv-sig-display');

    const btnTamper = container.querySelector('#btn-tamper');
    const btnVerify = container.querySelector('#btn-verify');
    const verifyResult = container.querySelector('#verify-result');

    // State
    let currentSignature = null;
    let receivedMessage = "";

    // Mock Keys (Conceptually)
    // We will just use the hash of the message as the "signature payload" for simplicity
    // In real life: Signature = Encrypt(Hash, PrivateKey)

    async function signMessage() {
        const text = sigMsg.value;
        const encoder = new TextEncoder();
        const data = encoder.encode(text);
        const hashBuffer = await crypto.subtle.digest('SHA-256', data);
        const hashArray = Array.from(new Uint8Array(hashBuffer));
        const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');

        // Simulate "Encrypting with Private Key"
        // We'll just prepend "SIGNED_BY_ALICE_" to the hash to make it look special
        currentSignature = "SIG_ALICE_" + hashHex.substring(0, 32) + "..."; // Truncate for UI

        // Actually store full hash for verification check
        // But to make "Tamper" meaningful, we need to bind signature to the ORIGINAL message state
        btnSign.dataset.originalHash = hashHex;

        sigStatus.textContent = "Signed! Signature generated.";
        sigStatus.style.color = "var(--primary-cyan)";

        // Auto-send to Bob
        receivedMessage = text;
        recvMsgDisplay.textContent = receivedMessage;
        recvMsgDisplay.style.color = "#fff";
        recvSigDisplay.textContent = currentSignature;

        btnVerify.disabled = false;
        verifyResult.textContent = "";
    }

    btnSign.onclick = signMessage;

    btnTamper.onclick = () => {
        if (!currentSignature) return; // Can't tamper if empty

        // Eve changes the message in transit (or at Bob's end)
        receivedMessage += " (SCAM!)";
        recvMsgDisplay.textContent = receivedMessage;
        recvMsgDisplay.style.color = "#ef4444";

        verifyResult.innerHTML = "Message modified by Eve... Bob doesn't know yet.";
        verifyResult.style.color = "#aaa";
    };

    async function verifyMessage() {
        if (!currentSignature) return;

        // 1. Bob Hashes the RECEIVED message
        const encoder = new TextEncoder();
        const data = encoder.encode(receivedMessage);
        const hashBuffer = await crypto.subtle.digest('SHA-256', data);
        const hashArray = Array.from(new Uint8Array(hashBuffer));
        const currentHashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');

        // 2. Bob Decrypts Signature to get ORIGINAL Hash
        // (We stored original hash in dataset for simulation)
        const originalHash = btnSign.dataset.originalHash;

        if (currentHashHex === originalHash) {
            verifyResult.innerHTML = "✅ VALID: Signature matches message. It is from Alice.";
            verifyResult.style.color = "var(--accent-green)";
        } else {
            verifyResult.innerHTML = "❌ INVALID: Signature mismatch! Message was tampered with.";
            verifyResult.style.color = "#ef4444";
        }
    }

    btnVerify.onclick = verifyMessage;
}

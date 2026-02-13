
window.CryptoModules = window.CryptoModules || {};
window.CryptoModules.current = function (container) {
    container.innerHTML = `
        <div class="module-container">
            <header class="module-header">
                <h2>The Current Era (2000s - Present)</h2>
                <p style="font-family: var(--font-mono); color: var(--accent-green);">Elliptic Curve Cryptography & Blockchain</p>
            </header>

            <div class="module-content">
                <p style="color: var(--text-muted); margin-bottom: 2rem;">
                    As computers became faster, RSA keys had to become massive (4096-bit) to stay secure. This was too slow for mobile devices.
                    <br>Enter <b>Elliptic Curve Cryptography (ECC)</b>: The same security with tiny keys (256-bit).
                </p>

                <!-- SECTION 1: E.C.C. VISUAL -->
                <div class="interactive-area" style="border-color: #8b5cf6;">
                    <h3 style="color: #8b5cf6; margin-bottom: 1rem;">1. Elliptic Curve Cryptography (ECC)</h3>
                    <p style="color: var(--text-muted); margin-bottom: 1rem;">
                        ECC relies on the geometry of curves defined by $y^2 = x^3 + ax + b$.
                        <br>Instead of multiplying large numbers, we "Add Points" on the curve. This is the new "Trapdoor".
                    </p>

                    <div style="display: grid; grid-template-columns: 1fr 300px; gap: 2rem; align-items: start;">
                        <!-- CANVAS -->
                        <div style="background: #222; padding: 10px; border-radius: 8px; border: 1px solid #444; text-align: center;">
                            <canvas id="ecc-canvas" width="400" height="400" style="background: #111; cursor: crosshair; width: 100%; max-width: 400px; border-radius: 4px;"></canvas>
                            <div style="margin-top: 5px; font-size: 0.8rem; color: #666;">Curve: $y^2 = x^3 - 3x + 5$</div>
                        </div>

                        <!-- CONTROLS -->
                        <div style="display: flex; flex-direction: column; gap: 1rem;">
                            <div style="background: #2a2a2a; padding: 1rem; border-radius: 6px; border-left: 3px solid #8b5cf6;">
                                <h5 style="color: #fff; margin-bottom: 0.5rem;">Geometric Addition</h5>
                                <p style="font-size: 0.85rem; color: #aaa; line-height: 1.5;">
                                    <b>1. Point P:</b> Your starting point.
                                    <br><b>2. Tangent:</b> Draw a line touching P.
                                    <br><b>3. Intersect (-R):</b> Where it hits the curve again.
                                    <br><b>4. Reflect (R = 2P):</b> Flip it over X-axis.
                                    <br><br>
                                    Doing this $N$ times is easy. Finding $N$ from the result is hard.
                                </p>
                            </div>
                            
                            <div id="ecc-status" style="font-weight: bold; color: var(--accent-yellow); min-height: 1.5em; font-size: 0.9rem;">
                                Click 'Add Point' to start...
                            </div>
                            
                            <button class="nav-btn" id="btn-ecc-add" style="border-color: #8b5cf6;">➕ Add Point (2P, 3P...)</button>
                            <button class="nav-btn" id="btn-ecc-reset">↺ Reset</button>
                        </div>
                    </div>
                </div>

                <!-- SECTION 2: BITCOIN -->
                <div class="interactive-area" style="border-color: #f97316; margin-top: 3rem;">
                    <h3 style="color: #f97316; margin-bottom: 1rem;">2. The Killer App: Bitcoin</h3>
                    <p style="color: var(--text-muted); margin-bottom: 1rem;">
                        Bitcoin uses <b>ECC (secp256k1)</b> for identity (Wallets) and <b>SHA-256</b> for consensus (Mining).
                    </p>

                    <div style="background: #222; padding: 1.5rem; border-radius: 8px; border: 1px dashed #444;">
                        
                        <!-- WALLET GENERATOR -->
                        <div style="margin-bottom: 2rem;">
                            <h4 style="color: #fff; border-bottom: 1px solid #444; padding-bottom: 5px;">A. Identity: The Wallet</h4>
                            <div style="display: flex; gap: 1rem; align-items: center; margin-top: 10px;">
                                <button class="nav-btn" id="btn-btc-gen">🔑 Generate New Wallet</button>
                                <div id="btc-wallet-info" style="font-family: monospace; font-size: 0.9rem; color: #888; flex-grow: 1;">
                                    (Click to generate keys)
                                </div>
                            </div>
                        </div>

                        <!-- TRANSACTION -->
                        <div style="margin-bottom: 2rem; opacity: 0.5; pointer-events: none;" id="btc-tx-area">
                            <h4 style="color: #fff; border-bottom: 1px solid #444; padding-bottom: 5px;">B. Authorization: The Transaction</h4>
                            <div style="margin-top: 10px; background: #333; padding: 10px; border-radius: 4px;">
                                <div style="color: #aaa; font-size: 0.8rem;">msg: "Send 50 BTC from [MyAddress] to Bob"</div>
                                <div style="margin-top: 5px; display: flex; gap: 10px; align-items: center;">
                                    <button class="nav-btn" id="btn-btc-sign" style="font-size: 0.8rem;">✍️ Sign with Private Key</button>
                                    <div id="btc-sig-out" style="font-family: monospace; color: var(--accent-green); font-size: 0.8rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: 300px;"></div>
                                </div>
                            </div>
                        </div>

                        <!-- MINING -->
                        <div style="opacity: 0.5; pointer-events: none;" id="btc-mine-area">
                            <h4 style="color: #fff; border-bottom: 1px solid #444; padding-bottom: 5px;">C. Consensus: Mining (Proof-of-Work)</h4>
                            <p style="font-size: 0.8rem; color: #aaa; margin-top: 5px;">
                                To confirm this transaction, the network must solve a puzzle: Find a <b>Nonce</b> such that SHA256(Block) starts with "00".
                            </p>
                            <p style="font-size: 0.8rem; color: var(--accent-green); margin-top: 5px;">
                                <i>For a deep dive into how blocks link together, check out <a href="https://andersbrownworth.com/blockchain/" target="_blank" style="color: var(--accent-green); text-decoration: underline;">Anders Brownworth's Blockchain Demo</a>.</i>
                            </p>
                            
                            <div style="margin-top: 10px; background: #111; padding: 10px; border: 1px solid #333; font-family: monospace; color: #fff;">
                                <div>Block Data: [Tx: Alice->Bob, 50 BTC]</div>
                                <div>Nonce: <span id="btc-nonce" style="color: var(--accent-yellow);">0</span></div>
                                <div style="margin-top: 5px; border-top: 1px solid #333; padding-top: 5px;">
                                    Hash: <span id="btc-hash" style="color: #666;">???????????</span>
                                </div>
                            </div>
                            
                            <button class="nav-btn" id="btn-btc-mine" style="margin-top: 10px; width: 100%;">⛏️ Start Mining</button>
                        </div>

                    </div>
                </div>
            </div>

            <!-- REFERENCES -->
            <div class="reference-section" style="margin-top: 4rem; padding-top: 2rem; border-top: 1px solid #333;">
                <h3 style="color: #888; font-size: 1.2rem;">References & Further Reading</h3>
                <ul style="list-style: none; padding: 0; color: #aaa; font-size: 0.9rem; line-height: 1.6;">
                    <li style="margin-bottom: 0.5rem;">[1] <b>Koblitz, N.</b> (1987). <i>Elliptic curve cryptosystems</i>. Mathematics of Computation, 48(177), 203-209. (Proposed ECC independently).</li>
                    <li style="margin-bottom: 0.5rem;">[2] <b>Miller, V. S.</b> (1985). <i>Use of elliptic curves in cryptography</i>. Advances in Cryptology — CRYPTO '85 Proceedings, 417-426. (Proposed ECC independently).</li>
                    <li style="margin-bottom: 0.5rem;">[3] <b>Nakamoto, S.</b> (2008). <i>Bitcoin: A Peer-to-Peer Electronic Cash System</i>. <a href="https://bitcoin.org/bitcoin.pdf" target="_blank" style="color: var(--accent-green);">bitcoin.org</a>. (The birth of blockchain).</li>
                    <li style="margin-bottom: 0.5rem;">[4] <b>NIST FIPS 186-4</b>. (2013). <i>Digital Signature Standard (DSS)</i>. (Defines ECDSA used in Bitcoin).</li>
                </ul>
            </div>

            <div style="margin-top: 2rem; display: flex; justify-content: flex-start;">
                <button class="cta-btn" onclick="router.load('modern')">← Back to Modern Era</button>
            </div>
        </div>
    `;

    // Defer logic to ensure DOM is ready
    setTimeout(() => {
        setupECCLogic(container);
        setupBitcoinLogic(container);
    }, 0);
}

function setupECCLogic(container) {
    const canvas = container.querySelector('#ecc-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const btnAdd = container.querySelector('#btn-ecc-add');
    const btnReset = container.querySelector('#btn-ecc-reset');
    const status = container.querySelector('#ecc-status');

    // Curve Parameters (Simplified Weierstrass)
    // y^2 = x^3 + ax + b
    const a = -3;
    const b = 5;

    // Steps: 0=Start, 1=Tangent Drawn, 2=Intersect Found, 3=Reflected (2P)
    let step = 0;
    let P = { x: -1.5, y: 2.4748 }; // (-1.5)^3 - 3(-1.5) + 5 = 6.125. sqrt(6.125) ~= 2.4748
    let currentPoint = { ...P };
    let points = [{ ...P, label: 'P' }];

    // Zoom/Center
    const scale = 20; // Reduced from 40 to fit more points
    const offsetX = canvas.width / 2;
    const offsetY = canvas.height / 2;

    function toScreen(x, y) {
        return {
            x: offsetX + x * scale,
            y: offsetY - y * scale
        };
    }

    function drawCurve() {
        ctx.beginPath();
        ctx.strokeStyle = '#444';
        ctx.lineWidth = 2;

        // Draw piecewise to handle discontinuity
        // We just iterate x and plot +/- y
        // To prevent connecting distinct branches, we use moveTo

        let started = false;
        for (let x = -5; x <= 15; x += 0.05) { // Extended range
            const rhs = x * x * x + a * x + b;
            if (rhs >= 0) {
                const y = Math.sqrt(rhs);
                const s1 = toScreen(x, y);
                const s2 = toScreen(x, -y);

                // Plot dots for robustness instead of complex path logic
                ctx.fillStyle = '#555';
                ctx.fillRect(s1.x, s1.y, 2, 2);
                ctx.fillRect(s2.x, s2.y, 2, 2);
            }
        }

        // Draw Axis
        ctx.beginPath();
        ctx.strokeStyle = '#333';
        ctx.lineWidth = 1;
        ctx.moveTo(0, offsetY); ctx.lineTo(canvas.width, offsetY);
        ctx.moveTo(offsetX, 0); ctx.lineTo(offsetX, canvas.height);
        ctx.stroke();
    }

    function drawPoints() {
        points.forEach((pt, i) => {
            const s = toScreen(pt.x, pt.y);
            // Highlight P and the latest point
            const isP = i === 0;
            const isLatest = i === points.length - 1;

            ctx.fillStyle = isP ? '#8b5cf6' : (isLatest ? '#facc15' : '#666');
            ctx.beginPath();
            ctx.arc(s.x, s.y, isLatest ? 6 : 4, 0, Math.PI * 2);
            ctx.fill();

            // Label
            ctx.fillStyle = '#fff';
            ctx.font = '12px monospace';
            ctx.fillText(pt.label, s.x + 8, s.y - 8);
        });
    }

    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        drawCurve();
        drawPoints();
    }

    // Mathematical Modulo for negative numbers (not needed for Real curve, but good habit)
    // Here we work over Reals, so normal math.

    function addPoint() {
        if (!points.length) {
            // Reset
            // Choose P such that 2P stays on screen
            // P(-1.5, 2.47) -> m=0.75 -> 2P(3.6, -6.4) -> Perfectly visible
            const startX = -1.5;
            P = { x: startX, y: Math.sqrt(Math.pow(startX, 3) + a * startX + b) };
            points = [{ ...P, label: 'P' }];
            step = 0;
            currentPoint = { ...P };
            draw();
            return;
        }

        const Q = points[points.length - 1]; // Current accumulation (e.g. 2P)
        const G = points[0];                 // Generator P

        // We want to calculate Next = Q + G
        // Case 1: Q == G (Doubling P -> 2P)
        // Case 2: Q != G (Adding 2P + P -> 3P)

        let m;
        let isDoubling = (Math.abs(Q.x - G.x) < 0.001 && Math.abs(Q.y - G.y) < 0.001);

        if (isDoubling) {
            // Tangent: m = (3x^2 + a) / 2y
            m = (3 * Q.x * Q.x + a) / (2 * Q.y);
        } else {
            // Secant: m = (y2 - y1) / (x2 - x1)
            m = (Q.y - G.y) / (Q.x - G.x);
        }

        // New x = m^2 - x1 - x2
        const x3 = m * m - Q.x - G.x;
        // New y = m(x1 - x3) - y1
        const y3 = m * (Q.x - x3) - Q.y; // Intersection point is (x3, -y3) if standard form? 
        // Wait, standard form gives -y3 as result on curve. The reflection is y3.
        // Let's verify formula.
        // Line: y - y1 = m(x - x1) => y = m(x - x1) + y1
        // Intersect curve: (m(x-x1)+y1)^2 = x^3 + ax + b
        // The three roots sum to m^2. x1 + x2 + x3 = m^2.
        // So x3 = m^2 - x1 - x2. (Correct)
        // The y coordinate on the line at x3 is y_line = m(x3 - x1) + y1.
        // The point on the curve is (x3, -y_line).
        // So Result Point R = (x3, -y_line).

        // Let's call the intersection point 'I' and result 'R'
        const y_intersect = m * (x3 - Q.x) + Q.y;
        const R = { x: x3, y: -y_intersect, label: (points.length + 1) + 'P' };

        // Visuals
        status.textContent = isDoubling
            ? `Doubling: ${points.length}P + P = ${points.length + 1}P`
            : `Adding: ${points.length}P + P = ${points.length + 1}P`;

        // Visualize Logic
        // 1. Draw Line through Q and G (extends to Intersection)
        ctx.beginPath();
        ctx.strokeStyle = '#facc15';
        ctx.lineWidth = 1;
        ctx.setLineDash([5, 5]);

        // Draw a long line passing through Q and G
        // y - y1 = m(x - x1)
        const drawLine = (x_start, x_end) => {
            const y_start = m * (x_start - Q.x) + Q.y;
            const y_end = m * (x_end - Q.x) + Q.y;
            const s1 = toScreen(x_start, y_start);
            const s2 = toScreen(x_end, y_end);
            ctx.moveTo(s1.x, s1.y);
            ctx.lineTo(s2.x, s2.y);
        };

        // Draw explicitly from min(Q.x, G.x, x3) to max(...)
        const minX = Math.min(Q.x, G.x, x3) - 2;
        const maxX = Math.max(Q.x, G.x, x3) + 2;
        drawLine(minX, maxX);

        ctx.stroke();
        ctx.setLineDash([]);

        // 2. Plot Intersection (ghost)
        const sInt = toScreen(x3, y_intersect);
        ctx.beginPath();
        ctx.fillStyle = 'rgba(255, 85, 85, 0.5)';
        ctx.arc(sInt.x, sInt.y, 4, 0, Math.PI * 2);
        ctx.fill();

        // 3. Draw Reflection Line
        const sRef = toScreen(R.x, R.y);
        ctx.beginPath();
        ctx.strokeStyle = '#ff5555';
        ctx.moveTo(sInt.x, sInt.y);
        ctx.lineTo(sRef.x, sRef.y); // Vertical drop
        ctx.stroke();

        // Push result
        points.push(R);
        drawPoints();

        // Auto-scale if off screen?
        if (Math.abs(R.y) > 300 / scale) {
            // Maybe warn user
            status.textContent += " (Result off-screen!)";
        }
    }

    btnAdd.onclick = addPoint;
    btnReset.onclick = () => {
        points = [];
        addPoint();
        status.textContent = "Reset to Point P";
    };

    draw();
}

function setupBitcoinLogic(container) {
    // A. Wallet Elem
    const btnGen = container.querySelector('#btn-btc-gen');
    const infoWallet = container.querySelector('#btc-wallet-info');

    // B. Tx Elem
    const txArea = container.querySelector('#btc-tx-area');
    const btnSign = container.querySelector('#btn-btc-sign');
    const sigOut = container.querySelector('#btc-sig-out');

    // C. Mine Elem
    const mineArea = container.querySelector('#btc-mine-area');
    const btnMine = container.querySelector('#btn-btc-mine');
    const dispNonce = container.querySelector('#btc-nonce');
    const dispHash = container.querySelector('#btc-hash');

    // State
    let myPrivKey = null;
    let myPubKey = null;
    let myAddress = null;

    // Helpers (Mocking secp256k1 for demo)
    async function sha256(text) {
        const encoder = new TextEncoder();
        const data = encoder.encode(text);
        const hashBuffer = await crypto.subtle.digest('SHA-256', data);
        const hashArray = Array.from(new Uint8Array(hashBuffer));
        return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    }

    btnGen.onclick = async () => {
        // Mock Key Generation
        const array = new Uint8Array(32);
        crypto.getRandomValues(array);
        myPrivKey = Array.from(array).map(b => b.toString(16).padStart(2, '0')).join('');

        // Mock PubKey (just hash of priv key for demo uniqueness)
        const pubHash = await sha256(myPrivKey);
        myPubKey = "04" + pubHash; // Uncompressed prefix

        // Mock Address (Base58-ish of hash of pubkey)
        const addrHash = await sha256(myPubKey);
        myAddress = "1" + addrHash.substring(0, 30); // Bitcoin addresses start with 1

        infoWallet.innerHTML = `
            <div style="color:#ef4444">Priv: ${myPrivKey.substring(0, 20)}...</div>
            <div style="color:#3b82f6">Pub:  ${myPubKey.substring(0, 20)}...</div>
            <div style="color:#facc15">Addr: ${myAddress}</div>
        `;

        // Unlock next step
        txArea.style.opacity = '1';
        txArea.style.pointerEvents = 'auto';
    };

    btnSign.onclick = async () => {
        if (!myPrivKey) return;

        // Mock ECDSA Sign
        // Sig = Encrypt(Hash(Msg), PrivKey)
        const msg = "Send 50 BTC from " + myAddress + " to Bob";
        const msgHash = await sha256(msg);

        // Deterministic mock sig
        const sig = await sha256(myPrivKey + msgHash);

        sigOut.textContent = "SIG_ECDSA_" + sig;

        // Unlock next step
        mineArea.style.opacity = '1';
        mineArea.style.pointerEvents = 'auto';
    };

    let mining = false;
    btnMine.onclick = async () => {
        if (mining) return;
        mining = true;
        btnMine.textContent = "Mining... (Solving Puzzle)";
        btnMine.disabled = true;

        let nonce = 0;
        const targetPrefix = "00"; // PoW Target (Easier for demo)
        const blockData = "Block: Alice->Bob 50 BTC + Sig";

        // Loop
        async function mineLoop() {
            // Visualize steps
            nonce++;
            dispNonce.textContent = nonce;

            // Check Hash
            const input = blockData + nonce;
            const hash = await sha256(input);
            dispHash.textContent = hash.substring(0, 20) + "...";

            if (hash.startsWith(targetPrefix)) {
                // SUCCESS
                dispHash.textContent = hash;
                dispHash.style.color = "#facc15"; // Gold
                dispNonce.style.color = "#facc15";

                btnMine.innerHTML = "🏆 BLOCK MINED! (Reward: 6.25 BTC)";
                btnMine.style.borderColor = "#facc15";
                btnMine.style.color = "#facc15";
                mining = false;

                // Fire confetti? (Maybe later)
            } else {
                // Continue
                // Use setTimeout to allow UI to render
                // Speed up visualization: jump nonces or sleep less
                if (nonce % 10 === 0) await new Promise(r => setTimeout(r, 1));
                requestAnimationFrame(mineLoop);
            }
        }

        mineLoop();
    };
}

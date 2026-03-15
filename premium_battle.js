window.Views = window.Views || {};

window.Views.renderPremium = (path) => `
    <div style="padding-top: 2rem; max-width: 1000px; margin: 0 auto; min-height: calc(100vh - 70px);">
        <h1 class="font-heading text-center" style="font-size: 3.5rem;">Unlock the <span class="text-gradient">Elite Status</span></h1>
        <p class="text-center mb-4" style="color: var(--text-secondary); font-size: 1.2rem;">Stop guessing. Let algorithms math out your perfect existence.</p>
        
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin-top: 3rem;">
            <!-- Free Tier -->
            <div class="glass-panel" style="padding: 3rem;">
                <h3 class="font-heading" style="font-size: 1.5rem;">Basic Tier</h3>
                <div style="font-size: 3rem; font-weight: bold; margin: 15px 0;">$0<span style="font-size: 1rem; color: var(--text-secondary);">/forever</span></div>
                <hr style="border:none; border-bottom: 1px solid var(--border-color); margin: 20px 0;">
                <ul style="list-style: none; color: var(--text-secondary); line-height: 2;">
                    <li><i class="fa-solid fa-check text-accent" style="width:25px;"></i> Face Analysis Outlines</li>
                    <li><i class="fa-solid fa-check text-accent" style="width:25px;"></i> Glow Up Score 1-100</li>
                    <li><i class="fa-solid fa-check text-accent" style="width:25px;"></i> 30-Day Generic Plan</li>
                    <li><i class="fa-solid fa-xmark text-secondary" style="width:25px;"></i> No Simulation</li>
                    <li><i class="fa-solid fa-xmark text-secondary" style="width:25px;"></i> No Coach Chat Memory</li>
                </ul>
                <button class="btn btn-outline" style="width: 100%; margin-top: 30px; cursor: default;">Current Plan</button>
            </div>
            
            <!-- Pro Tier -->
            <div class="glass-panel animated-border" style="padding: 3rem; transform: scale(1.05); position: relative; border-color: var(--accent-cyan); box-shadow: var(--glow-cyan-intense);">
                <div style="position: absolute; top: -15px; left: 50%; transform: translateX(-50%); background: linear-gradient(90deg, var(--accent-cyan), var(--accent-purple)); padding: 5px 20px; border-radius: 20px; font-weight: bold; font-size: 0.9rem;">MOST POPULAR</div>
                <h3 class="font-heading" style="font-size: 1.5rem; color: #ffd700;">PRO TIER <i class="fa-solid fa-crown"></i></h3>
                <div style="font-size: 3rem; font-weight: bold; margin: 15px 0;">$19<span style="font-size: 1rem; color: var(--text-secondary);">/month</span></div>
                <hr style="border:none; border-bottom: 1px solid var(--border-color); margin: 20px 0;">
                <ul style="list-style: none; line-height: 2;">
                    <li><i class="fa-solid fa-check text-accent" style="width:25px;"></i> <strong>Advanced Golden Ratio Face AI</strong></li>
                    <li><i class="fa-solid fa-check text-accent" style="width:25px;"></i> <strong>Hyper-Realistic Future Simulation</strong></li>
                    <li><i class="fa-solid fa-check text-accent" style="width:25px;"></i> <strong>90-Day Elite Mentorship Plan</strong></li>
                    <li><i class="fa-solid fa-check text-accent" style="width:25px;"></i> <strong>Unlimited AI Coach Chat & Memory</strong></li>
                    <li><i class="fa-solid fa-check text-accent" style="width:25px;"></i> <strong>Body Recomp Macro Calculator</strong></li>
                </ul>
                <button class="btn btn-primary" style="width: 100%; margin-top: 30px; background: linear-gradient(135deg, #ffd700, #ff8c00); color: black;" onclick="window.AppState.login('premium@glowup.ai', 'demo');">Upgrade to PRO (Demo)</button>
            </div>
        </div>
    </div>
`;

window.Views.renderBattle = (path) => `
    <div style="padding-top: 2rem; max-width: 1000px; margin: 0 auto; min-height: calc(100vh - 70px);">
        <div style="text-align: center; margin-bottom: 3rem;">
            <h1 class="font-heading" style="font-size: 3rem;"><i class="fa-solid fa-fire" style="color: #ff3366;"></i> Glow Up Arena</h1>
            <p style="color: var(--text-secondary); font-size: 1.1rem;">Vote on the community's greatest transformations.</p>
        </div>
        
        <div class="grid-cards" style="grid-template-columns: 1fr 1fr;">
            <!-- Contender 1 -->
            <div class="battle-card" id="battle-1">
                <div class="vs-badge">VS</div>
                <div class="battle-img-wrap">
                    <div class="battle-img" data-label="BEFORE" style="background-image: url('https://placehold.co/200x350/222/555?text=Age+21'); clip-path: polygon(0 0, 100% 0, 85% 100%, 0% 100%); z-index: 2;"></div>
                    <div class="battle-img" data-label="AFTER" style="background-image: url('https://placehold.co/200x350/000/0ff?text=Age+23'); position: absolute; right: 0; width: 60%; height: 100%; z-index: 1;"></div>
                </div>
                <button class="btn btn-outline battle-vote-btn" style="border-color: #ff3366; color: #ff3366;" onclick="window.Views.voteBattle('battle-1', 1)"><i class="fa-solid fa-fire"></i> Rate Heat (+25)</button>
            </div>
            
            <!-- Contender 2 -->
            <div class="battle-card" id="battle-2">
                <div class="battle-img-wrap">
                    <div class="battle-img" data-label="BEFORE" style="background-image: url('https://placehold.co/200x350/333/666?text=Age+19'); clip-path: polygon(0 0, 100% 0, 85% 100%, 0% 100%); z-index: 2;"></div>
                    <div class="battle-img" data-label="AFTER" style="background-image: url('https://placehold.co/200x350/111/f0f?text=Age+21'); position: absolute; right: 0; width: 60%; height: 100%; z-index: 1;"></div>
                </div>
                <button class="btn btn-outline battle-vote-btn" style="border-color: #ff3366; color: #ff3366;" onclick="window.Views.voteBattle('battle-2', 2)"><i class="fa-solid fa-fire"></i> Rate Heat (+40)</button>
            </div>
        </div>
        
        <div class="glass-panel mt-4" style="padding: 2rem; border-color: var(--accent-gold); box-shadow: var(--glow-gold);">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
                <h3 class="font-heading"><i class="fa-solid fa-earth-americas text-accent"></i> Global Trending Top 10</h3>
                <div class="badge premium-badge">Algorithm Auto-Updates</div>
            </div>
            
            <div class="leaderboard-list">
                <!-- Top 1 -->
                <div style="display: flex; justify-content: space-between; align-items: center; padding: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); background: rgba(255,215,0,0.2); border-radius: 8px; border-left: 4px solid #ffd700;">
                    <div>
                        <span style="color: #ffd700; font-weight: bold; font-size: 1.4rem; width: 30px; display: inline-block;">1</span>
                        <span style="font-weight: bold; font-size: 1.2rem; margin-left:10px;">GodEmperor</span>
                        <i class="fa-solid fa-fire text-accent ml-2" title="Trending Up"></i>
                        <span class="badge" style="background: rgba(0,0,0,0.5); font-size: 0.7rem; margin-left: 10px;">Face Score: 99</span>
                    </div>
                    <div style="display: flex; gap: 15px; align-items: center;">
                        <span class="text-accent" style="font-weight: bold; font-size: 1.3rem;">99/100</span>
                        <button class="btn btn-outline" style="padding: 5px 10px; font-size: 0.8rem;" onclick="alert('PRO Needed to Challenge Global #1')">Challenge</button>
                    </div>
                </div>
                
                <!-- Top 2 -->
                <div style="display: flex; justify-content: space-between; align-items: center; padding: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); background: rgba(192,192,192,0.1); border-left: 4px solid silver;">
                    <div>
                        <span style="color: silver; font-weight: bold; font-size: 1.2rem; width: 30px; display: inline-block;">2</span>
                        <span style="font-weight: bold; font-size: 1.1rem; margin-left:10px;">AestheticVision</span>
                        <i class="fa-solid fa-arrow-trend-up text-success ml-2" title="Rising Fast"></i>
                    </div>
                    <div style="display: flex; gap: 15px; align-items: center;">
                        <span class="text-accent" style="font-size: 1.2rem;">96/100</span>
                    </div>
                </div>
                
                <!-- Top 3 -->
                <div style="display: flex; justify-content: space-between; align-items: center; padding: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); background: rgba(205,127,50,0.1); border-left: 4px solid #cd7f32;">
                    <div>
                        <span style="color: #cd7f32; font-weight: bold; font-size: 1.2rem; width: 30px; display: inline-block;">3</span>
                        <span style="font-weight: bold; font-size: 1.1rem; margin-left:10px;">ChiseledSteel</span>
                        <span class="badge" style="background: rgba(0,0,0,0.5); font-size: 0.7rem; margin-left: 10px;">Symmetry 98%</span>
                    </div>
                    <div style="display: flex; gap: 15px; align-items: center;">
                        <span class="text-accent" style="font-size: 1.2rem;">95/100</span>
                    </div>
                </div>

                <!-- Users 4-10 Loop Stubbed -->
                ${[4,5,6,7,8,9,10].map(rank => `
                <div style="display: flex; justify-content: space-between; align-items: center; padding: 12px 15px; border-bottom: 1px solid rgba(255,255,255,0.05);">
                    <div>
                        <span style="color: var(--text-secondary); width: 30px; display: inline-block;">${rank}</span>
                        <span style="margin-left:10px;">User_Alpha_${rand(100,999)}</span>
                        ${rank === 4 ? '<i class="fa-solid fa-arrow-right text-secondary ml-2"></i>' : ''}
                        ${rank === 8 ? '<i class="fa-solid fa-arrow-trend-down" style="color:#ff3366; margin-left:8px;"></i>' : ''}
                    </div>
                    <div style="display: flex; gap: 15px; align-items: center;">
                        <span style="color: var(--text-secondary);">${95 - rank}/100</span>
                    </div>
                </div>
                `).join('')}
                
                <!-- Floating User Rank -->
                <div style="display: flex; justify-content: space-between; align-items: center; padding: 20px 15px; border-top: 2px dashed var(--accent-cyan); background: rgba(0,240,255,0.05); margin-top: 10px; border-radius: 0 0 8px 8px;">
                    <div>
                        <span style="color: var(--accent-cyan); font-weight: bold; width: 40px; display: inline-block;">#1,402</span>
                        <span style="font-weight: bold; color:white;">${window.AppState.user ? window.AppState.user.name : 'You'} <span class="badge ml-2" style="background:var(--accent-purple);">Climbing!</span></span>
                    </div>
                    <div style="display: flex; gap: 15px; align-items: center;">
                        <span class="text-gradient" style="font-weight: bold; font-size: 1.2rem;">${window.AppState.user ? window.AppState.user.scores.overall : '--'}/100</span>
                        <button class="btn btn-primary" style="padding: 5px 10px; font-size: 0.8rem;" onclick="location.hash='#/dashboard/face'"><i class="fa-solid fa-camera"></i> Boost Trend</button>
                    </div>
                </div>
            </div>
        </div>
    </div>
`;

function rand(min, max) { return Math.floor(Math.random() * (max - min + 1) + min); }

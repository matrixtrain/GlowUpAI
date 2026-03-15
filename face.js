window.Views = window.Views || {};

window.Views.renderFaceAnalysis = (path) => {
    const isPro = window.AppState.user.role === 'PREMIUM';
    return window.Views.withDashboard(`
        <div style="max-width: 800px; margin: 0 auto;">
            <h1 class="font-heading mb-2">AI Face Scanner</h1>
            <p style="color: var(--text-secondary); margin-bottom: 2rem;">Upload a clear selfie facing forward to receive biometric feedback.</p>
            
            <div class="glass-panel text-center" id="upload-zone" style="padding: 4rem 2rem; border-style: dashed; border-width: 2px;">
                <i class="fa-solid fa-camera mb-3 text-accent" style="font-size: 4rem;"></i>
                <h3 class="mb-2">Drag & Drop or Upload Image</h3>
                <p class="mb-4" style="color: var(--text-secondary);">High quality, neutral lighting required.</p>
                <button class="btn btn-primary" id="btn-analyze-face"><i class="fa-solid fa-upload"></i> Initialize Scanner</button>
            </div>

            <div id="analysis-results" style="display: none; margin-top: 3rem;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
                    <h2 class="font-heading text-accent"><i class="fa-solid fa-microchip"></i> Scan Complete</h2>
                    <div style="font-size: 2rem; font-weight: bold; font-family: var(--font-heading); background: rgba(0,240,255,0.1); padding: 5px 15px; border-radius: 8px; border: 1px solid var(--accent-cyan); color: white;">
                        75<span style="font-size: 1rem; color: var(--text-secondary);">/100</span>
                    </div>
                </div>

                <div class="tabs">
                    <button class="tab-btn active" onclick="window.Views.switchTab('face-core', event)">Core Features</button>
                    <button class="tab-btn" onclick="window.Views.switchTab('face-skin', event)">Skin Profile</button>
                    ${isPro ? `<button class="tab-btn" style="color:#ffd700;" onclick="window.Views.switchTab('face-pro', event)"><i class="fa-solid fa-crown"></i> PRO Analytics</button>` : ''}
                </div>

                <div id="face-core" class="tab-content active">
                    <div class="grid-cards mb-4">
                        <div class="glass-panel" style="padding: 1.5rem; text-align: center;">
                            <div style="font-size: 0.9rem; color: var(--text-secondary);">Symmetry Ratio (30%)</div>
                            <div style="font-size: 2.5rem; font-weight: bold; margin: 10px 0; color: white;">${window.AppState.user.faceBreakdown?.symmetry || '--'}%</div>
                            <div class="progress-container"><div class="progress-bar" style="width: ${window.AppState.user.faceBreakdown?.symmetry || 0}%; background: var(--accent-cyan);"></div></div>
                        </div>
                        <div class="glass-panel" style="padding: 1.5rem; text-align: center;">
                            <div style="font-size: 0.9rem; color: var(--text-secondary);">Jawline Definition (20%)</div>
                            <div style="font-size: 2.5rem; font-weight: bold; margin: 10px 0; color: white;">${window.AppState.user.faceBreakdown?.jawline || '--'}/100</div>
                            <div class="progress-container"><div class="progress-bar" style="width: ${window.AppState.user.faceBreakdown?.jawline || 0}%; background: var(--accent-purple);"></div></div>
                        </div>
                        <div class="glass-panel" style="padding: 1.5rem; text-align: center;">
                            <div style="font-size: 0.9rem; color: var(--text-secondary);">Eye Canthal & Spacing (15%)</div>
                            <div style="font-size: 2.5rem; font-weight: bold; margin: 10px 0; color: white;">${window.AppState.user.faceBreakdown?.eyes || '--'}/100</div>
                            <div class="progress-container"><div class="progress-bar" style="width: ${window.AppState.user.faceBreakdown?.eyes || 0}%; background: var(--accent-success);"></div></div>
                        </div>
                        <div class="glass-panel" style="padding: 1.5rem; text-align: center;">
                            <div style="font-size: 0.9rem; color: var(--text-secondary);">Lips & Philtrum (10%)</div>
                            <div style="font-size: 2.5rem; font-weight: bold; margin: 10px 0; color: white;">${window.AppState.user.faceBreakdown?.lips || '--'}/100</div>
                            <div class="progress-container"><div class="progress-bar" style="width: ${window.AppState.user.faceBreakdown?.lips || 0}%; background: #ff107a;"></div></div>
                        </div>
                    </div>
                    
                    <div class="glass-panel" style="background: rgba(255,16,122,0.1); border-left: 4px solid var(--accent-pink); padding: 1.5rem;">
                        <h4 style="color: var(--accent-pink);"><i class="fa-solid fa-clock"></i> Scanner Cooldown Active</h4>
                        <p style="font-size: 0.9rem; margin-top: 5px;">You have scanned recently. Repeated scans within 24h will artificially decay your score by 15% to prevent gaming the Leaderboard. Come back tomorrow for an accurate assessment.</p>
                    </div>
                </div>

                <div id="face-skin" class="tab-content">
                    <div class="grid-cards mb-4">
                        <div class="glass-panel" style="padding: 1.5rem;">
                            <h4>Skin Quality (15%)</h4>
                            <div class="progress-container mt-4"><div class="progress-bar" style="width: ${window.AppState.user.faceBreakdown?.skin || 0}%; background: white;"></div></div>
                            <div style="text-align: right; font-size: 0.8rem; margin-top: 5px;">${window.AppState.user.faceBreakdown?.skin || '--'}/100</div>
                        </div>
                        <div class="glass-panel" style="padding: 1.5rem;">
                            <h4>Hydration Flow</h4>
                            <div class="progress-container mt-4"><div class="progress-bar" style="width: 60%; background: #0077ff;"></div></div>
                            <div style="text-align: right; font-size: 0.8rem; margin-top: 5px;">60/100 - Drink more water</div>
                        </div>
                    </div>
                </div>

                <div id="face-pro" class="tab-content ${isPro ? '' : 'hidden'}">
                    <div class="glass-panel" style="padding: 2rem; border-color: rgba(255,215,0,0.5); box-shadow: var(--glow-gold);">
                        <h3 class="font-heading mb-3" style="color: #ffd700;"><i class="fa-solid fa-chess-queen"></i> Elite Potential Map</h3>
                        <p style="margin-bottom: 1rem; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 10px;"><strong style="color: var(--accent-cyan); display:inline-block; width: 220px;">Golden Ratio (10%):</strong> ${window.AppState.user.faceBreakdown?.goldenRatio || '--'}/100 (Top 5%)</p>
                        <p style="margin-bottom: 1rem; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 10px;"><strong style="color: var(--accent-cyan); display:inline-block; width: 220px;">Facial Thirds:</strong> 33% / 34% / 33% (Ideal)</p>
                        <p style="margin-bottom: 1rem; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 10px;"><strong style="color: var(--accent-cyan); display:inline-block; width: 220px;">Attractiveness Projection:</strong> 8.9/10 with recommended looksmaxing routine.</p>
                        <div style="background: rgba(255,215,0,0.1); padding: 15px; border-radius: 8px; margin-top: 20px;">
                            <strong style="color: #ffd700;">LooksMax Recommendation:</strong> Focus on masseter muscle hypertrophy (mewing/chewing) to increase lower third width by 8%. Consult the 90-Day Plan for specific chewing routines.
                        </div>
                    </div>
                </div>

                ${!isPro ? `
                    <div class="glass-panel" style="padding: 2rem; text-align: center; margin-top: 2rem; border-color: rgba(255,215,0,0.3);">
                        <i class="fa-solid fa-lock mb-2" style="font-size: 2rem; color: #ffd700;"></i>
                        <h3 style="color: #ffd700;">Advanced Potential Analysis Locked</h3>
                        <p style="margin: 10px 0 20px; color: var(--text-secondary);">Golden ratio mapping & attractiveness prediction require PRO.</p>
                        <a href="#/premium" class="btn btn-gold">Unlock PRO</a>
                    </div>
                ` : ''}
            </div>
        </div>
    `, path);
};

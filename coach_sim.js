window.Views = window.Views || {};

window.Views.renderCoach = (path) => {
    const isPro = window.AppState.user.role === 'PREMIUM';
    return window.Views.withDashboard(`
        <div style="display: flex; flex-direction: column; height: calc(100vh - 150px);">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
                <div>
                    <h1 class="font-heading">AI Glow Up Coach</h1>
                    <p style="color: var(--text-secondary);">Your personal intelligence.</p>
                </div>
                ${isPro ? '<span class="premium-badge"><i class="fa-solid fa-crown"></i> Elite Mentor</span>' : '<span style="color: var(--text-secondary); font-size: 0.8rem;">Basic AI (Upgrade for Memory)</span>'}
            </div>
            
            <div class="glass-panel chat-window">
                <div class="chat-messages" id="chat-history">
                    <div style="display: flex; gap: 1rem;">
                        <div style="width: 40px; height: 40px; border-radius: 50%; background: var(--accent-cyan); display: flex; align-items: center; justify-content: center; flex-shrink: 0; box-shadow: var(--glow-cyan);">
                            <i class="fa-solid fa-robot" style="color: #000;"></i>
                        </div>
                        <div class="msg-bubble msg-ai">
                            Hello ${window.AppState.user.name}. I've analyzed your biometric stats for the day. Based on your Face Score (${window.AppState.user.scores.face}), I suggest 10 minutes of facial massages tonight to reduce cortisol-induced bloating. How are you feeling about your progress?
                        </div>
                    </div>
                </div>
                
                <div class="chat-input-area">
                    <input type="text" class="form-control" placeholder="Ask your AI coach anything... (e.g. 'How do I lose face fat?')" style="margin-bottom:0;" id="chat-input" ${!isPro ? 'disabled' : ''} onkeypress="if(event.key === 'Enter') window.Views.sendCoachMessage()">
                    
                    <button class="btn btn-primary" onclick="window.Views.sendCoachMessage()" ${!isPro ? 'disabled' : ''} style="padding: 0 20px;"><i class="fa-solid fa-paper-plane"></i></button>
                </div>
                ${!isPro ? '<div style="text-align: center; padding: 10px; font-size: 0.8rem; background: rgba(255,215,0,0.1); color: #ffd700; border-top: 1px solid rgba(255,215,0,0.3);">Active Conversation requires Premium. <a href="#/premium" style="color: white; text-decoration: underline;">Upgrade</a></div>' : ''}
            </div>
        </div>
    `, path);
};

window.Views.renderSimulation = (path) => {
    const isPro = window.AppState.user.role === 'PREMIUM';
    return window.Views.withDashboard(`
        <div style="max-width: 900px; margin: 0 auto; text-align: center;">
            <i class="fa-solid fa-wand-magic-sparkles text-accent mb-2" style="font-size: 3rem; text-shadow: var(--glow-cyan-intense);"></i>
            <h1 class="font-heading mb-2">Hyper-Realistic Future Simulation</h1>
            <p style="color: var(--text-secondary); margin-bottom: 3rem;">Behold your genetic limit. Powered by Stable Diffusion NextGen.</p>
            
            ${!isPro ? `
                <div class="glass-panel animated-border" style="padding: 4rem 2rem;">
                    <i class="fa-solid fa-lock mb-3" style="font-size: 4rem; color: #ffd700; text-shadow: var(--glow-gold);"></i>
                    <h2 style="color: #ffd700;" class="mb-2">PRO Feature</h2>
                    <p class="mb-4">Witness a hyper-realistic image of yourself after 90 days of perfect optimization.<br>Skin clearing, masseter development, bf% drop simulated perfectly.</p>
                    <a href="#/premium" class="btn btn-gold">Unlock Simulation</a>
                </div>
            ` : `
                <div class="slider-container" id="before-after-slider">
                    <!-- Base image (After) -->
                    <div class="slider-img slider-after" style="background: url('https://placehold.co/900x500/000/00f0ff?text=AI+Generated+Alpha') center/cover;">
                        <div class="premium-badge-lg premium-badge" style="position: absolute; bottom: 20px; right: 20px; z-index: 10;">GLOW UP SIMULATED</div>
                    </div>
                    
                    <!-- Overlay image (Before) -->
                    <div class="slider-img slider-before" id="slider-before-img" style="background: url('https://placehold.co/900x500/222/555?text=Uploaded+Current+Image') center/cover;">
                        <div class="badge" style="position: absolute; bottom: 20px; left: 20px; z-index: 10; background: rgba(0,0,0,0.7); box-shadow: none;">CURRENT DAY</div>
                    </div>
                    
                    <!-- Control Handle -->
                    <input type="range" min="0" max="100" value="50" class="slider-control" id="slider-input" oninput="window.Views.updateSimulationSlider(this.value)">
                    <div class="slider-line" id="slider-line"></div>
                    <div class="slider-btn" id="slider-btn"><i class="fa-solid fa-arrows-left-right"></i></div>
                </div>
                
                <button class="btn btn-outline mt-4" style="font-size: 1.2rem;" onclick="alert('Image saved to clipboard.')"><i class="fa-solid fa-share-nodes"></i> Share Transformation</button>
            `}
        </div>
    `, path);
};

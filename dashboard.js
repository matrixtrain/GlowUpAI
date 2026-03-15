window.Views = window.Views || {};

window.Views.renderDashboard = (path) => {
    const user = window.AppState.user;
    const isPro = user.role === 'PREMIUM';
    
    return window.Views.withDashboard(`
        <div style="display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 2rem; border-bottom: 1px solid var(--border-color); padding-bottom: 1rem;">
            <div>
                <h1 class="font-heading" style="font-size: 2.5rem;">Welcome, <span class="text-gradient">${user.name}</span></h1>
                <p style="color: var(--text-secondary); font-size: 1.1rem;">Your AI evolution tracking is active.</p>
            </div>
            ${isPro ? '<span class="premium-badge premium-badge-lg">Elite Member</span>' : '<span class="glass-panel" style="padding: 5px 12px; font-size: 0.9rem;">Free Tier</span>'}
        </div>
        
        <h3 class="font-heading mb-3">Overall Glow Up Score</h3>
        <div class="grid-cards mb-4" style="grid-template-columns: 1fr 2fr 1fr;">
            <div class="glass-panel score-card animated-border">
                <i class="fa-solid fa-bolt text-accent mb-2" style="font-size: 2.5rem; text-shadow: var(--glow-cyan);"></i>
                <div class="score-value text-gradient" id="dash-overall-score">--</div>
                <div style="color: var(--text-secondary); text-transform: uppercase; letter-spacing: 2px; font-size: 0.8rem;">Global Rating</div>
            </div>
            
            <div class="glass-panel" style="padding: 1.5rem; display: flex; flex-direction: column; justify-content: center;">
                <h4 class="mb-2">Algorithmic Breakdown</h4>
                <!-- Dynamic bars -->
                <div style="margin-bottom: 10px;">
                    <div style="display: flex; justify-content: space-between; font-size: 0.9rem; margin-bottom: 5px;">
                        <span>Face Analytics (40%)</span> <span class="text-accent" id="dash-face-score">${user.scores.face}</span>
                    </div>
                    <div class="progress-container">
                        <div class="progress-bar" id="bar-face" style="width: 0%; background: var(--accent-cyan);"></div>
                    </div>
                </div>
                <div style="margin-bottom: 10px;">
                    <div style="display: flex; justify-content: space-between; font-size: 0.9rem; margin-bottom: 5px;">
                        <span>Biometrics (20%)</span> <span style="color: #ff107a;" id="dash-body-score">${user.scores.body}</span>
                    </div>
                    <div class="progress-container">
                        <div class="progress-bar" id="bar-body" style="width: 0%; background: #ff107a;"></div>
                    </div>
                </div>
                <div style="margin-bottom: 10px;">
                    <div style="display: flex; justify-content: space-between; font-size: 0.9rem; margin-bottom: 5px;">
                        <span>Skin & Style (20%)</span> <span id="dash-skin-score">${(user.scores.skin + user.scores.style)/2}</span>
                    </div>
                    <div class="progress-container">
                        <div class="progress-bar" id="bar-skin" style="width: 0%; background: #ffffff;"></div>
                    </div>
                </div>
                <div>
                    <div style="display: flex; justify-content: space-between; font-size: 0.9rem; margin-bottom: 5px;">
                        <span>Confidence & Tasks (20%)</span> <span style="color: var(--accent-purple);" id="dash-style-score">${user.scores.confidence}</span>
                    </div>
                    <div class="progress-container">
                        <div class="progress-bar" id="bar-style" style="width: 0%; background: var(--accent-purple);"></div>
                    </div>
                </div>
            </div>
            
            <div class="glass-panel" style="padding: 1.5rem; text-align: center; display: flex; flex-direction: column; justify-content: center; border-color: var(--accent-gold);">
                <i class="fa-solid fa-fire" style="font-size: 2rem; color: #ff3366; margin-bottom: 10px;"></i>
                <div style="font-size: 2rem; font-weight: bold; font-family: var(--font-heading);">${user.gamification.streak} Day</div>
                <div style="color: var(--text-secondary); font-size: 0.9rem; margin-bottom: 15px;">Active Streak</div>
                <hr style="border-color: rgba(255,255,255,0.1); margin-bottom: 15px;">
                <div style="display: flex; justify-content: center; gap: 10px; flex-wrap: wrap;">
                    ${user.gamification.badges.includes('first_login') ? '<span title="First Login" style="font-size: 1.5rem;">🌟</span>' : ''}
                    ${user.gamification.badges.includes('elite_90') ? '<span title="Top 1% Elite" style="font-size: 1.5rem;">👑</span>' : ''}
                    ${user.gamification.badges.includes('face_god') ? '<span title="Face Analytics > 90" style="font-size: 1.5rem;">🗿</span>' : ''}
                </div>
            </div>
        </div>
        
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem;">
            <div class="glass-panel" style="padding: 2rem;">
                <h3 class="font-heading mb-3"><i class="fa-solid fa-list-check text-accent"></i> Daily Micro-Tasks</h3>
                
                <div class="task-checkbox ${user.tasks.water ? 'completed' : ''}" onclick="window.Views.toggleTask(this, 'water')">
                    <input type="checkbox" class="c-checkbox" ${user.tasks.water ? 'checked' : ''} onclick="event.stopPropagation()">
                    <span>Drink 3L of water</span>
                </div>
                
                <div class="task-checkbox ${user.tasks.skincare ? 'completed' : ''}" onclick="window.Views.toggleTask(this, 'skincare')">
                    <input type="checkbox" class="c-checkbox" ${user.tasks.skincare ? 'checked' : ''} onclick="event.stopPropagation()">
                    <span>Skincare routine (Morning)</span>
                </div>
                
                <div class="task-checkbox ${user.tasks.workout ? 'completed' : ''}" onclick="window.Views.toggleTask(this, 'workout')">
                    <input type="checkbox" class="c-checkbox" ${user.tasks.workout ? 'checked' : ''} onclick="event.stopPropagation()">
                    <span>Core workout (15 mins)</span>
                </div>

                ${isPro ? `
                <div class="task-checkbox ${user.tasks.sunlight ? 'completed' : ''}" onclick="window.Views.toggleTask(this, 'sunlight')" style="border: 1px dashed rgba(255,215,0,0.5);">
                    <input type="checkbox" class="c-checkbox" ${user.tasks.sunlight ? 'checked' : ''} onclick="event.stopPropagation()">
                    <span style="color:#ffd700;">PRO: 15m Morning Sunlight</span>
                </div>
                ` : ''}

                <a href="#/dashboard/plan" class="btn btn-outline mt-4" style="width: 100%;">View Full Plan</a>
            </div>
            
            <div class="glass-panel" style="padding: 2rem; background: linear-gradient(135deg, rgba(176,38,255,0.1), rgba(0,240,255,0.1)); position: relative; overflow: hidden;">
                <i class="fa-solid fa-robot text-gradient" style="position: absolute; right: -20px; bottom: -20px; font-size: 10rem; opacity: 0.2;"></i>
                <h3 class="font-heading mb-2">Message from AI Coach</h3>
                <p style="color: var(--text-secondary); line-height: 1.6; position: relative; z-index: 1;">
                    "Hey ${user.name}! Your skin score improved by 2 points this week. Keep up the hydration. I recommend updating your Face Analysis today to track any jawline improvements."
                </p>
                <a href="#/dashboard/coach" class="btn btn-primary mt-4" style="position: relative; z-index: 1;">Chat with Coach</a>
            </div>
        </div>
    `, path);
};

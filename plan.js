window.Views = window.Views || {};

window.Views.renderSkinAnalysis = (path) => {
    const isPro = window.AppState.user.role === 'PREMIUM';
    return window.Views.withDashboard(`
    <div style="max-width: 800px; margin: 0 auto;">
        <h1 class="font-heading mb-2">Dermatology & Hair AI</h1>
        <p style="color: var(--text-secondary); margin-bottom: 2rem;">Acne detection, hydration mapping, and precise topical protocols.</p>
        
        <div class="glass-panel text-center mb-4" style="padding: 3rem;">
            <i class="fa-solid fa-flask mb-3 text-accent" style="font-size: 3rem;"></i>
            <h3>Module Active in Background Routine</h3>
            <p style="color: var(--text-secondary); margin-top: 10px;">Your Face Scan data is actively pipelined into the dermatology engine. Current protocol recommendations based on last scan:</p>
            
            <div style="text-align: left; background: rgba(0,0,0,0.4); padding: 1.5rem; border-radius: 8px; margin-top: 20px; border-left: 4px solid var(--accent-cyan);">
                <h4 style="margin-bottom: 10px; color: var(--accent-cyan);">Standard Protocol Active</h4>
                <p style="margin-bottom: 5px;"><strong>Morning:</strong> Salicylic Acid 2% Cleanser -> Vitamin C Serum -> SPF 50 Mineral</p>
                <p><strong>Evening:</strong> Oil Cleanser -> Gentle Gel Wash -> Tretinoin 0.05% -> Heavy Ceramide Moisturizer</p>
            </div>
            
            ${isPro ? `
            <div style="text-align: left; background: rgba(255,215,0,0.1); padding: 1.5rem; border-radius: 8px; margin-top: 10px; border-left: 4px solid #ffd700;">
                <h4 style="margin-bottom: 10px; color: #ffd700;"><i class="fa-solid fa-crown"></i> PRO: Advanced Supplementation</h4>
                <p style="margin-bottom: 5px;">Astaxanthin (12mg) for internal UV defense.</p>
                <p>Marine Collagen Peptides (10g) for skin elasticity recovery.</p>
            </div>
            ` : ''}
        </div>
    </div>
    `, path);
};

window.Views.renderPlan = (path) => {
    const isPro = window.AppState.user.role === 'PREMIUM';
    return window.Views.withDashboard(`
        <div style="max-width: 800px; margin: 0 auto;">
            <div style="display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 2rem;">
                <div>
                    <h1 class="font-heading">${isPro ? 'Elite 90-Day Blueprint' : 'Standard 30-Day Plan'}</h1>
                    <p style="color: var(--text-secondary);">Your daily actions are actively quantified.</p>
                </div>
                <div style="font-size: 2rem; font-weight: bold; font-family: var(--font-heading); color: var(--accent-cyan);">
                    Day 12
                </div>
            </div>
            
            <div class="glass-panel" style="padding: 2rem; position: relative; overflow: hidden;">
                <h3 class="font-heading mb-4 text-gradient">System Overview</h3>
                <div class="progress-container mb-2" style="height: 12px; border-radius: 6px;">
                    <div class="progress-bar" style="width: 40%; background: linear-gradient(90deg, var(--accent-cyan), var(--accent-purple));"></div>
                </div>
                <div style="display: flex; justify-content: space-between; color: var(--text-secondary); font-size: 0.8rem; margin-bottom: 2rem;">
                    <span>Start Frame</span>
                    <span>40% Complete</span>
                    <span>Evolution Frame</span>
                </div>
            
                <h3 class="mb-3">Today's Protocol Matrix</h3>
                
                <div style="background: rgba(0,0,0,0.3); padding: 1.5rem; border-radius: 8px; margin-bottom: 1rem; border-left: 4px solid var(--accent-cyan); transition: var(--transition-fast);" class="hover-highlight">
                    <h4 style="display: flex; justify-content: space-between;">
                        <span><i class="fa-regular fa-face-smile text-accent"></i> Mewing/Posture Routine</span>
                        <span style="color: var(--text-secondary); font-size: 0.9rem;">20 mins</span>
                    </h4>
                    <p style="color: var(--text-secondary); margin-top: 5px; font-size: 0.9rem;">Maintain correct tongue posture throughout the day. Hard chew session for 20 mins.</p>
                </div>
                
                <div style="background: rgba(0,0,0,0.3); padding: 1.5rem; border-radius: 8px; margin-bottom: 1rem; border-left: 4px solid #ff107a; transition: var(--transition-fast);" class="hover-highlight">
                    <h4 style="display: flex; justify-content: space-between;">
                        <span><i class="fa-solid fa-dumbbell" style="color: #ff107a;"></i> Hypertrophy - Pull Day</span>
                        <span style="color: var(--text-secondary); font-size: 0.9rem;">60 mins</span>
                    </h4>
                    <p style="color: var(--text-secondary); margin-top: 5px; font-size: 0.9rem;">Focus on lats to build VTaper structure.</p>
                </div>
                
                <div style="background: rgba(0,0,0,0.3); padding: 1.5rem; border-radius: 8px; margin-bottom: 1rem; border-left: 4px solid #ffffff; transition: var(--transition-fast);" class="hover-highlight">
                    <h4 style="display: flex; justify-content: space-between;">
                        <span><i class="fa-solid fa-droplet" style="color: white;"></i> Skincare Regimen</span>
                        <span style="color: var(--text-secondary); font-size: 0.9rem;">5 mins</span>
                    </h4>
                    <p style="color: var(--text-secondary); margin-top: 5px; font-size: 0.9rem;">Tretinoin application tonight. Apply moisturizer immediately after.</p>
                </div>
                
                ${!isPro ? `
                    <div style="background: rgba(255, 215, 0, 0.05); padding: 1.5rem; border-radius: 8px; border: 1px dashed rgba(255,215,0,0.5); text-align: center; margin-top: 2rem;">
                        <i class="fa-solid fa-lock" style="color: #ffd700; font-size: 1.5rem; margin-bottom: 10px;"></i>
                        <h4 style="color: #ffd700;">Neurological & Hormone Optimization Task Locked</h4>
                        <p style="font-size: 0.8rem; color: var(--text-secondary); margin: 5px 0 10px;">Unlock PRO to access the 90-Day protocol containing cortisol control and sleep hygiene.</p>
                        <a href="#/premium" class="btn btn-gold" style="padding: 5px 15px; font-size: 0.8rem;">Unlock Elite Module</a>
                    </div>
                ` : `
                    <div style="background: rgba(255, 215, 0, 0.1); padding: 1.5rem; border-radius: 8px; margin-bottom: 1rem; border-left: 4px solid #ffd700; box-shadow: var(--glow-gold);">
                        <h4 style="display: flex; justify-content: space-between; color: #ffd700;">
                            <span><i class="fa-solid fa-crown"></i> Elite Module: Cortisol Flow</span>
                            <span style="color: var(--text-secondary); font-size: 0.9rem;">15 mins</span>
                        </h4>
                        <p style="color: var(--text-secondary); margin-top: 5px; font-size: 0.9rem;">15 minutes direct sunlight exposure at noon. No blue light after 9PM to maximize deep sleep HGH release.</p>
                    </div>
                `}
            </div>
        </div>
    `, path);
};

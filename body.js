window.Views = window.Views || {};

window.Views.renderBodyAnalysis = (path) => {
    const isPro = window.AppState.user.role === 'PREMIUM';
    return window.Views.withDashboard(`
    <div style="max-width: 800px; margin: 0 auto;">
        <h1 class="font-heading mb-2">Body & Fitness Engine</h1>
        <p style="color: var(--text-secondary); margin-bottom: 2rem;">Input metrics to generate your optimal physique blueprint and calculate exact BMI.</p>
        
        <div class="glass-panel" style="padding: 2.5rem; border-color: var(--accent-pink);">
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem;">
                <div class="form-group mb-0">
                    <label>Height (cm)</label>
                    <input type="number" id="body-height" class="form-control" value="180">
                </div>
                <div class="form-group mb-0">
                    <label>Weight (kg)</label>
                    <input type="number" id="body-weight" class="form-control" value="75">
                </div>
                <div class="form-group mb-0">
                    <label>Age</label>
                    <input type="number" class="form-control" value="22">
                </div>
                <div class="form-group mb-0">
                    <label>Physique Goal</label>
                    <select class="form-control">
                        <option>Aesthetic/Lean (V-Taper)</option>
                        <option>Mass Monster</option>
                        <option>Athletic Performance</option>
                    </select>
                </div>
            </div>
            <button class="btn btn-primary mt-4" style="width: 100%; background: linear-gradient(135deg, #ff107a, #b026ff);" id="btn-calc-body">Generate Physique Blueprint</button>
        </div>

        <div id="body-results" style="display: none; margin-top: 2rem;" class="page-transition">
            <h3 class="font-heading mb-3">Biometric Analysis</h3>
            <div class="grid-cards mb-4">
                <div class="glass-panel text-center" style="padding: 2rem;">
                    <div style="color: var(--text-secondary); font-size: 0.9rem;">Calculated BMI</div>
                    <div id="res-bmi" style="font-size: 3rem; font-family: var(--font-heading); font-weight: 800; color: white; margin: 10px 0;">--</div>
                    <div id="res-bmi-label" class="badge">--</div>
                </div>
                <div class="glass-panel text-center" style="padding: 2rem;">
                    <div style="color: var(--text-secondary); font-size: 0.9rem;">Est. Body Fat %</div>
                    <div style="font-size: 3rem; font-family: var(--font-heading); font-weight: 800; margin: 10px 0; color: var(--accent-cyan);">14%</div>
                    <div class="badge" style="background: rgba(0,240,255,0.2); color: var(--accent-cyan);">Athletic</div>
                </div>
            </div>
            
            <div class="glass-panel" style="padding: 2rem;">
                <h4 class="mb-3 text-gradient">Training Recommendations</h4>
                <ul style="list-style: none; color: var(--text-secondary); line-height: 1.8;">
                    <li><i class="fa-solid fa-angle-right text-accent mr-2"></i> Focus on lateral deltoids to enhance shoulder-to-waist ratio.</li>
                    <li><i class="fa-solid fa-angle-right text-accent mr-2"></i> Caloric surplus of +300kcals daily for lean bulk phase.</li>
                    ${isPro ? `
                    <li><i class="fa-solid fa-crown text-gold mr-2" style="color:#ffd700;"></i> <strong>PRO:</strong> Periodized 4-day Upper/Lower split injected into your Plan page.</li>
                    <li><i class="fa-solid fa-crown text-gold mr-2" style="color:#ffd700;"></i> <strong>PRO:</strong> Macro split: 160g P / 350g C / 70g F.</li>
                    ` : `
                    <li style="margin-top: 15px; padding-top: 15px; border-top: 1px dashed var(--border-color);">
                        <i class="fa-solid fa-lock" style="color:#ffd700;"></i> Upgrade to PRO for exact macronutrient numbers and periodized lifting splits.
                    </li>
                    `}
                </ul>
            </div>
        </div>
    </div>
    `, path);
};

window.Views.renderFashionAI = (path) => window.Views.withDashboard(`
    <div style="max-width: 800px; margin: 0 auto;">
        <h1 class="font-heading mb-2">Fashion & Aesthetic AI</h1>
        <p style="color: var(--text-secondary); margin-bottom: 2rem;">Color palette generation and outfit crafting based on your pheno-type.</p>
        
        <div class="glass-panel mb-4" style="padding: 2rem; display: flex; gap: 2rem; align-items: center; background: linear-gradient(135deg, rgba(176,38,255,0.1), transparent);">
            <div style="flex:1;">
                <h3 class="font-heading mb-2 text-gradient">Color Analysis</h3>
                <p style="color: var(--text-secondary); font-size: 0.9rem; margin-bottom: 1rem;">Based on your recent face scan, your undertone is <strong>Cool Winter</strong>.</p>
                <div style="display: flex; gap: 10px;">
                    <div style="width: 40px; height: 40px; border-radius: 50%; background: #000033; border: 2px solid white; box-shadow: 0 4px 10px rgba(0,0,0,0.5);"></div>
                    <div style="width: 40px; height: 40px; border-radius: 50%; background: #4a0000; border: 2px solid white; box-shadow: 0 4px 10px rgba(0,0,0,0.5);"></div>
                    <div style="width: 40px; height: 40px; border-radius: 50%; background: #e6e6e6; border: 2px solid white; box-shadow: 0 4px 10px rgba(0,0,0,0.5);"></div>
                    <div style="width: 40px; height: 40px; border-radius: 50%; background: #004d40; border: 2px solid white; box-shadow: 0 4px 10px rgba(0,0,0,0.5);"></div>
                </div>
            </div>
            <i class="fa-solid fa-droplet text-accent glow" style="font-size: 4rem; opacity: 0.8;"></i>
        </div>

        <h3 class="font-heading mb-3">Recommended Archetypes</h3>
        <div class="grid-cards">
            <div class="glass-panel" style="padding: 0; overflow: hidden;">
                <div style="height: 180px; background: url('https://placehold.co/400x200/222/555?text=Old+Money') center/cover;"></div>
                <div style="padding: 1.5rem;">
                    <h4>Old Money / Classic</h4>
                    <p style="color: var(--text-secondary); font-size: 0.8rem; margin: 10px 0;">Timeless. Elevates perceived status. High trust.</p>
                    <button class="btn btn-primary" style="width: 100%; padding: 8px;">Apply Aesthetics</button>
                </div>
            </div>
            <div class="glass-panel" style="padding: 0; overflow: hidden; border-color: var(--accent-cyan);">
                <div style="height: 180px; background: url('https://placehold.co/400x200/000/0ff?text=Cyber/Tech') center/cover;"></div>
                <div style="padding: 1.5rem;">
                    <h4 class="text-accent">Cyber/Techwear</h4>
                    <p style="color: var(--text-secondary); font-size: 0.8rem; margin: 10px 0;">Utilitarian. High contrast. Best for angular faces.</p>
                    <button class="btn btn-outline" style="width: 100%; padding: 8px;">Active Strategy</button>
                </div>
            </div>
        </div>
    </div>
`, path);

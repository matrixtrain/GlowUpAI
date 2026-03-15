window.Views = window.Views || {};

// Shared Utility Logic
window.Views.switchTab = (tabId, evt) => {
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    
    document.getElementById(tabId).classList.add('active');
    if(evt) evt.currentTarget.classList.add('active');
};

window.Views.toggleTask = (element, taskId) => {
    if(!window.AppState.user) return;
    
    // Toggle state
    window.AppState.user.tasks[taskId] = !window.AppState.user.tasks[taskId];
    const isCompleted = window.AppState.user.tasks[taskId];
    
    // Update UI
    if(isCompleted) {
        element.classList.add('completed');
        element.querySelector('input').checked = true;
    } else {
        element.classList.remove('completed');
        element.querySelector('input').checked = false;
    }
};

window.Views.sendCoachMessage = () => {
    const input = document.getElementById('chat-input');
    const msg = input.value.trim();
    if(!msg) return;
    
    const history = document.getElementById('chat-history');
    
    // Append User Msg
    const userDiv = document.createElement('div');
    userDiv.style.display = 'flex';
    userDiv.style.gap = '1rem';
    userDiv.style.justifyContent = 'flex-end';
    userDiv.innerHTML = `
        <div class="msg-bubble msg-user">${msg}</div>
        <div style="width: 40px; height: 40px; border-radius: 50%; background: var(--bg-dark); display: flex; align-items: center; justify-content: center; flex-shrink: 0; border: 1px solid var(--border-color);">
            <i class="fa-solid fa-user"></i>
        </div>
    `;
    history.appendChild(userDiv);
    input.value = '';
    
    // Scroll to bottom
    history.scrollTop = history.scrollHeight;

    // Mock AI Response Delay
    setTimeout(() => {
        const aiDiv = document.createElement('div');
        aiDiv.style.display = 'flex';
        aiDiv.style.gap = '1rem';
        
        // Contextual mock response
        let aiText = "I'm analyzing your request. Given your current Glow Up Score, focusing on high-protein nutrition and 8 hours of sleep will give you the highest ROI this week.";
        if(msg.toLowerCase().includes('fat')) aiText = "To reduce body fat, we need to adjust your macros. I've updated your Body Analysis module with a 300kcal deficit plan.";
        if(msg.toLowerCase().includes('skin') || msg.toLowerCase().includes('acne')) aiText = "For clear skin, ensure you are washing your pillowcases twice a week and stick to the regimen I outlined in the Skin Analysis tab.";
        
        aiDiv.innerHTML = `
            <div style="width: 40px; height: 40px; border-radius: 50%; background: var(--accent-cyan); display: flex; align-items: center; justify-content: center; flex-shrink: 0; box-shadow: var(--glow-cyan);">
                <i class="fa-solid fa-robot" style="color:#000;"></i>
            </div>
            <div class="msg-bubble msg-ai">${aiText}</div>
        `;
        history.appendChild(aiDiv);
        history.scrollTop = history.scrollHeight;
    }, 1000);
};

window.Views.updateSimulationSlider = (val) => {
    const beforeImg = document.getElementById('slider-before-img');
    const line = document.getElementById('slider-line');
    const btn = document.getElementById('slider-btn');
    
    beforeImg.style.clipPath = `polygon(0 0, ${val}% 0, ${val}% 100%, 0 100%)`;
    line.style.left = `${val}%`;
    btn.style.left = `${val}%`;
};

window.Views.voteBattle = (cardId, contenderNum) => {
    const card = document.getElementById(cardId);
    if(card.classList.contains('voted')) return; // Already voted
    
    card.classList.add('voted');
    const btn = card.querySelector('.battle-vote-btn');
    btn.innerHTML = '<i class="fa-solid fa-check"></i> Voted';
    
    // Mock updating points
    const pts = contenderNum === 1 ? 25 : 40;
    setTimeout(() => {
        btn.innerHTML = `<i class="fa-solid fa-fire"></i> Rate Heat (+${pts + 1})`;
    }, 500);
};

// Route-Specific Initializations
window.Views.initInteractions = (path) => {
    
    // Auth logic
    if (path === '/login') {
        const form = document.getElementById('login-form');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                const email = document.getElementById('email').value;
                const password = document.getElementById('password').value;
                window.AppState.login(email, password);
            });
        }
    }
    
    // Global Logout hook
    const logoutBtn = document.getElementById('btn-logout');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            window.AppState.logout();
        });
    }

    // Add glowing active effect to Sidebar
    const links = document.querySelectorAll('.sidebar-link.active');
    links.forEach(link => {
        link.style.textShadow = 'var(--glow-cyan)';
        const icon = link.querySelector('i');
        if (icon) {
            icon.style.textShadow = 'var(--glow-cyan)';
        }
    });
    
    // --- Specific Page Logic ---
    
    // Dashboard Animations
    if(path === '/dashboard') {
        setTimeout(() => {
            // Animate progress bars
            const user = window.AppState.user;
            if(!user) return;
            
            document.getElementById('bar-face').style.width = user.scores.face + '%';
            document.getElementById('bar-body').style.width = user.scores.body + '%';
            document.getElementById('bar-skin').style.width = user.scores.skin + '%';
            document.getElementById('bar-style').style.width = user.scores.style + '%';
            
            // Number Counter Animation
            let current = 0;
            const target = user.scores.overall;
            const el = document.getElementById('dash-overall-score');
            const interval = setInterval(() => {
                if(current >= target) {
                    clearInterval(interval);
                    el.innerText = target + '/100';
                } else {
                    current += 2;
                    if(current > target) current = target;
                    el.innerText = current + '/100';
                }
            }, 30);
        }, 100);
    }
    
    // Face Analysis Upload Logic
    if (path === '/dashboard/face') {
        const btnAnalyze = document.getElementById('btn-analyze-face');
        if (btnAnalyze) {
            btnAnalyze.addEventListener('click', () => {
                btnAnalyze.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Neural Net Scanning...';
                document.getElementById('upload-zone').style.borderColor = 'var(--accent-cyan)';
                document.getElementById('upload-zone').style.boxShadow = 'var(--glow-cyan)';
                
                setTimeout(() => {
                    const finalScore = window.AppState.runFaceAnalysis();
                    
                    // Re-render the container to apply the new State
                    const appContainer = document.getElementById('app-container');
                    appContainer.innerHTML = window.Views.renderFaceAnalysis(path);
                    window.Views.initInteractions(path); // Rebind
                    
                    document.getElementById('upload-zone').style.display = 'none';
                    const res = document.getElementById('analysis-results');
                    res.style.display = 'block';
                    res.classList.add('page-transition');
                    
                    // Toast Notification
                    if (finalScore >= 90) {
                        alert("🔥 YOU CRACKED THE TOP 5% TRENDING! 🗿 Face God Badge Unlocked.");
                        window.AppState.calculateScore(); // Re-calc global for badge triggers
                    }
                    
                }, 1500);
            });
        }
    }
    
    // Body BMI Calculator Logic
    if (path === '/dashboard/body') {
        const btnCalc = document.getElementById('btn-calc-body');
        if(btnCalc) {
            btnCalc.addEventListener('click', () => {
                const height = parseFloat(document.getElementById('body-height').value);
                const weight = parseFloat(document.getElementById('body-weight').value);
                
                if(height && weight) {
                    const heightM = height / 100;
                    const bmi = (weight / (heightM * heightM)).toFixed(1);
                    
                    document.getElementById('btn-calc-body').innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Processing Biometrics...';
                    
                    setTimeout(() => {
                        document.getElementById('btn-calc-body').innerHTML = 'Update Physique Blueprint';
                        document.getElementById('body-results').style.display = 'block';
                        document.getElementById('res-bmi').innerText = bmi;
                        
                        const lbl = document.getElementById('res-bmi-label');
                        if(bmi < 18.5) { lbl.innerText = "Underweight"; lbl.style.background = "var(--accent-purple)"; }
                        else if(bmi < 24.9) { lbl.innerText = "Optimal Range"; lbl.style.background = "var(--accent-success)"; lbl.style.color = "black"; }
                        else if(bmi < 29.9) { lbl.innerText = "Overweight"; lbl.style.background = "#ff8c00"; }
                        else { lbl.innerText = "Obese"; lbl.style.background = "#ff3366"; }
                    }, 800);
                }
            });
        }
    }
};

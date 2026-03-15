window.AppState = {
    user: null, 
    login: (email, password) => {
        // Mock authentication taking any password
        const isPremium = email.toLowerCase().includes("premium");
        window.AppState.user = {
            name: email.split('@')[0] || "Guest",
            email: email,
            role: isPremium ? "PREMIUM" : "FREE",
            scores: { face: 65, body: 75, style: 60, skin: 70, confidence: 75 },
            faceBreakdown: { symmetry: 0, jawline: 0, eyes: 0, skin: 0, lips: 0, goldenRatio: 0 },
            // Keep track of tasks for the checklist page
            tasks: {
                water: true,
                skincare: false,
                workout: false,
                sunlight: false, // Premium only
            },
            gamification: {
                streak: 4,
                badges: ['first_login'],
                lastFaceScan: 0, // Timestamp
                trendMultiplier: 1.0
            }
        };
        window.AppState.calculateScore();
        updateNav();
        window.location.hash = '#/dashboard';
    },
    logout: () => {
        window.AppState.user = null;
        updateNav();
        window.location.hash = '#/';
    },
    calculateScore: () => {
        if(!window.AppState.user) return;
        const s = window.AppState.user.scores;
        // User requested V3 Weights: Face(40%), Body(20%), Skin(10%), Style(10%), Confidence(20%)
        const overall = Math.round(
            (s.face * 0.40) + 
            (s.body * 0.20) + 
            (s.skin * 0.10) + 
            (s.style * 0.10) + 
            (s.confidence * 0.20)
        );
        window.AppState.user.scores.overall = overall;

        // Check Milestone Badges
        if (overall >= 90 && !window.AppState.user.gamification.badges.includes('elite_90')) {
            window.AppState.user.gamification.badges.push('elite_90');
        }
        if (s.face >= 90 && !window.AppState.user.gamification.badges.includes('face_god')) {
            window.AppState.user.gamification.badges.push('face_god');
        }
    },
    updateScore: (category, newScore) => {
        if(window.AppState.user && window.AppState.user.scores[category] !== undefined) {
            window.AppState.user.scores[category] = newScore;
            window.AppState.calculateScore();
        }
    },
    runFaceAnalysis: () => {
        // Anti-spam Cooldown Logic: 24h
        const now = Date.now();
        const lastScan = window.AppState.user.gamification.lastFaceScan;
        const cooldownMs = 24 * 60 * 60 * 1000; // 24 Hours
        
        // Mock bypass 24h limit for demo purposes but decay score heavily if spammed
        let inflationPenalty = 1.0;
        if(now - lastScan < cooldownMs && lastScan !== 0) {
            inflationPenalty = 0.85; // Repeated clicks decay score
        }

        // Generate base metrics with slight algorithmic variance (70-98 range for demo)
        const rand = (min, max) => Math.floor(Math.random() * (max - min + 1) + min);
        
        const symmetry = rand(70, 95) * inflationPenalty;
        const jawline = rand(60, 90) * inflationPenalty;
        const eyes = rand(75, 95) * inflationPenalty;
        const skin = rand(65, 98) * inflationPenalty;
        const lips = rand(70, 92) * inflationPenalty;
        const goldenRatio = rand(70, 99) * inflationPenalty;

        // Weights: Symmetry(30%), Jawline(20%), Eyes(15%), Skin(15%), Lips(10%), Ratio(10%)
        const faceScore = Math.round(
            (symmetry * 0.3) +
            (jawline * 0.2) +
            (eyes * 0.15) +
            (skin * 0.15) +
            (lips * 0.1) +
            (goldenRatio * 0.1)
        );

        // Trending Boost (e.g. good lighting on early scans might trigger virality)
        const trendMultiplier = window.AppState.user.gamification.trendMultiplier;
        const finalScore = Math.min(100, Math.round(faceScore * trendMultiplier));

        // Save State
        window.AppState.user.faceBreakdown = {
            symmetry: Math.round(symmetry),
            jawline: Math.round(jawline),
            eyes: Math.round(eyes),
            skin: Math.round(skin),
            lips: Math.round(lips),
            goldenRatio: Math.round(goldenRatio)
        };
        
        window.AppState.user.gamification.lastFaceScan = now;
        window.AppState.user.gamification.trendMultiplier = 1.0; // Consume trend boost
        
        // Push globally
        window.AppState.updateScore('face', finalScore);
        return finalScore;
    }
};

function updateNav() {
    if (window.AppState.user) {
        document.getElementById('nav-login').classList.add('hidden');
        document.getElementById('nav-dashboard').classList.remove('hidden');
    } else {
        document.getElementById('nav-login').classList.remove('hidden');
        document.getElementById('nav-dashboard').classList.add('hidden');
    }
}

const getRoutes = () => ({
    '/': window.Views.renderHome,
    '/login': window.Views.renderLogin,
    '/dashboard': window.Views.renderDashboard,
    '/dashboard/face': window.Views.renderFaceAnalysis,
    '/dashboard/body': window.Views.renderBodyAnalysis,
    '/dashboard/skin': window.Views.renderSkinAnalysis,
    '/dashboard/fashion': window.Views.renderFashionAI,
    '/dashboard/coach': window.Views.renderCoach,
    '/dashboard/plan': window.Views.renderPlan,
    '/dashboard/simulation': window.Views.renderSimulation,
    '/premium': window.Views.renderPremium,
    '/battle': window.Views.renderBattle
});

const router = () => {
    let path = window.location.hash.slice(1) || '/';
    
    // Auth guard for dashboard routes
    if (path.startsWith('/dashboard') && !window.AppState.user) {
        window.location.hash = '#/login';
        return;
    }

    const appContainer = document.getElementById('app-container');
    
    // Retrigger page transition animation
    appContainer.classList.remove('page-transition');
    void appContainer.offsetWidth; // Trigger reflow
    appContainer.classList.add('page-transition');

    const routes = getRoutes();
    const renderFn = routes[path] || window.Views.renderHome;
    
    // Render HTML string
    appContainer.innerHTML = renderFn(path);
    
    // Attach event listeners and interactivity algorithms
    if (window.Views.initInteractions) {
        // Small timeout to ensure DOM is fully parsed
        setTimeout(() => window.Views.initInteractions(path), 0);
    }
};

window.addEventListener('hashchange', router);
window.addEventListener('load', () => {
    updateNav();
    router();
});

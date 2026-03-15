window.Views = window.Views || {};

// Shared Layout Wrapper
window.Views.withDashboard = (contentHtml, activePath) => {
    const user = window.AppState.user;
    if(!user) return contentHtml; // Safeguard
    
    return `
        <div class="dashboard-layout">
            <aside class="sidebar">
                <div style="padding: 0 16px 16px; color: var(--text-secondary); text-transform: uppercase; font-size: 0.8rem; font-weight: bold; letter-spacing: 1px;">Menu</div>
                <a href="#/dashboard" class="sidebar-link ${activePath === '/dashboard' ? 'active' : ''}">
                    <i class="fa-solid fa-chart-line"></i> Overview
                </a>
                <a href="#/dashboard/face" class="sidebar-link ${activePath === '/dashboard/face' ? 'active' : ''}">
                    <i class="fa-solid fa-face-smile"></i> Face Analysis
                </a>
                <a href="#/dashboard/body" class="sidebar-link ${activePath === '/dashboard/body' ? 'active' : ''}">
                    <i class="fa-solid fa-person"></i> Body Analysis
                </a>
                <a href="#/dashboard/skin" class="sidebar-link ${activePath === '/dashboard/skin' ? 'active' : ''}">
                    <i class="fa-solid fa-hand-sparkles"></i> Skin & Hair
                </a>
                <a href="#/dashboard/fashion" class="sidebar-link ${activePath === '/dashboard/fashion' ? 'active' : ''}">
                    <i class="fa-solid fa-shirt"></i> Fashion AI
                </a>
                
                <div style="padding: 24px 16px 16px; color: var(--text-secondary); text-transform: uppercase; font-size: 0.8rem; font-weight: bold; letter-spacing: 1px;">Growth</div>
                <a href="#/dashboard/coach" class="sidebar-link ${activePath === '/dashboard/coach' ? 'active' : ''}">
                    <i class="fa-solid fa-robot"></i> AI Coach
                </a>
                <a href="#/dashboard/plan" class="sidebar-link ${activePath === '/dashboard/plan' ? 'active' : ''}">
                    <i class="fa-solid fa-calendar-check"></i> Glow Up Plan
                </a>
                
                <div style="padding: 24px 16px 16px; color: #ffd700; text-transform: uppercase; font-size: 0.8rem; font-weight: bold; letter-spacing: 1px;">Exclusive</div>
                <a href="#/dashboard/simulation" class="sidebar-link ${activePath === '/dashboard/simulation' ? 'active' : ''}" style="color: #ffd700;">
                    <i class="fa-solid fa-wand-magic-sparkles"></i> AI Simulation <span class="premium-badge">PRO</span>
                </a>
                
                <div style="margin-top: auto; padding-top: 2rem;">
                    ${user.role !== 'PREMIUM' ? `
                        <div class="glass-panel" style="padding: 1rem; text-align: center; border-color: rgba(255, 215, 0, 0.3);">
                            <h4 style="color: #ffd700; margin-bottom: 8px;">Upgrade to Pro</h4>
                            <p style="font-size: 0.8rem; color: var(--text-secondary); margin-bottom: 12px;">Get Golden Ratio & 90-Day Plan</p>
                            <a href="#/premium" class="btn" style="background: linear-gradient(45deg, #ffd700, #ff8c00); color: black; font-size: 0.8rem; padding: 8px 16px; width: 100%;">View Plans</a>
                        </div>
                    ` : `
                        <div class="glass-panel animated-border" style="padding: 1rem; text-align: center;">
                            <i class="fa-solid fa-crown text-accent" style="font-size: 2rem; margin-bottom: 8px;"></i>
                            <h4 class="text-accent glow">PRO Active</h4>
                            <p style="font-size: 0.8rem; color: var(--text-secondary);">Enjoy your Mentorship</p>
                        </div>
                    `}
                    <button id="btn-logout" class="btn btn-outline" style="width: 100%; margin-top: 1rem; padding: 8px;"><i class="fa-solid fa-sign-out-alt"></i> Logout</button>
                </div>
            </aside>
            <section class="dashboard-content">
                ${contentHtml}
            </section>
        </div>
    `;
};

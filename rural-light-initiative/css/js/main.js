// js/main.js
// Global State Management
window.App = {
    currentUser: null,
    
    init: function() {
        // Load user from localStorage
        const savedUser = localStorage.getItem('ruralLightUser');
        if (savedUser) {
            this.currentUser = JSON.parse(savedUser);
        }
        this.renderNavbar();
        this.checkAuth();
    },
    
    setUser: function(user) {
        this.currentUser = user;
        if (user) {
            localStorage.setItem('ruralLightUser', JSON.stringify(user));
        } else {
            localStorage.removeItem('ruralLightUser');
        }
        this.renderNavbar();
    },
    
    getUser: function() {
        return this.currentUser;
    },
    
    isLoggedIn: function() {
        return this.currentUser !== null;
    },
    
    isAdmin: function() {
        return this.currentUser && this.currentUser.role === 'admin';
    },
    
    logout: function() {
        this.setUser(null);
        window.location.href = 'index.html';
    },
    
    renderNavbar: function() {
        const navbarContainer = document.getElementById('navbar-container');
        if (!navbarContainer) return;
        
        const user = this.currentUser;
        let authSection = '';
        
        if (user) {
            authSection = `
                <span class="user-welcome"><i class="fas fa-user-circle"></i> ${user.name}</span>
                <button onclick="App.logout()" class="logout-btn"><i class="fas fa-sign-out-alt"></i> Logout</button>
            `;
        } else {
            authSection = '<li><a href="login.html"><i class="fas fa-sign-in-alt"></i> Login</a></li>';
        }
        
        let adminLink = user?.role === 'admin' ? '<li><a href="dashboard-admin.html"><i class="fas fa-user-shield"></i> Admin Panel</a></li>' : '';
        let userDashboard = user && user.role !== 'admin' ? '<li><a href="dashboard-user.html"><i class="fas fa-tachometer-alt"></i> Dashboard</a></li>' : '';
        
        navbarContainer.innerHTML = `
            <nav>
                <div class="logo"><a href="index.html"><i class="fas fa-sun"></i> Rural Light</a></div>
                <ul class="nav-links">
                    <li><a href="index.html"><i class="fas fa-home"></i> Home</a></li>
                    <li><a href="about.html"><i class="fas fa-info-circle"></i> About</a></li>
                    <li><a href="solution.html"><i class="fas fa-solar-panel"></i> Solutions</a></li>
                    <li><a href="ideas.html"><i class="fas fa-lightbulb"></i> Ideas</a></li>
                    <li><a href="report.html"><i class="fas fa-exclamation-triangle"></i> Report</a></li>
                    <li><a href="contact.html"><i class="fas fa-envelope"></i> Contact</a></li>
                    ${userDashboard}
                    ${adminLink}
                    ${authSection}
                </ul>
            </nav>
        `;
    },
    
    checkAuth: function() {
        // Protect admin and user dashboard pages
        const path = window.location.pathname;
        if (path.includes('dashboard-admin.html') && !this.isAdmin()) {
            window.location.href = 'login.html';
        } else if (path.includes('dashboard-user.html') && !this.isLoggedIn()) {
            window.location.href = 'login.html';
        }
    },
    
    // Data Management
    getIssues: function() {
        const issues = localStorage.getItem('ruralLightIssues');
        if (!issues) {
            const defaultIssues = [
                { id: '1', location: 'Kakuma Village', description: 'Streetlight near school not working', status: 'pending', reportedBy: 'user@ruralight.org', date: new Date().toISOString() },
                { id: '2', location: 'Nanyori Hamlet', description: 'Solar panel cracked after storm', status: 'in-progress', reportedBy: 'admin@ruralight.org', date: new Date().toISOString() }
            ];
            localStorage.setItem('ruralLightIssues', JSON.stringify(defaultIssues));
            return defaultIssues;
        }
        return JSON.parse(issues);
    },
    
    saveIssues: function(issues) {
        localStorage.setItem('ruralLightIssues', JSON.stringify(issues));
    },
    
    getIdeas: function() {
        const ideas = localStorage.getItem('ruralLightIdeas');
        if (!ideas) {
            const defaultIdeas = [
                { id: '1', title: 'Solar Micro-Grid Sharing', description: 'Create community battery swapping stations', votes: 12, author: 'user@ruralight.org' },
                { id: '2', title: 'Phone Charging Stations', description: 'Add USB ports to light poles', votes: 28, author: 'user@ruralight.org' }
            ];
            localStorage.setItem('ruralLightIdeas', JSON.stringify(defaultIdeas));
            return defaultIdeas;
        }
        return JSON.parse(ideas);
    },
    
    saveIdeas: function(ideas) {
        localStorage.setItem('ruralLightIdeas', JSON.stringify(ideas));
    }
};

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    App.init();
});

// Make App global
window.App = App;
// js/login.js
window.attachLoginEvents = function() {
  const form = document.getElementById('loginForm');
  if (!form) return;
  
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    
    let user = null;
    
    // Demo authentication
    if (email === 'admin@ruralight.org') {
      user = { email, role: 'admin', name: 'Admin User' };
    } else if (email === 'user@ruralight.org') {
      user = { email, role: 'user', name: 'Community Member' };
    } else if (email && password) {
      // Allow any email for demo purposes
      user = { email, role: 'user', name: email.split('@')[0] };
    }
    
    if (user) {
      window.appState.setUser(user);
      if (user.role === 'admin') {
        window.location.href = 'dashboard-admin.html';
      } else {
        window.location.href = 'dashboard-user.html';
      }
    } else {
      alert('Invalid credentials. Use demo@example.com or admin@ruralight.org');
    }
  });
};

// Initialize if on login page
if (document.getElementById('loginForm')) {
  document.addEventListener('DOMContentLoaded', window.attachLoginEvents);
}
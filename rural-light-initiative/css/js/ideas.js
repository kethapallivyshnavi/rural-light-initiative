// js/ideas.js
window.renderAllIdeas = function() {
  const container = document.getElementById('allIdeasList');
  if (!container) return;
  
  if (window.appState.ideas.length === 0) {
    container.innerHTML = '<div class="loading">No ideas yet. Be the first to submit!</div>';
    return;
  }
  
  let html = '<div class="ideas-list">';
  window.appState.ideas.forEach(idea => {
    html += `
      <div class="idea-card">
        <h3>💡 ${idea.title}</h3>
        <p>${idea.description}</p>
        <div class="idea-votes">
          <span><i class="fas fa-thumbs-up"></i> ${idea.votes} votes</span>
          <button class="btn-vote" data-id="${idea.id}"><i class="fas fa-vote-yea"></i> Vote</button>
        </div>
        <div style="font-size: 0.75rem; color: #718096; margin-top: 10px;">by ${idea.author}</div>
      </div>
    `;
  });
  html += '</div>';
  container.innerHTML = html;
  
  // Attach vote handlers
  document.querySelectorAll('.btn-vote').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = btn.getAttribute('data-id');
      const idea = window.appState.ideas.find(i => i.id === id);
      if (idea) {
        idea.votes += 1;
        window.appState.saveIdeas();
        window.renderAllIdeas();
        // Refresh admin panel if visible
        if (document.getElementById('adminIdeasTable')) {
          if (window.renderAdminPanel) window.renderAdminPanel();
        }
        // Refresh user dashboard if visible
        if (document.getElementById('userIdeasList')) {
          if (window.renderUserDashboard) window.renderUserDashboard();
        }
      }
    });
  });
};

// Submit new idea
const submitBtn = document.getElementById('submitNewIdeaBtn');
if (submitBtn) {
  submitBtn.addEventListener('click', () => {
    const title = document.getElementById('ideaTitle')?.value.trim();
    const description = document.getElementById('ideaDesc')?.value.trim();
    
    if (!title || !description) {
      alert('Please fill in both title and description');
      return;
    }
    
    const user = window.appState.getUser();
    if (!user) {
      alert('Please login to submit ideas');
      window.location.href = 'login.html';
      return;
    }
    
    const newIdea = {
      id: Date.now().toString(),
      title: title,
      description: description,
      votes: 0,
      author: user.email
    };
    
    window.appState.ideas.push(newIdea);
    window.appState.saveIdeas();
    window.renderAllIdeas();
    
    // Clear form
    document.getElementById('ideaTitle').value = '';
    document.getElementById('ideaDesc').value = '';
    
    alert('Idea submitted successfully!');
  });
}

// Initialize if on ideas page
if (document.getElementById('allIdeasList')) {
  document.addEventListener('DOMContentLoaded', window.renderAllIdeas);
}
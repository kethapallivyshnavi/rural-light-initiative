// js/user.js
function renderUserDashboard() {
    const user = App.getUser();
    if (!user) {
        window.location.href = 'login.html';
        return;
    }
    
    // Display user name
    const userNameSpan = document.getElementById('userNameDisplay');
    if (userNameSpan) {
        userNameSpan.textContent = user.name || user.email.split('@')[0];
    }
    
    // Render user's reported issues
    const issuesContainer = document.getElementById('userIssuesList');
    if (issuesContainer) {
        const allIssues = App.getIssues();
        const userIssues = allIssues.filter(i => i.reportedBy === user.email);
        
        if (userIssues.length === 0) {
            issuesContainer.innerHTML = '<div class="loading"><i class="fas fa-info-circle"></i> You haven\'t reported any issues yet.</div>';
        } else {
            let html = '<ul class="activity-list">';
            userIssues.forEach(issue => {
                const statusText = issue.status === 'pending' ? 'Pending' : (issue.status === 'in-progress' ? 'In Progress' : 'Resolved');
                html += `<li><strong>${issue.location}</strong><br><span style="font-size: 0.85rem;">${issue.description}</span><br><span class="status-badge">${statusText}</span></li>`;
            });
            html += '</ul>';
            issuesContainer.innerHTML = html;
        }
    }
    
    // Render user's ideas
    const ideasDiv = document.getElementById('userIdeasList');
    if (ideasDiv) {
        const allIdeas = App.getIdeas();
        const myIdeas = allIdeas.filter(idea => idea.author === user.email);
        
        if (myIdeas.length === 0) {
            ideasDiv.innerHTML = '<div class="loading">You haven\'t submitted any ideas yet. Be the first to share!</div>';
        } else {
            let html = '<div class="activity-list">';
            myIdeas.forEach(idea => {
                html += `<div style="margin-bottom: 10px; padding: 10px; background: #f7fafc; border-radius: 12px;">
                    <strong>💡 ${idea.title}</strong>
                    <div style="font-size: 0.85rem;">${idea.description}</div>
                    <div style="margin-top: 5px;">👍 ${idea.votes} votes</div>
                </div>`;
            });
            html += '</div>';
            ideasDiv.innerHTML = html;
        }
    }
    
    // Quick idea button
    const quickIdeaBtn = document.getElementById('quickIdeaBtn');
    if (quickIdeaBtn) {
        quickIdeaBtn.addEventListener('click', () => {
            window.location.href = 'ideas.html';
        });
    }
}

document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('userIssuesList')) {
        renderUserDashboard();
    }
});

window.renderUserDashboard = renderUserDashboard;
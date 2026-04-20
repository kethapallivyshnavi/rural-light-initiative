// js/admin.js
function renderAdminPanel() {
    const issuesContainer = document.getElementById('adminIssuesTable');
    const ideasContainer = document.getElementById('adminIdeasTable');
    
    if (issuesContainer) {
        const issues = App.getIssues();
        if (issues.length === 0) {
            issuesContainer.innerHTML = '<div class="loading">No issues reported yet.</div>';
        } else {
            let html = '<div class="activity-list">';
            issues.forEach(issue => {
                const statusColor = issue.status === 'pending' ? '#fef3c7' : (issue.status === 'in-progress' ? '#fed7aa' : '#c6f6d5');
                const statusText = issue.status === 'pending' ? 'Pending' : (issue.status === 'in-progress' ? 'In Progress' : 'Resolved');
                html += `
                    <div class="issue-item">
                        <div><strong>📍 ${issue.location}</strong></div>
                        <div>📝 ${issue.description}</div>
                        <div style="margin-top: 8px;">
                            <span class="status-badge" style="background: ${statusColor}">${statusText}</span>
                            <span style="font-size: 0.75rem; color: #718096; margin-left: 10px;">Reported by: ${issue.reportedBy}</span>
                        </div>
                        <div style="margin-top: 10px;">
                            ${issue.status !== 'in-progress' ? `<button class="small" onclick="updateIssueStatus('${issue.id}', 'in-progress')"><i class="fas fa-spinner"></i> In Progress</button>` : ''}
                            ${issue.status !== 'resolved' ? `<button class="small" onclick="updateIssueStatus('${issue.id}', 'resolved')"><i class="fas fa-check"></i> Resolve</button>` : ''}
                        </div>
                    </div>
                `;
            });
            html += '</div>';
            issuesContainer.innerHTML = html;
        }
    }
    
    if (ideasContainer) {
        const ideas = App.getIdeas();
        if (ideas.length === 0) {
            ideasContainer.innerHTML = '<div class="loading">No ideas submitted yet.</div>';
        } else {
            let html = '<div class="activity-list">';
            ideas.forEach(idea => {
                html += `
                    <div class="idea-item-admin">
                        <div><strong>💡 ${idea.title}</strong></div>
                        <div>${idea.description}</div>
                        <div style="margin-top: 8px;">
                            <span>👍 ${idea.votes} votes</span>
                            <span style="margin-left: 15px; color: #718096;">by ${idea.author}</span>
                        </div>
                        <div style="margin-top: 10px;">
                            <button class="small" onclick="deleteIdea('${idea.id}')"><i class="fas fa-trash"></i> Delete</button>
                        </div>
                    </div>
                `;
            });
            html += '</div>';
            ideasContainer.innerHTML = html;
        }
    }
    
    // Update stats
    const issues = App.getIssues();
    const ideas = App.getIdeas();
    document.getElementById('totalIssues').textContent = issues.length;
    document.getElementById('resolvedIssues').textContent = issues.filter(i => i.status === 'resolved').length;
    document.getElementById('totalIdeas').textContent = ideas.length;
}

function updateIssueStatus(id, status) {
    const issues = App.getIssues();
    const issue = issues.find(i => i.id === id);
    if (issue) {
        issue.status = status;
        App.saveIssues(issues);
        renderAdminPanel();
    }
}

function deleteIdea(id) {
    let ideas = App.getIdeas();
    ideas = ideas.filter(i => i.id !== id);
    App.saveIdeas(ideas);
    renderAdminPanel();
    if (typeof renderAllIdeas === 'function') renderAllIdeas();
}

document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('adminIssuesTable')) {
        renderAdminPanel();
    }
});

window.updateIssueStatus = updateIssueStatus;
window.deleteIdea = deleteIdea;
window.renderAdminPanel = renderAdminPanel;
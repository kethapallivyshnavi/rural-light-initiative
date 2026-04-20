// js/report.js
document.addEventListener('DOMContentLoaded', function() {
    const reportForm = document.getElementById('reportForm');
    if (reportForm) {
        reportForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const location = document.getElementById('reportLocation').value;
            const description = document.getElementById('reportDesc').value;
            const name = document.getElementById('reportName').value;
            
            if (!location || !description) {
                alert('Please fill in location and description');
                return;
            }
            
            const user = App.getUser();
            const newIssue = {
                id: Date.now().toString(),
                location: location,
                description: description,
                status: 'pending',
                reportedBy: user?.email || name || 'anonymous',
                date: new Date().toISOString()
            };
            
            const issues = App.getIssues();
            issues.unshift(newIssue);
            App.saveIssues(issues);
            
            const messageDiv = document.getElementById('reportMessage');
            messageDiv.innerHTML = '<div class="success"><i class="fas fa-check-circle"></i> Report submitted successfully! Our team will review it shortly.</div>';
            reportForm.reset();
            
            setTimeout(() => messageDiv.innerHTML = '', 4000);
        });
    }
});
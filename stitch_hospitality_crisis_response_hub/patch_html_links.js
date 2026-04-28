const fs = require('fs');
const path = require('path');

const projectRoot = __dirname;
const folders = [
    'admin_dashboard', 'emergency_chat', 'guest_dashboard', 'incident_history', 
    'live_map', 'login_signup', 'notifications', 'report_incident', 
    'splash_screen', 'staff_dashboard'
];

const linkMappings = {
    "{% url 'admin_dashboard' %}": "/admin-dashboard",
    "{% url 'staff_dashboard' %}": "/staff-dashboard",
    "{% url 'guest_dashboard' %}": "/guest-dashboard",
    "{% url 'live_map' %}": "/live-map",
    "{% url 'emergency_chat' %}": "/emergency-chat",
    "{% url 'incident_history' %}": "/incident-history",
    "{% url 'report_incident' %}": "/report-incident",
    "{% url 'login' %}": "/login"
};

folders.forEach(folder => {
    const filePath = path.join(projectRoot, folder, 'code.html');
    if (fs.existsSync(filePath)) {
        let content = fs.readFileSync(filePath, 'utf8');
        
        // Replace all Django template tags with Node.js routes
        for (const [djangoTag, nodeRoute] of Object.entries(linkMappings)) {
            const regex = new RegExp(djangoTag.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g');
            content = content.replace(regex, nodeRoute);
        }

        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`Patched links in ${folder}/code.html`);
    }
});

console.log('All links successfully patched for Node.js!');

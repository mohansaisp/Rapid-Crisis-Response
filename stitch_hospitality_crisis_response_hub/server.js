const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Serve static assets if any exist
app.use(express.static(path.join(__dirname)));

// Route definitions
const routes = {
    '/': 'splash_screen',
    '/login': 'login_signup',
    '/admin-dashboard': 'admin_dashboard',
    '/staff-dashboard': 'staff_dashboard',
    '/guest-dashboard': 'guest_dashboard',
    '/emergency-chat': 'emergency_chat',
    '/live-map': 'live_map',
    '/report-incident': 'report_incident',
    '/incident-history': 'incident_history',
    '/notifications': 'notifications',
    '/system-health': 'system_health',
    '/settings': 'settings',
    '/profile': 'settings'
};

// Create a generic route handler for all the pages
for (const [route, folder] of Object.entries(routes)) {
    app.get(route, (req, res) => {
        const filePath = path.join(__dirname, folder, 'code.html');
        console.log(`Routing ${route} to ${filePath}`);
        res.sendFile(filePath, (err) => {
            if (err) {
                console.error(`Error sending file for ${route}:`, err);
                res.status(err.status || 500).send(`File not found for ${route}`);
            }
        });
    });
}

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log('Available routes:');
    for (const route of Object.keys(routes)) {
        console.log(`  http://localhost:${PORT}${route}`);
    }
});

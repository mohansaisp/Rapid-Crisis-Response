const fs = require('fs');
const path = require('path');

const folders = [
    'admin_dashboard',
    'emergency_chat',
    'guest_dashboard',
    'incident_history',
    'live_map',
    'login_signup',
    'notifications',
    'report_incident',
    'settings',
    'splash_screen',
    'staff_dashboard',
    'system_health'
];

const scriptTag = '\n    <!-- Firebase Integration -->\n    <script type="module" src="/firebase-init.js"></script>\n';

folders.forEach(folder => {
    const filePath = path.join(__dirname, folder, 'code.html');
    if (fs.existsSync(filePath)) {
        let content = fs.readFileSync(filePath, 'utf8');
        
        // Check if already injected
        if (content.includes('firebase-init.js')) {
            console.log(`Firebase already connected in ${folder}`);
            return;
        }

        // Inject before </head>
        if (content.includes('</head>')) {
            content = content.replace('</head>', `${scriptTag}</head>`);
            fs.writeFileSync(filePath, content);
            console.log(`Connected Firebase to ${folder}`);
        } else {
            console.warn(`Could not find </head> in ${folder}/code.html`);
        }
    } else {
        console.warn(`${filePath} does not exist`);
    }
});

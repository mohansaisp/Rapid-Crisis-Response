const fs = require('fs');
const path = require('path');

const projectRoot = __dirname;
const folders = [
    'admin_dashboard', 'emergency_chat', 'guest_dashboard', 'incident_history', 
    'live_map', 'login_signup', 'notifications', 'report_incident', 
    'splash_screen', 'staff_dashboard'
];

folders.forEach(folder => {
    const filePath = path.join(projectRoot, folder, 'code.html');
    if (fs.existsSync(filePath)) {
        let content = fs.readFileSync(filePath, 'utf8');
        
        // Replace Google Fonts import
        content = content.replace(
            /<link href="https:\/\/fonts\.googleapis\.com\/css2\?family=Inter[^"]*" rel="stylesheet"\/>/g,
            '<link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800;900&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet"/>'
        );

        // Replace Tailwind config
        content = content.replace(
            /"fontFamily":\s*\{\s*"headline-lg":\s*\["Inter"\],\s*"headline-md":\s*\["Inter"\],\s*"label-lg":\s*\["Inter"\],\s*"title-lg":\s*\["Inter"\],\s*"body-md":\s*\["Inter"\],\s*"label-md":\s*\["Inter"\],\s*"title-md":\s*\["Inter"\],\s*"body-lg":\s*\["Inter"\],\s*"display-lg":\s*\["Inter"\]\s*\}/g,
            `"fontFamily": {
                        "headline-lg": ["Outfit", "sans-serif"],
                        "headline-md": ["Outfit", "sans-serif"],
                        "label-lg": ["Plus Jakarta Sans", "sans-serif"],
                        "title-lg": ["Outfit", "sans-serif"],
                        "body-md": ["Plus Jakarta Sans", "sans-serif"],
                        "label-md": ["Plus Jakarta Sans", "sans-serif"],
                        "title-md": ["Outfit", "sans-serif"],
                        "body-lg": ["Plus Jakarta Sans", "sans-serif"],
                        "display-lg": ["Outfit", "sans-serif"]
                    }`
        );

        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`Patched fonts in ${folder}/code.html`);
    }
});

console.log('All fonts successfully patched!');

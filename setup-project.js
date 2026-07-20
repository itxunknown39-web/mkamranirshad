const fs = require('fs');
const path = require('path');

const srcDir = 'C:\\Users\\CH TRADERS ZPR\\.gemini\\antigravity-ide\\brain\\0d257ebb-f906-48e0-a1ff-64bf8d325ed6';
const destDir = path.join(__dirname, 'public', 'images');

// Create destination directory if it doesn't exist
if (!fs.existsSync(destDir)) {
    fs.mkdirSync(destDir, { recursive: true });
    console.log(`Created directory: ${destDir}`);
}

// Find and copy generated images
const files = fs.readdirSync(srcDir);
const imageMap = {
    'male_developer_portrait': 'portrait.png',
    'coding_workspace': 'coding.png',
    'ai_automation': 'automation.png',
    'video_editing': 'video.png',
    'creative_workspace': 'workspace.png',
    'saas_dashboard': 'saas_dashboard.png',
    'automation_platform': 'automation_platform.png',
    'developer_dashboard': 'developer_dashboard.png'
};

files.forEach(file => {
    for (const [key, destName] of Object.entries(imageMap)) {
        if (file.startsWith(key) && file.endsWith('.png')) {
            const srcPath = path.join(srcDir, file);
            const destPath = path.join(destDir, destName);
            fs.copyFileSync(srcPath, destPath);
            console.log(`Copied ${file} -> public/images/${destName}`);
        }
    }
});

// Create copies for creative_video and workflow_system
const videoSrc = path.join(destDir, 'video.png');
const creativeVideoDest = path.join(destDir, 'creative_video.png');
if (fs.existsSync(videoSrc)) {
    fs.copyFileSync(videoSrc, creativeVideoDest);
    console.log(`Copied video.png -> public/images/creative_video.png`);
}

const automationSrc = path.join(destDir, 'automation_platform.png');
const workflowSystemDest = path.join(destDir, 'workflow_system.png');
if (fs.existsSync(automationSrc)) {
    fs.copyFileSync(automationSrc, workflowSystemDest);
    console.log(`Copied automation_platform.png -> public/images/workflow_system.png`);
}

console.log('Project setup script finished. Image assets copied successfully.');


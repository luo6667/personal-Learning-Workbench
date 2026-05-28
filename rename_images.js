const fs = require('fs');
const path = require('path');

const replacements = {
    "上午.png": "morning.png",
    "下午.png": "afternoon.png",
    "中午.png": "noon.png",
    "书-堆叠白.png": "books-stack-white.png",
    "书-堆叠黑.png": "books-stack-black.png",
    "凌晨.png": "dawn.png",
    "删除白.png": "delete-white.png",
    "删除黑.png": "delete-black.png",
    "包装盒.png": "box.png",
    "地球.png": "earth.png",
    "夜晚.png": "night.png",
    "待办白.png": "todo-white.png",
    "待办黑.png": "todo-black.png",
    "快捷操作夜间.png": "quick-action-dark.png",
    "快捷操作浅色.png": "quick-action-light.png",
    "折线图白.png": "chart-white.png",
    "折线图黑.png": "chart-black.png",
    "文件夹白.png": "folder-white.png",
    "文件夹黑.png": "folder-black.png",
    "日历白.png": "calendar-white.png",
    "日历黑.png": "calendar-black.png",
    "早上.png": "early-morning.png",
    "星云.mp4": "nebula.mp4",
    "智能回答.png": "ai-answer.png",
    "智能推荐.png": "ai-recommend.png",
    "智能机器人白.png": "ai-robot-white.png",
    "智能机器人黑.png": "ai-robot-black.png",
    "添加.png": "add.png",
    "目标进度.png": "goal-progress.png",
    "空心夜间.png": "heart-outline-dark.png",
    "空心浅色.png": "heart-outline-light.png",
    "红心.png": "heart.png",
    "蓝天白云.mp4": "sky-clouds.mp4",
    "铅笔白.png": "pencil-white.png",
    "铅笔黑.png": "pencil-black.png",
    "项目集白.png": "projects-white.png",
    "项目集黑.png": "projects-black.png",
    "飞镖.png": "dart.png",
    "首页添加资源.png": "home-add-resource.png",
    "首页白.png": "home-white.png",
    "首页黑.png": "home-black.png"
};

function processDirectory(dir) {
    const files = fs.readdirSync(dir);
    
    for (const file of files) {
        const fullPath = path.join(dir, file);
        const stat = fs.statSync(fullPath);
        
        if (stat.isDirectory()) {
            processDirectory(fullPath);
        } else if (file.endsWith('.vue') || file.endsWith('.js')) {
            console.log(`Processing ${fullPath}...`);
            let content = fs.readFileSync(fullPath, 'utf8');
            let updated = false;
            
            for (const [oldName, newName] of Object.entries(replacements)) {
                if (content.includes(oldName)) {
                    content = content.split(oldName).join(newName);
                    updated = true;
                }
            }
            
            if (updated) {
                fs.writeFileSync(fullPath, content, 'utf8');
                console.log(`Updated ${file}`);
            }
        }
    }
}

processDirectory('src');
console.log('Done!');

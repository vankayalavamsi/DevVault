const fs = require("fs");
const path = require("path");

// Folder Paths
const projectsFolder = path.join(__dirname, "Projects");
const outputFile = path.join(__dirname, "projects.json");

// Get Project Icon
function getProjectIcon(name) {

    const icons = {
        calculator: "🧮",
        login: "🔐",
        weather: "🌦️",
        todo: "✅",
        timer: "⏱️",
        clock: "🕐",
        game: "🎮",
        chat: "💬",
        gallery: "🖼️",
        portfolio: "👨‍💼",
        blog: "📝",
        music: "🎵",
        video: "🎬",
        editor: "✏️",
        paint: "🎨",
        map: "🗺️",
        expense: "💰",
        tracker: "📊",
        quiz: "❓",
        snake: "🐍",
        search: "🔍",
        form: "📋"
    };

    const lowerName = name.toLowerCase();

    for (const keyword in icons) {

        if (lowerName.includes(keyword)) {
            return icons[keyword];
        }

    }

    return "📁";
}

// Scan Projects Folder
function scanProjects() {

    if (!fs.existsSync(projectsFolder)) {
        console.log("Projects folder not found.");
        return;
    }

    const folders = fs.readdirSync(projectsFolder, {
        withFileTypes: true
    });

    const projects = folders

        .filter(folder => folder.isDirectory())

        .map((folder, index) => {

            const name = folder.name;

            const folderPath = path.join(projectsFolder, name);

            const indexFile = path.join(folderPath, "index.html");

            let category = "Tool";

            if (name.toLowerCase().includes("game")) {
                category = "Game";
            } else if (name.toLowerCase().includes("app")) {
                category = "App";
            }

            return {

                id: index + 1,

                name: name,

                path: `Projects/${name}/index.html`,

                icon: getProjectIcon(name),

                hasProject: fs.existsSync(indexFile),

                category: category,

                createdAt: fs.statSync(folderPath).birthtime.toISOString()

            };

        })

        .sort((a, b) => a.name.localeCompare(b.name));

    // Save JSON File
    fs.writeFileSync(
        outputFile,
        JSON.stringify(projects, null, 2)
    );

    console.log("Projects generated successfully!");

    console.log("Total Projects:", projects.length);

    projects.forEach(project => {

        console.log(
            project.hasProject ? "✓" : "✗",
            project.icon,
            project.name
        );

    });

}

// Run Scanner
scanProjects();
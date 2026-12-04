<div align="center">

# 🚀 DevVault

### Discover. Explore. Experience.

**A Centralized Hub for Discovering and Exploring Web Projects**

Bringing web applications, developer tools, and interactive experiences together in one place. Discover projects, explore their features, and access live websites with a single click.

<br>

[![Live Demo](https://img.shields.io/badge/🌐_LIVE_DEMO-Visit_DevVault-2563EB?style=for-the-badge)](https://devvault-23.netlify.app/)
[![GitHub](https://img.shields.io/badge/SOURCE_CODE-GitHub-18181B?style=for-the-badge&logo=github)](https://github.com/vankayalavamsi/DevVault)

<br>

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![JSON](https://img.shields.io/badge/JSON-000000?style=flat-square&logo=json&logoColor=white)

![Platform](https://img.shields.io/badge/Platform-Web-blue?style=flat-square)
![Hosting](https://img.shields.io/badge/Hosted_on-Netlify-00C7B7?style=flat-square&logo=netlify&logoColor=white)

</div>

---

## 📖 About DevVault

**DevVault** is a web-based project discovery platform designed to bring multiple web projects together in a single, organized environment.

It provides users with a convenient way to discover, browse, and access different projects without having to visit multiple websites individually.

From useful developer tools and practical applications to interactive games, DevVault offers a centralized interface where every project is just one click away.

The platform uses a Node.js-based generation script to prepare project information, stores the generated data in JSON format, and dynamically displays the available projects through its web interface.

### 🎯 Vision

To create a single destination where developers can showcase their work and users can discover, explore, and experience different web projects effortlessly.

---

## 🌐 Live Application

Explore DevVault and experience the platform.

<div align="center">

[![Explore DevVault](https://img.shields.io/badge/🚀_EXPLORE_DEVVAULT-OPEN_LIVE_WEBSITE-2563EB?style=for-the-badge)](https://devvault-23.netlify.app/)

[**Visit DevVault →**](https://devvault-23.netlify.app/)

</div>

---

## ✨ Key Features

DevVault provides a collection of features designed to make project discovery simple and convenient.

| Feature | Description |
|---|---|
| 📚 Centralized Directory | Explore multiple projects from a single dashboard. |
| 🔍 Smart Search | Quickly find projects using the search functionality. |
| 🗂️ Category Filtering | Filter projects by Tools, Apps, Games, and All. |
| 🌙 Dark Mode | Switch between light and dark themes. |
| 📊 Project Statistics | View the total number of available projects. |
| 🚀 Live Project Access | Open individual projects directly from the dashboard. |
| ⚡ Automatic Generation | Generate project information using a Node.js script. |
| 📱 Responsive Interface | Browse projects across different screen sizes. |

### 🔍 Project Search

Find specific projects without manually browsing the entire collection.

### 🗂️ Category-Based Navigation

Explore projects through organized categories to make discovery easier.

### 🌙 Theme Switching

Switch between light and dark themes for a comfortable browsing experience.

### 🚀 Direct Project Access

Each project provides access to its corresponding live website, allowing users to experience the project directly.

### ⚡ Automated Project Generation

Generate the project collection using a Node.js script instead of manually maintaining the website's project listing.

---

## ⚙️ How DevVault Works

DevVault follows a simple data-generation and rendering process.

A Node.js script generates the project collection, which is stored in `projects.json`. The frontend then reads this file and displays the available projects.

### 🔄 Application Workflow

```text
                 DEVVAULT WORKFLOW
                 =================

                         |
                         v
              Run generate-projects.js
                         |
                         v
               Generate projects.json
                         |
                         v
                   Open index.html
                         |
                         v
                Load projects.json
                         |
                         v
                Display All Projects
                         |
                         v
                 Search & Filtering
                         |
                         v
                  Select a Project
                         |
                         v
                Open Live Website
                         |
                         v
                       DONE
```

### Step-by-Step Explanation

**1. Project Data Generation**

Execute the Node.js script:

```bash
node generate-projects.js
```

This script prepares the project collection.

**2. JSON File Generation**

The script generates `projects.json`, which contains the project information required by the frontend.

JSON acts as the data source for the website.

**3. Frontend Initialization**

Open `index.html` through a local web server or access the deployed website.

JavaScript loads the generated JSON file.

**4. Dynamic Project Rendering**

The website reads the project information and displays all available projects in an organized interface.

**5. Project Discovery**

Users can search for projects, filter them by category, and browse the available collection.

**6. Live Project Navigation**

When a user clicks a project card, DevVault opens the corresponding live website.

---

## 🛠️ Technology Stack

DevVault uses lightweight web technologies to deliver a simple and efficient project discovery experience.

| Technology | Purpose |
|---|---|
| HTML5 | Defines the structure of the web interface. |
| CSS3 | Handles styling, layouts, themes, and responsiveness. |
| JavaScript | Manages frontend functionality and user interactions. |
| Node.js | Executes the project-generation script. |
| JSON | Stores generated project information. |
| Netlify | Hosts and deploys the live website. |

---

## 📂 Project Structure

```text
DevVault/
│
├── 📄 index.html
│   └── Main website interface
│
├── ⚙️ generate-projects.js
│   └── Project data generation script
│
├── 📄 projects.json
│   └── Generated project collection
│
├── 📁 assets/
│   └── Images, icons, and static resources
│
└── 📄 README.md
    └── Project documentation
```

*Note: This represents the primary project files. Additional files and folders may exist.*

---

## 🚀 Getting Started

Follow these instructions to set up and run DevVault locally.

### 📌 Prerequisites

Before getting started, ensure you have:

- [Node.js](https://nodejs.org/) installed.
- [Git](https://git-scm.com/) installed.
- A modern web browser.
- A code editor such as [Visual Studio Code](https://code.visualstudio.com/).

### 1. Clone the Repository

Open your terminal and execute:

```bash
git clone https://github.com/vankayalavamsi/DevVault.git
```

### 2. Navigate to the Project Directory

```bash
cd DevVault
```

### 3. Generate Project Data

Run the following command:

```bash
node generate-projects.js
```

This executes the generation script and creates the `projects.json` file.

### 4. Start a Local Server

Since the website loads JSON data using JavaScript, use a local HTTP server instead of opening the HTML file directly through the `file://` protocol.

Run:

```bash
npx serve .
```

### 5. Open the Application

Open the local URL displayed in your terminal.

Your DevVault dashboard is now ready!

---

## 🗂️ Project Categories

Projects are organized into categories to make browsing easier.

| Category | Icon | Description |
|---|---|---|
| All Projects | 🌐 | Explore the complete project collection. |
| Tools | 🛠️ | Discover useful tools and utilities. |
| Apps | 📱 | Explore web applications. |
| Games | 🎮 | Discover interactive games. |

---

## 🌟 Why DevVault?

DevVault simplifies project discovery by bringing multiple projects together into one accessible platform.

| Traditional Approach | With DevVault |
|---|---|
| Visit multiple websites individually. | Access projects from one place. |
| Search through different repositories. | Search through a centralized dashboard. |
| Find categories manually. | Browse organized project categories. |
| Open projects through separate links. | Launch projects directly from project cards. |
| Maintain separate project lists. | Generate a centralized project collection. |

---

## 🔮 Future Roadmap

DevVault is designed to grow with new ideas and improvements.

Potential future enhancements include:

- [ ] Expand the project collection.
- [ ] Introduce advanced search and sorting.
- [ ] Add project descriptions and preview images.
- [ ] Include GitHub repository links for individual projects.
- [ ] Implement bookmarking and favorites.
- [ ] Add detailed project information pages.
- [ ] Introduce project submission functionality.
- [ ] Improve loading states and error handling.
- [ ] Expand project categories.
- [ ] Improve accessibility and responsiveness.

---

## 🤝 Contributing

Contributions, suggestions, and improvements are welcome!

If you would like to improve DevVault, follow these steps.

### Contribution Guidelines

**1. Fork the repository.**

Create your own copy of the repository.

**2. Clone your fork.**

```bash
git clone https://github.com/YOUR-USERNAME/DevVault.git
```

**3. Create a new branch.**

```bash
git checkout -b feature/your-feature
```

**4. Make your changes.**

Implement your improvements or fix existing issues.

**5. Commit your changes.**

```bash
git add .
git commit -m "Add: describe your changes"
```

**6. Push your branch.**

```bash
git push origin feature/your-feature
```

**7. Create a Pull Request.**

Submit your changes to the original repository for review.

---

## 💡 Issues & Feedback

Have an idea to improve DevVault? Found a bug or unexpected behaviour?

Your feedback is valuable.

[![Report an Issue](https://img.shields.io/badge/REPORT_AN_ISSUE-DC2626?style=for-the-badge&logo=github&logoColor=white)](https://github.com/vankayalavamsi/DevVault/issues)

[![Request a Feature](https://img.shields.io/badge/REQUEST_A_FEATURE-2563EB?style=for-the-badge&logo=github&logoColor=white)](https://github.com/vankayalavamsi/DevVault/issues)

---

## 👨‍💻 Author

<div align="center">

### Vankayala Vamsi

**Developer & Creator of DevVault**

[![GitHub Profile](https://img.shields.io/badge/GitHub-View_Profile-18181B?style=for-the-badge&logo=github)](https://github.com/vankayalavamsi)

</div>

---

## ⭐ Support the Project

If you find DevVault useful or interesting, consider giving the repository a star.

Your support motivates further development and helps the project grow.

<div align="center">

[![Star DevVault](https://img.shields.io/badge/⭐_STAR_THIS_REPOSITORY-18181B?style=for-the-badge&logo=github)](https://github.com/vankayalavamsi/DevVault)

<br>

### Discover. Explore. Experience.

**One destination. Multiple projects. Endless possibilities.**

Made with ❤️ by **Vankayala Vamsi**.

</div>

// 1. Organize skills by category
const skillsData = {
    frontend: [
        { title: "HTML", img: "/images/html.png" },
        { title: "CSS", img: "/images/css.png" },
        { title: "JS", img: "/images/js.png" },
        { title: "DevExpress", img: "/images/devexpress.png" }
    ],
    backend: [
      
        { title: "SQL", img: "/images/sql.png" },
        { title: "SQL", img: "/images/mvc.png" },
    ],
    programming:[
          { title: "C++", img: "/images/cpp.png" },
        { title: "C#", img: "/images/csharp.png" },
    ]
    
};

// 2. Reusable function to render skills into a specific grid
function renderSkills(skillsArray, gridId) {
    const grid = document.getElementById(gridId);
    
    // Safety check: make sure the grid exists
    if (!grid) return;

    skillsArray.forEach(skill => {
        const card = document.createElement('div');
        card.className = 'movie-card';
        
        card.innerHTML = `
            <img src="${skill.img}" alt="${skill.title}">
        `;
        
        grid.appendChild(card);
    });
}

// 3. Run the function for both sections
document.addEventListener('DOMContentLoaded', () => {
    renderSkills(skillsData.frontend, 'frontendGrid');
    renderSkills(skillsData.backend, 'backendGrid');
    renderSkills(skillsData.programming, 'programmingGrid');
});
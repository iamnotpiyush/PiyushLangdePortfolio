// script.js
const articles = [
    {
        type: "Udemy",
        title: "Practical C++ Programming Practices",
        desc: "Instructors Emenwa Global, Zoolord Academy",
        meta: "Date May 3, 2021",
        img: "images/certificates/cpp.png",
        isVideo: false,
        link: "https://drive.google.com/file/d/1y5wt_yLe-o22yX65YZ5aVI0zAHEa-ug8/view?usp=sharing" // Added link
    },
    {
        type: "Udemy",
        title: "MySQL Database Development Mastery",
        desc: "Instructors TrevoirWilliams",
        meta: "Date Sept. 30, 2021",
        img: "images/certificates/mysql.png",
        isVideo: false,
        link: "https://drive.google.com/file/d/1avMDj8VrrpPawyn0d3O7iFXsELNpjwcM/view?usp=sharing" // Added link
    },
    {
        type: "Udemy",
        title: "Complete WordPress Website Course",
        desc: "Instructors Tanzeel Ur Rehman",
        meta: "Date Sept. 13, 2021",
        img: "images/certificates/wordpress.png",
        isVideo: false,
        link: "https://drive.google.com/file/d/19H66OHqiZ9mXG7lcKohiLQCq_cw2D-jL/view?usp=sharing" // Added link
    }
    ,
    {
        type: "CutShort",
        title: "Javascript",
        desc: "Proficiency level: Advanced",
        meta: "Date Dec. 12, 2024",
        img: "images/certificates/js.jpg",
        isVideo: false,
        link: "https://drive.google.com/file/d/1t0m0dx3sy5m5B9iGOA4uNG3jqYTpz8rn/view?usp=sharing" // Added link
    }
];

const gridContainer = document.getElementById('news-grid');

// Function to generate the HTML for each card
function renderGrid() {
    gridContainer.innerHTML = articles.map(item => `
        <a href="${item.link}" target="_blank" class="card-link">
            <article class="card">
                <div class="card-image ${item.isVideo ? 'video' : ''}">
                    <img src="${item.img}" alt="${item.title}">
                    ${item.isVideo ? '<div class="play-button">▶</div>' : ''}
                </div>
                <div class="card-content">
                    <span class="label ${item.type.toLowerCase()}">${item.type}</span>
                    <h2 class="title">${item.title}</h2>
                    <p class="description">${item.desc}</p>
                    <div class="meta">${item.meta}</div>
                </div>
            </article>
        </a>
    `).join('');
}

// Run the function
renderGrid();
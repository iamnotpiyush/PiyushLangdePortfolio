// script.js
const articles = [
    {
        type: "YouTube Mod",
        title: "YouTube that run's ad free",
        desc: "Youtubemod is a responsive React and Material-UI application that enhances the YouTube experience with category",
        meta: "Date May 3, 2021",
        img: "images/project/ytmod.png",
        isVideo: false,
        link: "https://ytmod.netlify.app/" // Add your link here
    },
    {
        type: "Sarthi",
        title: "Guiding Your Life, Inspired by Lord Krishna",
        desc: "Sarthi is a Google Maps-powered travel companion to provide personalized recommendations for hotels & dining.",
        meta: "Date Sept. 30, 2021",
        img: "images/project/srathi.png",
        isVideo: false,
        link: "https://sarthii.netlify.app/" // Add your link here
    },
    {
        type: "Mumbai 70",
        title: "To the city which never sleeps..",  
        desc: "Mumbai 70 is a hotel dining application that streamlines the customer experience by allowing users to browse menus & reserve tables",
        meta: "Date Sept. 13, 2021",
        img: "images/project/mumbai70.png",
        isVideo: false,
        link: "https://musical-truffle-d7835b.netlify.app/" // Add your link here
    }
   
];

const gridContainer = document.getElementById('news-grid');

// Function to generate the HTML for each card
function renderGrid() {
    gridContainer.innerHTML = articles.map(item => `
        <a href="${item.link}" target="_blank" rel="noopener noreferrer" class="card-link">
            <article class="card">
                <div class="card-image ${item.isVideo ? 'video' : ''}">
                    <img src="${item.img}" alt="${item.title}">
                    ${item.isVideo ? '<div class="play-button">▶</div>' : ''}
                </div>
                <div class="card-content">
                    <span class="label ${item.type.toLowerCase().replace(/\s+/g, '-')}">${item.type}</span>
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
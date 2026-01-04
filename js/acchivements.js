const awardsData = [
    {
        theme: 'theme-dark',
        title: 'Spot Award',
        date: '26/09/2025',
        // Replace placeholders below with actual image paths
        mainImgSrc: 'images/acchivements/spot.jpeg', 
        smallCardImgSrc: 'images/acchivements/spot_certificate.jpeg',
        company: 'Fendahl Technology',
        caption: 'Recognized for swift, adaptive learning.',
        p1: 'Received a Spot Award at Fendahl Technology in recognition of my ability to quickly learn and adapt to new challenges.',
        p2: 'This recognition motivates me to continue growing and delivering high-quality results within the organization.'
    },
    {
        theme: 'theme-pink',
        title: '1st Prize at the Microsoft EduNet',
        date: '26/09/2025',
         // Replace placeholders below with actual image paths
        mainImgSrc: 'images/acchivements/microsoft.png',
        smallCardImgSrc: 'images/acchivements/microsoftaward.png',
        company: 'Microsoft EduNet Tech-Saksham',
        caption: 'Top Technical Presenter.',
        p1: 'Awarded 1st prize at the Microsoft EduNet Tech-Saksham regional competition, demonstrating excellence in technical problem-solving and innovation.',
        p2: 'In addition to the win, I was humbled to receive special appreciation for being the Best Presenter among all participants. This dual recognition validates both my technical execution and my ability to communicate complex solutions clearly.'
    },
     {
        theme: 'theme-dark',
        title: 'Consolation Prize',
        date: '26/09/2025',
        // Replace placeholders below with actual image paths
        mainImgSrc: 'images/acchivements/debet.png', 
        smallCardImgSrc: 'images/acchivements/debet_award.png',
        company: 'Circular Economy Campaign 2023 - Vidarbha',
        caption: 'Recognized for swift, adaptive learning.',
        p1: 'Honored to represent my college, YCCE, at a debate competition held under "Circular Economy Campaign 2023 - Vidarbha" where I secured a consolation prize among a field of talented speakers',
        p2: 'Was grateful to have walked away with both a trophy and a cash prize.'
    }
];

const container = document.getElementById('awards-container');

awardsData.forEach(award => {
    // We create the HTML structure using template literals
    const cardHTML = `
        <section class="award-card ${award.theme}">
            <h1 class="award-title">${award.title}</h1>
            
            <div class="card-body">
                <div class="image-side">
                    <img src="${award.mainImgSrc}" alt="Award Presentation" class="award-image">
                    <div class="image-caption">
                        <p class="company-name">${award.company}</p>
                        <h2 class="caption-heading">${award.caption}</h2>
                    </div>
                </div>

                <div class="info-side">
                    <div class="description">
                        <p>${award.p1}</p>
                        <p>${award.p2}</p>
                        
                        <img src="${award.smallCardImgSrc}" alt="Additional Award Details" class="small-card-image">
                    </div>
                </div>
            </div>
        </section>
    `;
    // Append the new card to the container
    container.innerHTML += cardHTML;
});
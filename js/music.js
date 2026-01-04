document.querySelectorAll('.genre-btn').forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        document.querySelectorAll('.genre-btn').forEach(btn => {
            btn.style.backgroundColor = '#2a2a2a';
            btn.style.border = 'none';
        });

        // Add active style to clicked button
        button.style.backgroundColor = '#444';
        button.style.border = '1px solid #fff';
        
        console.log(`Filtering by: ${button.innerText}`);
    });
});
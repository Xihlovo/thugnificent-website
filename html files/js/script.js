document.addEventListener("DOMContentLoaded", function() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const closeBtn = document.querySelector('.close-btn');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    
    let currentIndex = 0;
    const images = [];

    // Gather all image sources
    galleryItems.forEach((item, index) => {
        images.push(item.getAttribute('href'));
        
        // When clicked, open lightbox
        item.addEventListener('click', function(e) {
            e.preventDefault(); // Stop the browser from just opening the image file
            currentIndex = index;
            updateLightbox();
            lightbox.classList.add('active');
        });
    });

    // Update the image in the lightbox
    function updateLightbox() {
        lightboxImg.src = images[currentIndex];
    }

    // Close Lightbox
    closeBtn.addEventListener('click', () => {
        lightbox.classList.remove('active');
    });

    // Next Image
    nextBtn.addEventListener('click', () => {
        currentIndex++;
        if (currentIndex >= images.length) {
            currentIndex = 0; // Loop back to start
        }
        updateLightbox();
    });

    // Previous Image
    prevBtn.addEventListener('click', () => {
        currentIndex--;
        if (currentIndex < 0) {
            currentIndex = images.length - 1; // Loop to end
        }
        updateLightbox();
    });

    // Close if clicking outside the image
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            lightbox.classList.remove('active');
        }
    });
});
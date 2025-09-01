// When an image is clicked, show the lightbox with the clicked image
document.querySelectorAll('.image-item').forEach(item => {
    item.addEventListener('click', function() {
        const imgSrc = this.querySelector('img').src;
        const lightbox = document.getElementById('lightbox');
        const lightboxImg = document.getElementById('lightbox-img');
        const enquireBtn = document.getElementById('enquire-btn');

        // Set the lightbox image source to the clicked image's source
        lightbox.style.display = 'flex';
        lightboxImg.src = imgSrc;

        // Update the 'Do you need this structure?' button to send an email with the image
        enquireBtn.onclick = function() {
            window.location.href = `mailto:vimalkumar.s1510@gmail.com?subject=Enquiry%20about%20structure&body=I%20am%20interested%20in%20this%20structure:%20${imgSrc}`;
        };
    });
});

// Close the lightbox when the close button is clicked
document.getElementById('close-lightbox').addEventListener('click', function() {
    const lightbox = document.getElementById('lightbox');
    lightbox.style.display = 'none';
});

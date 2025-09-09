console.log("UrShip script loaded successfully.");

document.addEventListener('DOMContentLoaded', () => {
    const ctaButton = document.getElementById('cta-button');

    if (ctaButton) {
        ctaButton.addEventListener('click', () => {
            alert('Thank you for your interest! This is a demo website to test Cloudflare features.');
        });
    }

    console.log("DOM fully loaded and parsed.");
});

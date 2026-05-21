// Wait for the HTML document to fully load in the browser
document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Grab all the filter buttons and all the portfolio cards from the page
    const filterButtons = document.querySelectorAll(".filter-btn");
    const portfolioCards = document.querySelectorAll(".portfolio-card");

    // 2. Loop through each button to listen for when it gets clicked 🖱️
    filterButtons.forEach(button => {
        button.addEventListener("click", () => {
            
            // Remove the 'active' highlighted styling from the old button
            filterButtons.forEach(btn => btn.classList.remove("active"));
            
            // Add the 'active' highlight style to the button that was just clicked
            button.classList.add("active");

            // Get the specific category target name from the clicked button's attribute
            const targetCategory = button.getAttribute("data-target");

            // 3. Loop through every single artwork card to show or hide it 🖼️
            portfolioCards.forEach(card => {
                // Get the card's hidden category tag
                const cardCategory = card.getAttribute("data-category");

                // If "ALL ART" is selected, or if the card matches the target button, show it!
                if (targetCategory === "all" || cardCategory === targetCategory) {
                    card.style.display = "flex"; // Restores its layout positioning
                    
                    // Trigger a tiny delay before fading in to make the transition look fluid
                    setTimeout(() => {
                        card.style.opacity = "1";
                        card.style.transform = "scale(1)";
                    }, 10);
                    
                } else {
                    // Otherwise, smoothly fade it out and compress it slightly
                    card.style.opacity = "0";
                    card.style.transform = "scale(0.95)";
                    
                    // After the fade animation finishes, completely hide it from the grid layout
                    setTimeout(() => {
                        card.style.display = "none";
                    }, 300); // Matches the 0.3s CSS transition speed perfectly!
                }
            });
        });
    });
    // --- 🧊 Lightbox Modals Integration Code ---
    const lightbox = document.getElementById("lightbox-modal");
    const lightboxImg = document.getElementById("lightbox-img");
    const lightboxCaption = document.getElementById("lightbox-caption");
    const imageSlots = document.querySelectorAll(".card-image-slot");
    const closeBtn = document.querySelector(".lightbox-close");

    // Click on any card slot to extract its content and pop open the full image!
    imageSlots.forEach(slot => {
        slot.addEventListener("click", () => {
            const imgInside = slot.querySelector("img");
            // Pull the sibling h3 text content inside the portfolio card parent container
            const cardParent = slot.closest(".portfolio-card");
            const titleText = cardParent.querySelector("h3").textContent;

            if (imgInside) {
                lightboxImg.src = imgInside.src;
                lightboxImg.alt = imgInside.alt;
                lightboxCaption.textContent = titleText;
                
                lightbox.classList.add("active");
            }
        });
    });

    // Dismiss lightbox by clicking the close button ✖️
    closeBtn.addEventListener("click", () => {
        lightbox.classList.remove("active");
    });

    // Dismiss lightbox by clicking anywhere on the background velvet mask!
    lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) {
            lightbox.classList.remove("active");
        }
    });
});
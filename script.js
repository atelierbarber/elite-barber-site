
// ======================================
// ELITE BARBER PRO - COMPLETE JAVASCRIPT
// ======================================

// Change this to the real WhatsApp number.
// Use country code, without + or spaces.
const WHATSAPP_NUMBER = "212600000000";


// 1. MOBILE MENU

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {

    menuToggle.addEventListener("click", () => {
        const isOpen = mainNav.classList.toggle("open");

        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    mainNav.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            mainNav.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });
}


// 2. HEADER SCROLL EFFECT

const siteHeader = document.getElementById("siteHeader");

function updateHeader() {
    if (siteHeader) {
        siteHeader.classList.toggle("scrolled", window.scrollY > 40);
    }
}

window.addEventListener("scroll", updateHeader);
updateHeader();


// 3. SMOOTH SCROLLING

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", event => {

        const targetId = link.getAttribute("href");

        if (!targetId || targetId === "#") return;

        const target = document.querySelector(targetId);

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
});


// 4. HAIRSTYLE FILTERS

const filterButtons = document.querySelectorAll(".style-filter");
const hairstyleCards = document.querySelectorAll(".hairstyle-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        const selectedCategory = button.dataset.filter;

        filterButtons.forEach(filter => {
            filter.classList.remove("active");
        });

        button.classList.add("active");

        hairstyleCards.forEach(card => {

            const category = card.dataset.category;

            if (
                selectedCategory === "all" ||
                selectedCategory === category
            ) {
                card.classList.remove("hidden");
            } else {
                card.classList.add("hidden");
            }

        });

    });

});


// 5. SELECT A HAIRSTYLE FOR BOOKING

const selectedStyleInput = document.getElementById("selectedStyle");

document.querySelectorAll(".style-book").forEach(button => {

    button.addEventListener("click", () => {

        const styleName = button.dataset.style;

        if (selectedStyleInput) {
            selectedStyleInput.value = styleName;
        }

    });

});


// 6. SET MINIMUM BOOKING DATE TO TODAY

const bookingDate = document.getElementById("bookingDate");

if (bookingDate) {

    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    bookingDate.min = `${year}-${month}-${day}`;

}


// 7. WHATSAPP BOOKING FORM

const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {

    bookingForm.addEventListener("submit", event => {

        event.preventDefault();

        const name = document.getElementById("customerName").value.trim();
        const service = document.getElementById("serviceChoice").value;
        const date = document.getElementById("bookingDate").value;
        const time = document.getElementById("bookingTime").value;
        const style = document.getElementById("selectedStyle").value || "Not selected";
        const notes = document.getElementById("bookingNotes").value.trim();

        if (!name || !service || !date || !time) {
            alert("Please complete all required fields.");
            return;
        }

        if (bookingDate && date < bookingDate.min) {
            alert("Please choose today or a future date.");
            return;
        }

        const message =
`Hello ELITE BARBER!

I would like to request an appointment.

Name: ${name}
Service: ${service}
Date: ${date}
Time: ${time}
Hairstyle: ${style}
Notes: ${notes || "None"}

Please confirm my appointment.`;

        const whatsappURL =
            `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

        window.open(whatsappURL, "_blank", "noopener,noreferrer");

    });

}


// 8. BACK TO TOP BUTTON

const backToTop = document.getElementById("backToTop");

if (backToTop) {

    window.addEventListener("scroll", () => {

        backToTop.classList.toggle("visible", window.scrollY > 400);

    });

    backToTop.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


// 9. REVEAL ANIMATIONS

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                revealObserver.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.12
    });

    document.querySelectorAll(
        ".service-card, .hairstyle-card, .about-content, .about-image"
    ).forEach(element => {

        element.classList.add("reveal");
        revealObserver.observe(element);

    });

}


// 10. AUTOMATIC FOOTER YEAR

const currentYear = document.getElementById("currentYear");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}


// 11. BROKEN IMAGE FALLBACK

document.querySelectorAll("img").forEach(img => {

    img.addEventListener("error", () => {

        img.style.display = "none";
        img.parentElement.classList.add("image-placeholder");

    });

});


console.log("ELITE BARBER PRO loaded successfully!");

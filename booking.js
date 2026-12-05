/* ELITE BARBER - BOOKING PAGE */

// WhatsApp is intentionally disabled until the salon's real number is added.
// Later, enter the country code and number only: no + sign, spaces, or dashes.
const WHATSAPP_NUMBER = "";

const form = document.getElementById("bookingForm");
const nameInput = document.getElementById("customerName");
const serviceInput = document.getElementById("serviceChoice");
const styleInput = document.getElementById("selectedStyle");
const dateInput = document.getElementById("bookingDate");
const timeInput = document.getElementById("bookingTime");
const notesInput = document.getElementById("bookingNotes");
const errorBox = document.getElementById("bookingError");
const resultBox = document.getElementById("bookingResult");
const whatsappLink = document.getElementById("whatsappLink");
const editButton = document.getElementById("editRequest");

// Read the chosen hairstyle from styles.html, for example:
// booking.html?style=Curly%20Low%20Taper
const params = new URLSearchParams(window.location.search);
const requestedStyle = params.get("style");

if (requestedStyle && styleInput) {
    const matchingOption = Array.from(styleInput.options).find(
        option => option.value.toLowerCase() === requestedStyle.trim().toLowerCase()
    );

    if (matchingOption) {
        styleInput.value = matchingOption.value;
    } else {
        const otherOption = Array.from(styleInput.options).find(
            option => option.value === "Another style / bring a reference"
        );
        if (otherOption) styleInput.value = otherOption.value;
    }
}

// Prevent selecting a date in the past.
if (dateInput) {
    const now = new Date();
    const localToday = [
        now.getFullYear(),
        String(now.getMonth() + 1).padStart(2, "0"),
        String(now.getDate()).padStart(2, "0")
    ].join("-");
    dateInput.min = localToday;
}

if (form) {
    form.addEventListener("submit", event => {
        event.preventDefault();
        errorBox.textContent = "";

        const customerName = nameInput.value.trim();
        const service = serviceInput.value;
        const hairstyle = styleInput.value || "Not selected";
        const date = dateInput.value;
        const time = timeInput.value;
        const notes = notesInput.value.trim();

        if (!customerName || !service || !date || !time) {
            errorBox.textContent = "Please complete your name, service, date, and time.";
            return;
        }

        if (dateInput.min && date < dateInput.min) {
            errorBox.textContent = "Please choose today or a future date.";
            return;
        }

        if (!/^\d{8,15}$/.test(WHATSAPP_NUMBER)) {
            errorBox.textContent = "The salon WhatsApp number has not been configured yet.";
            return;
        }

        const message = [
            "Hello ELITE BARBER!",
            "I would like to request an appointment.",
            "",
            `Name: ${customerName}`,
            `Service: ${service}`,
            `Hairstyle: ${hairstyle}`,
            `Preferred date: ${date}`,
            `Preferred time: ${time}`,
            `Notes: ${notes || "None"}`,
            "",
            "Please let me know if this time is available. Thank you!"
        ].join("\n");

        const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
        whatsappLink.href = whatsappURL;

        // Show the prepared request. The customer must still press Send in WhatsApp.
        form.hidden = true;
        resultBox.hidden = false;
        resultBox.scrollIntoView({ behavior: "smooth", block: "center" });
    });
}

if (editButton) {
    editButton.addEventListener("click", () => {
        resultBox.hidden = true;
        form.hidden = false;
        form.scrollIntoView({ behavior: "smooth", block: "start" });
    });
}

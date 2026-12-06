/* MOBILE BARBER - BOOKING FORM
   WhatsApp remains disabled until the salon's real number is supplied. */
(() => {
  const WHATSAPP_NUMBER = '212713838977'; // Morocco: 0713838977 converted to international format.

  const form = document.getElementById('bookingForm');
  if (!form) return;

  const nameInput = document.getElementById('customerName');
  const serviceInput = document.getElementById('serviceChoice');
  const styleInput = document.getElementById('selectedStyle');
  const areaInput = document.getElementById('visitArea');
  const addressInput = document.getElementById('visitAddress');
  const dateInput = document.getElementById('bookingDate');
  const timeInput = document.getElementById('bookingTime');
  const notesInput = document.getElementById('bookingNotes');
  const errorBox = document.getElementById('bookingError');
  const resultBox = document.getElementById('bookingResult');
  const whatsappLink = document.getElementById('whatsappLink');
  const editButton = document.getElementById('editRequest');
  const t = key => window.MobileBarberI18n ? window.MobileBarberI18n.t(key) : key;

  const params = new URLSearchParams(window.location.search);
  const requestedStyle = params.get('style');
  if (requestedStyle && styleInput) {
    const match = Array.from(styleInput.options).find(option =>
      option.value.toLowerCase() === requestedStyle.trim().toLowerCase()
    );
    if (match) styleInput.value = match.value;
  }

  if (dateInput) {
    const now = new Date();
    dateInput.min = [now.getFullYear(), String(now.getMonth() + 1).padStart(2, '0'), String(now.getDate()).padStart(2, '0')].join('-');
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    errorBox.textContent = '';

    const name = nameInput.value.trim();
    const service = serviceInput.value;
    const style = styleInput.value || 'Not selected';
    const area = areaInput.value.trim();
    const address = addressInput.value.trim();
    const date = dateInput.value;
    const time = timeInput.value;
    const notes = notesInput.value.trim();

    if (!name || !service || !area || !date || !time) {
      errorBox.textContent = t('errorRequired');
      return;
    }
    if (dateInput.min && date < dateInput.min) {
      errorBox.textContent = t('errorPast');
      return;
    }
    if (!/^\d{8,15}$/.test(WHATSAPP_NUMBER)) {
      errorBox.textContent = t('errorNoNumber');
      return;
    }

    const selectedServiceText = serviceInput.options[serviceInput.selectedIndex].text;
    const selectedStyleText = styleInput.options[styleInput.selectedIndex].text;
    const message = [
      'Hello Mobile Barber!',
      'I would like to request a mobile barber visit.',
      '',
      `Name: ${name}`,
      `Service: ${selectedServiceText}`,
      `Hairstyle: ${selectedStyleText || style}`,
      `City / area: ${area}`,
      `Address / landmark: ${address || 'Will share later'}`,
      `Preferred date: ${date}`,
      `Preferred time: ${time}`,
      `Notes: ${notes || 'None'}`,
      '',
      'Please confirm availability. Thank you!'
    ].join('\n');

    whatsappLink.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    form.hidden = true;
    resultBox.hidden = false;
    resultBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  if (editButton) {
    editButton.addEventListener('click', () => {
      resultBox.hidden = true;
      form.hidden = false;
      form.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }
})();

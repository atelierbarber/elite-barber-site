/* ATELIER BARBER - APPOINTMENT PREVIEW (NO CONTACT NUMBER CONFIGURED) */
(() => {
  const form = document.getElementById('bookingForm');
  if (!form) return;

  const nameInput = document.getElementById('customerName');
  const serviceInput = document.getElementById('serviceChoice');
  const styleInput = document.getElementById('selectedStyle');
  const dateInput = document.getElementById('bookingDate');
  const timeInput = document.getElementById('bookingTime');
  const notesInput = document.getElementById('bookingNotes');
  const errorBox = document.getElementById('bookingError');
  const resultBox = document.getElementById('bookingResult');
  const summaryBox = document.getElementById('bookingSummary');
  const editButton = document.getElementById('editRequest');
  const t = key => window.AtelierBarberI18n ? window.AtelierBarberI18n.t(key) : key;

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
    const styleText = styleInput.options[styleInput.selectedIndex].text;
    const date = dateInput.value;
    const time = timeInput.value;
    const notes = notesInput.value.trim();

    if (!name || !service || !date || !time) {
      errorBox.textContent = t('errorRequired');
      return;
    }
    if (dateInput.min && date < dateInput.min) {
      errorBox.textContent = t('errorPast');
      return;
    }

    const serviceText = serviceInput.options[serviceInput.selectedIndex].text;
    const lines = [
      `${t('summaryName')}: ${name}`,
      `${t('summaryService')}: ${serviceText}`,
      `${t('summaryStyle')}: ${styleText}`,
      `${t('summaryDate')}: ${date}`,
      `${t('summaryTime')}: ${time}`,
      `${t('summaryNotes')}: ${notes || '—'}`
    ];
    summaryBox.textContent = lines.join('\n');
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

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#primary-nav');

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!open));
    menuButton.setAttribute('aria-label', open ? 'Open menu' : 'Close menu');
    navigation.classList.toggle('is-open', !open);
  });
  navigation.addEventListener('click', event => {
    if (event.target.closest('a')) {
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open menu');
      navigation.classList.remove('is-open');
    }
  });
}

document.querySelector('#year').textContent = new Date().getFullYear();

const photoDialog = document.querySelector('#photo-dialog');
const dialogImage = document.querySelector('#dialog-image');
const dialogCaption = document.querySelector('#dialog-caption');
const dialogClose = document.querySelector('.dialog-close');

document.querySelectorAll('.photo-open').forEach(button => {
  button.addEventListener('click', () => {
    dialogImage.src = button.dataset.photo;
    dialogImage.alt = button.getAttribute('aria-label') || 'Tiwa Tiwa food';
    dialogCaption.textContent = button.dataset.caption || '';
    photoDialog.showModal();
  });
});

if (dialogClose && photoDialog) {
  dialogClose.addEventListener('click', () => photoDialog.close());
  photoDialog.addEventListener('click', event => {
    if (event.target === photoDialog) photoDialog.close();
  });
}

const inquiryForm = document.querySelector('#inquiry-form');
const formStatus = document.querySelector('#form-status');
if (inquiryForm && formStatus) {
  inquiryForm.addEventListener('submit', async event => {
    event.preventDefault();
    const values = new FormData(inquiryForm);
    const lines = [
      'Tiwa Tiwa order inquiry',
      `Order type: ${values.get('orderType') || 'Not specified'}`,
      `Date: ${values.get('date') || 'Not specified'}`,
      `Guest count: ${values.get('guests') || 'Not specified'}`,
      `City or US ZIP: ${values.get('area') || 'Not specified'}`,
      `Pickup or delivery: ${values.get('fulfillment') || 'Not sure yet'}`,
      `Budget: ${values.get('budget') || 'Not specified'}`,
      `Servings: ${values.get('servings') || 'Same as guest count / not specified'}`,
      `Dishes: ${values.get('details') || 'Not specified'}`,
      `Spice preference: ${values.get('spice') || 'Not specified'}`,
      `Allergies or dietary notes: ${values.get('allergies') || 'None listed'}`,
      `Name: ${values.get('customerName') || 'Not specified'}`,
      `Phone: ${values.get('phone') || 'Not specified'}`,
      `Email: ${values.get('email') || 'Not provided'}`
    ];
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      formStatus.textContent = 'Inquiry copied. Paste it into a message to Tiwa Tiwa once the contact details are added.';
      formStatus.classList.add('is-copied');
    } catch {
      formStatus.textContent = 'Copy is unavailable in this browser. Please note your date, guest count, area, dishes and any allergies for your inquiry.';
      formStatus.classList.remove('is-copied');
    }
  });
}


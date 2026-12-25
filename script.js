// Photo gallery: [category, Google Drive file id, caption].
// To move a photo, change its category: Tourist places, Vehicles, Food or More photos.
const PHOTOS = [
  ['Tourist places', '1GCwHufeKSqI--mYyVgNYZgo3JFJpVrS8', 'Nine Arches Bridge'],
  ['Tourist places', '1kc2kJ7RseNplD-zX1xvTpOchGEt-TZha', 'Galle Fort'],
  ['Tourist places', '1SdnpjUFHsTtYc8aMFyfzcYV7eU1xS4nA', 'Galle Fort'],
  ['Tourist places', '1jdDGlJ0aosBjE7MnJ2hMCzikRNCxFeqU', 'Mirissa Beach'],
  ['Tourist places', '1c-zWB9oiVuc3tn4WXtc_39CE0FLkQyIe', 'Mirissa Beach'],
  ['Tourist places', '1ZaVnEdEK6ljfufJC_YvQTaBq8uONkWNJ', 'Tea Estate'],
  ['Vehicles', '1nZ0jtBt2fjL0dtNY1_wOClRwVWoQt4yb', 'Our car, rear view'],
  ['Vehicles', '1WmMBKaNJaShokh_Pj7-hwZ41v68t8FYY', 'Our car, front view'],
  ['Vehicles', '1WNLRt6RDW8XdxSjYy4Rm0OXqKmQmg1Cg', 'Our car at a temple'],
  ['Vehicles', '1l9pihTozYECHuJtJS6Wr6Gy0BKnfiT8H', 'Our car beside a temple wall'],
  ['Vehicles', '1WizgwgNrVkBbzzFMvQIQr14JhrGOBT5q', 'Our car in the city'],
  ['Vehicles', '18-mLH3IqLXDMLkYV4zzW3CANLthJdSYP', 'Our car, close up'],
  ['More photos', '1uTqEeShSjJisEpJsG16VkboXWvRXCMC8', 'Tour photo 7'],
  ['More photos', '1nvHIHqQQfWLBwFAsYRWZJhih73B1ESC9', 'Tour photo 8'],
  ['More photos', '1-3SRQm2P02rDHeEiZp9nmCEyTtKkCxQD', 'Tour photo 9'],
  ['More photos', '1IC9OVBkeAX45Vyws8KUqhCvPvN8A5SlE', 'Tour photo 10'],
];
(function () {
  const box = document.getElementById('photos');
  // Sections appear in this order; a section with no photos is skipped.
  const ORDER = ['Tourist places', 'Vehicles', 'Food', 'More photos'];
  ORDER.forEach(cat => {
    const list = PHOTOS.filter(p => p[0] === cat);
    if (!list.length) return;
    const h = document.createElement('h3');
    h.textContent = cat;
    const grid = document.createElement('div');
    grid.className = 'photos';
    list.forEach(p => {
      const img = document.createElement('img');
      img.src = 'https://drive.google.com/thumbnail?id=' + p[1] + '&sz=w1600';
      img.alt = p[2]; img.title = p[2]; img.loading = 'lazy';
      img.referrerPolicy = 'no-referrer';
      grid.append(img);
    });
    box.append(h, grid);
  });
})();

// WhatsApp number that receives bookings (country code, no + or leading 0)
const WHATSAPP = '94768114660';

document.getElementById('viewBtn').addEventListener('click', function () {
  location.href = '#packages';
});

// Booking form: no past dates, on-page confirmation, saved in this browser
const form = document.getElementById('book');
const fields = form.querySelectorAll('input, select');
const dateField = form.querySelector('input[type="date"]');
const now = new Date();
dateField.min = new Date(now - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);

const message = document.createElement('p');
message.id = 'bookMsg';
message.setAttribute('role', 'status');
const cancelBtn = document.createElement('button');
cancelBtn.type = 'button';
cancelBtn.id = 'cancelBtn';
cancelBtn.textContent = 'Clear booking details';
cancelBtn.hidden = true;
form.append(message, cancelBtn);

function showBooking(b) {
  message.textContent = b ? 'Booking saved: ' + b[0] + ', ' + b[3] + ', ' + b[2] + ', ' + b[4] + ' day(s), pickup at ' + b[5] + '.' : '';
  cancelBtn.hidden = !b;
}

form.addEventListener('submit', function (event) {
  event.preventDefault();
  const booking = Array.from(fields, f => f.value);
  try { localStorage.setItem('booking', JSON.stringify(booking)); } catch (e) {}
  showBooking(booking);
  form.reset();

  // Open WhatsApp with the details filled in
  const labels = ['Name', 'Email', 'Date', 'Vehicle', 'Number of days', 'Pickup location'];
  const text = 'New booking - RM Ceylon Journeys\n' + labels.map((l, i) => l + ': ' + booking[i]).join('\n');
  const url = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(text);
  if (!window.open(url, '_blank')) location.href = url;
  message.textContent += ' Press Send in WhatsApp to complete your booking.';
});

cancelBtn.addEventListener('click', function () {
  try { localStorage.removeItem('booking'); } catch (e) {}
  showBooking(null);
});

try {
  const saved = JSON.parse(localStorage.getItem('booking'));
  if (Array.isArray(saved)) showBooking(saved);
} catch (e) {}

// Click a photo to enlarge it
const viewer = document.createElement('dialog');
const bigImage = document.createElement('img');
viewer.append(bigImage);
document.body.append(viewer);
viewer.addEventListener('click', () => viewer.close());
document.addEventListener('click', e => {
  const img = e.target.closest('.photos img, .card img');
  if (!img) return;
  bigImage.src = img.src;
  bigImage.alt = img.alt;
  viewer.showModal();
});

// Back to top button
const topBtn = document.createElement('button');
topBtn.id = 'topBtn';
topBtn.textContent = '↑';
topBtn.setAttribute('aria-label', 'Back to top');
topBtn.hidden = true;
document.body.append(topBtn);
topBtn.addEventListener('click', () => window.scrollTo({ top: 0 }));
window.addEventListener('scroll', () => { topBtn.hidden = window.scrollY < 400; });

// Hide pictures whose file is missing; they show again once the file is added
document.addEventListener('error', e => {
  if (e.target.tagName === 'IMG') e.target.style.display = 'none';
}, true);
document.querySelectorAll('.card img').forEach(img => {
  if (img.complete && img.naturalWidth === 0) img.style.display = 'none';
});

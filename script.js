document.getElementById('viewBtn').addEventListener('click', function () {
  location.href = '#packages';
});

document.getElementById('book').addEventListener('submit', function (event) {
  event.preventDefault();
  alert('Thank you! We will contact you soon.');
});

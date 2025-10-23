const form = document.getElementById('myForm');
const mainContent = document.getElementById('main-content');
const successMsg = document.getElementById('successMessage');

form.addEventListener('submit', function(e) {
  e.preventDefault(); // stop default submission

  // Check all required fields
  const isValid = form.checkValidity();
  if (!isValid) {
    form.reportValidity(); // show browser validation
  } else {
    // Hide the form and show success message
    mainContent.style.display = 'none';
    successMsg.style.display = 'block';
  }
});
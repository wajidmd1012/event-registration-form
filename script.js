const form = document.getElementById('regForm');
form.addEventListener('submit', function(e){
  e.preventDefault();
  let valid = true;
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const year = document.getElementById('year').value;
  const workshop = document.querySelector('input[name="workshop"]:checked');
  const terms = document.getElementById('terms').checked;

  function show(id, msg){
    document.getElementById(id).textContent = msg;
    if(msg) valid = false;
  }

  show('nameError', name ? '' : '❌ Name is required');
  show('emailError', !email ? '❌ Email is required' : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? '❌ Enter valid email' : '');
  show('phoneError', !phone ? '❌ Phone is required' : !/^[0-9]{10}$/.test(phone) ? '❌ Enter 10-digit phone' : '');
  show('yearError', year ? '' : '❌ Please select year');
  show('workshopError', workshop ? '' : '❌ Please select a workshop');
  show('termsError', terms ? '' : '❌ You must agree to terms');

  if(valid){
    form.hidden = true;
    const summary = document.getElementById('summary');
    summary.hidden = false;
    document.getElementById('summaryText').textContent = `Name: ${name}, Email: ${email}, Phone: ${phone}, Year: ${year}, Workshop: ${workshop.value}`;
  }
});

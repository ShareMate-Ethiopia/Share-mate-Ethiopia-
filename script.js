// Simple frontend handlers for mock signup forms
document.addEventListener('DOMContentLoaded', function(){
  const ownerForm = document.getElementById('ownerForm');
  const renterForm = document.getElementById('renterForm');
  function handleSubmit(e, role){
    e.preventDefault();
    const form = e.target;
    const data = Array.from(new FormData(form)).reduce((obj,[k,v])=>{obj[k]=v;return obj},{role});
    // For pilot, simply show confirmation and log to console.
    alert('Thanks! Your signup has been received. ShareMate team will contact you for onboarding.');
    console.log('Signup received:', data);
    form.reset();
  }
  ownerForm.addEventListener('submit', (e)=>handleSubmit(e,'owner'));
  renterForm.addEventListener('submit', (e)=>handleSubmit(e,'renter'));
});
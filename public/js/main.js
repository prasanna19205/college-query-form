document.addEventListener('DOMContentLoaded', ()=>{
  const signup = document.getElementById('signupForm');
  if (signup){
    signup.addEventListener('submit', (e)=>{
      const pw = signup.querySelector('input[name="password"]').value || '';
      if (pw.length < 6){ e.preventDefault(); alert('Password must be at least 6 characters'); }
    });
  }
});

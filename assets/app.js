// Lightweight client-side handling.
// This demo form does not submit anywhere by default.
// Replace with your endpoint or form provider as needed.
(function(){
  const form = document.getElementById('activationForm');
  if(!form) return;

  form.addEventListener('submit', function(e){
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    const out = document.getElementById('formOutput');
    if(out){
      out.textContent = "Activation request captured locally (demo).\n\n" + JSON.stringify(data, null, 2);
      out.style.display = "block";
    }
    form.reset();
  });
})();

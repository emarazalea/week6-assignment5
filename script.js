document.getElementById("partyForm").addEventListener("submit", function(e) {
  e.preventDefault();

  // DOM selection
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const costume = document.getElementById("costume").value;
  const timeSlot = document.querySelector('input[name="time"]:checked');
  const addons = Array.from(document.querySelectorAll('input[name="addons"]:checked')).map(cb => cb.value);

  // Validation
  if (!name || !email || !costume || !timeSlot) {
    alert("Please fill out all required fields.");
    return;
  }

  // DOM manipulation
  const confirmation = document.getElementById("confirmation");
  confirmation.innerHTML = `
    <p>Thanks, <strong>${name}</strong>! You're registered as a <strong>${costume}</strong>.</p>
    <p>We'll see you at the <strong>${timeSlot.value}</strong> slot with ${addons.length ? addons.join(", ") : "no add-ons"}!</p>
  `;
});

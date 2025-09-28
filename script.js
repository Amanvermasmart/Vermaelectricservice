// WhatsApp + EmailJS settings
const WHATSAPP_NUMBER = "919170543177"; // ✅ tumhara number
const OWNER_EMAIL = "amanve9170@gmail.com"; // ✅ tumhara email

// Agar tum EmailJS use karna chahte ho to yeh IDs apne EmailJS account se replace karo
const EMAILJS_SERVICE_ID = "YOUR_EMAILJS_SERVICE_ID";
const EMAILJS_TEMPLATE_ID = "YOUR_EMAILJS_TEMPLATE_ID";
const EMAILJS_USER_ID = "YOUR_EMAILJS_USER_ID"; // public key

// Init EmailJS (optional)
if(window.emailjs && EMAILJS_USER_ID !== "YOUR_EMAILJS_USER_ID"){
  emailjs.init(EMAILJS_USER_ID);
}

document.getElementById("bookingForm").addEventListener("submit", function(e){
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const address = document.getElementById("address").value.trim();
  const pincode = document.getElementById("pincode").value.trim();
  const mobile = document.getElementById("mobile").value.trim();
  const email = document.getElementById("email").value.trim();
  const service = document.getElementById("service").value;
  const rooms = document.getElementById("rooms").value;
  const notes = document.getElementById("notes").value.trim();

  const summary = `Name: ${name}\nAddress: ${address}\nPincode: ${pincode}\nMobile: ${mobile}\nEmail: ${email}\nService: ${service}\nRooms: ${rooms}\nNotes: ${notes}`;

  // WhatsApp message
  const waMessage = encodeURIComponent(`New booking for Verma Electric Service:\n${summary}`);
  const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${waMessage}`;
  window.open(waUrl, "_blank");

  // EmailJS (optional)
  if(window.emailjs && EMAILJS_SERVICE_ID !== "YOUR_EMAILJS_SERVICE_ID"){
    const params = {
      customer_name: name,
      customer_address: address,
      customer_pincode: pincode,
      customer_mobile: mobile,
      customer_email: email,
      service: service,
      rooms: rooms,
      notes: notes,
      owner_email: OWNER_EMAIL
    };
    emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, params)
      .then(()=>{ document.getElementById("status").textContent = "Booking sent! WhatsApp + Email notification sent."; })
      .catch(()=>{ document.getElementById("status").textContent = "Booking sent on WhatsApp. Email failed (check EmailJS setup)."; });
  } else {
    document.getElementById("status").textContent = "Booking sent on WhatsApp! (Email not configured)";
  }

  // Reset form
  document.getElementById("bookingForm").reset();
});

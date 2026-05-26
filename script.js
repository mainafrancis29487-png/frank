document.getElementById("appointmentForm").addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Thank you for contacting Frank's Hospital.");
    this.reset();
  });
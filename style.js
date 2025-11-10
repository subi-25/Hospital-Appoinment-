document.getElementById("appointmentForm").addEventListener("submit", function(event) {
  event.preventDefault();

  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let department = document.getElementById("department").value;
  let date = document.getElementById("date").value;
  let time = document.getElementById("time").value;

  if (name && email && date && time) {
    // Create appointment object
    let appointment = {
      name: name,
      email: email,
      department: department,
      date: date,
      time: time
    };

    // Save appointment in local storage
    localStorage.setItem("appointment", JSON.stringify(appointment));

    // Show success message
    document.getElementById("successMsg").textContent = 
      `✅ Appointment booked for ${name} in ${department} on ${date} at ${time}.`;

    // Reset form
    document.getElementById("appointmentForm").reset();
  } else {
    alert("Please fill all details before submitting!");
  }
});

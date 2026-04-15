const apiUrl = "YOUR_API_URL";

fetch(apiUrl)
  .then(res => res.json())
  .then(data => {

    // Find Jessica Taylor
    const patient = data.find(p => p.name === "Jessica Taylor");

    // Fill UI
    document.getElementById("name").textContent = patient.name;
    document.getElementById("age").textContent = patient.age + " years";

    // Example BP data (adjust based on API structure)
    const labels = patient.bloodPressure.map(item => item.month);
    const values = patient.bloodPressure.map(item => item.value);

    createChart(labels, values);

  })
  .catch(err => console.log(err));


function createChart(labels, values) {
  const ctx = document.getElementById('bpChart');

  new Chart(ctx, {
    type: 'line',
    data: {
      labels: labels,
      datasets: [{
        label: 'Blood Pressure',
        data: values,
        tension: 0.4
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false
    }
  });
}
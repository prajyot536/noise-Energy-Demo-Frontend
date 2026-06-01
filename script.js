const noiseEl = document.getElementById("noise");
const voltageEl = document.getElementById("voltage");
const powerEl = document.getElementById("power");

let noiseData = [];
let voltageData = [];
let labels = [];

const ctx = document.getElementById("chart").getContext("2d");

const chart = new Chart(ctx, {
    type: 'line',
    data: {
        labels: labels,
        datasets: [
            {
                label: "Noise (dB)",
                data: noiseData,
                borderColor: "blue",
                fill: false
            },
            {
                label: "Voltage (V)",
                data: voltageData,
                borderColor: "red",
                fill: false
            }
        ]
    }
});

// 🔁 Simulated Live Data (replace with API later)
setInterval(() => {

    let noise = Math.floor(Math.random() * 100); // dB
    let voltage = (noise * 0.05).toFixed(2);     // formula
    let power = (voltage * 0.1).toFixed(2);      // formula

    noiseEl.innerText = noise + " dB";
    voltageEl.innerText = voltage + " V";
    powerEl.innerText = power + " W";

    labels.push("");
    noiseData.push(noise);
    voltageData.push(voltage);

    if (labels.length > 10) {
        labels.shift();
        noiseData.shift();
        voltageData.shift();
    }

    chart.update();

}, 2000);

function getwea() {
    let city = document.getElementById("one").value;

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=13ec0e6822f926374b45d9f47b45c05a&units=metric`)
        .then(response => response.json())
        .then(data => {
           document.getElementById("result").innerHTML =
  `<div class="city">City : ${data.name}</div>
   <div class="temp">${data.main.temp} °C</div>`;
        })
        .catch(() => {
            document.getElementById("result").innerHTML = "City not found ❌";
        });
}
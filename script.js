const check=async()=>{
    const name=document.getElementById('val').value
    const weatherdata=document.getElementById('weather-card')
    console.log(name);
     if (name === "") {
    weatherdata.style.display = "none"; // hide if empty
    alert("please fetch the data")
    return;
  }
    try {
        const data=await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${name}&appid=5b4bee0ba241d092159faf007e166080`)
        console.log(data);
        const result=await data.json()
        console.log(result);
        if (result.cod==200) {
            

        const weather=result.weather[0]
            console.log(weather);
        cityName.innerHTML=result.name
        temprature.innerHTML=`Temprature:<i class="bi bi-thermometer-sun"></i> ${(result.main.temp-273.15).toFixed(2)}°C`
        wind.innerHTML=`Wind:<i class="bi bi-wind"></i> ${result.wind.speed}m/s`
        humidity.innerHTML=`Humidity:<i class="bi bi-moisture"></i> ${result.main.humidity}%`
        sealevel.innerHTML=`Sealevel:<i class="bi bi-water"></i> ${result.main.sea_level ? result.main.sea_level + ' hPa' : 'N/A'};`
        weatherdata.style.display="block";
        }
        else{
            cityName.innerHTML = "City Not Found";
      temprature.innerHTML = "";
      wind.innerHTML = "";
      humidity.innerHTML = "";
      sealevel.innerHTML = "";
      weatherdata.style.display = "block"; // show error inside card
        }

        
    } catch (error) {
        console.error(error);
    cityName.innerHTML = "Network Error";
    temprature.innerHTML = "";
    wind.innerHTML = "";
    humidity.innerHTML = "";
    sealevel.innerHTML = "";
    weatherdata.style.display = "block"; // still show card
    }
    
}
const output=document.getElementById('times')
    const DateTime=()=>{
        let localTime= new Date()
        console.log(localTime);
        let hours=localTime.getHours()
        let minute=localTime.getMinutes()
        let seconds=localTime.getSeconds()
        console.log(hours,minute,seconds);
        let type=`AM`
        if (hours>12) {
            type=`PM`
            hours=hours-12
        }
        if (hours<10) {
           hours='0'+hours 
        }
         if (minute<10) {
           minute='0'+minute
        }
         if (seconds<10) {
           seconds='0'+seconds
        }
       

        setTimeout(() => {
            DateTime()
        }, 1000);

         times.innerHTML=`${hours}:${minute}:${seconds} ${type}`
        
    }
    DateTime()
    const toggleBtn = document.getElementById("moon");
const body = document.body;

toggleBtn.addEventListener("click", () => {
    body.classList.toggle("dark-mode");

    if (body.classList.contains("dark-mode")) {
        toggleBtn.innerHTML = "☀️ Light Mode"; // Change button text
        toggleBtn.classList.remove("btn-success");
        toggleBtn.classList.add("btn-warning");
    } else {
        toggleBtn.innerHTML = "🌙 Dark Mode";
        toggleBtn.classList.remove("btn-warning");
        toggleBtn.classList.add("btn-success");
    }
});
    

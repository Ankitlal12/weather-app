//  Ankit lal shrestha  2408477

if (navigator.online ){
    insertdata("london")
  }else{
    get_from_localstorage("london")
  }


async function getWeather(city)
{
    insertingdata()
    
     var city=document.querySelector(".city").value || "london";
    var result= await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=3441aa8597899d57213080d465477264&&units=metric`)
    if(result.status==404){
        alert("invalid city name")
        return;
    }
    var info=await result.json();
    console.log(info);
    document.querySelector(".cityname").innerHTML= info.name
    document.querySelector(".temp").innerHTML=(info.main.temp)+"°C";
    document.querySelector(".p1").innerHTML = " "+info.main.humidity+"%";
    document.querySelector(".winds").innerHTML=""+info.wind.speed+"m/s";
    document.querySelector("#pressure").innerHTML=""+info.main.pressure+"Pascal";
    document.querySelector("#condition").innerHTML=""+info.weather[0].description+"";
    
     // Update image source based on weather condition
        
        var weatherIcon = document.querySelector(".weatherIcon")
        if(info.weather[0].main=="Clouds"){
            weatherIcon.src="https://i.pinimg.com/564x/e0/82/2b/e0822b2b751dd441370b6ab2ebc31cf2.jpg";  
        }else if(info.weather[0].main=="Rain"){
            weatherIcon.src="https://i.pinimg.com/474x/f9/df/09/f9df0902c906cfb36fc494ed92426dc3.jpg";
        }else if(info.weather[0].main=="Foggy"){
            weatherIcon.src="https://i.pinimg.com/474x/f0/ea/85/f0ea859a513d43f5eeed9fcdad432c02.jpg";
        }else if(info.weather[0].main=="snowy"){
            weatherIcon.src="https://i.pinimg.com/564x/fb/8a/cf/fb8acfe7cc5d3acb1ccec2b13e46b0e8.jpg";
        }else if(info.weather[0].main=="Mist"){
            weatherIcon.src="https://i.pinimg.com/474x/ee/27/1e/ee271e65f8674eadb85d614633927c60.jpg";
        }else if(info.weather[0].main=="Clear"){
            weatherIcon.src="https://i.pinimg.com/474x/32/af/56/32af56d28752c7d7b0a8ed7372bef401.jpg";
        }else{
            weatherIcon.src="https://i.pinimg.com/474x/bf/dd/b6/bfddb6a0f917932260550ff91928396a.jpg"
        }
        
     
 


// Check if the city variable is defined and not empty

    
   let timestamp= info.timezone 
  const timestampOnset = Math.floor(Date.now() / 1000) + timestamp ;
  const date = new Date(timestampOnset * 1000);

  const localDateTime = date.toLocaleString('en-US', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    timeZone: 'UTC'
  });
console.log(localDateTime);
document.querySelector(".date").innerHTML = localDateTime;
}

function showdata(){
    document.querySelector(".another").style.visibility="hidden";
    document.querySelector(".pasthistory").style.visibility="visible";
    showHistory();
}
function closeData() {
    document.querySelector(".another").style.visibility = "visible";
    document.querySelector(".pasthistory").style.visibility = "hidden";
}


function showHistory() {
    city = document.querySelector(".city").value || "london";
    fetch('http://localhost/weather/weather.php?cityname=' + city)
        .then((response) => response.json())
        .then((data) => {
            console.log(data);
            var tableBody = document.querySelector(".pasthistory tbody");
            tableBody.innerHTML = ""; // Clear existing table data

            // Check if there are records available
            if (data.length === 0) {
                var noRecordsRow = document.createElement("tr");
                var noRecordsCell = document.createElement("td");
                noRecordsCell.textContent = "No records available";
                noRecordsCell.colSpan = 4; // Set the colspan to match the number of columns
                noRecordsRow.appendChild(noRecordsCell);
                tableBody.appendChild(noRecordsRow);
            } else {
                // Loop through the past 7 days data and create table rows
                for (var i = 0; i < data.length; i++) {
                    var row = document.createElement("tr");

                    var dateCell = document.createElement("td");
                    dateCell.textContent = data[i].date;
                    row.appendChild(dateCell);

                    var tempCell = document.createElement("td");
                    tempCell.textContent = data[i].temperature + "°C";
                    row.appendChild(tempCell);

                    var humidityCell = document.createElement("td");
                    humidityCell.textContent = data[i].humidity + "%";
                    row.appendChild(humidityCell);

                    var windSpeedCell = document.createElement("td");
                    windSpeedCell.textContent = data[i].windspeed + "m/s";
                    row.appendChild(windSpeedCell);
                    tableBody.appendChild(row);
                }
            }
        });
}
showHistory();

async function insertingdata(){
    await fetch('http://localhost/weather/Ankit_lal_shrestha_2408477.php?cityname=' + document.querySelector(".city").value)
    .then((response) => ()=>{
        if (response.status === 200) {
            console.log(response.status);
        const ldata = JSON.stringify(responseData);
        localStorage.setItem(city, ldata);
            alert("Data inserted successfully");
        } else {
            alert("Data insert failed");
        }
    })
}
document.addEventListener("DOMContentLoaded", function () {
    if (navigator.onLine) {
     try {
       insertdata("london");
     } catch (error) {
       alert("Invalid city");
     }
   } else {
     get_from_localstorage("Glasgow");
   }
     var cityInput = document.querySelector('.city');
     cityInput.addEventListener('keydown', function (event) {
     
         if (event.keyCode === 13) {
            
             getWeather();
         }
     });
 });
 
 
  getWeather();
// //  Ankit lal shrestha  2408477





// async function getWeather(city)
// {
//     insertingdata()
    
//      var city=document.querySelector(".city").value || "london";
//     var result= await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=3441aa8597899d57213080d465477264&&units=metric`)
//     if(result.status==404){
//         alert("invalid city name")
//         return;
//     }
//     var info=await result.json();
//     document.querySelector(".cityname").innerHTML= info.name
//     document.querySelector(".temp").innerHTML=(info.main.temp)+"°C";
//     document.querySelector(".p1").innerHTML = " "+info.main.humidity+"%";
//     document.querySelector(".winds").innerHTML=""+info.wind.speed+"m/s";
//     document.querySelector("#pressure").innerHTML=""+info.main.pressure+"Pascal";
//     document.querySelector("#condition").innerHTML=""+info.weather[0].description+"";
    
//      // Update image source based on weather condition
        
//         var weatherIcon = document.querySelector(".weatherIcon")
//         if(info.weather[0].main=="Clouds"){
//             weatherIcon.src="https://i.pinimg.com/564x/e0/82/2b/e0822b2b751dd441370b6ab2ebc31cf2.jpg";  
//         }else if(info.weather[0].main=="Rain"){
//             weatherIcon.src="https://i.pinimg.com/474x/f9/df/09/f9df0902c906cfb36fc494ed92426dc3.jpg";
//         }else if(info.weather[0].main=="Foggy"){
//             weatherIcon.src="https://i.pinimg.com/474x/f0/ea/85/f0ea859a513d43f5eeed9fcdad432c02.jpg";
//         }else if(info.weather[0].main=="snowy"){
//             weatherIcon.src="https://i.pinimg.com/564x/fb/8a/cf/fb8acfe7cc5d3acb1ccec2b13e46b0e8.jpg";
//         }else if(info.weather[0].main=="Mist"){
//             weatherIcon.src="https://i.pinimg.com/474x/ee/27/1e/ee271e65f8674eadb85d614633927c60.jpg";
//         }else if(info.weather[0].main=="Clear"){
//             weatherIcon.src="https://i.pinimg.com/474x/32/af/56/32af56d28752c7d7b0a8ed7372bef401.jpg";
//         }else{
//             weatherIcon.src="https://i.pinimg.com/474x/bf/dd/b6/bfddb6a0f917932260550ff91928396a.jpg"
//         }
        
     
 


// // Check if the city variable is defined and not empty

    
//    let timestamp= info.timezone 
//   const timestampOnset = Math.floor(Date.now() / 1000) + timestamp ;
//   const date = new Date(timestampOnset * 1000);

//   const localDateTime = date.toLocaleString('en-US', {
//     weekday: 'short',
//     day: 'numeric',
//     month: 'short',
//     year: 'numeric',
//     hour: 'numeric',
//     minute: 'numeric',
//     timeZone: 'UTC'
//   });
// document.querySelector(".date").innerHTML = localDateTime;
// }

// function showdata(){
//     document.querySelector(".another").style.visibility="hidden";
//     document.querySelector(".pasthistory").style.visibility="visible";
//     showHistory();
// }
// function closeData() {
//     document.querySelector(".another").style.visibility = "visible";
//     document.querySelector(".pasthistory").style.visibility = "hidden";
// }


// function showHistory() {
//     city = document.querySelector(".city").value || "london";
//     fetch('http://ankitlalweatherapp.rf.gd/another/weather.php?cityname=' + city)
//         .then((response) => response.json())
//         .then((data) => {
//             console.log(data);
//             var tableBody = document.querySelector(".pasthistory tbody");
//             tableBody.innerHTML = ""; // Clear existing table data

//             // Check if there are records available
//             if (data.length === 0) {
//                 var noRecordsRow = document.createElement("tr");
//                 var noRecordsCell = document.createElement("td");
//                 noRecordsCell.textContent = "No records available";
//                 noRecordsCell.colSpan = 4; // Set the colspan to match the number of columns
//                 noRecordsRow.appendChild(noRecordsCell);
//                 tableBody.appendChild(noRecordsRow);
//             } else {
//                 // Loop through the past 7 days data and create table rows
//                 for (var i = 0; i < data.length; i++) {
//                     var row = document.createElement("tr");

//                     var dateCell = document.createElement("td");
//                     dateCell.textContent = data[i].date;
//                     row.appendChild(dateCell);

//                     var tempCell = document.createElement("td");
//                     tempCell.textContent = data[i].temperature + "°C";
//                     row.appendChild(tempCell);

//                     var humidityCell = document.createElement("td");
//                     humidityCell.textContent = data[i].humidity + "%";
//                     row.appendChild(humidityCell);

//                     var windSpeedCell = document.createElement("td");
//                     windSpeedCell.textContent = data[i].windspeed + "m/s";
//                     row.appendChild(windSpeedCell);
//                     tableBody.appendChild(row);
//                 }
//             }
//         });
// }
// showHistory();

// async function insertingdata(){
//     await fetch('http://ankitlalweatherapp.rf.gd/another/Ankit_lal_shrestha_2408477.php?cityname=' + document.querySelector(".city").value)
//     .then((response) => ()=>{
//         if (response.status === 200) {
//             console.log(response.status);
//             alert("Data inserted successfully");
//         } else {
//             alert("Data insert failed");
//         }
//     })
// }

// document.addEventListener("DOMContentLoaded", function () {
   
//     var cityInput = document.querySelector('.city');

   
//     cityInput.addEventListener('keydown', function (event) {
    
//         if (event.keyCode === 13) {
           
//             getWeather();
//         }
//     });
// });


// getWeather();



// //  Ankit lal shrestha  2408477

// if ('serviceWorker' in navigator) {
//     navigator.serviceWorker.register('/service-worker.js')
//         .then((registration) => {
//             console.log('Service Worker registered with scope:', registration.scope);
//         })
//         .catch((error) => {
//             console.error('Service Worker registration failed:', error);
//         });
// }

// async function getWeather(city)
// {
//     insertingdata()
   
//     var storedCity = document.querySelector(".city").value || localStorage.getItem('city') || "london";
//     var cityName = city || storedCity || "london";

//     // Store the current city in local storage
//     localStorage.setItem('city', cityName);

//     try {
//         // Attempt to fetch data from the API
//         var result = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=3441aa8597899d57213080d465477264&&units=metric`);

//         if (result.status === 404) {
//             alert("Invalid city name");
//             return;
//         }

//         var info = await result.json();
//         displayWeatherData(info);
//     } catch (error) {
//         // If there's an error (e.g., offline), try to get data from local storage
//         var storedData = getFromLocalStorage(cityName);
//         if (storedData) {
//             displayWeatherData(storedData);
//         } else {
//             alert("Unable to fetch weather data. Please check your internet connection.");
//         }
//     }
// }

// function displayWeatherData(info) {
//     // Display weather data on the page

//     document.querySelector(".cityname").innerHTML = info.name;
//     document.querySelector(".temp").innerHTML = info.main.temp + "°C";
//     document.querySelector(".p1").innerHTML = " " + info.main.humidity + "%";
//     document.querySelector(".winds").innerHTML = "" + info.wind.speed + "m/s";
//     document.querySelector("#pressure").innerHTML = "" + info.main.pressure + "Pascal";
//     document.querySelector("#condition").innerHTML = "" + info.weather[0].description + "";

//     // Update image source based on weather condition
//     var weatherIcon = document.querySelector(".weatherIcon");
//     switch (info.weather[0].main.toLowerCase()) {
//         case "clouds":
//             weatherIcon.src = "https://i.pinimg.com/564x/e0/82/2b/e0822b2b751dd441370b6ab2ebc31cf2.jpg";
//             break;
//         case "rain":
//             weatherIcon.src = "https://i.pinimg.com/474x/f9/df/09/f9df0902c906cfb36fc494ed92426dc3.jpg";
//             break;
//         case "foggy":
//             weatherIcon.src = "https://i.pinimg.com/474x/f0/ea/85/f0ea859a513d43f5eeed9fcdad432c02.jpg";
//             break;
//         case "snowy":
//             weatherIcon.src = "https://i.pinimg.com/564x/fb/8a/cf/fb8acfe7cc5d3acb1ccec2b13e46b0e8.jpg";
//             break;
//         case "mist":
//             weatherIcon.src = "https://i.pinimg.com/474x/ee/27/1e/ee271e65f8674eadb85d614633927c60.jpg";
//             break;
//         case "clear":
//             weatherIcon.src = "https://i.pinimg.com/474x/32/af/56/32af56d28752c7d7b0a8ed7372bef401.jpg";
//             break;
//         default:
//             weatherIcon.src = "https://i.pinimg.com/474x/bf/dd/b6/bfddb6a0f917932260550ff91928396a.jpg";
//     }

//     // Display date
//     let timestamp = info.timezone;
//     const timestampOnset = Math.floor(Date.now() / 1000) + timestamp;
//     const date = new Date(timestampOnset * 1000);
//     const localDateTime = date.toLocaleString('en-US', {
//         weekday: 'short',
//         day: 'numeric',
//         month: 'short',
//         year: 'numeric',
//         hour: 'numeric',
//         minute: 'numeric',
//         timeZone: 'UTC'
//     });
//     document.querySelector(".date").innerHTML = localDateTime;

//     // Store the current weather data in local storage
//     storeInLocalStorage(info);
// }

// function storeInLocalStorage(data) {
//     const cityName = data.name;
//     const ldata = JSON.stringify(data);
//     localStorage.setItem(cityName, ldata);
// }

// function getFromLocalStorage(cityName) {
//     const storedData = localStorage.getItem(cityName);
//     return storedData ? JSON.parse(storedData) : null;
// }
// function showdata(){
//     document.querySelector(".another").style.visibility="hidden";
//     document.querySelector(".pasthistory").style.visibility="visible";
//     showHistory();
// }
// function closeData() {
//     document.querySelector(".another").style.visibility = "visible";
//     document.querySelector(".pasthistory").style.visibility = "hidden";
// }


// function showHistory() {
//     city = document.querySelector(".city").value || "london";
//     fetch('http://ankitlalweatherapp.rf.gd/weather/weather.php?cityname=' + city)
//         .then((response) => response.json())
//         .then((data) => {
//             console.log(data);
//             var tableBody = document.querySelector(".pasthistory tbody");
//             tableBody.innerHTML = ""; // Clear existing table data

//             // Check if there are records available
//             if (data.length === 0) {
//                 var noRecordsRow = document.createElement("tr");
//                 var noRecordsCell = document.createElement("td");
//                 noRecordsCell.textContent = "No records available";
//                 noRecordsCell.colSpan = 4; // Set the colspan to match the number of columns
//                 noRecordsRow.appendChild(noRecordsCell);
//                 tableBody.appendChild(noRecordsRow);
//             } else {
//                 // Loop through the past 7 days data and create table rows
//                 for (var i = 0; i < data.length; i++) {
//                     var row = document.createElement("tr");

//                     var dateCell = document.createElement("td");
//                     dateCell.textContent = data[i].date;
//                     row.appendChild(dateCell);

//                     var tempCell = document.createElement("td");
//                     tempCell.textContent = data[i].temperature + "°C";
//                     row.appendChild(tempCell);

//                     var humidityCell = document.createElement("td");
//                     humidityCell.textContent = data[i].humidity + "%";
//                     row.appendChild(humidityCell);

//                     var windSpeedCell = document.createElement("td");
//                     windSpeedCell.textContent = data[i].windspeed + "m/s";
//                     row.appendChild(windSpeedCell);
//                     tableBody.appendChild(row);
//                 }
//             }
//         });
// }
// showHistory();

// async function insertingdata(){
//     await fetch('http://ankitlalweatherapp.rf.gd/weather/Ankit_lal_shrestha_2408477.php?cityname=' + document.querySelector(".city").value)
//     .then((response) => ()=>{
//         if (response.status === 200) {
//             console.log(response.status);
//             alert("Data inserted successfully");
//         } else {
//             alert("Data insert failed");
//         }
//     })
// }

// document.addEventListener("DOMContentLoaded", function () {
   
//     var cityInput = document.querySelector('.city');

   
//     cityInput.addEventListener('keydown', function (event) {
    
//         if (event.keyCode === 13) {
           
//             getWeather();
//         }
//     });
// });
// const CACHE_NAME = 'weather-app-cache-v1';

// self.addEventListener('install', (event) => {
//     event.waitUntil(
//         caches.open(CACHE_NAME).then((cache) => {
//             return cache.addAll([
//                 '/',
//                 '/index.html',  // Add other paths/resources your app uses
//             ]);
//         })
//     );
// });

// self.addEventListener('fetch', (event) => {
//     event.respondWith(
//         caches.match(event.request).then((response) => {
//             return response || fetch(event.request);
//         })
//     );
// });

// self.addEventListener('activate', (event) => {
//     const cacheWhitelist = ['weather-app-cache-v1'];

//     event.waitUntil(
//         caches.keys().then((cacheNames) => {
//             return Promise.all(
//                 cacheNames.map((cacheName) => {
//                     if (cacheWhitelist.indexOf(cacheName) === -1) {
//                         return caches.delete(cacheName);
//                     }
//                 })
//             );
//         })
//     );
// });

// getWeather("london");
const inputBox=document.querySelector(".inputbox"); //inputbox
const searchIcon=document.querySelector(".mg-glass"); //searchIcon
const temperature=document.querySelector(".temperature"); //temperature
const descreption=document.querySelector(".description"); //descreption
const humidityTemperature=document.querySelector(".iconP"); //humedity percentage
const windspeed=document.querySelector(".iconspeed"); //windspeed
const Image=document.querySelector(".image"); 
const searchClick=new Audio("./sound/button.mp3"); //sound effect 
searchClick.volume=1; 


async function getData(city){
    let apiKey="6b577d68a83e5a2e495cec089b153a8b";
    let url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`; 

    let response =await fetch(url); 
    let data=await response.json(); 

    temperature.innerHTML=`${Math.round((data.main.temp)-273.15)}ºC`; 
    descreption.innerHTML=data.weather[0].description; 
    humidityTemperature.innerHTML=`${data.main.humidity}%`; 
    windspeed.innerHTML=`${data.wind.speed} km/h`; 


    switch(data.weather[0].main){
         case 'Clouds':
            Image.src="./assets/cloud.png"; 
            break; 

             case 'Clear':
            Image.src="./assets/clear.png"; 
            break; 

             case 'Rain':
             Image.src="./assets/rain.png"; 
            break; 
             case 'Mist':
             Image.src="./assets/mist.png"; 
            break; 

             case 'Snow':
             Image.src="./assets/snow.png"; 
            break; 
    }
}




searchIcon.addEventListener("click",()=>{ 
    searchClick.currentTime=0;
    searchClick.play(); 
    getData( inputBox.value); 
})
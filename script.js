function updateClock(){

    let now = new Date();

    let hours = String(now.getHours()).padStart(2,'0');
    let minutes = String(now.getMinutes()).padStart(2,'0');
    let seconds = String(now.getSeconds()).padStart(2,'0');

    document.getElementById("clock").innerHTML =
    `${hours}:${minutes}:${seconds}`;

    document.getElementById("date").innerHTML =
    now.toDateString();

    let greeting="";

    if(now.getHours()<12){
        greeting="🌞 Good Morning";
    }

    else if(now.getHours()<18){
        greeting="☀️ Good Afternoon";
    }

    else{
        greeting="🌙 Good Evening";
    }

    document.getElementById("greeting").innerHTML=greeting;

}

updateClock();

setInterval(updateClock,1000);
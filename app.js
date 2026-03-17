
document.addEventListener("DOMContentLoaded",async()=>{

window.addEventListener("message",function(event){

if(event.data.type==="mapClick"){
addStop(event.data.lat,event.data.lng);
}

});

document.getElementById("generateRoute").onclick=generateRoute;
document.getElementById("clearStops").onclick=clearStops;

const vehicles=await geotabApiService.getVehicles();

const select=document.getElementById("vehicleSelect");

vehicles.forEach(v=>{

const opt=document.createElement("option");
opt.value=v.id;
opt.text=v.name;

select.appendChild(opt);

});

document.getElementById("trackVehicle").onclick=()=>{

vehicleTracker.start(select.value);

};

});

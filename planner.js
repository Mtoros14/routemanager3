
let stops = [];

function addStop(lat,lng){

let type="stop";

if(stops.length===0) type="start";

stops.push({lat,lng,type});

mapService.addMarker(lat,lng,type);

renderStops();

}

function renderStops(){

const list=document.getElementById("stopList");
list.innerHTML="";

stops.forEach((s,i)=>{

const li=document.createElement("li");
li.innerText=`${i+1}: ${s.lat}, ${s.lng}`;

list.appendChild(li);

});

}

function clearStops(){

stops=[];
renderStops();

}

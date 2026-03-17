
const deviationDetector={

threshold:0.5,

check(vehicle){

if(!window.currentRoute) return;

const pt=turf.point([vehicle.lng,vehicle.lat]);
const line=turf.lineString(window.currentRoute);

const dist=turf.pointToLineDistance(pt,line,{units:"kilometers"});

if(dist>this.threshold){

this.alert("Vehicle deviated from route");

}

},

alert(msg){

const alerts=document.getElementById("alerts");

const div=document.createElement("div");
div.className="alert";
div.innerText=msg;

alerts.appendChild(div);

}

};

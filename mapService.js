
const mapService = {

markers:[],
routeLine:null,

addMarker(lat,lng,type){

if(!geotabMap) return;

let color = "blue";

if(type==="start") color="green";
if(type==="end") color="red";

const marker = geotabMap.addMarker({
latitude:lat,
longitude:lng,
icon:color
});

this.markers.push(marker);

},

drawRoute(coords){

if(!geotabMap) return;

if(this.routeLine){
geotabMap.removeLayer(this.routeLine);
}

this.routeLine = geotabMap.addPolyline({
coordinates:coords,
color:"blue",
width:4
});

},

updateVehicle(lat,lng){

if(!geotabMap) return;

if(!this.vehicleMarker){

this.vehicleMarker = geotabMap.addMarker({
latitude:lat,
longitude:lng,
icon:"truck"
});

}else{

this.vehicleMarker.setPosition({
latitude:lat,
longitude:lng
});

}

}

};

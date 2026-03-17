
const vehicleTracker={

vehicleId:null,

async start(vehicleId){

this.vehicleId=vehicleId;

setInterval(async ()=>{

const statuses=await geotabApiService.getVehicleStatus();

const vehicle=statuses.find(v=>v.device.id===vehicleId);

if(vehicle && vehicle.lastLocation){

const lat=vehicle.lastLocation.latitude;
const lng=vehicle.lastLocation.longitude;

mapService.updateVehicle(lat,lng);

deviationDetector.check({lat,lng});

}

},10000);

}

};

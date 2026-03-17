
const geotabApiService={

async getVehicles(){

return new Promise(resolve=>{

geotabApi.call("Get",{typeName:"Device"},resolve);

});

},

async getVehicleStatus(){

return new Promise(resolve=>{

geotabApi.call("Get",{typeName:"DeviceStatusInfo"},resolve);

});

}

};

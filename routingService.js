
async function generateRoute(){

if(stops.length<2) return;

const coords = stops.map(s=>`${s.lng},${s.lat}`).join(";");

const url=`https://router.project-osrm.org/route/v1/driving/${coords}?overview=full&geometries=geojson`;

const res=await fetch(url);
const data=await res.json();

const route=data.routes[0].geometry.coordinates;

mapService.drawRoute(route);

window.currentRoute = route;

}

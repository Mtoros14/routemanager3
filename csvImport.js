
document.getElementById("csvFile").addEventListener("change",function(){

const file=this.files[0];
const reader=new FileReader();

reader.onload=function(e){

const rows=e.target.result.split("\n");

rows.forEach(r=>{

const cols=r.split(",");

if(cols.length>=2){

const lat=parseFloat(cols[0]);
const lng=parseFloat(cols[1]);

if(!isNaN(lat) && !isNaN(lng)){
addStop(lat,lng);
}

}

});

};

reader.readAsText(file);

});

function findBus(){

let source = document.getElementById("source").value.toLowerCase();
let destination = document.getElementById("destination").value.toLowerCase();
let result = document.getElementById("result");

let routes = [

{
bus:"AC39",
stops:["howrah","bbd bagh","esplanade","mg road","ultadanga","baguihati","kaikhali","airport"],
fare:"₹50",
duration:"45 min",
buses:["07:00","08:00","09:00","11:00","13:00","15:00","17:00","19:00","21:00"]
},

{
bus:"AC37A",
stops:["garia","patuli","ruby","science city","chingrighata","sector v","new town","eco park","airport"],
fare:"₹60",
duration:"55 min",
buses:["06:30","08:30","10:30","12:30","14:30","16:30","18:30","20:30","22:00"]
},

{
bus:"AC43",
stops:["golf green","lake gardens","jadavpur","ruby","science city","nicco park","new town","airport"],
fare:"₹65",
duration:"50 min",
buses:["07:30","09:30","11:30","13:30","15:30","17:30","19:30","21:30"]
},

{
bus:"11A",
stops:["dum dum","shyambazar","maniktala","girish park","bbd bagh","howrah"],
fare:"₹20",
duration:"30 min",
buses:["06:00","07:00","08:00","10:00","12:00","14:00","16:00","18:00","20:00"]
},

{
bus:"DN8",
stops:["kestopur","baguihati","teghoria","haldiram","madhyamgram","hridaypur","barasat"],
fare:"₹25",
duration:"35 min",
buses:["06:30","07:30","08:30","10:30","12:30","14:30","16:30","18:30","20:30"]
}

];

let found = false;
result.innerHTML = "";

for(let i=0;i<routes.length;i++){

let stops = routes[i].stops;

let sourceIndex = stops.indexOf(source);
let destIndex = stops.indexOf(destination);

if(sourceIndex!=-1 && destIndex!=-1 && sourceIndex < destIndex){

found = true;

let selectedStops = stops.slice(sourceIndex,destIndex+1);

let stopsList = selectedStops
.map((s,index)=> (index+1)+". "+s)
.join(" ➜ ");

let now = new Date();
let currentMinutes = now.getHours()*60 + now.getMinutes();

let nextBus = "No buses today";

for(let j=0;j<routes[i].buses.length;j++){

let parts = routes[i].buses[j].split(":");
let busMinutes = parseInt(parts[0])*60 + parseInt(parts[1]);

if(busMinutes > currentMinutes){
nextBus = routes[i].buses[j];
break;
}

}

result.innerHTML +=
"<div style='border:1px solid #ccc;padding:15px;margin-top:10px;border-radius:8px'>"+
"<h3>Bus: "+routes[i].bus+"</h3>"+
"<p><b>Route:</b> "+source+" → "+destination+"</p>"+
"<p><b>Stops:</b> "+stopsList+"</p>"+
"<p><b>Fare:</b> "+routes[i].fare+"</p>"+
"<p><b>Travel Time:</b> "+routes[i].duration+"</p>"+
"<p><b>Next Bus:</b> "+nextBus+"</p>"+
"</div>";

}

}

if(!found){
result.innerHTML="<p>No buses found for this route</p>";
}

}
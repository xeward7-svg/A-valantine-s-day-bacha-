function toggleMusic(){
let music=document.getElementById("bgMusic");
if(music.paused){music.play();}
else{music.pause();}
}

function checkPass(){
let pass=document.getElementById("pass").value;
if(pass==="Heyoo babyy"){
window.location="secret.html";
}else{
document.getElementById("msg").innerText="Wrong password 🥺";
}
}
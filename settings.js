const nameInput =
document.getElementById("name");

const surnameInput =
document.getElementById("surname");

const saveBtn =
document.getElementById("saveBtn");

nameInput.value =
localStorage.getItem("name") || "";

surnameInput.value =
localStorage.getItem("surname") || "";

saveBtn.onclick = ()=>{

localStorage.setItem(
"name",
nameInput.value
);

localStorage.setItem(
"surname",
surnameInput.value
);

alert("Saqlandi");

};

const musicInput =
document.getElementById("musicInput");

const player =
document.getElementById("player");

musicInput.addEventListener(
"change",
e=>{

const file =
e.target.files[0];

if(file){

const url =
URL.createObjectURL(file);

player.src = url;

player.play();

}

}
);

const darkMode =
document.getElementById("darkMode");

darkMode.checked =
localStorage.getItem("dark")
==="true";

darkMode.onchange = ()=>{

localStorage.setItem(
"dark",
darkMode.checked
);

if(darkMode.checked){

document.body.style.background =
"#000";

}else{

document.body.style.background =
"#08111f";

}

};
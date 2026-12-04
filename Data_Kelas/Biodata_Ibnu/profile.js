const foto = document.getElementById("foto");
const popup = document.getElementById("popup-foto");
const fotoBesar = document.getElementById("foto-besar");
const tutup = document.getElementById("tutup-popup");

foto.onclick = function(){
    fotoBesar.src = foto.src;
    popup.style.display = "flex";
};
tutup.onclick = function(){
    popup.style.display = "none";
};

console.log(id);
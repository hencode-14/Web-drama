//alert("halo selamat datang");
//info pemeran
let pemeran = {
    lixun : {
       lixun : "programmer jenius"
    }
}
    
//function pemeran
function tampilInfo() {
    //alert ("bisa jadi");
    document.getElementById("infolixun").innerHTML = pemeran
}


function perbesarGambar(gambar) {
    document.getElementById("gambar-besar").src = gambar.src;
    document.getElementById("lightbox").style.display = "flex";
}

function tutupGambar() {
    document.getElementById("lightbox").style.display ="none";
}
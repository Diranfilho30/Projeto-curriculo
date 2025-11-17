let lamp= document.getElementById("lamp");

lamp.src="assets/lamp_off.png";
lamp.alt="Lâmpada apagada";
document.body.style.background="radial-gradient(circle, #fffacd, #f0e68c, #ffd700)";
lamp.addEventListener("click", function(){
    if(lamp.src.includes("lamp_off.png")){
        lamp.src="assets/lamp_on.png";
        lamp.alt="Lâmpada acesa";
        document.body.style.background="radial-gradient(circle, #ffffe0, #af9322ff, #ffe60aff)";
    } else{
        lamp.src="assets/lamp_off.png";
        lamp.alt="Lâmpada apagada";
        document.body.style.background="radial-gradient(circle, #fffacd, #868686ff, #000000ff)";
    }
});
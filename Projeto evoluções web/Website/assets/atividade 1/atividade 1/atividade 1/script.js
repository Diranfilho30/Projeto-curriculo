// Declaração de variáveis

var result = document.getElementById("result");
var car_red = document.getElementById("red");
var car_white = document.getElementById("white");
var btn_circle_red = document.getElementById("vermelho");
var btn_circle_white = document.getElementById("branco");
var btns_ctrl = document.getElementsByClassName("btn");
// qual carro está selecionado: "red", "white" ou null
var selected = null;
// elementos e medidas do container (usar para limites)
var container = document.querySelector('.container');
// captura do estado inicial dos carros (top/height/left/right)
var initial = {
    red: {
        top: parseInt(window.getComputedStyle(car_red).top),
        height: parseInt(window.getComputedStyle(car_red).height),
        right: parseInt(window.getComputedStyle(car_red).right)
    },
    white: {
        top: parseInt(window.getComputedStyle(car_white).top),
        height: parseInt(window.getComputedStyle(car_white).height),
        left: parseInt(window.getComputedStyle(car_white).left)
    }
};
// passos e limites mínimos
var STEP = 1; // pixels por tecla/cliique
var STEP_H = 1; // mudança de altura por aceleração
var MIN_HEIGHT = 20; // não reduzir mais que isso
var LANE_MARGIN = 10; // distância mínima do divisor de pista
function clamp(v, a, b){ return Math.max(a, Math.min(b, v)); }

car_red.addEventListener("click", sel_car_red);
car_white.addEventListener("click", sel_car_white);
btn_circle_red.addEventListener("click", sel_car_red);
btn_circle_white.addEventListener("click", sel_car_white);
// manter apenas o reset como listener permanente; os botões de acelerar/desacelerar
// serão atribuídos conforme o carro selecionado (ver funções sel_car_*)
btns_ctrl[0].addEventListener("click", reset)

// Declarar funções

//Função ao selecionar carro vermelho
function sel_car_red(){
    document.body.style.backgroundColor = "red";
    document.body.style.color = "black";

    result.textContent = "Vermelho";

    // marcar seleção e atribuir controles para o carro vermelho
    selected = "red";
    btns_ctrl_block_fun();
    btns_ctrl[1].onclick = acel;
    btns_ctrl[2].onclick = desacel;
}
//Função ao selecionar carro branco
function sel_car_white(){
    document.body.style.backgroundColor = "white";
    document.body.style.color = "black";

    result.textContent = "Branco";

    // marcar seleção e atribuir controles para o carro branco
    selected = "white";
    btns_ctrl_block_fun();
    btns_ctrl[1].onclick = acel_white;
    btns_ctrl[2].onclick = desacel_white;
}

//botões de controle - mostrar
function btns_ctrl_block_fun(){
    for(let i=0; i<= 2; i++){
        btns_ctrl[i].style.display = "block";
    }
}
//botões de controle - ocultar
function btns_ctrl_none_fun(){
    for(let i=0; i<= 2; i++){
        btns_ctrl[i].style.display = "none";
    }
}
//quando resetar
function reset(){
    document.body.style.backgroundColor = "black";
    document.body.style.color = "white";

    result.textContent = "?";

    // limpar seleção e esconder controles
    selected = null;
    btns_ctrl_none_fun();
    // remover atribuições dos botões de controle
    btns_ctrl[1].onclick = null;
    btns_ctrl[2].onclick = null;
    // restaurar estado inicial dos carros (posição e tamanho)
    car_red.style.top = initial.red.top + "px";
    car_red.style.height = initial.red.height + "px";
    car_red.style.right = initial.red.right + "px";
    car_white.style.top = initial.white.top + "px";
    car_white.style.height = initial.white.height + "px";
    car_white.style.left = initial.white.left + "px";
}

function acel(){
    // acelerar carro vermelho: subir (top dec) apenas verticalmente
    var top = parseInt(window.getComputedStyle(car_red).top);
    var height = parseInt(window.getComputedStyle(car_red).height);
    var maxTop = container.clientHeight - height; // não sair abaixo do container
    var newTop = clamp(top - STEP, 0, maxTop);
    car_red.style.top = newTop + "px";
}

function desacel(){
    // desacelerar carro vermelho: mover para trás (top aumenta) apenas verticalmente
    var top = parseInt(window.getComputedStyle(car_red).top);
    var height = parseInt(window.getComputedStyle(car_red).height);
    var newTop = clamp(top + STEP, 0, container.clientHeight - height);
    car_red.style.top = newTop + "px";
}

// Versões para o carro branco (mesma lógica que para o vermelho, trocando a referência)
function acel_white(){
    // acelerar carro branco: subir (top dec) apenas verticalmente
    var top = parseInt(window.getComputedStyle(car_white).top);
    var height = parseInt(window.getComputedStyle(car_white).height);
    var newTop = clamp(top - STEP, 0, container.clientHeight - height);
    car_white.style.top = newTop + "px";
}

function desacel_white(){
    // desacelerar carro branco: mover para trás (top aumenta) apenas verticalmente
    var top = parseInt(window.getComputedStyle(car_white).top);
    var height = parseInt(window.getComputedStyle(car_white).height);
    var newTop = clamp(top + STEP, 0, container.clientHeight - height);
    car_white.style.top = newTop + "px";
}

document.addEventListener("keydown", function(event){
    var tecla = event.key;
    console.log(tecla);
    if(tecla == "ArrowUp"){
        if(selected === "red"){
            acel();
        } else if(selected === "white"){
            acel_white();
        }
    }
    if(tecla == "ArrowDown"){
        if(selected === "red"){
            desacel();
        } else if(selected === "white"){
            desacel_white();
        }
    }
})
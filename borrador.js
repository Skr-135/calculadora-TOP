console.log("bienvenidos a la calculadora!!")

const botonesNumeros = document.querySelectorAll(".boton")
const botonesOperadores = document.querySelectorAll(".boton2")
const botonesOp2 = document.querySelectorAll(".boton3")


let numero1;
let numero2;
let operador;

function sumar (numero1, numero2){
    return numero1 + numero2;
}

function restar (numero1, numero2){
    return numero1 - numero2;
}

function multiplicar (numero1, numero2){
    return numero1 * numero2;
}

function dividir (numero1, numero2) {
    return numero1 / numero2;
}

function operar (numero1, operador, numero2){
    if (operador === "+"){
        return sumar(numero1, numero2)
    }
    else if (operador === "-"){
        return restar(numero1, numero2)
    }
    else if (operador === "*"){
        return multiplicar(numero1, numero2)
    }
    else if (operador === "/"){
        return dividir(numero1, numero2)
    }
}


botonesNumeros.forEach((primerInput) =>{
    primerInput.addEventListener("click", numero1)
})
botonesNumeros.forEach((segundoInput) =>{
    segundoInput.addEventListener("click", numero2)
})

botonesOperadores.forEach((opClick) =>{
    opClick.addEventListener("click", operador)
})
function inputS (event){
    const selecPrev = event.target.textContent;
    selecAct = selecPrev 
    etapa = "numeroAct2";
console.log(numeroAct1, selecAct, numeroAct2, etapa, "console de inputS");
actualizarPantalla()
}

botonesSelec.forEach((botonIndividual) =>{
    botonIndividual.addEventListener("click", inputS)
})
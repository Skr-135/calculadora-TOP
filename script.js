console.log("1234")

const botonesNumeros = document.querySelectorAll(".boton");
const botonesSelec = document.querySelectorAll(".boton2")
const botonesEsp = document.querySelectorAll(".boton3")
const pantalla = document.querySelector(".pantalla");
const reseteo = document.querySelector("#reset")
const borrar = document.querySelector("#borrar")

let numeroAct1 ="";
let numeroAct2 ="";
let etapa = "numeroAct1";
let selecAct = "";
let caracterE ="";


function inputN1 (event){
    const numeroPrev = event.target.textContent;
        if (etapa === "numeroAct1"){
            numeroAct1 += numeroPrev
        }
        else if (etapa === "numeroAct2"){
            numeroAct2 += numeroPrev
        }
        actualizarPantalla()

    
        
        console.log(numeroAct1, selecAct, numeroAct2, etapa, "consola de inputN1")
}

botonesNumeros.forEach((botonIndividual) =>{
    botonIndividual.addEventListener("click", inputN1)  
})



function inputS (event){
    const selecPrev = event.target.textContent;

    if (numeroAct2 !== "") {
        let resultadoParcial = operar(numeroAct1, selecAct, numeroAct2);
        
        numeroAct1 = resultadoParcial.toString(); 
        numeroAct2 = ""; 
    }

    selecAct = selecPrev; 
    etapa = "numeroAct2";
    
    console.log(numeroAct1, selecAct, numeroAct2, etapa, "console de inputS");
    actualizarPantalla();
}

botonesSelec.forEach((botonIndividual) =>{
    botonIndividual.addEventListener("click", inputS)
})


function inputE (event){
    const caracterP = event.target.textContent;
    caracterE = caracterP
    const resultado = operar(numeroAct1, selecAct, numeroAct2)
    pantalla.textContent = resultado
    if (resultado === 26){
        pantalla.textContent = "Te amo madre!<3"
    }
    console.log(resultado + " resultado")
    console.log(numeroAct1, selecAct, numeroAct2, etapa, "consola de inputE")
}

botonesEsp.forEach((botonIndividual) =>{
    botonIndividual.addEventListener("click", inputE)
})


function actualizarPantalla (){
    if (etapa === "numeroAct1"){
        pantalla.textContent = numeroAct1
    }
    else if (etapa === "numeroAct2"){
         pantalla.textContent = numeroAct1 + selecAct + numeroAct2
     }
     let textoMostrar = "";

    if (etapa === "numeroAct1"){
        textoMostrar = numeroAct1;
        pantalla.textContent = textoMostrar;
    }
    else if (etapa === "numeroAct2"){
        textoMostrar = numeroAct1 + selecAct + numeroAct2;
        pantalla.textContent = textoMostrar;
    }
     
    const longitud = textoMostrar.length;

    if (longitud > 12) {
        pantalla.style.fontSize = "1rem";
    } else if (longitud > 8) {
        pantalla.style.fontSize = "1.5rem";
    } else {
        pantalla.style.fontSize = "2rem"; 
    }
     
}

function resetF (event){
        numeroAct1 ="";
        numeroAct2 ="";
        etapa = "numeroAct1";
        selecAct = "";
        caracterE ="";
        pantalla.textContent = "";
}
reseteo.addEventListener("click", resetF)

function borrarF (){
    if (etapa === "numeroAct1"){        
        numeroAct1 = numeroAct1.slice(0, -1)
    }
    else if (etapa === "numeroAct2"){
        numeroAct2 = numeroAct2.slice(0, -1)
    }
    console.log(numeroAct1, numeroAct2)
    actualizarPantalla()
}
borrar.addEventListener("click", borrarF)


/* -------- operadores matematicos ---------*/

function sumar (numeroAct1, numeroAct2){
    return numeroAct1 + numeroAct2;
}

function restar (numeroAct1, numeroAct2){
    return numeroAct1 - numeroAct2;
}

function multiplicar (numeroAct1, numeroAct2){
    return numeroAct1 * numeroAct2;
}

function dividir (numeroAct1, numeroAct2) {
    return numeroAct1 / numeroAct2;
}

function operar (numeroAct1, selecAct, numeroAct2){

    numeroAct1 = Number(numeroAct1);
    numeroAct2 = Number(numeroAct2);

    console.log(typeof numeroAct1, typeof numeroAct2)
    console.log("entrando a operar", numeroAct1, numeroAct2, selecAct)
  
    if (selecAct === "+"){
        return sumar(numeroAct1, numeroAct2)
    }
    else if (selecAct === "-"){
        return restar(numeroAct1, numeroAct2)
    }
    else if (selecAct === "*"){
        return multiplicar(numeroAct1, numeroAct2)
    }
    else if (selecAct === "/"){
        return dividir(numeroAct1, numeroAct2)
    }
}

document.addEventListener("keydown", (event) => {
    const tecla = event.key;

    // Números del 0 al 9 y punto decimal
    if ((tecla >= "0" && tecla <= "9") || tecla === ".") {
        inputN1(tecla);
    }
    // Operadores básicos
    else if (tecla === "+" || tecla === "-" || tecla === "*" || tecla === "/") {
        inputS(tecla);
    }
    // Enter o signo igual para calcular
    else if (tecla === "Enter" || tecla === "=") {
        inputE();
    }
    // Backspace para borrar el último dígito
    else if (tecla === "Backspace") {
        borrarF();
    }
    // Escape para reiniciar (Reset)
    else if (tecla === "Escape") {
        resetF();
    }
});
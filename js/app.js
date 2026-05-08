//Referencias de elemntos que se van a usar
const inputV1 = document.getElementById("v1");
const inputV2 = document.getElementById("v2");
const boton = document.querySelector("button");
const p = document.querySelector("p");

// Asignacion del boton clik
boton.addEventListener("click", calcular);

//La funcion que se va ejecutar cuando se aga clik en el boton
function calcular(){
    const v1 = inputV1.value;
    const v2 = inputV2.value;

    const suma = Number(v1) + Number(v2);

    //comando para imprimir
    p.innerText = "El resultado de la suma es: " + suma;
}

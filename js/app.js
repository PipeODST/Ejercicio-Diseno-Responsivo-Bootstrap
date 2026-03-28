
let nombre = "Felipe";
let apellido = "Torres";
let activo = true;
let numero1 = 20;
let numero2 = 2;

let operacion1 = numero1 + numero2;
let operacion2 = numero1 - numero2;
let operacion3 = numero1 * numero2;
let operacion4 = numero1 / numero2;


console.log("Resultado de la suma es: "+ " " + operacion1)
console.log("Resultado de la resta es:"+" " + operacion2)
console.log("Resultado de la multiplicación es:"+" " + operacion3)
console.log("Resultado de la division es:"+" " + operacion4)

alert("Hola mi nombre es:" + " " + nombre + " " +  apellido )


let frutasVerduras = ["Manzana","Platano","Naranja", "Papaya", "Brocoli", "Lechuga", "Tomate"];

console.log("En mi canasta hay:" + " " + frutasVerduras)

//Button en el lado derecho

const BTNTOP = document.getElementById("btn-scrolltop")
if (BTNTOP){

BTNTOP.addEventListener("click",()=>{

    window.scrollTo({top:30, behavior:"smooth"})});

}






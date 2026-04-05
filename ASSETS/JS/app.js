//Actividad crear variables y operaciones con Javascript
let nombre = "Felipe";
let apellido = "Torres";
let activo = true;
let numero1 = 20;
let numero2 = 2;

//Operaciones numericas
let operacion1 = numero1 + numero2;
let operacion2 = numero1 - numero2;
let operacion3 = numero1 * numero2;
let operacion4 = numero1 / numero2;

//Operaciones en consola
console.log("Resultado de la suma es: "+ " " + operacion1)
console.log("Resultado de la resta es:"+" " + operacion2)
console.log("Resultado de la multiplicación es:"+" " + operacion3)
console.log("Resultado de la division es:"+" " + operacion4)

//Alert para el nombre
alert("Hola mi nombre es:" + " " + nombre + " " +  apellido )

//Array para nombrar nuestra canasta
let frutasVerduras = ["Manzana","Platano","Naranja", "Papaya", "Brocoli", "Lechuga", "Tomate"];

console.log("En mi canasta hay:" + " " + frutasVerduras)

//Button en el lado derecho responsivo
const btnscrollup = document.querySelector("#btn-top");

// Mostramos o ocultamos el scroll segun los px de nuestro body
window.addEventListener("scroll", function() {
if (window.scrollY > document.body.scrollHeight / 5) {
    btnscrollup.style.display = "block";
  } 
  else {
    btnscrollup.style.display = "none";
  }

});

// Generamos un scrollup suave si se encuentra a mitad de la pagina
btnscrollup.addEventListener("click", function() {
window.scrollTo({
top: 0,
behavior: "smooth"
    });
});



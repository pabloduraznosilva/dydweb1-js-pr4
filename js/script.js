/*function mostrarnumero() {
    let num1 = document.getElementById("numero1").value;
    alert("El número ingresado es: " + num1);
    document.getElementById("resultado").innerHTML = "El número ingresado es: " + num1;
    console.log("El número ingresado es: " + num1);
}*/
document.getElementById("mostrarnumero").addEventListener("click", mostrarnumero);
document.getElementById("sumar").addEventListener("click", sumar);
document.getElementById("restar").addEventListener("click", restar);
document.getElementById("multiplicar").addEventListener("click", multiplicar);
document.getElementById("dividir").addEventListener("click", dividir);

function mostrarnumero() {
    let num1 = document.getElementById("numero1").value;
    alert("EL numero ingresado es: " + num1);
    document.getElementById("resultado").innerHTML = "El número ingresado es: " + num1;
    console.log("El número ingresado es: " + num1);
}

function sumar() {
    let num1 = parseFloat(document.getElementById("numero1").value);
    let num2 = parseFloat(document.getElementById("numero2").value);
    let resultado = num1 + num2;
    alert("El resultadod e la suma es: " + resultado);
    document.getElementById("resultado").innerHTML = "El resultado de la suma es: " + resultado;
    console.log("El resultado de la suma es: " + resultado);
}

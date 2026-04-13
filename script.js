let = numero = Number(prompt("digite um numero "));
if (isNaN(numero)) { alert("você nn digitou um numero ") }
 else {
    if (numero % 2 == 0)  { 
        alert("o " + numero + " é par");
    } else {
        alert("o " + numero + " é ímpar");
    }
}
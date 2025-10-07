let mes = parseInt(prompt("Ingrese el numero del mes en el que se encuentra (1-12):")); // Solicita al usuario que ingrese el número del mes actual (1-12).

switch (mes) { // Inicia un bloque switch para evaluar el valor de 'mes'.
    case 1: //caso 1:
        console.log("Enero"); // Si el número es 1, corresponde a Enero.
        break; // Fin del caso 1.
    case 2: //caso 2:
        console.log("Febrero"); // Si el número es 2, corresponde a Febrero.
        break; // Fin del caso 2.
    case 3: //caso 3:
        console.log("Marzo"); // Si el número es 3, corresponde a Marzo.
        break; // Fin del caso 3.
    case 4: //caso 4:
        console.log("Abril"); // Si el número es 4, corresponde a Abril.
        break; // Fin del caso 4.
    case 5: //caso 5:
        console.log("Mayo"); // Si el número es 5, corresponde a Mayo.
        break; // Fin del caso 5.
    case 6: //caso 6:
        console.log("Junio"); // Si el número es 6, corresponde a Junio.
        break; // Fin del caso 6.
    case 7: //caso 7:
        console.log("Julio"); // Si el número es 7, corresponde a Julio.
        break; // Fin del caso 7.
    case 8: //caso 8:
        console.log("Agosto"); // Si el número es 8, corresponde a Agosto.
        break; // Fin del caso 8.
    case 9: //caso 9:
        console.log("Septiembre"); // Si el número es 9, corresponde a Septiembre.
        break; // Fin del caso 9.
    case 10: //caso 10:
        console.log("Octubre");// Si el número es 10, corresponde a Octubre.
        break; // Fin del caso 10.
    case 11: //caso 11:
        console.log("Noviembre");// Si el número es 11, corresponde a Noviembre.
        break; // Fin del caso 11.
    case 12: //caso 12:
        console.log("Diciembre"); // Si el número es 12, corresponde a Diciembre.
        break;// Fin del caso 12.
    default: // Caso por defecto:
        console.log("Numero de mes invalido. Por favor ingrese un numero entre 1 y 12."); // Si el número no está entre 1 y 12, es inválido, por lo que se muestra un mensaje de error y se solicita un número válido.
        break; // Fin del bloque switch.
}
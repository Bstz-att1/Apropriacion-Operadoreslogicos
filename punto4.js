let velocidad = parseFloat(prompt("Ingrese la velocidad a la que va tu vehículo en km/h:"));

if (velocidad < 30) {
    console.log("Vas muy lento, debes aumentar la velocidad.");
} else if (velocidad >= 30 && velocidad <= 60) {
    console.log("Vas a una velocidad moderada.");
} else if (velocidad >= 61 && velocidad <= 100) {
    console.log("Estas yendo algo rapido");
} else if (velocidad > 100) {
    console.log("Vas muy rapido, disminuye la velocidad.");
}
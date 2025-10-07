let velocidad = parseFloat(prompt("Ingrese la velocidad a la que va tu vehículo en km/h:")); // Solicita al usuario que ingrese la velocidad de su vehículo.

if (velocidad < 30) {
    console.log("Vas muy lento, debes aumentar la velocidad."); // Si la velocidad es menos de 30 km/h, el vehículo va muy lento.
} else if (velocidad >= 30 && velocidad <= 60) {
    console.log("Vas a una velocidad moderada."); // Si la velocidad está entre 30 y 60 km/h, el vehículo va a una velocidad moderada.
} else if (velocidad >= 61 && velocidad <= 100) {
    console.log("Estas yendo algo rapido"); // Si la velocidad está entre 61 y 100 km/h, el vehículo va algo rápido.
} else if (velocidad > 100) {
    console.log("Vas muy rapido, disminuye la velocidad."); // Si la velocidad es mayor de 100 km/h, el vehículo va muy rápido.
}
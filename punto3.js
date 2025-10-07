let temperatura = parseFloat(prompt("Ingrese la temperatura de tu ciudad en grados Celsius:")); // Solicita al usuario que ingrese la temperatura de su ciudad.

if (temperatura >= 30) {
    console.log("Hace calor en tu ciudad."); // Si la temperatura es 30 grados o más, hace calor en la ciudad.
} else {
    console.log("Esta haciendo un clima agradable en tu ciudad."); // Si la temperatura es menos de 30 grados, el clima es agradable.
}
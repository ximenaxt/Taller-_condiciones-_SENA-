// 1. Recibimos el puntaje del usuario
let puntaje = prompt("Ingresa tu puntaje (del 1 al 3):");

// 2. Evaluamos el puntaje con la sentencia switch
switch (puntaje) {
    case "1":
        console.log("Rango: Principiante");
        alert("Rango: Principiante");
        break;
    
    case "2":
        console.log("Rango: A favor");
        alert("Rango: A favor");
        break;
    
    case "3":
        console.log("Rango: Maestro");
        alert("Rango: Maestro");
        break;
    
    default:
        // Se ejecuta si ingresan cualquier otro número o texto
        console.log("Puntaje no válido");
        alert("Puntaje no válido");
}
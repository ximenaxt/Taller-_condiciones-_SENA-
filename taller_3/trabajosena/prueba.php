<?php
// Capturamos el dato del formulario como en el video de Abel OS
$puntaje = $_POST['dato'];

// Usamos el switch para evaluar, igual que en el tutorial
switch ($puntaje) {
    case "1":
        echo "Principiante";
        break;

    case "2":
        echo "A favor";
        break;

    case "3":
        echo "Maestro";
        break;

    default:
        // Como el "17" de tu código anterior, cualquier otro número cae aquí
        echo "Puntaje no válido";
        break;
}
?>
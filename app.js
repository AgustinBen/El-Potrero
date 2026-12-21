const nombreApp = "PotreroApp";
let nombreCliente, telefonoCliente;
let servicioSeleccionado, fechaTurno, horaTurno, codigoCupon,
tarifaHora, precioBase, duracionMinutos, cupoDisponible;
let descuento, precioFinal, esClienteVIP, turnoConfirmado;

cupoDisponible = 2;
turnoConfirmado = false;
descuento = 0;

// Ingreso de datos
nombreCliente = "Agustín";
telefonoCliente = "+54 9 1150223744";
servicioSeleccionado = "Futbol 7";
duracionMinutos = 60; 
fechaTurno = "30-12-2026";
horaTurno = "18:00";
codigoCupon = "PROMOFUBOL";
esClienteVIP = false;

console.log("Bienvenido/a a " + nombreApp + "\n");

if ((duracionMinutos == 60) || (duracionMinutos == 120)){

    if (cupoDisponible > 0){
        console.log("¡Cupo Disponible!");

        if (servicioSeleccionado == "Futbol 5"){
            tarifaHora = 50000;
        } else {
            tarifaHora = 70000;
        }

        precioBase = tarifaHora * (duracionMinutos / 60);

        if ((codigoCupon == "PROMOFUBOL") || (esClienteVIP)){
            descuento = precioBase * 0.20;
            console.log("¡Se aplicó un 20% de descuento!");
        }

        precioFinal = precioBase - descuento;
        turnoConfirmado = true;

        console.log("-------------------------------------------");
        console.log("Reserva confirmada para " + nombreCliente);
        console.log("Total a pagar: $" + precioFinal + "\n" +
                    "Servicio: " + servicioSeleccionado + " (" + duracionMinutos + " minutos)" + "\n" +
                    "Fecha y hora: " + fechaTurno + ", " + horaTurno + " hs");
        console.log("-------------------------------------------");

    } else {
        console.log("Cupo no disponible, por favor seleccione otro horario o fecha");
    }

} else {
    console.log("Duración no válida. Elija 60 o 120 minutos");
}

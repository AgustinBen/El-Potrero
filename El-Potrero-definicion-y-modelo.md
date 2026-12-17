# Proyecto Integrador — Módulo 1

## El Potrero: Plataforma de gestión y reservas de canchas de fútbol

*Definición de Producto, Lógica de Negocio y Modelado de Algoritmo*

---

## 1. Definición del Producto y Modelo de Negocio


### A. Ficha del Emprendimiento

* **Nombre de la plataforma / marca:** El Potrero
* **Sector / Rubro:** Alquiler de canchas deportivas
* **Propuesta de valor:** El Potrero reemplaza las reservas manuales por mensajes y los cuadernos de anotaciones por un sistema que muestra en tiempo real qué canchas y horarios están disponibles. Los empleados gestionan canchas, turnos y reservas de forma rápida y sencilla, y los clientes consultan la disponibilidad y reservan al instante, sin esperar una respuesta.

### B. Cliente Ideal

* **Edad aproximada y hábitos:** Adultos de 18 a 60 años que organizan partidos con amigos, compañeros de trabajo o equipos de barrio, y que buscan reservar desde su celular, también fuera del horario de atención.
* **Necesidad principal:** Saber de inmediato si hay una cancha libre en el día y horario que quieren, y tener la reserva confirmada sin tener que escribir, esperar respuesta o incluso ir presencialmente.

### C. Catálogo Inicial de Servicios

* **Servicio 1:** Cancha de Fútbol 5 | 60 minutos | $50000
* **Servicio 2:** Cancha de Fútbol 7 | 60 minutos | $70000

---

## 2. Diccionario de Datos y Variables del Sistema

### Variables principales

| Nombre de la Variable | Tipo de Dato | Valor de Ejemplo | Descripción y Función en el Sistema |
|---|---|---|---|
| nombreCliente | Texto (String) | "Mariano Rodríguez" | Nombre y apellido ingresado por el cliente en el formulario de reserva. |
| telefonoCliente | Texto (String) | "+5491122334455" | Número de contacto para el envío de confirmación y recordatorios del turno. |
| servicioSeleccionado | Texto (String) | "Futbol 5" | Tipo de cancha elegido por el cliente del catálogo de servicios. |
| precioBase | Número (Number) | 25000 | Valor monetario base del alquiler de la cancha antes de descuentos o recargos. |
| duracionMinutos | Número (Number) | 60 | Tiempo de alquiler requerido, usado para bloquear la cancha en la agenda. |
| fechaTurno | Texto / Fecha (Date) | "2026-12-18" | Día solicitado para el partido. |
| horaTurno | Texto / Hora (String) | "21:00" | Horario exacto solicitado para el inicio del alquiler. |
| codigoCupon | Texto (String) | "PROMOFUBOL" | Código de descuento ingresado por el cliente (opcional). |
| esClienteVIP | Booleano (Boolean) | true | Indica si el cliente cuenta con categoría de beneficio frecuente. |
| turnoConfirmado | Booleano (Boolean) | false | Estado final del procesamiento de la reserva. |

### Variables adicionales utilizadas por el algoritmo

| Nombre de la Variable | Tipo de Dato | Valor de Ejemplo | Descripción y Función en el Sistema |
|---|---|---|---|
| cupoDisponible | Número (Number) | 2 | Cantidad de canchas libres del tipo elegido en la fecha y hora solicitadas. Si es 0, no se puede reservar. |
| descuento | Número (Number) | 5000 | Monto que se descuenta del precio base cuando corresponde un beneficio. |
| precioFinal | Número (Number) | 20000 | Total a pagar, resultado de restar el descuento al precio base. |

---

## 3. Diagrama de Flujo del Proceso de Reserva


<!-- Imagen exportada desde mermaid.live (descomentar cuando el archivo esté junto a este documento):
![Diagrama de flujo de El Potrero](diagrama-flujo.png)
-->

```mermaid
flowchart TD
    A(["Inicio"]) --> B[/"Leer:<br/>nombreCliente, telefonoCliente,<br/>servicioSeleccionado, fechaTurno,<br/>horaTurno, esClienteVIP, codigoCupon"/]
    B --> C{"¿cupoDisponible > 0?"}
    C -- NO --> D[/"Escribir:<br/>Horario no disponible. Seleccione otra fecha"/]
    D --> M(["Fin"])
    C -- SÍ --> E["Asignar precioBase y duracionMinutos<br/>según servicioSeleccionado"]
    E --> F{"¿codigoCupon == 'PROMO20'<br/>O esClienteVIP == true?"}
    F -- SÍ --> G["descuento = precioBase * 0.20"]
    F -- NO --> H["descuento = 0"]
    G --> I["precioFinal = precioBase - descuento"]
    H --> I
    I --> J["turnoConfirmado = true"]
    J --> K["Registrar reserva en la base de datos"]
    K --> L[/"Escribir:<br/>Reserva Confirmada para nombreCliente.<br/>Total a pagar: $ precioFinal"/]
    L --> M

    classDef terminal fill:#c8e6c9,stroke:#2e7d32,stroke-width:2px,color:#000
    classDef io fill:#bbdefb,stroke:#1565c0,stroke-width:2px,color:#000
    classDef proceso fill:#fff9c4,stroke:#f9a825,stroke-width:2px,color:#000
    classDef decision fill:#ffe0b2,stroke:#ef6c00,stroke-width:2px,color:#000

    class A,M terminal
    class B,D,L io
    class E,G,H,I,J,K proceso
    class C,F decision
```

---

## 4. Pseudocódigo Estructurado del Algoritmo

```text
Algoritmo GestionReservaCancha

    // 1. Declaración e Inicialización de Variables
    Definir nombreCliente, telefonoCliente, servicioSeleccionado Como Texto
    Definir fechaTurno, horaTurno, codigoCupon Como Texto
    Definir precioBase, duracionMinutos, cupoDisponible Como Numero
    Definir descuento, precioFinal Como Numero
    Definir esClienteVIP, turnoConfirmado Como Booleano

    cupoDisponible <- 2 // Canchas libres de ejemplo (simula la consulta a la agenda)
    turnoConfirmado <- Falso
    descuento <- 0

    // 2. Captura de Datos de Entrada
    Escribir "=== El Potrero: RESERVA DE CANCHAS ==="
    Escribir "Ingrese su nombre y apellido:"
    Leer nombreCliente

    Escribir "Ingrese su teléfono:"
    Leer telefonoCliente

    Escribir "Ingrese el servicio deseado (Futbol 5 / Futbol 7):"
    Leer servicioSeleccionado

    Escribir "Ingrese la fecha deseada (YYYY-MM-DD):"
    Leer fechaTurno

    Escribir "Ingrese la hora deseada (HH:MM):"
    Leer horaTurno

    Escribir "¿Es cliente VIP? (Verdadero o Falso):"
    Leer esClienteVIP

    Escribir "Ingrese código de cupón (o escriba NO para omitir):"
    Leer codigoCupon

    // 3. Verificación de Disponibilidad en Agenda
    Si cupoDisponible > 0 Entonces

        Escribir "Verificando disponibilidad... ¡Cancha disponible!"

        // 4. Asignación del precio y la duración según el servicio
        // (se asume que el cliente elige una de las dos opciones del catálogo)
        Si servicioSeleccionado == "Futbol 5" Entonces
            precioBase <- 50000
            duracionMinutos <- 60
        Sino
            precioBase <- 70000
            duracionMinutos <- 90
        FinSi

        // 5. Evaluación de Descuento con Operadores Lógicos
        Si (codigoCupon == "PROMOFUBOL") O (esClienteVIP == Verdadero) Entonces
            descuento <- precioBase * 0.20
            Escribir "¡Se aplicó un 20% de descuento a tu reserva!"
        Sino
            descuento <- 0
        FinSi

        precioFinal <- precioBase - descuento
        turnoConfirmado <- Verdadero

        // 6. Confirmación y Registro de Salida
        // (el registro en la base de datos se simula con este mensaje)
        Escribir "=========================================="
        Escribir "Reserva Confirmada para ", nombreCliente, ". Total a pagar: $", precioFinal
        Escribir "Servicio: ", servicioSeleccionado, " (", duracionMinutos, " minutos)"
        Escribir "Fecha y Hora: ", fechaTurno, " a las ", horaTurno, " hs."
        Escribir "=========================================="

    Sino

        // Rechazo por falta de disponibilidad
        Escribir "Horario no disponible. Seleccione otra fecha"

    FinSi

FinAlgoritmo
```

# Proyecto Integrador — Módulo 1

## PotreroApp: Plataforma de gestión y reservas de canchas de fútbol

*Definición de Producto, Lógica de Negocio y Modelado de Algoritmo*

---

## 1. Definición del Producto y Modelo de Negocio


### A. Ficha del Emprendimiento

* **Nombre de la plataforma / marca:** PotreroApp
* **Sector / Rubro:** Alquiler de canchas deportivas
* **Propuesta de valor:** PotreroApp reemplaza las reservas manuales por mensajes y los cuadernos de anotaciones por un sistema que muestra en tiempo real qué canchas y horarios están disponibles. Los empleados gestionan canchas, turnos y reservas de forma rápida y sencilla, y los clientes consultan la disponibilidad y reservan al instante, sin esperar una respuesta.

### B. Cliente Ideal

* **Edad aproximada y hábitos:** Adultos de 18 a 60 años que organizan partidos con amigos, compañeros de trabajo o equipos de barrio, y que buscan reservar desde su celular, también fuera del horario de atención.
* **Necesidad principal:** Saber de inmediato si hay una cancha libre en el día y horario que quieren, y tener la reserva confirmada sin tener que escribir, esperar respuesta o incluso ir presencialmente.

### C. Catálogo Inicial de Servicios

* **Servicio 1:** Cancha de Fútbol 5 | 60 minutos (bloque mínimo) | $50000 por hora
* **Servicio 2:** Cancha de Fútbol 7 | 60 minutos (bloque mínimo) | $70000 por hora

**Regla de reserva:** los turnos se reservan únicamente por hora completa. Por ahora se puede alquilar una cancha por 60 o 120 minutos (más adelante, también 180). El precio es proporcional a la duración: 120 minutos cuestan el doble que 60.

---

## 2. Diccionario de Datos y Variables del Sistema

### Variables principales

| Nombre de la Variable | Tipo de Dato | Valor de Ejemplo | Descripción y Función en el Sistema |
|---|---|---|---|
| nombreCliente | Texto (String) | "Mariano Rodríguez" | Nombre y apellido ingresado por el cliente en el formulario de reserva. |
| telefonoCliente | Texto (String) | "+5491122334455" | Número de contacto para el envío de confirmación y recordatorios del turno. |
| servicioSeleccionado | Texto (String) | "Futbol 5" | Tipo de cancha elegido por el cliente del catálogo de servicios. |
| precioBase | Número (Number) | 100000 | Valor base del alquiler antes de descuentos. Se calcula como tarifaHora * (duracionMinutos / 60). |
| duracionMinutos | Número (Number) | 120 | Tiempo de alquiler elegido por el cliente. Solo se permiten turnos por hora completa (60 o 120 minutos). Bloquea la cancha en la agenda y determina el precio. |
| fechaTurno | Texto / Fecha (Date) | "2026-12-18" | Día solicitado para el partido. |
| horaTurno | Texto / Hora (String) | "21:00" | Horario exacto solicitado para el inicio del alquiler. |
| codigoCupon | Texto (String) | "PROMOFUBOL" | Código de descuento ingresado por el cliente (opcional). |
| esClienteVIP | Booleano (Boolean) | true | Indica si el cliente cuenta con categoría de beneficio frecuente. |
| turnoConfirmado | Booleano (Boolean) | false | Estado final del procesamiento de la reserva. |

### Variables adicionales utilizadas por el algoritmo

| Nombre de la Variable | Tipo de Dato | Valor de Ejemplo | Descripción y Función en el Sistema |
|---|---|---|---|
| tarifaHora | Número (Number) | 50000 | Precio por hora del servicio elegido. Sirve para calcular el precio base según la duración. |
| cupoDisponible | Número (Number) | 2 | Cantidad de canchas libres del tipo elegido en la fecha y hora solicitadas. Debe considerar todas las horas del turno (uno de 120 minutos necesita dos horas seguidas libres). Si es 0, no se puede reservar. |
| descuento | Número (Number) | 20000 | Monto que se descuenta del precio base cuando corresponde un beneficio. |
| precioFinal | Número (Number) | 80000 | Total a pagar, resultado de restar el descuento al precio base. |

---

## 3. Diagrama de Flujo del Proceso de Reserva


<!-- Imagen exportada desde mermaid.live (descomentar cuando el archivo esté junto a este documento):
![Diagrama de flujo de PotreroApp](diagrama-flujo.png)
-->

```mermaid
flowchart TD
    A(["Inicio"]) --> B[/"Leer:<br/>nombreCliente, telefonoCliente,<br/>servicioSeleccionado, duracionMinutos,<br/>fechaTurno, horaTurno,<br/>esClienteVIP, codigoCupon"/]
    B --> C{"¿duracionMinutos == 60<br/>O duracionMinutos == 120?"}
    C -- NO --> D[/"Escribir:<br/>Duración no válida. Elija 60 o 120 minutos"/]
    D --> N(["Fin"])
    C -- SÍ --> E{"¿cupoDisponible > 0?"}
    E -- NO --> F[/"Escribir:<br/>Horario no disponible. Seleccione otra fecha"/]
    F --> N
    E -- SÍ --> G["Asignar tarifaHora<br/>según servicioSeleccionado"]
    G --> H["precioBase = tarifaHora * (duracionMinutos / 60)"]
    H --> I{"¿codigoCupon == 'PROMOFUBOL'<br/>O esClienteVIP == true?"}
    I -- SÍ --> J["descuento = precioBase * 0.20"]
    I -- NO --> K["descuento = 0"]
    J --> L["precioFinal = precioBase - descuento"]
    K --> L
    L --> M["turnoConfirmado = true"]
    M --> O["Registrar reserva en la base de datos"]
    O --> P[/"Escribir:<br/>Reserva Confirmada para nombreCliente.<br/>Total a pagar: $ precioFinal"/]
    P --> N

    classDef terminal fill:#c8e6c9,stroke:#2e7d32,stroke-width:2px,color:#000
    classDef io fill:#bbdefb,stroke:#1565c0,stroke-width:2px,color:#000
    classDef proceso fill:#fff9c4,stroke:#f9a825,stroke-width:2px,color:#000
    classDef decision fill:#ffe0b2,stroke:#ef6c00,stroke-width:2px,color:#000

    class A,N terminal
    class B,D,F,P io
    class G,H,J,K,L,M,O proceso
    class C,E,I decision
```

---

## 4. Pseudocódigo Estructurado del Algoritmo

```text
Algoritmo PotreroApp

    // 1. Declaración e Inicialización de Variables
    Definir nombreCliente, telefonoCliente, servicioSeleccionado Como Texto
    Definir fechaTurno, horaTurno, codigoCupon Como Texto
    Definir tarifaHora, precioBase, duracionMinutos, cupoDisponible Como Numero
    Definir descuento, precioFinal Como Numero
    Definir esClienteVIP, turnoConfirmado Como Booleano

    cupoDisponible <- 2 // Canchas libres de ejemplo (simula la consulta a la agenda)
    turnoConfirmado <- Falso
    descuento <- 0

    // 2. Captura de Datos de Entrada
    Escribir "=== PotreroApp: RESERVA DE CANCHAS ==="
    Escribir "Ingrese su nombre y apellido:"
    Leer nombreCliente

    Escribir "Ingrese su teléfono:"
    Leer telefonoCliente

    Escribir "Ingrese el servicio deseado (Futbol 5 / Futbol 7):"
    Leer servicioSeleccionado

    Escribir "Ingrese la duración del turno en minutos (60 o 120):"
    Leer duracionMinutos

    Escribir "Ingrese la fecha deseada (YYYY-MM-DD):"
    Leer fechaTurno

    Escribir "Ingrese la hora deseada (HH:MM):"
    Leer horaTurno

    Escribir "¿Es cliente VIP? (Verdadero o Falso):"
    Leer esClienteVIP

    Escribir "Ingrese código de cupón (o escriba NO para omitir):"
    Leer codigoCupon

    // 3. Validación de la duración (solo turnos por hora completa)
    // (para habilitar 180 minutos más adelante, se agrega: O duracionMinutos == 180)
    Si (duracionMinutos == 60) O (duracionMinutos == 120) Entonces

        // 4. Verificación de Disponibilidad en Agenda
        Si cupoDisponible > 0 Entonces

            Escribir "Verificando disponibilidad... ¡Cancha disponible!"

            // 5. Asignación de la tarifa según el servicio y cálculo del precio base
            // (se asume que el cliente elige una de las dos opciones del catálogo)
            Si servicioSeleccionado == "Futbol 5" Entonces
                tarifaHora <- 50000
            Sino
                tarifaHora <- 70000
            FinSi

            precioBase <- tarifaHora * (duracionMinutos / 60)

            // 6. Evaluación de Descuento con Operadores Lógicos
            Si (codigoCupon == "PROMOFUBOL") O (esClienteVIP == Verdadero) Entonces
                descuento <- precioBase * 0.20
                Escribir "¡Se aplicó un 20% de descuento a tu reserva!"
            Sino
                descuento <- 0
            FinSi

            precioFinal <- precioBase - descuento
            turnoConfirmado <- Verdadero

            // 7. Confirmación y Registro de Salida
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

    Sino

        // Rechazo por duración inválida
        Escribir "Duración no válida. Elija 60 o 120 minutos"

    FinSi

FinAlgoritmo
```

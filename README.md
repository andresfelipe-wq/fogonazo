# Fogonazo

Web y marca de una parrilla de barrio ficticia: carta con pedido por WhatsApp, reserva de mesa y una carne que se asa manteniendo un botón. Es un sitio estático, sin dependencias ni compilación.

**[Ver la demo](https://fogonazo.trescuadras.com)** · [Ver la marca](https://fogonazo.trescuadras.com/marca.html)

> Proyecto demostrativo. El restaurante, la dirección y los precios son inventados.

![Portada con el rótulo «Aquí hay carne (con candela)» sobre una hoja que se quema](docs/capturas/portada.jpg)

## Qué hace

- **Portada que se quema.** Al bajar, la hoja de color se consume con borde de brasa y deja ver la parrilla. También arde un poco bajo el cursor.
- **Ásala tú.** Mantienes el botón y la foto cruda se quema hasta mostrar la asada, mientras sube la temperatura. La sueltas en tu punto y ese término pasa al pedido. Si te pasas, queda en carbón.
- **Carta en tajadas.** Cada plato es un corte de foto que se abre al tocarlo.
- **Tablero de salidas.** Calcula a qué hora sale cada plato si lo pides ya, con el reloj de Colombia y el horario del local.
- **Pedido y reserva por WhatsApp.** La bolsa se guarda en el navegador, calcula el total y redacta el mensaje. La reserva ofrece solo los días y horas disponibles.
- **Accesible.** Se asa y se pide también con el teclado, y respeta la opción «reducir movimiento».

![Carne asándose con la temperatura en el centro](docs/capturas/asar.jpg)

| Carta | Salidas | Pedido |
|---|---|---|
| ![Carta en tajadas de foto](docs/capturas/carta.jpg) | ![Tablero con la hora de salida de cada plato](docs/capturas/salidas.jpg) | ![Pedido con dos platos](docs/capturas/pedido.jpg) |

<p>
  <img src="docs/capturas/movil-portada.jpg" width="260" alt="Portada en móvil">
  <img src="docs/capturas/movil-carta.jpg" width="260" alt="Carta en móvil">
</p>

## La marca

El sistema completo está en `marca.html`: logo, icono, colores, letra y aplicaciones. Las tres O del logo guardan una llama que crece. Cada rótulo combina una palabra ancha con un paréntesis condensado.

## Detalles técnicos

- HTML, CSS y JavaScript con módulos nativos.
- `js/quema.js`: el fuego que consume una imagen y muestra otra, en WebGL con un sombreador propio. Sin WebGL quedan las fotos fijas.
- `js/platos.js`: la carta, con precios y minutos de cada plato.
- `img/`: fotos reales con licencia de uso comercial libre.
- `js/app.js`: pedido, reserva y datos del negocio. El número de WhatsApp se cambia en `NEGOCIO`.

## Ejecutarlo

```bash
python -m http.server 8000   # http://localhost:8000
```

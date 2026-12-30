# Fogonazo

Web y marca de una parrilla de barrio ficticia: carta con pedido por WhatsApp, reserva de mesa y un selector del término de la carne. Es un sitio estático, sin dependencias ni compilación.

**[Ver la demo](https://fogonazo-parrilla.netlify.app)** · [Ver la marca](https://fogonazo-parrilla.netlify.app/marca.html)

> Proyecto demostrativo. El restaurante, la dirección y los precios son inventados.

![Portada con el rótulo «Aquí hay carne (con candela)» sobre llamas](docs/capturas/portada.jpg)

## Qué hace

- **Portada en llamas.** El fuego sube al bajar por la página e invierte el color de las letras que toca. También crece bajo el cursor.
- **Término de la carne.** Un control cambia el corte, la temperatura y el tiempo, y ese término pasa al pedido.
- **Pedido por WhatsApp.** La bolsa se guarda en el navegador, calcula el total y redacta el mensaje.
- **Reserva.** Ofrece solo los días que abre y las horas que quedan, siempre en hora de Colombia.
- **Accesible.** Navegación con teclado y respeto por la opción «reducir movimiento».

![Pinzas volteando carne entre llamas, en los rojos de la marca](docs/capturas/brasa.jpg)

![Mosaico de fotos del oficio del parrillero](docs/capturas/oficio.jpg)

| Término | Carta | Pedido |
|---|---|---|
| ![Selector del término de la carne](docs/capturas/termino.jpg) | ![Carta con platos ilustrados](docs/capturas/carta.jpg) | ![Pedido con dos platos](docs/capturas/pedido.jpg) |

<p>
  <img src="docs/capturas/movil-portada.jpg" width="260" alt="Portada en móvil">
  <img src="docs/capturas/movil-carta.jpg" width="260" alt="Plato de la carta en móvil">
</p>

## La marca

El sistema completo está en `marca.html`: logo, icono, colores, letra y aplicaciones. Las tres O del logo guardan una llama que crece. Cada rótulo combina una palabra ancha con un paréntesis condensado.

## Detalles técnicos

- HTML, CSS y JavaScript con módulos nativos.
- `js/fuego.js`: llamas en WebGL con un sombreador propio. Si no hay WebGL, queda una portada estática.
- `js/platos.js`: carta e ilustraciones SVG, dibujadas por código.
- `img/`: fotos con licencia CC0, pasadas a la paleta de la marca.
- `js/app.js`: pedido, reserva y datos del negocio. El número de WhatsApp se cambia en `NEGOCIO`.

## Ejecutarlo

```bash
python -m http.server 8000   # http://localhost:8000
```

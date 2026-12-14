# Carta bioclimática de Givoni

[Aplicación interactiva](https://edsonacrota.github.io/givoni/) · [Informe en PDF](informe.pdf) · [LaTeX](informe.tex) · [Especificación](ESPECIFICACION.md)

La carta usa la psicrometría de ASHRAE Fundamentals y una reconstrucción de 14 categorías del manual de Canarias. El antecedente del proyecto es [givoni.html](https://github.com/EdsonAcrota/webapp/blob/main/givoni.html). La sección 09 del informe identifica las decisiones de reconstrucción. La herramienta sirve para explorar estrategias en anteproyecto. No verifica ASHRAE 55 ni calcula cargas del edificio.

![Ejercicio con seis estados](carta.png)

## Uso

Abre index.html directamente en el navegador. Selecciona un punto o cambia temperatura, humedad relativa y altitud. Pulsa una estrategia para aislarla. Las franjas muestran solapes. La zona 8 indica un umbral térmico y requiere comprobar la incidencia solar.

Para series, utiliza [ejemplo.csv](ejemplo.csv). Dos columnas obligatorias T y HR, separadas por coma o punto y coma, en °C y %. Con punto y coma se acepta la coma decimal. Una fila por par simultáneo. Los datos se procesan en el navegador. Una fila inválida impide importar la serie completa. Los porcentajes representan registros con el mismo peso. La exportación separa las zonas concurrentes con una barra vertical.

## Reproducción

- Ejecuta `node test.js` con Node 20 o posterior. El motor se encuentra en modelo.js y la interfaz en app.js.
- Para regenerar carta.png, carga los seis registros con altitud cero, todas las zonas visibles y descarga el PNG. Guarda el resultado como carta.png.
- Compila dos veces con `pdflatex -interaction=nonstopmode -halt-on-error informe.tex`. Se requieren babel español, geometry, graphicx, xcolor, amsmath e hyperref.
- GitHub Pages sirve los archivos de la raíz de main. Los documentos de terceros se citan en el informe y quedan fuera del repositorio.

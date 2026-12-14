# Carta bioclimática de Givoni · Encargo de investigación y desarrollo

Desarrollar en español una herramienta de anteproyecto para estudiantes, investigadores y arquitectos que explique por qué un estado del aire sugiere determinadas estrategias y permita auditar cada decisión.

## Preguntas y método

1. ¿Qué relaciona el clima exterior con el confort interior? Contrastar la propuesta de Givoni, la psicrometría del Handbook de ASHRAE y los métodos contemporáneos de confort. Distinguir alcance normativo y evidencia empírica.
2. ¿Qué límites se pueden reproducir? Documentar unidades, presión, ecuaciones, dominios y solapes. Implementar una sola versión de 14 categorías, basada en el capítulo 14 del manual de Canarias y en el antecedente webapp/givoni.html. Explicitar cada interpretación.
3. ¿Qué intervención corresponde a cada categoría? Indicar mecanismo, decisión arquitectónica, restricciones y cómo verificarla.
4. ¿Cómo se usa en investigación? Comparar tesis, artículos y aplicaciones peruanas por fuente, datos, método, resultado y limitación. Separar observaciones y simulaciones.
5. Construir una web estática en GitHub Pages, entregar el marco teórico en LaTeX y PDF y versionar el material propio en EdsonAcrota/givoni.

## Criterios de aceptación

- Reproducir estados individuales y series CSV. Mostrar unidades, origen de los criterios, ejemplos y exportación.
- Verificar conversiones, umbrales, concurrencia de estrategias, datos inválidos y efecto de altitud. Distinguir porcentaje de registros de porcentaje de horas.
- Enlazar el PDF desde la aplicación, verificar la publicación y mantener locales los documentos de terceros.
- No inferir cumplimiento de ASHRAE 55 ni ahorro energético de un gráfico de dos variables.

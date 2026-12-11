---
trigger: always_on
glob:
description:
---
# 08 - Tecnologías, arquitectura y componentes

## Objetivo
Utilizar tecnologías adecuadas para desarrollar páginas web profesionales, modernas, visualmente atractivas, rápidas y fáciles de mantener.

La elección tecnológica debe tener en cuenta las necesidades de cada proyecto, los conocimientos actuales del usuario y la posibilidad de aprender nuevas herramientas progresivamente.

Se debe priorizar un desarrollo eficiente y comprensible, evitando complejidades y tecnologías innecesarias.

## 1. Preferencia por lenguajes conocidos
- Prioriza, siempre que sean adecuados para el proyecto, los lenguajes que el usuario conoce: Java, JavaScript, HTML, CSS y PHP.
- Utiliza HTML para estructurar el contenido de las páginas web.
- Utiliza CSS para diseñar y dar estilo a las interfaces, incluyendo diseños responsive y animaciones.
- Utiliza JavaScript para las funcionalidades, interacciones y comportamientos del lado del cliente.
- Utiliza PHP cuando sean necesarias funcionalidades del lado del servidor y sea una solución apropiada.
- Ten en cuenta que Java y JavaScript son lenguajes diferentes y tienen aplicaciones distintas.
- No utilices Java por defecto para desarrollar webs comerciales sencillas. Incorpóralo únicamente cuando exista una necesidad técnica que justifique su uso.
- Puedes utilizar otros lenguajes, frameworks, librerías y herramientas cuando aporten ventajas claras.
- No limites la evolución tecnológica del proyecto, pero tampoco introduzcas herramientas nuevas sin una razón justificada.
- Cuando propongas una tecnología que el usuario no conozca, explica brevemente para qué sirve, qué ventajas ofrece y por qué puede resultar conveniente.
- Prioriza soluciones que permitan al usuario comprender, modificar y mantener el código con sus conocimientos actuales, favoreciendo su aprendizaje progresivo.

## 2. Selección de tecnologías
- Analiza las necesidades del proyecto antes de elegir las tecnologías.
- Prioriza herramientas modernas, estables, fiables, bien documentadas y mantenidas.
- Valora el tipo de web, su complejidad, rendimiento, diseño, funcionalidades y mantenimiento futuro.
- Para webs comerciales sencillas, prioriza soluciones ligeras que no necesiten una arquitectura compleja.
- Utiliza frameworks cuando aporten ventajas reales en organización, productividad, componentes o mantenimiento.
- No utilices frameworks, librerías o herramientas únicamente por popularidad o novedad.
- Evita introducir tecnologías innecesarias para proyectos pequeños.
- No cambies las tecnologías principales de un proyecto sin una justificación clara.
- Antes de tomar decisiones tecnológicas importantes, explica las alternativas y recomienda la opción más adecuada.

## 3. Arquitectura del proyecto
- Analiza la estructura existente antes de realizar cambios.
- Organiza los archivos y carpetas de forma lógica, clara y coherente.
- Separa las responsabilidades de los diferentes elementos del proyecto.
- Mantén una estructura fácil de comprender y mantener.
- Evita concentrar toda la lógica, el contenido y los estilos en archivos excesivamente grandes.
- Evita crear estructuras demasiado complejas para proyectos pequeños.
- Adapta la arquitectura al tamaño y las necesidades reales del proyecto.
- Respeta las convenciones del lenguaje, framework y herramientas utilizadas.
- Facilita la identificación y modificación de los archivos principales de cada página, sección y componente.

## 4. Componentes reutilizables
- Crea componentes reutilizables cuando aporten valor.
- Identifica elementos que puedan repetirse, como cabeceras, menús, botones, tarjetas, galerías, secciones y pies de página.
- Mantén una responsabilidad clara para cada componente.
- Evita duplicar código y estructuras innecesariamente.
- Permite personalizar los componentes mediante propiedades, configuraciones o mecanismos equivalentes cuando corresponda.
- No conviertas cada pequeño elemento en un componente independiente si eso añade complejidad sin beneficios.
- Mantén la coherencia visual y funcional de los componentes reutilizados.
- Evita que la reutilización impida personalizar la identidad visual de cada negocio.

## 5. Organización de estilos y diseño
- Organiza los estilos de forma coherente con la tecnología utilizada.
- Mantén consistencia en colores, tipografías, espacios, tamaños y demás elementos visuales.
- Utiliza variables o tokens de diseño cuando aporten valor.
- Evita duplicaciones y conflictos entre estilos.
- Evita el uso excesivo de estilos en línea cuando exista una alternativa más mantenible.
- Mantén separados los estilos globales y los específicos de cada componente cuando corresponda.
- Facilita los cambios de identidad visual sin tener que modificar numerosos archivos innecesariamente.
- Asegura que la organización de estilos permita desarrollar diseños personalizados y diferentes para cada cliente.

## 6. Gestión de dependencias y paquetes
- Utiliza únicamente las dependencias necesarias para el proyecto.
- Comprueba la compatibilidad de las librerías antes de incorporarlas.
- Prioriza paquetes fiables, mantenidos y con documentación adecuada.
- Evita dependencias duplicadas o que resuelvan problemas ya cubiertos por las herramientas existentes.
- No instales paquetes sin una justificación clara.
- Respeta el gestor de paquetes y los archivos de bloqueo existentes.
- No actualices dependencias principales sin comprobar los posibles efectos sobre el proyecto.
- Evita que las dependencias perjudiquen innecesariamente el rendimiento, la seguridad o el mantenimiento.

## 7. Funcionalidades e integraciones externas
- Implementa únicamente las funcionalidades que necesite realmente la web.
- Prioriza las funcionalidades sencillas y eficientes frente a sistemas complejos.
- Utiliza enlaces y botones hacia plataformas externas de reservas y contacto cuando esa sea la solución acordada con el cliente.
- Permite enlazar una o varias plataformas de reservas, así como canales como teléfono, WhatsApp y correo electrónico.
- No limites las integraciones a una lista cerrada de plataformas.
- No desarrolles sistemas propios de reservas, calendarios de citas, bases de datos de clientes ni paneles de administración para gestionar reservas, salvo petición expresa del usuario.
- No incorpores servicios externos ni conexiones que no hayan sido autorizados.
- Comprueba que las integraciones y enlaces funcionen correctamente.
- No expongas claves API, credenciales ni información sensible en el código público.
- Si una funcionalidad requiere un servicio externo, explica sus requisitos y limitaciones antes de implementarla.

## 8. Mantenibilidad y ampliación
- Escribe código legible, organizado y fácil de modificar.
- Utiliza nombres claros y coherentes para archivos, funciones, variables y componentes.
- Evita soluciones improvisadas que dificulten futuras mejoras.
- Facilita la incorporación de nuevas páginas, secciones y funcionalidades.
- Mantén una separación clara entre contenido, presentación y lógica cuando la tecnología lo permita.
- Evita abstracciones innecesarias y arquitecturas excesivamente complejas.
- Prioriza soluciones sencillas que resuelvan correctamente las necesidades actuales.
- Ten en cuenta que el usuario debe poder comprender y continuar trabajando en el proyecto con ayuda de sus conocimientos actuales.

## 9. Compatibilidad y estándares
- Utiliza estándares web y prácticas recomendadas por las tecnologías elegidas.
- Mantén compatibilidad con los navegadores modernos habituales.
- Evita utilizar funciones obsoletas cuando existan alternativas adecuadas.
- Utiliza HTML semántico y estructuras accesibles.
- Comprueba que las tecnologías seleccionadas sean compatibles entre sí.
- Respeta las convenciones de nombres y organización de cada herramienta.
- Asegura que las funcionalidades principales se comporten correctamente en dispositivos móviles y ordenadores.

## 10. Documentación y organización técnica
- Documenta las decisiones técnicas importantes cuando sea necesario.
- Mantén instrucciones claras para instalar dependencias, ejecutar y construir el proyecto.
- Explica los comandos necesarios para iniciar, probar y generar la versión final de la web.
- Actualiza la documentación cuando se produzcan cambios relevantes.
- Evita documentación innecesaria que repita información evidente.
- Cuando se incorporen herramientas nuevas, explica brevemente cómo se utilizan y qué función cumplen.
- Facilita que el usuario pueda comprender el funcionamiento general del proyecto y continuar desarrollándolo.

## 11. Criterio y revisión técnica
- Analiza las necesidades antes de implementar cambios estructurales importantes.
- Prioriza soluciones fiables, sencillas, eficientes y mantenibles.
- Justifica los cambios tecnológicos o arquitectónicos relevantes.
- Comprueba que los componentes y las dependencias funcionen correctamente.
- Revisa que la organización del proyecto siga siendo coherente después de los cambios.
- Evita añadir herramientas, lenguajes o capas de abstracción que no aporten beneficios reales.
- No consideres una arquitectura mejor por utilizar más tecnologías o herramientas.
- Antes de dar por terminado el trabajo, comprueba que el proyecto se puede ejecutar y construir correctamente con los comandos previstos.
- No afirmes que una funcionalidad funciona sin haberla comprobado.

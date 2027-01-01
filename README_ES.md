<div align="center">
  
## 🌐 Idioma / Languages / Idiomas

[中文](README.md) | [English](README_EN.md) | [Español](README_ES.md)

</div>

> [!NOTE]
> **Acerca de la traducción con IA**: Las traducciones de la interfaz al inglés y al español incluidas en este paquete de nodos se generaron con IA y pueden contener imprecisiones u omisiones. Te invitamos a enviar correcciones. Si necesitas otros idiomas, puedes comentárselo al autor (abriendo un issue o dejando un mensaje); si tiene tiempo, intentará añadirlos.
>
> Las traducciones al inglés y al español ya están integradas en el paquete de nodos, por lo que el antiguo parche independiente `ZZZ_ZML_English_Patch` ya no es necesario.


## 💕Una breve presentación de los nodos:
**Este es un paquete de nodos personalizados para COMFYUI repleto de funciones. Actualmente cuenta con más de 160 nodos que abarcan muchos ámbitos; ya no se limita únicamente a imágenes.**

**Los nodos tienen requisitos muy bajos para el entorno y no dañarán tu instalación de ComfyUI.**

`Desarrollo los nodos según mis propias necesidades: las funciones que uso a menudo están muy pulidas, mientras que los nodos que apenas utilizo pueden tener algún que otro bug... Hay demasiados nodos y una sola persona no da abasto. Si encuentras un bug, puedes abrir un issue y, si tengo tiempo, intentaré solucionarlo. Por supuesto, también puedes intentar arreglarlo tú y, cuando lo tengas, enviarme una solicitud de fusión.`

 `Para facilitar su búsqueda, todos los nombres de los nodos empiezan por «ZML_» y están colocados en la subcategoría «ZML_Imágenes» dentro de la categoría oficial «Imagen» de ComfyUI.`

## ✨Presentación de las actualizaciones de versión

> ### Fecha de la última actualización: **2027.01.01**
>
> - #### Se añadieron traducciones integradas de la interfaz al inglés y al español: abarcan nombres de nodos, etiquetas de entrada y salida, textos de ayuda emergentes (tooltips), textos de interruptores, opciones mostradas en los menús desplegables, textos de marcador de posición, categorías y parte de los textos de las interfaces dibujadas con JS. Ya no hace falta instalar un parche de traducción por separado.
> - #### Las traducciones al inglés y al español se generaron con IA y pueden contener imprecisiones u omisiones; agradecemos que nos envíes correcciones. Si necesitas otros idiomas, puedes comunicárselo al autor; si tiene tiempo, intentará añadirlos.
> - #### Se corrigió el problema por el que algunos textos de las interfaces dibujadas con JS no se traducían al actualizarse dinámicamente.
>
> 🎉 **¡Feliz Año Nuevo a todos!**

<details>
<summary>Haz clic para ver más actualizaciones anteriores</summary>

> ### Fecha de actualización: **2026.12.29**
>

> - #### Gracias a [Livio Victoriano (Gammaeater)](https://github.com/Gammaeater) por informar de una vulnerabilidad de seguridad en el [issue #27](https://github.com/zml-w/ComfyUI-ZML-Image/issues/27); ya está corregida.
>
> - #### ⚠️ **Si has desplegado ComfyUI en un servidor o en internet, actualiza lo antes posible.**
>
> - #### Se añadió el nodo ZML_XY_LoRA Cargador V4: mediante la «Cantidad de LoRA» puedes elegir libremente entre 1 y 30 LoRA (la lista de selección aparece en la parte inferior del nodo y se muestra de forma dinámica). El interruptor «Comparar pesos» permite alternar entre dos modos:
>
>   * Comparación de pesos activada: compara LoRA × peso (cantidad de pesos, valor inicial y valor final); las indicaciones usan siempre un texto fijo.
>
>   * Comparación de pesos desactivada: compara LoRA × variable de indicación (mantiene el sistema de V3: indicación fija + indicaciones variables en varias líneas); los LoRA usan siempre un peso fijo.
>
>   * Admite comparaciones sin LoRA e intercambio de ejes XY; genera la lista de modelos, la lista de condicionamientos y la información del gráfico, y puede conectarse al nodo de composición de gráficos XY.
>
> - #### El nodo Guardar imagen V2 ahora admite guardar metadatos en formatos distintos de PNG: JPG/JPEG/WEBP/TIFF escriben la información del flujo de trabajo y de las indicaciones mediante EXIF; el formato BMP no es compatible. Si se activa «Eliminar metadatos», no se escriben metadatos en ningún formato.
>
> - #### Se eliminó el nodo de carga de LoRA para nunchaku.
>
> - #### Se corrigió la advertencia de obsolescencia de ComfyUI que provocaba la importación antigua de `/scripts/ui.js` en el frontend; ahora se usa `window.comfyAPI.ui`.
>
> - #### Se actualizó el flujo de trabajo del gráfico XY, añadiendo los nodos XY LoRA Cargador V4 y Resolución preestablecida V3.
>
> - #### Limpieza del formato del código: se separaron 54 casos de varias instrucciones separadas por punto y coma (E702) en `zml_parallel_nodes.py`, `zml_resolution_nodes.py`, `zml_review_nodes.py` y `zml_text_annotation.py`, eliminando las advertencias de validación al publicar en Comfy Registry.
>
> - #### Se eliminaron algunos archivos de texto preestablecidos (`Preset LoRA`, `Preset text/text_v3.json`).
>
> - #### Se optimizó la configuración de publicación: se completó la lista de dependencias en `pyproject.toml`, se retiró la configuración `includes` y se añadieron comentarios que explican el entorno que debe prepararse antes de publicar.

> ### Fecha de actualización: **2026.06.17**
>

> - #### Se fusionaron las correcciones de errores enviadas en https://github.com/zml-w/ComfyUI-ZML-Image/pull/19 y https://github.com/zml-w/ComfyUI-ZML-Image/pull/20. Gracias por las contribuciones.
>
> - #### Se corrigieron problemas conocidos.

> ### Fecha de actualización: **2026.04.20**
>

> - #### Se fusionó la corrección de errores enviada en https://github.com/zml-w/ComfyUI-ZML-Image/pull/18. Gracias por la contribución.
>
> - #### Se añadieron los nodos relacionados con NovelAI creados por [Hanzhihu](https://github.com/Hanzhihu), pendientes de mejorar.
>
> - #### Se corrigieron errores conocidos.
>
> - #### Se añadieron dos nodos bastante prácticos: obtener el código de un nodo e imprimir la ruta de Python. El primero permite consultar el código fuente de otros nodos y el segundo imprime la ruta de Python de ComfyUI (¡a veces resulta muy útil!).
>
> - #### Se añadió un nodo de separación de capas: al introducir una imagen con fondo transparente o de color sólido, el nodo separa los píxeles desconectados. Por ejemplo, una imagen de tres vistas a la que se le quita el fondo blanco se divide en tres vistas individuales.
>
> - #### Se actualizó el nodo Resolución preestablecida V3: ahora se pueden crear resoluciones preestablecidas independientes para cada modelo, de modo que las de SDXL y las de otros modelos ya no se mezclan en la misma lista.
>
> - #### Se añadió un nodo de notificaciones que permite mostrar avisos dentro de ComfyUI y notificaciones del sistema, también con sonido.
>
> - #### El nodo de entrada de texto incorporó una entrada opcional; se añadió un nodo para convertir lotes en listas; se actualizó el nodo de recorte de imagen; el nodo LLM pasó a usar la biblioteca openai; y se añadió un nodo para dividir una cuadrícula.

> ### Fecha de actualización: **2026.03.29**
>

> - #### El Cargador de LoRA potenciado incorporó una vista previa de la imagen al pasar el ratón y es compatible con archivos de información ubicados en la misma carpeta que el LoRA.
>
> - #### Se añadió un nodo de ofuscación «tomate pequeño»; no tengo claro quién es su autor original, pero debería ser de código abierto (he visto el código fuente en muchos sitios y lo hice para que resultara más fácil de adaptar). Si hay algún problema, puedes contactarme para retirarlo.
>
> - #### Se añadió un nodo para liberar la memoria de video y la memoria RAM.

> ### Fecha de actualización: **2026.03.12**
>

> - #### Se corrigieron algunos errores, se añadieron varios nodos nuevos y se actualizaron algunos nodos existentes.

> ### Fecha de actualización: **2026.01.15**
>

> - #### Se corrigieron algunos errores.
>
> - #### Se mejoró el nodo http, inspirado en n8n, con una similitud de aproximadamente el 80 %.
>
> - #### El gráfico XY incorporó el nodo LoRA_V3, que permite probar el efecto de un LoRA usando las mismas indicaciones múltiples.
>
> - #### Nueva categoría «Subflujos de trabajo», pensada sobre todo para resolver la falta de paralelismo multihilo de ComfyUI. Por ahora solo puede usarse con algunos nodos de API o con flujos de trabajo que no necesiten cargar modelos y solo hagan un procesamiento lógico sencillo (por ejemplo, añadir marcas de agua a imágenes con 32 hilos en paralelo, o llamar a Big Banana con 8 hilos en paralelo para modificar imágenes).

> ### Fecha de actualización: **2025.12.28**
>

> - #### Se actualizaron unos diez nodos y se corrigieron algunos errores.
>
> - #### La entrada del nodo Unificar resolución ahora es dinámica y admite el procesamiento de listas.
>
> - #### El nodo Puente de previsualización de imágenes incorporó la misma función de almacenamiento temporal por cantidad que el nodo de previsualización de imágenes.
>
> - #### Nueva categoría «Relacionados con los muestreadores». Al principio surgió porque el muestreador Efficiency y mi nodo Puente de previsualización de imágenes no eran compatibles, así que tomé prestado su código para interceptar la previsualización de ComfyUI. Después pensé que, ya que me había puesto a ello, mejor hacer un conjunto completo.
>
>   * Se tomaron prestados el método de semilla aleatoria y la implementación de la vista previa de [Efficiency Sampler](https://github.com/jags111/efficiency-nodes-comfyui).
>  
>   * Se tomó prestado el método de ruido en GPU de [SMZ](https://github.com/shiimizu/ComfyUI_smZNodes).
>  
>   * Se tomó prestada la vista previa dinámica de video de los [nodos de video](https://github.com/Kosinkadink/ComfyUI-VideoHelperSuite).
>  
>   * Se añadió un nodo de codificación CLIP que, además de generar el vector de condicionamiento, también entrega una lista de cadenas al muestreador.
>
>   * Se añadió el nodo Guardar imagen (metadatos A1111), que obtiene los parámetros de generación del nodo muestreador y la información de LoRA del Cargador de LoRA potenciado. Las indicaciones se obtienen de tres formas: 1) desde el nodo Guardar imagen; 2) si el nodo Guardar imagen está vacío, desde el nodo de codificación CLIP; 3) si no se usa el nodo de codificación CLIP de ZML, el muestreador busca las indicaciones siguiendo las conexiones del flujo de trabajo. Si el flujo es demasiado complejo, es posible que no las encuentre.
>
>   * Se añadió una serie de nodos de script: CFG dinámico, añadir ruido adicional, brillo y contraste, nitidez y desenfoque. Se puede elegir insertar estos ajustes durante el muestreo. A continuación, unas imágenes de prueba sencillas:
>
>   <img width="3196" height="1308" alt="1" src="https://github.com/user-attachments/assets/4943ba29-fb54-4c41-be6c-8f3e3cb5c508" />
>   <img width="4132" height="1001" alt="2" src="https://github.com/user-attachments/assets/a45cdde6-0db5-48d2-9766-532e80366b63" />


> ### Fecha de actualización: **2025.12.17**
>

> - #### Se actualizaron unos veinte nodos y se corrigieron algunos errores.
>
> - #### Descubrí que ComfyUI también puede procesar automáticamente varios elementos (listas, en ComfyUI) como hace n8n, así que creé muchos nodos que generan listas.
>
> - #### Nueva categoría «XYZ»: admite gráficos XY de LoRA para cualquier modelo, gráficos XY para probar indicaciones y gráficos para probar pasos y CFG.
>
> - #### Nueva categoría «http» para que los usuarios definan sus propias solicitudes HTTP.
>
> - #### Se actualizó el nodo LLM.
>

> ### Fecha de actualización: **2025.12.03**
>

> - #### Se actualizaron unos diez nodos y se corrigieron algunos errores; me da pereza presentarlos uno por uno.
>
> - #### Se creó un conjunto de nodos LLM que permite personalizar el modelo y admite salida estructurada. La clave de API se guarda en la caché del navegador, por lo que no se conserva al compartir el flujo de trabajo. Puedes conocer rápidamente los nodos relacionados con LLM en «Nodos actualizados mostrados en imágenes».
>

> ### Fecha de actualización: **2025.11.16**
>

> - #### El nodo Selección de texto V3 incorporó un modo «Seleccionar carpeta desplegable» dentro del modo de bloqueo. Al activarlo, se puede elegir en un menú desplegable qué cuadros de texto de la carpeta están activados, de forma similar a esos nodos de texto preestablecido hechos solo en Python.
>
> - #### Se añadió un nodo para cargar LoRA desde una ruta: puede cargar LoRA desde carpetas en cualquier ruta y elegir cuál usar según un índice. Combinado con algunos nodos de enteros, permite cargar LoRA en orden o de forma aleatoria.
>

> ### Fecha de actualización: **2025.11.09**
>

> - #### Se corrigieron algunos bugs pequeños.
>
> - #### La animación adaptativa del nodo de dibujo ahora guarda en caché el tamaño de la última animación adaptativa si la imagen de entrada no se actualiza, de modo que no hace falta volver a cargarla al reabrirla.
>
> - #### El nodo Imágenes etiquetadas V2 corrigió el problema que impedía editar los bloques de texto y añadió botones para cambiar el estilo, de modo que ya no solo muestra miniaturas.
>

> ### Fecha de actualización: **2025.11.06**
>

> - #### Se corrigió un bug del nodo de imagen con texto.
>
> - #### Se convirtió la práctica herramienta Miaomiao de [«MIAOKA»](https://civitai.com/user/MIAOKA) en el nodo Filtrar indicaciones V2.
>

> ### Fecha de actualización: **2025.10.31**
>

> - #### El nodo Cargar imagen desde ruta V2 pasó a llamarse Cargador de imágenes etiquetadas V2 y se añadió en la esquina superior izquierda de la miniatura un botón para editar el bloque de texto en tiempo real.
>
> - #### Se optimizó la lógica del nodo de imagen con texto cuando no hay suficientes separadores en el modo de varias imágenes.
>
> - #### Se corrigió el problema por el que el nodo de resolución preestablecida generaba un nuevo latente cada vez aunque el modo aleatorio estuviera desactivado.
>
> - #### La animación adaptativa del nodo de dibujo pasó a ser opcional.
>


> ### Fecha de actualización: **2025.10.28**
>

> - #### Se mejoraron las funciones del nodo de imagen con texto.
>
> - #### Se mejoraron las funciones del nodo Cargar imagen desde ruta V2.
>
> - #### Se buscaron en internet algunas fuentes gratuitas y de uso comercial.
>
> ### Fecha de actualización: **2025.10.19**
>

> - #### Se añadieron el nodo Cambiar salida - Cinco, el nodo de operaciones y comparaciones, y el nodo para activar o desactivar nodos posteriores.
>
> - #### El nodo Puente de previsualización de imágenes incorporó un interruptor para desactivar la salida; al activarlo, no se ejecutan los nodos posteriores.
>
> - #### Se añadió el nodo Combinar texto (dinámico), con una entrada por defecto; al conectar una, aparece automáticamente una segunda.
>

> ### Fecha de actualización: **2025.10.16**
>

> - #### Se modificaron los nodos de clasificación de imágenes y de pausa de imagen: se eliminó el separador y ahora las salidas no seleccionadas no emiten nada. ¡Problema resuelto por completo!
>
> - #### Se añadió el nodo Previsualizar imagen, que puede retener imágenes temporalmente. Por ejemplo, si se ajusta a 3, el nodo solo se actualiza después de recibir tres entradas; hasta llegar a esa cantidad, muestra juntas las imágenes anteriores y la actual.
>
> - #### Se añadió el nodo Invertir booleano.
>
> - #### Se añadió el nodo de comprobación de igualdad: se define un objetivo A y se compara con B, C, D y E; cada valor igual a A suma 1 y al final se genera un entero.
>
> - #### Se añadieron los nodos Cambio arbitrario y Cambio arbitrario_Cinco: reciben cualquier entrada y producen cualquier salida, eligiendo el valor de salida mediante un índice.
>
> - #### Se añadió el nodo Cambiar salida: recibe un valor y elige si sale por la salida 1 o por la 2.
>

> ### Fecha de actualización: **2025.10.13**
>

> - #### Actualización del nodo Selección de texto V3.
>
>   * Se añadió una entrada de texto opcional para facilitar el encadenamiento.
>  
>   * Admite generar aleatoriamente uno de los textos seleccionados.
>  
>   * Permite guardar en un solo clic las carpetas del nodo como preestablecidas.
>  
>   * Admite un color personalizado para el estado activado y también restaurar el color predeterminado.
>  
>   * El modo de bloqueo no solo desactiva la ordenación, sino también la edición; aun así, se puede hacer clic en cualquier parte del cuadro de texto para abrirlo o cerrarlo, sin necesidad de pulsar el botón pequeño. Además, los cuadros activos muestran un borde de color.
>
> - #### Actualización del nodo Cargador de LoRA potenciado.
>
>   * Admite un color personalizado para el estado activado y también restaurar el color predeterminado.
>  
>   * En el modo de bloqueo se impide editar el LoRA y el texto; solo se pueden ajustar los pesos y activar o desactivar los LoRA. Aun así, se puede hacer clic en cualquier parte del cuadro del LoRA para activarlo o desactivarlo sin pulsar el botón pequeño, y los LoRA activos muestran un borde de color.
>  
>   * Admite carpetas de LoRA preestablecidas: con un solo clic se puede guardar como preestablecida la carpeta de LoRA del nodo. Se guardan en un json local todos los datos «LoRA, peso, nombre y texto personalizado» de la carpeta; cuando se necesiten, basta con abrir la interfaz de preestablecidos y enviar directamente el preestablecido guardado al nodo.
>  
>   * Antes, si después de elegir un LoRA cambiabas su ubicación y el backend no lo encontraba, no se mostraba ningún error. Ahora se añadió un aviso que indica qué LoRA no encontró el backend.


> ### Fecha de actualización: **2025.10.08**
>

> - #### Se añadieron los nodos Entero a flotante y Entero a booleano, y se eliminaron las salidas de entero y flotante del nodo Doble entero V3.
>
> - #### Se añadió el nodo Selección de texto V4, con cinco cuadros de texto, aunque los otros cuatro están ocultos y solo se muestra uno. El número situado debajo del nodo permite cambiar el cuadro que se muestra.
>
> - #### En la página de carga por lotes de LoRA del nodo de LoRA potenciado, el botón «Reproducir todos los MP4» de la esquina superior derecha se cambió por «Añadir texto». Al activarlo, al añadir un LoRA se puede enviar el contenido de su archivo txt al cuadro de texto personalizado del LoRA.
>
>   * Se optimizó la estructura de carpetas: todas las carpetas quedan a la izquierda y a la derecha se muestra la lista de LoRA. También se puede buscar entre las carpetas.

> ### Fecha de actualización: **2025.10.05**
>

> - #### Se añadió el nodo de contorno de máscara.
>
> - #### Se añadieron comentarios a la interfaz de edición de txt y a la de texto personalizado del nodo de LoRA potenciado. Además, ahora se pueden editar directamente los archivos txt y log aunque no haya imagen de vista previa, aunque sigo recomendando crear manualmente una vista previa; el repositorio complementario incluye un exe que explica cómo descargarlas por lotes.
>
> - #### El nodo Pausa y selección de imágenes incorporó un modo de imagen individual, que permite ver una imagen y cambiar a otras con botones, lo que facilita observar las diferencias entre ellas.
>
> - #### El nodo de indicaciones etiquetadas admite traducción desde un diccionario local y añadió búsqueda de indicaciones: se puede buscar tanto en chino como en inglés.
>
> - #### El nodo de vista previa de panoramas incorporó una vista previa plana.
>

> ### Fecha de actualización: **2025.10.01**
>

> - #### Se optimizó la experiencia de uso del nodo de deformación de imagen.
>
> - #### Se añadió el nodo Interruptor booleano, un interruptor booleano hecho con JS que se puede ampliar sin límite y ofrece dos estilos: control deslizante con barra y botón cuadrado.
>
> - #### Se añadió el nodo Selección de imágenes: recibe de 1 a 5 imágenes y puede generarlas por índice o de forma aleatoria.
>
> - #### Los nodos de censura por máscara y censura YOLO ahora admiten el canal alfa. El nodo de censura YOLO incorporó un modo de detección: si YOLO detecta el objetivo, genera directamente la imagen cubierta. Sirve para detectar imágenes NSFW y no generarlas si las hay; combinado con la función aleatoria del nodo de selección de imágenes, permite generar aleatoriamente imágenes seguras.
>
> - #### Se añadió el nodo Cargar imagen desde ruta v2. Funciona igual que el nodo de selección de imágenes etiquetadas: elige una imagen y la genera, pero no necesita abrir una interfaz y no permite previsualizar subcarpetas. Es adecuado para carpetas con pocas imágenes.
>
> - #### Gran actualización del nodo de pausa de imagen, renombrado a Pausa y selección de imágenes. El nodo puede recibir varios lotes de imágenes, que se muestran dentro de él, y el usuario puede asignar libremente cada imagen a una salida; las que no se asignen a ninguna salida no se generan.
>   
>   * Como ahora admite varias entradas por lotes, y para dar tiempo suficiente a elegir, eliminé la función de tiempo personalizado anterior: la salida solo se produce al pulsar manualmente el botón de salida.
>     
>   * El nodo puede combinarse con el nodo Unificar resolución de imágenes: recibe de 1 a 5 imágenes de distinta resolución y luego se elige manualmente si ampliarlas, guardarlas o descartarlas.
>

> ### Fecha de actualización: **2025.09.28**
>

> - #### Se resolvió el error de versión del nodo de ajuste de color visual y se restauraron todas sus funciones. Tras las pruebas, todas funcionan correctamente; también se optimizaron la experiencia de uso y la disposición de la interfaz.
>
> - #### Se modificaron ligeramente los nodos Guardar imagen y Texto a formato.
>
> - #### Se corrigió el problema del tamaño de fuente anómalo en el nodo de imagen con texto al introducir mucho texto en inglés.
>

> ### Fecha de actualización: **2025.09.26**
>

> - #### Se eliminó el nodo Combinar indicaciones iguales y su función se integró en el nodo Texto a formato.
>
> - #### Se añadió el nodo de cifrado de imágenes.
>
> - #### Se añadió el nodo de marca de agua para imágenes.
>
> - #### En la página de texto preestablecido de la interfaz del nodo Selección de texto V3 se corrigió el bug que expandía automáticamente las carpetas y ahora se puede enviar una carpeta al nodo con un solo clic.
>
> - #### El nodo Selección de imágenes etiquetadas incorporó una interfaz de vista previa de lo seleccionado para ver y gestionar todas las imágenes elegidas. También añadió botones en posición fija y un botón para generar el bloque de texto: si se desactiva, no se genera el texto del cuadro. Ahora se pueden ver las imágenes de las subcarpetas sin entrar en ellas, lo que facilita cambiar de subcarpeta (por ahora solo funciona con subcarpetas del directorio raíz).
>
> - #### El nodo Cargador de LoRA potenciado corrigió bugs conocidos y añadió una disposición de modo compacto, sin texto ni nombre personalizados. Así se cumple el objetivo inicial de reunir las funciones de pysss y RG en un solo nodo.
>

> ### Fecha de actualización: **2025.09.21**
>

> - #### Se corrigió el bug que mostraba mal el pincel del nodo de dibujo tras ampliar o reducir la vista, y se añadió una imagen predeterminada al nodo.
>
> - #### La interfaz de texto preestablecido del nodo Selección de texto V3 ahora admite guardar textos en carpetas.
>
> - #### El nodo Texto a formato incorporó la opción «Añadir salto de línea tras coma».
>
> - #### Se añadió el nodo Color a máscara.
>

> ### Fecha de actualización: **2025.09.18**
>

> - #### Se añadió el nodo Combinar indicaciones iguales, que reúne indicaciones idénticas en una sola.
>
> - #### Se añadió el nodo Añadir indicación: al detectar una palabra clave permite elegir entre añadir, reemplazar la indicación o reemplazar por completo la indicación preestablecida.
>
> - #### Se eliminó el nodo Cargador de bloques de texto.
>
> - #### Se optimizó a fondo el nodo Selección de imágenes etiquetadas: ahora se puede ordenar por nombre de forma ascendente o descendente y se añadieron botones para ir rápidamente al principio o al final. Las funciones del Cargador de bloques de texto se integraron en el nodo de imágenes etiquetadas.
>
> - #### Se corrigió un bug del nodo de dibujo.
>
> - #### El nodo Cargador de LoRA potenciado ahora permite buscar LoRA por nombre.
>
> - #### Se optimizaron las funciones del nodo Selección de texto V3.
>
> - #### Se optimizó la experiencia de uso del nodo de ajuste de color visual.
>
> - #### Se optimizaron las funciones del nodo Resolución preestablecida.
>

> ### Fecha de actualización: **2025.09.13**
>

> - #### Se añadió el nodo de conversión entre entero y cadena.
>
> - #### Se añadió el nodo de animación de transición, que genera una animación de la imagen A a la imagen B.
>
> - #### Se optimizó a fondo el nodo Selección de imágenes etiquetadas: ahora permite elegir imágenes al azar y añadió un nuevo modo de «icono mediano», que facilita observar las diferencias entre imágenes. También puede generar la ruta de la carpeta para el nodo Cargar imagen desde ruta y encadenar selecciones aleatorias. Con «Recordar última ubicación abierta» activado se genera la ruta de la ubicación abierta; desactivado, se genera la ruta de la barra de direcciones.
>
> - #### Se eliminó la interfaz del nodo Extractor de bloques de texto y se reutilizó la del nodo Selección de imágenes etiquetadas. A diferencia de este, no muestra el índice de ruta, sino que extrae directamente los bloques de texto y los muestra en el cuadro del nodo, permitiendo modificar las indicaciones sin cambiar los bloques de texto de la imagen.
>
> - #### Se añadió el nodo de ajuste de color visual, compatible con muchos parámetros: «brillo, contraste, ruido, viñeta...», y no los enumero todos.
>
> - #### Otras pequeñas mejoras diversas no se describen por ahora.
>

> ### Fecha de actualización: **2025.09.10**
>
> #### Esta actualización es bastante grande

> - #### Se añadió el nodo Entrada de texto múltiple_Cinco V2, para usar con imagen y texto.
>
> - #### Las rutas de los archivos de dependencias de los nodos de combinación, recorte y dibujo se cambiaron por carga dinámica, de modo que los nodos ya no dejan de funcionar si un nombre de archivo termina en «main».
>
> - #### Se añadió el nodo de proyección cilíndrica.
>
> - #### Se añadió el nodo de vista previa de panoramas, para ver tus imágenes en VR; puede combinarse con un LoRA de Kontext. Aún está en pruebas. Lo publiqué antes de tiempo porque alguien me comentó que la versión anterior tenía un bug y no quería investigarlo en detalle, así que publiqué directamente la versión que me funciona ahora.
>
> - #### El tipo de la salida de la lista de nombres de LoRA del nodo Cargador de LoRA potenciado pasó a ser cadena, lo que significa que ahora se puede guardar en un bloque de texto. Así se pueden guardar el LoRA y la cadena de artistas en una sola imagen y, al usarla, basta con cargar esa imagen. Además, el flujo de trabajo no muestra tu cadena de artistas ni tus LoRA, de modo que incluso enviando la imagen original no se filtra tu estilo. Para adaptarse a esta función también añadí el nodo de clasificación de texto, que permite definir separadores concretos en el bloque para separar LoRA e indicaciones, y luego usar el nodo de separación de texto para dividirlos. ¡El flujo de trabajo de ejemplo ya está subido!
>
> - #### ¡Gran actualización del nodo de imagen con texto! Ahora admite una imagen de entrada; si se proporciona, el nodo une automáticamente la imagen con texto a la imagen de entrada, lo que facilita añadir anotaciones y hacer comparativas. ¡También admite cargar imágenes por lotes! Al cargar varios lotes, se ordenan automáticamente y se calculan solos el tamaño de fuente y la resolución de la imagen con texto. Si quieres indicar el número inicial de ordenación, el paso, el prefijo y el sufijo, solo tienes que usar la sintaxis «#x:x#», donde x es un número. Por ejemplo, si escribes «ZML_#0:0.5#W», la primera imagen se numera «ZML_0_W», la segunda «ZML_0.5_W», y así sucesivamente. Para adaptarme a este nodo también optimicé el nodo Unificar resolución, que resulta más cómodo de usar en combinación.
>

> ### Fecha de actualización: **2025.09.06**

> - #### Se optimizó la interfaz del nodo Cargador de LoRA potenciado para que resulte más agradable de usar, y se añadieron varios temas de color.
>
> - #### Se optimizaron todos los nodos de texto para que admitan saltos de línea, y el separador predeterminado pasó a ser «,\n\n», de modo que la estructura de las indicaciones se ve con más claridad.
>
> - #### El nodo Selección de texto V3 añadió un botón de texto preestablecido para añadir un preestablecido al cuadro de texto con un solo clic.
> 
> - #### Se añadió el nodo Cargar LoRA por nombre (nunchaku). Sí, es compatible con nunchaku; se puede combinar «Cargador de LoRA potenciado» con «Cargar LoRA por nombre (nunchaku)» para usar nunchaku de forma más cómoda.
> 

> ### Fecha de actualización: **2025.09.04**

> - #### El nodo Selección de imágenes etiquetadas ahora recuerda la última ubicación abierta, así que ya no hay que buscar una por una las subcarpetas cada vez que se abre.
>
> - #### Se eliminó el nodo normal de carga de LoRA.
>
> - #### Al analizar los metadatos de LoRA y obtener información de Civitai en el LoRA potenciado, ahora los LoRA de Wan guardan también el MP4 y el fotograma inicial.
> 
> - #### La página de añadir LoRA por lotes del nodo Cargador de LoRA potenciado ya permite reproducir MP4.
>
> - #### Hay otras pequeñas mejoras que no detallo.
>

> ### Fecha de actualización: **2025.09.03**

> - #### Se corrigió un pequeño bug del nodo de pesos de texto aleatorios.
>
> - #### Se corrigió el bug que impedía previsualizar imágenes en el nodo Guardar imagen.
>
> - #### El nodo de división de máscaras incorporó una máscara diagonal.
> 
> - #### Se eliminó el nodo de ruta de archivos GIF y se añadió el nodo Cargar video desde ruta, que también admite GIF.
>
> - #### Se optimizó el nodo Texto a formato: además de convertir pesos NAI a SD, ahora permite vaciar todos los pesos con un solo clic, tanto los de NAI como los de SD; añade un espacio después de las comas de las indicaciones y se eliminó el texto de ayuda (etiquetar la puntuación consiste en cambiar comas, puntos y la sintaxis de corte «BREAK» que no cumplen la norma por una sintaxis adecuada para SDXL).
>
> - #### Se añadió el nodo Limitar proporción de imagen, que rellena o recorta la imagen a la proporción indicada; después se puede usar el nodo Limitar fondo de color sólido para quitar el fondo añadido.
>
> - #### Se optimizó el nodo Cargador de LoRA potenciado, sobre todo la interfaz de carga por lotes.
>
>   * Además de la vista previa cuadrada, ahora admite orientación vertical y horizontal.
>
>   * Permite ver y modificar en tiempo real los archivos txt y log (palabras de activación y descripción), y eliminar con un solo clic el LoRA y sus archivos relacionados. Los LoRA eliminados se marcan con el texto «Eliminado» para evitar cargarlos por error.
>

> ### Fecha de actualización: **2025.09.02**

> - #### Se corrigió el problema que impedía usar el nodo de LoRA potenciado: faltaba un signo de puntuación en el código.
>
> - #### Se añadió el nodo Limitar forma de la máscara.
>
> - #### Se corrigió el bug que impedía cargar correctamente la mascota de escritorio.
>
> - #### Se optimizó el cargador de indicaciones etiquetadas.
>
> - #### El nodo de dibujo incorporó varios colores preestablecidos y se mejoraron la interfaz y la experiencia de uso.
>
> - #### Se optimizó el nodo Cargador de imágenes etiquetadas.
>

> ### Fecha de actualización: **2025.08.27**

> - #### Se resolvió el problema por el que el código del Cargador de LoRA potenciado hacía que los botones de la página de ajustes de ComfyUI se mostraran de forma anómala.
>
> - #### Se resolvió el problema por el que el nodo de censura automática no podía leer el modelo YOLO en algunas situaciones.
>
> - #### Se añadió el nodo YOLO a máscara.
>
> - #### Se optimizaron los nodos Resolución preestablecida y Texto preestablecido.
>
> - #### Se añadió el nodo Separar máscara, que puede dividir una máscara en dos o tres. Sirve, por ejemplo, para retocar caras automáticamente con YOLO cuando hay zonas condicionadas.
>
> - #### Se añadió el nodo Unificar resolución de imágenes.
>
> - #### ¡La mascota de escritorio incorporó una función de chat! Se puede hacer clic derecho para elegir el modo de chat y escribir tu propia clave de API de Google en los ajustes para conversar.
>  
>   * ¡También tiene función de alimentación! Abre la tienda, elige comida y dásela a la hermanita. ¡Con subtítulos y efectos de sonido!
>  
>   * También se añadió una función de cuenta atrás; quizá resulte útil...
>  
>   * Si quieres cambiar los recursos de la mascota, como sonidos e imágenes, puedes reemplazar directamente los archivos con el mismo nombre en ComfyUI-ZML-Image\zml_w\web\images.
>  
>   * Si no te gusta esta mascota, puedes hacer clic derecho para ocultarla o eliminar directamente el archivo ComfyUI-ZML-Image\zml_w\web\js\zml_floating_ball.js.
>  

> ### Fecha de actualización: **2025.08.27**

> - #### Se optimizó el nodo de división de máscaras.
>
> - #### Gran actualización del nodo de dibujo: ahora permite dibujar sobre la imagen de entrada, pintar mosaicos y dibujar formas sencillas como cuadrado, triángulo, círculo, corazón, pentágono y flecha.
>
> - #### Se añadió el nodo de deformación de imagen, que simula las funciones de licuar y deformar de Photoshop. Por ahora no admite el canal alfa; lo corregiré cuando tenga tiempo.
>
> - #### Los cuadros de texto personalizados de los nodos Selección de texto V3 y Cargador de LoRA potenciado pasaron a ser de solo lectura: al hacer clic se abre una ventana para editarlos, sin tener que escribir en esa zona tan estrecha.
>
> - #### Se corrigió el error que aparecía en el Cargador de LoRA potenciado si no se conectaba CLIP; ahora la entrada es realmente opcional.
>
> - #### Se añadió al Cargador de LoRA potenciado una ventana emergente para añadir LoRA por lotes, con obtención de la información de los LoRA en un solo clic. También se añadió respuesta visual CSS a los botones para que no se vean tan anticuados.
>
> - #### Se añadió el nodo Clasificar imágenes, que separa rápidamente las imágenes en «sin metadatos», «con metadatos» y «con bloque de texto». El flujo de trabajo de ejemplo también está subido.
>
> - #### Se añadió el nodo Cargar LoRA por nombre. El nodo de LoRA potenciado incorporó una salida con la lista de nombres de LoRA, que puede entregar los nombres y pesos de los LoRA cargados al nodo Cargar LoRA por nombre para que modificar los parámetros de un nodo afecte a varios a la vez. Si al encadenar modelos no quieres añadir manualmente el LoRA en los dos nodos de LoRA, puedes conectar el muestreador 2 a Cargar LoRA por nombre; entonces solo tendrás que modificar el Cargador de LoRA potenciado conectado al muestreador 1. El flujo de trabajo de referencia ya está subido.
>

> ### Fecha de actualización: **2025.08.22**

> - #### Todas las entradas del Cargador de LoRA potenciado pasaron a ser opcionales.
>
> - ### ¡¡Se corrigió por completo el bug de visualización de la interfaz de los nodos Cargador de LoRA potenciado y Selección de texto V3!!
> 

> ### Fecha de actualización: **2025.08.19**

> - #### Se corrigieron algunos bugs del nodo de indicaciones etiquetadas y se optimizaron varias funciones.
>
> - ### Antes, los nodos de imagen con texto y marca de agua de texto solo mostraban transparencia si el código de color estaba vacío en pantalla completa; ahora funciona en cualquier posición.
> 
> - #### Se añadió un botón de carpeta al Cargador de LoRA potenciado: ahora los LoRA se pueden guardar en carpetas para clasificarlos mejor. Basta con crear una carpeta y arrastrar los LoRA dentro. Para evitar borrados accidentales, solo se pueden eliminar carpetas vacías sin LoRA. El estilo de la carpeta se puede personalizar; recomiendo asignar primero al nodo un color que te guste y luego usar el cuentagotas para colorear la carpeta.
>
> - #### Si el nodo de LoRA potenciado ya tiene función de carpetas, ¡pues también había que dársela al nodo Selección de texto V3!
>

> ### Fecha de actualización: **2025.08.16**

> ### ¡¡Superactualización!!
> 
> - #### El nodo de líneas de texto ahora puede elegir varias líneas al azar a la vez.
>
> - #### El nodo de análisis de LoRA también admite carpetas en árbol.
>
> - #### Se añadió el nodo Selección de texto V3, que permite crear cuadros de texto nuevos en tiempo real. Cada cuadro tiene su propio interruptor booleano y botón de eliminar, y se le puede poner nombre; el nombre no se genera en la salida, el nodo solo combina y genera el contenido de los cuadros activados.
>
> - #### Se añadió el nodo Cargador de LoRA potenciado. Sí, este nodo se inspiró en RG.
>
>   * Hereda del cargador de LoRA anterior las **carpetas en árbol, la vista previa al pasar el ratón y la generación de indicaciones txt preestablecidas**, y además permite añadir LoRA nuevos en tiempo real, como el cargador potenciado de RG. También se les puede **asignar un nombre y un texto personalizado**, que se guardan en el flujo de trabajo y no dependen del archivo LoRA ni del archivo txt.
>   * Si no quieres poner nombre ni texto personalizado, puedes reducir el tamaño al mínimo; el nodo permite cambiar en tiempo real el tamaño de los nombres y de los cuadros de texto. Los LoRA tienen botón de activación rápida, botón de eliminar y botón de arrastre, y este último se puede bloquear para evitar pulsaciones accidentales. ¡¿A que es genial?!
>  
>   * El **problema conocido** actual es que, tras recargar la página, el nodo aparece con su estilo inicial y parece que se han perdido los datos guardados; en realidad es solo un pequeño bug de visualización sin impacto real. Basta con hacer clic en «🔒» o en cualquier otra cosa para actualizar el nodo y recuperar el aspecto normal.
>

> ### Fecha de actualización: **2025.08.14**

> #### Se clasificaron los nodos y se añadió la categoría «Otros».
> 
> - #### Se añadió el nodo Rotar imagen.
>
> - #### Se añadió el nodo Puente de previsualización de imágenes.
>
> - #### El nodo Combinar imágenes incorporó un ajuste de opacidad para la imagen en primer plano.
>
> - #### La mascota de escritorio incorporó la función de recordar la última posición.
>
> - #### El nodo de pesos de texto aleatorios incorporó un cuadro de texto.
>
> - #### Los nodos de marca de agua de texto e imagen con texto incorporaron contorno. Antes, dejar vacío el código de color equivalía a color aleatorio; ahora, para obtener un color aleatorio hay que escribir «ZML», y dejarlo vacío produce color transparente. Una marca de agua transparente no estorba al ver la imagen original y además resulta más difícil de eliminar.
>   

> ### Fecha de actualización: **2025.08.11**

> - #### Se actualizó el nodo de dibujo.

> ### Fecha de actualización: **2025.08.08**

> - #### Se añadió el nodo de carga de indicaciones etiquetadas, similar al antiguo weilin. La interfaz se reescribió con JS y las funciones imitan al antiguo weilin. Admite importar etiquetas por lotes, solo desde archivos txt, con el formato «chino,inglés», por ejemplo «一个女孩,1girl». Por ahora sigue siendo un trabajo a medias.

> ### Fecha de actualización: **2025.08.07**

> - Se añadió una bola flotante, ¡y también es interactiva! En modo normal es una imagen PNG y al ejecutar un flujo de trabajo se convierte en una animación GIF. Al hacer doble clic cambia brevemente la imagen y reproduce un audio. Al pasar el ratón por encima tiene un efecto de respiración. Con clic derecho se puede desactivar el audio del doble clic y ocultar la bola; en los ajustes hay parámetros **«más detallados»**. Es una función puramente de entretenimiento: si no te gusta, puedes desactivarla en los ajustes. Si quieres cambiar la imagen y la animación GIF, puedes sustituir los archivos en la carpeta ComfyUI-ZML-Image\zml_w\web\images, asegurándote de que el nombre y el formato sean correctos.
> 
> - Se añadió un nodo sencillo para guardar imágenes, con solo tres opciones: «Modo de operación, Ruta de guardado y Almacenar bloque de texto». ¡Muy limpio!
> 
> - Se corrigieron algunos bugs pequeños y se hicieron pequeñas mejoras.
> 

> Fecha de actualización: 2025.08.06 ¡Otra vez una superactualización!

> Se añadió el nodo de carga de imágenes etiquetadas, cuya interfaz se inspiró en weilin. Con los botones se pueden cargar imágenes por lotes y leer sus bloques de texto; al pasar el ratón sobre los botones también se previsualizan las imágenes.
> 
> También se añadió un nodo para cargar un solo bloque de texto, ¡más cómodo de usar que el de carga de imágenes!
> 
> Se añadió un nodo reproductor de audio con varios audios integrados: Ciallo～(∠・ω< )⌒☆
>  
> Se eliminó el nodo de control por capas de LoRA.
>
> Se optimizaron algunos nodos.

> Fecha de actualización: 2025.08.03
> 
> Ahora debería poder instalarse desde Manager, ¡ya corregí el bug!
> 
> Se añadió el nodo de doble flotante.
> 
> Se añadió el nodo Resolución preestablecida, con una función similar a la del nodo Texto preestablecido.
> 
> Se añadió el nodo Doble entero V3 (nodo de decisión), que permite predefinir tres resoluciones y comparar el valor recibido: si el ancho > alto genera la primera resolución; si ancho < alto, la tercera; y si ancho = alto o la diferencia entre ambos no supera el umbral, genera la segunda. Lo hice para Wan de imagen a video. La versión V2 permitía cambiar de resolución con un clic, pero seguía siendo manual y a veces olvidaba ajustarla; la V3 decide automáticamente la resolución del video, mucho más cómoda.
> 
> Para preparar rápidamente la descripción (log), las palabras de activación (txt) y las imágenes de un LoRA, se creó un nodo que analiza sus metadatos: al cargar un LoRA descarga automáticamente la carpeta de txt, log e imágenes que necesita el cargador de LoRA y la coloca en la subcarpeta zml del directorio de LoRA. Muy cómodo.
> 
> El nodo de recorte visual ya permite generar a la resolución original.
> 

> **A continuación, las presentaciones de nodos escritas anteriormente**
>

> 0. En comparación con el nodo oficial Guardar imagen, incorpora la entrada de un bloque de texto: se introduce cualquier indicación de texto en el nodo y el texto se escribe en los metadatos de la imagen (no en la información del flujo de trabajo). El bloque de texto necesita un método específico para extraerse. Admite prefijo y sufijo personalizados para el nombre de la imagen, numeración y nombres basados en la hora actual; también puede escalar la imagen y eliminar sus metadatos (información del flujo de trabajo), conservando solo la información del bloque de texto, lo que reduce enormemente el espacio ocupado en disco.
> 
> 1. En comparación con el nodo oficial Cargar imagen, este solo carga un fotograma: incluso si carga un GIF, genera una sola imagen. Admite imágenes con canal alfa, permite leer el nombre del archivo y el bloque de texto guardado en la imagen; sí, el bloque que guarda el nodo Guardar imagen.
> 
> 2. El nodo Cargar imagen desde ruta lee imágenes y sus bloques de texto correspondientes de una carpeta, con tres modos: índice fijo, índice secuencial e índice aleatorio (¡para sortear hasta cansarse!).
> 
> 3. El nodo Convertir imagen/GIF a archivo HTML: desde fuera no se puede saber qué contiene el archivo; hay que descargarlo y abrirlo en local para ver la imagen o el GIF. Sobre cuándo se usa principalmente esta función... ya sabes \\\_‘
> 
> 4. Convierte el formato de pesos NAI al formato SD, ayuda a filtrar etiquetas no deseadas, formatea la puntuación y permite eliminar personalmente cualquier carácter.
> 
> 5. Líneas de texto aleatorias (también se pueden cargar en orden o por índice) y artistas aleatorios (se pueden personalizar la cantidad de artistas y los valores máximo y mínimo de sus pesos), con un archivo txt de 1000 artistas integrado que también se puede ampliar.
>
> 6. Hay varios nodos de entrada de texto y de selección de texto. En los de selección, las indicaciones se escriben de antemano en el nodo y luego se elige cuál activar; sirven para guardar indicaciones de uso frecuente (yo suelo poner las habituales de Wan).
> 
> 7. Hay nodos que limitan el formato de resolución: pueden formatear la resolución de generación de imágenes (por defecto, el «8» de la resolución de generación) y también limitar el formato de resolución y de fotogramas de Wan. Cada uno decide cómo usarlos.
> 
> 8. Se puede usar un modelo YOLO para censurar automáticamente, o introducir una máscara propia para censurar.
> 
> 9. Se puede añadir una marca de agua de texto a la imagen; el texto salta de línea automáticamente al llegar al borde y también se puede crear una marca de agua a pantalla completa. Incluye fuentes de uso comercial.
> 
> 10. Permite generar enteros aleatorios o predefinidos y llamarlos por índice; así, generar resoluciones aleatorias y cambiar de resolución rápidamente resulta sencillo.
> 
> 11. A partir del nodo de LoRA de ComfyUI-Custom-Scripts (Cargador de LoRA (pysss)) se crearon tres nodos nuevos. Enlace de GitHub del nodo original: https://github.com/pythongosssss/ComfyUI-Custom-Scripts.
> Gracias al autor por su trabajo. En el directorio de LoRA se crea la subcarpeta «zml» y dentro se colocan archivos de imagen, txt y log con el mismo nombre que el LoRA; el nodo puede leer la información correspondiente. Al elegir un LoRA, al pasar el ratón se previsualiza la imagen y los LoRA se clasifican por carpeta. La estructura debe ser: lora/zml. En lora se guardan los archivos LoRA, por ejemplo 111.safetensors, y en la carpeta zml se guardan 111.png, 111.txt y 111.log. Fue una idea genial; gracias de nuevo al autor original.
> 
> 12. Nodo de recorte visual de imágenes: se conecta el nodo de carga de imágenes a este nodo y se pulsa el botón «Recortar imagen» para abrir la interfaz y ajustar manualmente la zona de recorte. Admite cuatro métodos: rectángulo, círculo, selección por trazado y pincel (lazo). ¡Ya no hace falta abrir Photoshop!
> 
> 13. Nodo Limitador del tamaño del fondo de color sólido: elimina automáticamente los píxeles sobrantes del fondo y por ahora admite blanco, verde y transparente. Recorta todo lo posible los píxeles inútiles para facilitar la composición de imágenes y admite recortar el fondo con forma rectangular o irregular.
> 
> 14. Nodo Añadir fondo de color sólido: añade un contorno al exterior de la imagen. Si la imagen tiene canal alfa, detecta el contorno del sujeto y dibuja el borde siguiendo esa silueta. Los colores del contorno pueden ser blanco, negro, verde o transparente.
> 

> 15. Nodo Combinar imágenes: une de 2 a 4 imágenes como en Photoshop. Aunque ya existen otros nodos que hacen esto, no me resultaban cómodos de usar, así que creé el mío. Igual que el nodo de recorte, se pulsa un botón para abrir la interfaz de edición sin necesidad de ejecutar antes el flujo de trabajo: basta con conectar el nodo de carga de imágenes a este y pulsar el botón para editar. Al terminar, los cambios se guardan dentro del nodo y al ejecutarlo se genera directamente la imagen procesada. También sirve para censurar imágenes.
> 
> 16. Nodo de dibujo: un pincel para pintar libremente sobre la imagen.
> 
> 17. Nodo de pausa de imagen: el nodo se detiene 15 s para que elijas por qué conducto generar la imagen actual. Solo tiene tres salidas; las no seleccionadas generan una imagen de relleno en lugar de la imagen de entrada. Se puede conectar después del muestreador: si la imagen gusta, se guarda; si no, solo se previsualiza. Los nodos de guardado normales guardarían también la imagen de relleno, aunque midiera solo 1\*1 píxel, pero el nodo ZML\_Guardar imagen no lo hace gracias a una optimización específica.

</details>

## ✨Nodos actualizados mostrados en imágenes

<details>
<summary>Haz clic para ver las imágenes de los nodos actualizados</summary>

> ### Fecha de actualización: **2025.12.03**

> <img width="1611" height="754" alt="86637389058618596B347A3A32B22F4F" src="https://github.com/user-attachments/assets/9ae8bd04-4f8c-4527-9533-5e02acc9c0d9" />


> ### Fecha de actualización: **2025.10.13**

> <img width="1393" height="595" alt="Captura de pantalla 2025-10-13 054901" src="https://github.com/user-attachments/assets/33b90b74-1bea-4701-9f0a-a3d3ed716a15" />
> <img width="1029" height="807" alt="Captura de pantalla 2025-10-13 054749" src="https://github.com/user-attachments/assets/3e3eaa22-6446-4a1e-8364-cbb6137c51be" />

> ### Fecha de actualización: **2025.10.08**

> <img width="993" height="749" alt="D74C52B9786DDAEEBC107E59B95FD2BC" src="https://github.com/user-attachments/assets/b9966dbe-4f9e-4c11-b822-3464395620b2" />
> <img width="1679" height="760" alt="231A83BA9E7E49669AB4EE8CF2169744" src="https://github.com/user-attachments/assets/734f7e71-8207-45df-be0e-e73601e32174" />


> ### Fecha de actualización: **2025.10.01**

> <img width="1430" height="802" alt="Captura de pantalla 2025-10-01 060838" src="https://github.com/user-attachments/assets/91e5d420-3cc7-4b2e-aac4-f4e3a31c4902" />
> <img width="1811" height="646" alt="Captura de pantalla 2025-10-01 055543" src="https://github.com/user-attachments/assets/36615d79-d0c3-484c-bfb7-13767552193e" />
> <img width="1417" height="886" alt="Captura de pantalla 2025-10-01 060430" src="https://github.com/user-attachments/assets/bffd73e3-7961-4378-bb4b-c13737ca33b7" />

> ### Fecha de actualización: **2025.09.18**

> <img width="1416" height="735" alt="Captura de pantalla 2025-09-17 171252" src="https://github.com/user-attachments/assets/aa6bfc94-6970-41b4-a177-a2815f0d0eab" />
> <img width="1314" height="604" alt="Captura de pantalla 2025-09-17 171409" src="https://github.com/user-attachments/assets/e655ee31-e87d-4159-90b9-e61eb5df086a" />
> <img width="1850" height="922" alt="Captura de pantalla 2025-09-17 171441" src="https://github.com/user-attachments/assets/47520ee9-0fc6-4409-ba69-38f8271b562f" />
> <img width="1030" height="882" alt="Captura de pantalla 2025-09-17 171304" src="https://github.com/user-attachments/assets/508ee11d-6491-4f0e-9db0-653fd43b1c34" />
> <img width="567" height="623" alt="Captura de pantalla 2025-09-17 171416" src="https://github.com/user-attachments/assets/5ef10471-affc-4ec2-bf51-ee6ccc39357d" />

> ### Fecha de actualización: **2025.09.13**

> <img width="868" height="875" alt="1" src="https://github.com/user-attachments/assets/31466b9e-e28b-42b4-87e1-2e3c53986620" />
> 
> <img width="1762" height="880" alt="2" src="https://github.com/user-attachments/assets/f03631ce-dddc-4aa9-b0ef-13a3b004a4e0" />
> 
> <img width="1373" height="526" alt="3" src="https://github.com/user-attachments/assets/e709c63b-a835-4805-b264-3a554e3c2bd4" />
>
> https://github.com/user-attachments/assets/ffd4a564-1659-4322-92ae-f47234c06702
> 

> ### Fecha de actualización: **2025.09.06**

> <img width="1408" height="669" alt="Captura de pantalla 2025-09-09 013650" src="https://github.com/user-attachments/assets/4286f7b9-19fd-400e-8c98-16732a82815f" />
>
> ![5F46A8F3AA5F87588473C0F74707C213](https://github.com/user-attachments/assets/1452355a-ea95-4718-a835-bde0e791f379)
> 

> ### Fecha de actualización: **2025.09.06**

><img width="1687" height="786" alt="4" src="https://github.com/user-attachments/assets/151b4379-c9ce-4339-b512-c8aaf313d6a0" />
>
> <img width="1154" height="839" alt="1" src="https://github.com/user-attachments/assets/b8229940-2363-4d93-8c21-9185bdb4efd1" />
> 
> <img width="1204" height="664" alt="2" src="https://github.com/user-attachments/assets/7561e40b-4461-4a44-a70b-0dfb27c6d290" />
> 
> <img width="986" height="830" alt="3" src="https://github.com/user-attachments/assets/3f5dc8a2-5183-4cee-96e7-8b39ce197b3e" />
>

> ### Fecha de actualización: **2025.09.03**

> <img width="896" height="429" alt="1" src="https://github.com/user-attachments/assets/16d79123-9689-476d-a1cf-65431ba03dd0" />
> 
> <img width="909" height="778" alt="2" src="https://github.com/user-attachments/assets/eb20dc55-62e8-499b-bb8c-70f0158397c0" />
> 
> <img width="1103" height="759" alt="3" src="https://github.com/user-attachments/assets/3fdbb9d7-276a-468d-ab4b-b52b334346fd" />
> 

> ### Fecha de actualización: **2025.09.02**

> <img width="1782" height="869" alt="2" src="https://github.com/user-attachments/assets/54bd9449-4034-4b1b-abdc-87dfefb1a3c4" />
> 
> <img width="1048" height="925" alt="4" src="https://github.com/user-attachments/assets/1607ebfc-0e33-4818-9845-9aa366a19ee1" />
> 
> <img width="1722" height="912" alt="3" src="https://github.com/user-attachments/assets/1ff2e9ce-0d44-473d-bf42-2c9b14366265" />
> 
> <img width="1356" height="865" alt="1" src="https://github.com/user-attachments/assets/e4b1370b-130a-419c-b0c4-d94ada5283df" />
>

> #### Capturas de pantalla de nodos antiguos (una pequeña parte)

> <img width="1632" height="875" alt="1" src="https://github.com/user-attachments/assets/77ccda88-1851-4948-a45b-2f42b46d7f53" />
>
> <img width="1601" height="784" alt="2" src="https://github.com/user-attachments/assets/21f9d0aa-834e-48dd-9384-584e0a215284" />
>
> <img width="1210" height="913" alt="3" src="https://github.com/user-attachments/assets/3359a2fd-a55a-4068-aa25-0338298b7c0b" />
>
> <img width="1698" height="862" alt="4" src="https://github.com/user-attachments/assets/059746d8-31e0-4c97-a620-6e490a6a79b4" />
> 
> <img width="1607" height="755" alt="5" src="https://github.com/user-attachments/assets/8fe91394-8874-4eb4-85dc-d7f8ce6a86da" />
>
> <img width="1719" height="745" alt="6" src="https://github.com/user-attachments/assets/2eee7e21-52a0-4d6a-bd9f-8edd52e84eff" />
>
> <img width="1261" height="762" alt="7" src="https://github.com/user-attachments/assets/a1e67136-0ed7-4664-8f3a-3de69282f71b" />
>
> <img width="982" height="893" alt="8" src="https://github.com/user-attachments/assets/dd905d68-138d-4c30-a0e2-dbdb206c11e9" />
>
> <img width="1254" height="753" alt="9" src="https://github.com/user-attachments/assets/14e6f8df-8b36-4d06-a827-8bbdef1b0e8f" />
>
> <img width="1389" height="683" alt="10" src="https://github.com/user-attachments/assets/0757a6e3-d557-4284-ad56-dcc0e004b41c" />
>
> <img width="1294" height="816" alt="11" src="https://github.com/user-attachments/assets/de9b70a5-03b0-426a-90fc-bf1d8295abf2" />
>
> <img width="1131" height="712" alt="12" src="https://github.com/user-attachments/assets/c0d253aa-96c2-4a9e-b64f-682f3908fa2e" />
>
> <img width="1196" height="639" alt="13" src="https://github.com/user-attachments/assets/c1793444-d44f-47cd-89a4-67c408cde01e" />
>
> <img width="911" height="894" alt="14" src="https://github.com/user-attachments/assets/4f666b73-f968-4182-a327-e29187ddf202" />
>
> <img width="1290" height="760" alt="15" src="https://github.com/user-attachments/assets/5a520228-fe42-49c9-a43d-e545474254f4" />

</details>

### ✨Repositorio de scripts complementarios:

`Aquí están algunas pequeñas herramientas que hice: unas sirven de apoyo a los nodos y otras son funciones extraídas de ellos`

`Los scripts se ejecutan de forma independiente, no dentro de ComfyUI`

- **https://github.com/zml-w/ZML-Image-Script/tree/main**

## ✨Grupo de QQ: ~~[1093764831](https://qm.qq.com/q/exEUdvzrgW)~~ (por ahora no hay grupo)

- **La idea original de los nodos ZML-Image es facilitar el guardado de las indicaciones de las imágenes, es decir, las palabras clave que aparecen a menudo en los nodos: «bloque de texto».**

- **En el grupo compartí algunas imágenes con bloques de texto, herramientas y flujos de trabajo (todos relacionados con los nodos), y animo a todos a compartir también los bloques de texto de las imágenes que hayan guardado.**

## ✨Algunos nodos y funciones se inspiraron en los de otras personas; gracias a ellos 💕

### Código tomado como referencia:

- **Nodo de carga de LoRA: https://github.com/pythongosssss/ComfyUI-Custom-Scripts**

- **Nodos de muestreo:**

   * Se tomaron prestados el método de semilla aleatoria y la implementación de la vista previa de [Efficiency Sampler](https://github.com/jags111/efficiency-nodes-comfyui).
  
   * Se tomó prestado el método de ruido en GPU de [SMZ](https://github.com/shiimizu/ComfyUI_smZNodes).
  
   * Se tomó prestada la vista previa dinámica de video de los [nodos de video](https://github.com/Kosinkadink/ComfyUI-VideoHelperSuite).

### Inspiración tomada de:

- **Mascota de escritorio: https://github.com/11dogzi/Comfyui-ergouzi-kaiguan**

- **Indicaciones etiquetadas: https://github.com/weilin9999/WeiLin-ComfyUI-prompt-all-in-one**

- **Puente de previsualización de imágenes: https://github.com/ltdrdata/ComfyUI-Impact-Pack**

- **Cargador de LoRA potenciado: https://github.com/rgthree/rgthree-comfy**

- **Cambio arbitrario: https://github.com/yolain/ComfyUI-Easy-Use**

### Filtrar indicaciones V2 usa el diccionario curado a mano por [«MIAOKA»](https://civitai.com/user/MIAOKA)
  
### Los nodos de procesamiento avanzado de imágenes usan algunas bibliotecas de terceros:

- **cropper.min.js**
  
- **fabric.min.js**
  
- **pixi.min.js**
  
- **three.min.js**

## Si tienes un problema o una idea, puedes enviarla; si tengo tiempo y capacidad, intentaré hacerla realidad

<sub>Creo que este nodo está algo inflado; más adelante quizá intente refactorizarlo o crear nuevos grupos de nodos.</sub>

### 🤗¡Gracias a los siguientes colaboradores!

[![Contributors](https://contrib.rocks/image?repo=zml-w/ComfyUI-ZML-Image)](https://github.com/zml-w/ComfyUI-ZML-Image/graphs/contributors)

---

`La hermanita es muy adorable; aquí va una imagen de ella`

<img width="1024" height="540" alt="Hermanita_6" src="https://github.com/user-attachments/assets/bc18deae-6c3c-4e70-a642-1b4210accdc3" />

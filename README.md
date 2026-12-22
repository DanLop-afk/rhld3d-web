[https://danlop-afk.github.io/rhld3d-web/](https://danlop-afk.github.io/rhld3d-web/)

# RHLD 3D · Cumplimiento normativo de la web

**CuatroSistemas · 2.º ASIR · SAD · RA7 · Curso 2026-2027**

Desarrollamos la web de RHLD 3D, una empresa ficticia de impresión 3D en Torrelavega.
El proyecto muestra cómo gestionamos las preferencias de cookies y cómo informamos
a los clientes sobre el uso de sus datos al solicitar un presupuesto.

## Equipo

- Hugo Colio
- Daniel Roger López
- Rubén Marcos Cuadrado Ugbomah

## Índice del proyecto

| Bloque | Contenido | Archivo o recurso |
| --- | --- | --- |
| A | Empresa y figuras de protección de datos | [Descripción de la empresa](docs/A_empresa_y_figuras.md) |
| B | Registro de actividades de tratamiento | [Registro](docs/B_registro_tratamientos.md) |
| C | Identificación del titular de la web | [Aviso legal](aviso-legal.html) |
| D | Información sobre el tratamiento de datos | [Política de privacidad](privacidad.html) |
| E | Cookies y gestión del consentimiento | [Política de cookies](cookies.html) y [código](js/consentimiento.js) |
| F | Solicitud de presupuesto | [Formulario publicado](https://danlop-afk.github.io/rhld3d-web/#contacto) y [validación](js/formulario.js) |
| G | Ejercicio de derechos | [Procedimiento](docs/G_ejercicio_derechos.md) y [datos ficticios](datos/clientes_ficticios.csv) |
| H | Análisis de riesgos y medidas propuestas | [Seguridad](docs/H_seguridad.md) |
| I | Autoauditoría | Pendiente de revisión en clase con la lista de comprobación de la profesora |

## Cómo comprobar el consentimiento

Abre la web en una sesión privada nueva. En las herramientas de desarrollo del
navegador (F12), entra en **Aplicación → Cookies** y selecciona el dominio de la web.
Para cambiar una decisión, pulsa **Configurar cookies** en el pie de página.

| Prueba | Resultado observado | Evidencia |
| --- | --- | --- |
| Primera visita | No aparece ninguna cookie propia del proyecto. | [E01](evidencias/E01_antes_consentimiento.png) |
| Rechazar | Solo se guarda `rhld_consentimiento=rechazado`. | [E02](evidencias/E02_despues_rechazar.png) |
| Aceptar | Se guardan `rhld_consentimiento=aceptado` y `rhld_analitica=activa`. | [E03](evidencias/E03_despues_aceptar.png) |
| Retirar el consentimiento | Al volver a rechazar, se elimina `rhld_analitica` y se conserva la decisión de rechazo. | [E04](evidencias/E04_retirada_consentimiento.png) |

La cookie opcional simula la activación de la analítica.
En el [commit 6abb134](https://github.com/DanLop-afk/rhld3d-web/commit/6abb134)
añadimos el acceso a la configuración desde el aviso legal y la política de privacidad.
Comprobamos en GitHub Pages que el panel se abre desde las tres páginas legales.

## Cómo probar el formulario

Introduce datos ficticios y comprueba que el botón permanece deshabilitado hasta
marcar la casilla de privacidad. Prueba primero con un correo sin arroba y luego
con `cliente01@example.com`. El formulario muestra el error y, al corregirlo y
validar los demás campos, confirma la operación y se reinicia.
La demostración se ejecuta en el navegador sin enviar ni almacenar la solicitud.

## Ejecución local

La web estática se publica en GitHub Pages. La infraestructura descrita en el
bloque H es una propuesta para la empresa. Para probar la web solo necesitas
un navegador y un servidor HTTP local.

1. Abre la carpeta del repositorio en Visual Studio Code.
2. Con la extensión Live Server instalada, abre [index.html](index.html) y pulsa **Go Live**.
3. Comprueba los enlaces del pie de página y repite las pruebas anteriores.

Los estilos están en [css/estilos.css](css/estilos.css), las imágenes en
[img](img/) y la lógica del formulario y del consentimiento en [js](js/).

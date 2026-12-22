# B. Datos personales y registro de actividades de tratamiento

## 1. Introducción

En este apartado identificamos los datos personales que
RHLD 3D necesita tratar para desarrollar su actividad
comercial y administrar su infraestructura informática.

Para ello, hemos tenido en cuenta las características
de nuestra empresa, los requisitos del proyecto intermodular
y los resultados obtenidos mediante Facilita RGPD de la AEPD.

Distinguimos entre la página web estática publicada en
GitHub Pages y la futura infraestructura implementada en AWS.

## 2. Inventario de datos personales

### 2.1. Formulario de contacto y solicitud de presupuestos

Los usuarios podrán solicitar información sobre nuestros
servicios de impresión 3D y presupuestos personalizados.

| Dato personal | Finalidad | Procedencia |
|---|---|---|
| Nombre | Identificar al solicitante | Formulario web |
| Correo electrónico | Responder consultas y presupuestos | Formulario web |
| Mensaje | Conocer las características de la pieza solicitada | Formulario web |
| Aceptación de privacidad | Comprobar la aceptación de la política | Formulario web |

En la versión académica publicada en GitHub Pages,
el formulario únicamente realizará una validación local
mediante JavaScript, sin enviar ni almacenar los datos
introducidos.

En la futura implementación en AWS se habilitará
el procesamiento de las solicitudes mediante WordPress.

### 2.2. Gestión de clientes y pedidos

Cuando un cliente acepte un presupuesto, podremos necesitar
información adicional para gestionar la fabricación,
facturación y entrega del producto.

| Dato personal | Finalidad | Procedencia |
|---|---|---|
| Identificador de cliente | Diferenciar los registros | Sistema interno |
| Nombre y apellidos | Identificar al cliente | Cliente |
| Correo electrónico | Mantener la comunicación | Cliente |
| Teléfono | Resolver incidencias cuando sea necesario | Cliente |
| Dirección postal | Realizar envíos | Cliente |
| NIF | Emitir facturas cuando corresponda | Cliente |
| Historial de pedidos | Gestionar pedidos y reclamaciones | Sistema interno |

Los datos adicionales se solicitarán únicamente cuando
sean necesarios para realizar el servicio contratado.

### 2.3. Cuentas de administración

El proyecto intermodular contempla cuatro cuentas
administrativas de WordPress para el personal autorizado.

| Dato personal | Finalidad |
|---|---|
| Nombre de usuario | Identificar al administrador |
| Correo electrónico | Gestionar la cuenta y recuperar el acceso |
| Hash de contraseña | Autenticar al usuario |
| Fecha y hora de acceso | Supervisar la actividad |
| Dirección IP | Detectar accesos sospechosos |
| Rol y permisos | Limitar las operaciones autorizadas |

Cada administrador dispondrá de una cuenta individual.
Las contraseñas no se almacenarán en texto plano.

Se aplicará el principio de mínimo privilegio y se
habilitará la autenticación multifactor.

### 2.4. Registros del servidor (logs)

En la futura infraestructura de AWS, los servidores
y servicios generarán registros de actividad para
supervisar su funcionamiento y detectar incidentes.

| Dato registrado | Finalidad |
|---|---|
| Dirección IP | Identificar el origen de las conexiones |
| Fecha y hora | Registrar el momento de una solicitud |
| Recurso solicitado | Analizar las peticiones realizadas |
| Código de respuesta HTTP | Detectar errores del servidor |
| Navegador y sistema operativo | Diagnosticar problemas de compatibilidad |
| Intentos de autenticación | Detectar accesos no autorizados |

Los registros procederán principalmente de Nginx,
WordPress, Ubuntu Server y los servicios de AWS
que configuremos.

Utilizaremos Amazon CloudWatch para centralizar y
supervisar los registros seleccionados.

Evitaremos registrar contraseñas, contenidos completos
de formularios y otra información innecesaria.

En la publicación actual mediante GitHub Pages,
los registros de infraestructura son gestionados
por el proveedor.

### 2.5. Copias de seguridad

Las copias de seguridad podrán contener datos personales
procedentes de los sistemas originales.

| Información respaldada | Finalidad |
|---|---|
| Base de datos MariaDB | Recuperar información ante fallos |
| Solicitudes de presupuesto | Recuperar consultas pendientes |
| Datos de clientes | Restablecer la actividad comercial |
| Cuentas de WordPress | Recuperar usuarios autorizados |
| Archivos de configuración | Restaurar los servicios |
| Registros de actividad respaldados | Investigar incidentes cuando proceda |

De acuerdo con el proyecto intermodular, realizaremos
copias de seguridad diarias y las almacenaremos fuera
de la instancia EC2 mediante Amazon S3.

Las copias dispondrán de cifrado, restricciones de acceso
y procedimientos de restauración verificada.

No ampliaremos los plazos de conservación de los datos
sin una justificación adecuada por el hecho de disponer
de copias de seguridad.

### 2.6. Cookies y analítica web

La página web utilizará mecanismos de almacenamiento
para gestionar las preferencias de consentimiento
de los visitantes.

| Información | Finalidad |
|---|---|
| Preferencia de consentimiento | Recordar la elección del usuario |
| Cookie de analítica simulada | Demostrar el funcionamiento del consentimiento |

La analítica será simulada durante esta práctica.

No utilizaremos servicios externos de seguimiento
publicitario ni elaboraremos perfiles de comportamiento.

La cookie de analítica permanecerá bloqueada hasta
que el usuario otorgue su consentimiento.

El usuario podrá modificar o retirar su consentimiento
desde la configuración de cookies disponible en el
pie de página.

### 2.7. Datos que no necesitamos recopilar

Para desarrollar la actividad prevista de RHLD 3D
no necesitamos solicitar los siguientes datos:

- Datos de salud.
- Información genética.
- Datos biométricos.
- Orientación sexual.
- Creencias religiosas.
- Ideología política.
- Afiliación sindical.
- Antecedentes penales.
- Datos de geolocalización precisa.
- Información de tarjetas bancarias.

Tampoco contemplamos sistemas de videovigilancia,
selección de candidatos ni una tienda electrónica
con procesamiento de pagos.

Aplicaremos el principio de minimización de datos
establecido en el artículo 5.1.c del RGPD, limitando
la información recopilada a la necesaria para cada
finalidad.

## 3. Registro de Actividades de Tratamiento (RAT)

De acuerdo con el artículo 30 del Reglamento General
de Protección de Datos (RGPD), hemos elaborado un
registro de las actividades de tratamiento previstas
para RHLD 3D.

Este registro permite identificar la finalidad de cada
tratamiento, su base jurídica, los datos utilizados,
los destinatarios, los plazos de conservación y las
medidas de seguridad correspondientes.

### 3.1. Identificación del responsable

| Campo | Información |
|---|---|
| Responsable | RHLD 3D, S.L. (nombre comercial RHLD 3D) |
| NIF ficticio | B39847216 |
| Dirección | Calle de la Impresión 3D, 12, 39300 Torrelavega, Cantabria, España |
| Correo de contacto | contacto@rhld3d.example |
| Ejercicio de derechos | privacidad@rhld3d.example |
| Teléfono ficticio | 000 742 816 |
| Delegado de Protección de Datos | No obligatorio según la justificación del bloque A |

### 3.2. Tratamiento 01 — Consultas y presupuestos

| Campo | Descripción |
|---|---|
| Finalidad | Atender consultas y elaborar presupuestos de impresión 3D |
| Base jurídica | Consentimiento para consultas generales (art. 6.1.a RGPD) y medidas precontractuales solicitadas por el interesado para presupuestos (art. 6.1.b RGPD) |
| Categorías de interesados | Usuarios de la web y potenciales clientes |
| Categorías de datos | Nombre, correo electrónico, mensaje y constancia del consentimiento cuando corresponda |
| Procedencia | Formulario de contacto |
| Destinatarios | Personal autorizado de RHLD 3D |
| Encargados previstos | AWS y CuatroSistemas cuando gestionen los datos por cuenta de RHLD 3D |
| Transferencias internacionales | No previstas para las solicitudes en el escenario académico. Se verificarán las condiciones de los proveedores antes del despliegue real |
| Conservación | Hasta 12 meses desde el primer contacto si no se formaliza un pedido y los datos siguen siendo necesarios |
| Medidas de seguridad | HTTPS, validación de campos, control de acceso y eliminación periódica |

El formulario de GitHub Pages únicamente realizará
una simulación y no almacenará solicitudes reales.

### 3.3. Tratamiento 02 — Gestión de clientes y pedidos

| Campo | Descripción |
|---|---|
| Finalidad | Gestionar la fabricación, entrega y seguimiento de los pedidos |
| Base jurídica | Ejecución de un contrato (art. 6.1.b RGPD) |
| Categorías de interesados | Clientes particulares |
| Categorías de datos | Identificador, nombre, apellidos, correo, teléfono cuando sea necesario, dirección de envío e historial de pedidos |
| Procedencia | Datos facilitados por el cliente y registros internos |
| Destinatarios | Personal autorizado y empresas de transporte cuando sea necesario |
| Encargados previstos | AWS y CuatroSistemas según los servicios prestados |
| Transferencias internacionales | No previstas bajo el supuesto de alojamiento europeo, pendiente de verificar accesos y subencargados |
| Conservación | Durante la relación contractual y posteriormente durante los plazos aplicables a posibles responsabilidades y obligaciones legales |
| Medidas de seguridad | Permisos por roles, cifrado, autenticación multifactor y copias de seguridad |

### 3.4. Tratamiento 03 — Facturación y contabilidad

| Campo | Descripción |
|---|---|
| Finalidad | Emitir facturas y cumplir las obligaciones fiscales y contables |
| Base jurídica | Cumplimiento de obligaciones legales (art. 6.1.c RGPD) |
| Categorías de interesados | Clientes y titulares de facturas |
| Categorías de datos | Nombre, apellidos, NIF cuando corresponda, domicilio fiscal, número de factura e importe |
| Procedencia | Cliente y sistema de facturación |
| Destinatarios | Agencia Estatal de Administración Tributaria y autoridades competentes cuando corresponda |
| Encargados previstos | Proveedores que alojen o administren el sistema de facturación por cuenta de RHLD 3D |
| Transferencias internacionales | No previstas en el supuesto académico |
| Conservación | Seis años desde el último asiento contable para la documentación mercantil, conforme al artículo 30 del Código de Comercio, salvo otros plazos aplicables |
| Medidas de seguridad | Acceso restringido, cifrado, copias de seguridad y registro de accesos |

### 3.5. Tratamiento 04 — Administración de usuarios

| Campo | Descripción |
|---|---|
| Finalidad | Gestionar las cuentas administrativas y proteger el acceso a los sistemas |
| Base jurídica | Interés legítimo en garantizar la seguridad de los sistemas (art. 6.1.f RGPD), previa ponderación |
| Categorías de interesados | Administradores y personal autorizado |
| Categorías de datos | Usuario, correo electrónico, hash de contraseña, rol, dirección IP y fecha de acceso |
| Procedencia | Creación de cuentas y registros de autenticación |
| Destinatarios | Responsables autorizados de administración y seguridad |
| Encargados previstos | AWS y CuatroSistemas |
| Transferencias internacionales | Se revisarán las condiciones de los servicios cloud y los accesos desde terceros países |
| Conservación | Durante la vigencia de la autorización. Las cuentas se desactivarán al finalizar el acceso autorizado |
| Medidas de seguridad | MFA, cuentas individuales, contraseñas robustas y mínimo privilegio |

El proyecto contempla cuatro cuentas administrativas
individuales de WordPress.

La existencia de estas cuentas no implica necesariamente
que RHLD 3D disponga de cuatro trabajadores contratados,
ya que pueden corresponder a personas autorizadas
para administrar la infraestructura.

### 3.6. Tratamiento 05 — Registros y monitorización

| Campo | Descripción |
|---|---|
| Finalidad | Detectar incidentes, investigar accesos indebidos y supervisar los servicios |
| Base jurídica | Interés legítimo en garantizar la seguridad de la red y los sistemas (art. 6.1.f y considerando 49 del RGPD), previa ponderación |
| Categorías de interesados | Visitantes, usuarios y administradores |
| Categorías de datos | Dirección IP, fecha, hora, recurso solicitado, navegador, código HTTP e intentos de acceso |
| Procedencia | Nginx, Ubuntu Server, WordPress y servicios de AWS |
| Destinatarios | Personal autorizado de administración y seguridad |
| Encargados previstos | AWS y CuatroSistemas |
| Transferencias internacionales | Se comprobarán las regiones utilizadas, los accesos remotos y las condiciones contractuales |
| Conservación | 90 días como política interna propuesta, salvo incidentes que justifiquen su conservación adicional |
| Medidas de seguridad | CloudWatch, restricciones de acceso, rotación de registros y alertas de seguridad |

Durante la publicación actual, GitHub Pages registra
las direcciones IP de los visitantes con fines de seguridad.

Estos registros son gestionados por GitHub conforme
a sus propias condiciones y política de privacidad.
El plazo de 90 días propuesto corresponde exclusivamente
a nuestra futura infraestructura administrada en AWS.

### 3.7. Tratamiento 06 — Copias de seguridad y recuperación

| Campo | Descripción |
|---|---|
| Finalidad | Garantizar la disponibilidad y recuperación de la información ante incidentes |
| Base jurídica | Bases jurídicas de los tratamientos originales y medidas de seguridad del artículo 32 RGPD |
| Categorías de interesados | Clientes, potenciales clientes y administradores |
| Categorías de datos | Información contenida en MariaDB, WordPress, archivos de configuración y registros respaldados |
| Procedencia | Sistemas de información de RHLD 3D |
| Destinatarios | Personal autorizado para recuperación de sistemas |
| Encargados previstos | AWS y CuatroSistemas |
| Transferencias internacionales | Se prevé utilizar una región europea de Amazon S3, verificando los accesos y subencargados |
| Conservación | Copias diarias con una rotación propuesta de 30 días |
| Medidas de seguridad | Cifrado, almacenamiento en S3, permisos IAM, bloqueo del acceso público y pruebas de restauración |

En caso de restaurar una copia de seguridad,
comprobaremos que los datos previamente eliminados
o sujetos a restricciones no vuelvan a utilizarse
de forma indebida.

### 3.8. Consideraciones sobre la analítica web

Durante la práctica utilizaremos una cookie de analítica
simulada, sin enviar información a proveedores externos
ni generar perfiles individuales de navegación.

Si posteriormente incorporamos un servicio de analítica
que trate datos personales, actualizaremos este registro
antes de su implantación.

Se identificarán el proveedor, la finalidad, los datos
recogidos, el consentimiento, los destinatarios,
los plazos de conservación y las posibles transferencias
internacionales.

### 3.9. Transferencias internacionales

Para el futuro despliegue de la infraestructura,
seleccionaremos inicialmente una región de AWS
ubicada dentro de la Unión Europea.

Antes de comenzar a tratar datos reales, revisaremos:

- Las condiciones contractuales de los proveedores.
- La ubicación de los centros de datos.
- Los países desde los que se pueda acceder a la información.
- Los subencargados del tratamiento.
- Las garantías disponibles para transferencias internacionales.

Cuando corresponda, aplicaremos las disposiciones
del capítulo V del RGPD (artículos 44 a 49).

La elección de una región europea no garantiza por sí sola
la ausencia de transferencias internacionales.

### 3.10. Revisión del registro

Revisaremos el registro de actividades de tratamiento
cuando se produzcan cambios en los servicios, proveedores,
finalidades, categorías de datos o medidas de seguridad.

Los plazos internos propuestos para presupuestos,
registros y copias de seguridad deberán revisarse
según las necesidades de la empresa y los riesgos
identificados.

Las medidas técnicas y organizativas se desarrollarán
con mayor detalle en el bloque H.

### 3.11. Fuentes consultadas

- [Reglamento General de Protección de Datos](https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX:32016R0679)
- [Código de Comercio](https://www.boe.es/buscar/act.php?id=BOE-A-1885-6627)
- [Documentación de GitHub Pages](https://docs.github.com/es/pages/getting-started-with-github-pages/what-is-github-pages)
- [Facilita RGPD](https://www.aepd.es/guias-y-herramientas/herramientas/facilita-rgpd)
## 4. Diseño de la base de datos de clientes

### 4.1. Objetivo

Hemos diseñado una base de datos de clientes para RHLD 3D
con la finalidad de gestionar la información necesaria
para atender a nuestros clientes y mantener el contacto
durante la gestión de sus pedidos.

Para esta práctica utilizaremos un archivo CSV con
15 registros completamente ficticios.

En la futura infraestructura del proyecto intermodular,
esta información podrá gestionarse mediante MariaDB.

### 4.2. Estructura de la tabla de clientes

Nombre de la tabla: clientes

| Campo | Tipo de dato | Obligatorio | Justificación |
|---|---|---|---|
| id_cliente | INT | Sí | Identificar de forma única cada registro |
| nombre | VARCHAR(50) | Sí | Identificar al cliente |
| apellidos | VARCHAR(100) | Sí | Diferenciar clientes con nombres similares |
| correo | VARCHAR(150) | Sí | Gestionar comunicaciones relacionadas con pedidos |
| telefono | VARCHAR(20) | No | Resolver incidencias cuando sea necesario |
| direccion_envio | VARCHAR(200) | No | Entregar los pedidos que requieran envío |

El campo id_cliente será la clave primaria de la tabla
en su futura implementación en MariaDB.

El teléfono y la dirección de envío serán opcionales,
ya que algunos clientes podrán recoger personalmente
sus pedidos y mantener la comunicación por correo electrónico.

### 4.3. Aplicación del principio de minimización

De acuerdo con el artículo 5.1.c del RGPD,
los datos personales deben limitarse a aquellos
que sean necesarios para cumplir su finalidad.

Por este motivo, hemos decidido excluir de la tabla
principal de clientes los siguientes campos:

- Fecha de nacimiento.
- Estado civil.
- Nacionalidad.
- Información bancaria.
- Datos biométricos.
- Fotografías personales.
- Información médica.
- Contraseñas.
- Redes sociales.

Los datos fiscales, como el NIF, se solicitarán únicamente
cuando sean necesarios para la facturación y se gestionarán
en un registro independiente.

Del mismo modo, los pedidos y sus características técnicas
se gestionarán en una tabla independiente, relacionada
mediante el identificador de cliente.

Esta separación permitirá evitar duplicidades y reducir
la exposición innecesaria de información personal.

### 4.4. Archivo de clientes ficticios

El archivo se encuentra en la siguiente ubicación:

[Consultar clientes ficticios](../datos/clientes_ficticios.csv)

Sus características son:

- Formato CSV.
- Codificación UTF-8.
- Separador de campos mediante comas.
- 15 registros ficticios.
- 6 columnas.
- Identificadores únicos.
- Correos electrónicos de ejemplo.
- Campos opcionales vacíos cuando no sean necesarios.

Todos los registros han sido creados exclusivamente
con fines académicos y no corresponden a clientes reales.

### 4.5. Protección de la base de datos

En la futura implementación en AWS se aplicarán
las siguientes medidas:

- Acceso restringido al personal autorizado.
- Permisos diferenciados según las responsabilidades.
- Base de datos MariaDB sin exposición directa a Internet.
- Cifrado de los soportes de almacenamiento.
- Copias de seguridad diarias mediante Amazon S3.
- Registro y supervisión de accesos.
- Actualizaciones periódicas del sistema.
- Eliminación de información cuando finalice
  su plazo de conservación.

Las medidas de seguridad se desarrollarán con mayor
detalle en el bloque H.
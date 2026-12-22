# H. Seguridad de la información y normas de gestión

## 1. Objetivo

RHLD 3D, S.L. establece las medidas técnicas y organizativas
necesarias para proteger la información personal de sus
clientes, usuarios y administradores.

La infraestructura tecnológica será diseñada, desplegada
y mantenida por CuatroSistemas siguiendo las instrucciones
del responsable del tratamiento.

Las medidas propuestas se fundamentan en el artículo 32
del Reglamento General de Protección de Datos (RGPD),
teniendo en cuenta los riesgos asociados a la actividad
empresarial y a la infraestructura informática.

Los objetivos principales son:

- Garantizar la confidencialidad de la información.
- Mantener la integridad de los datos.
- Garantizar la disponibilidad de los servicios.
- Recuperar la información ante incidentes.
- Evitar accesos no autorizados.
- Detectar actividades sospechosas.
- Mantener la trazabilidad de las actuaciones.
- Evaluar periódicamente la eficacia de las medidas.

## 2. Alcance de la infraestructura

La infraestructura prevista para RHLD 3D se desplegará
en Amazon Web Services (AWS).

| Componente | Tecnología | Función |
| --- | --- | --- |
| Infraestructura | Amazon EC2 | Alojamiento del servidor |
| Sistema operativo | Ubuntu Server | Administración de recursos y servicios |
| Servidor web | Nginx | Publicación del sitio web |
| Procesamiento | PHP-FPM | Ejecución de aplicaciones PHP |
| Gestor de contenidos | WordPress | Administración del contenido web |
| Base de datos | MariaDB | Almacenamiento de información |
| Almacenamiento | Amazon EBS | Discos de la instancia |
| Copias de seguridad | Amazon S3 | Almacenamiento externo de respaldos |
| Monitorización | Amazon CloudWatch | Supervisión, registros y alertas |
| Identidades | AWS IAM | Gestión de permisos sobre recursos AWS |
| Seguridad de red | Security Groups | Control del tráfico de red |
| Administración remota | SSH | Acceso al servidor Ubuntu |

Actualmente, la página web se encuentra publicada
mediante GitHub Pages.

El formulario realiza validaciones locales y no almacena
solicitudes reales.

Las medidas relacionadas con AWS corresponden al diseño
de la futura infraestructura del proyecto intermodular
y deberán verificarse durante su implantación.

## 3. Identificación de activos

Para determinar las medidas de protección necesarias,
se identifican los activos de información más relevantes
para la actividad empresarial.

| Activo | Información contenida | Clasificación interna |
| --- | --- | --- |
| Base de datos de clientes | Datos identificativos y de contacto | Confidencial |
| Pedidos | Productos, direcciones y seguimiento | Confidencial |
| Facturación | Información económica y fiscal | Confidencial |
| Diseños tridimensionales | Modelos y archivos proporcionados por clientes | Confidencial |
| Cuentas administrativas | Identificadores y permisos | Restringida |
| Credenciales | Contraseñas, claves SSH y secretos | Restringida |
| Copias de seguridad | Información respaldada de los sistemas | Restringida |
| Registros del servidor | Direcciones IP y eventos de acceso | Restringida |
| Página web corporativa | Servicios, imágenes e información comercial | Pública |
| Configuración del servidor | Parámetros internos de infraestructura | Restringida |

Los archivos de diseños tridimensionales también deberán
protegerse cuando incluyan información personal, referencias
a clientes o diseños comerciales de carácter confidencial.

## 4. Análisis de riesgos

Se establece una evaluación cualitativa inicial de los
riesgos asociados a los sistemas de información.

La evaluación utiliza una escala de probabilidad e impacto.

| Valor | Probabilidad | Impacto |
| --- | --- | --- |
| 1 | Baja | Bajo |
| 2 | Media | Medio |
| 3 | Alta | Alto |

El nivel de riesgo se calcula multiplicando la probabilidad
por el impacto.

El resultado se obtiene mediante la fórmula **Riesgo = Probabilidad × Impacto**.

| Resultado | Nivel de riesgo |
| --- | --- |
| 1 a 2 | Bajo |
| 3 a 4 | Medio |
| 6 a 9 | Alto |

### 4.1. Matriz de riesgos

| ID | Riesgo identificado | Probabilidad | Impacto | Resultado | Nivel |
| --- | --- | --- | --- | --- | --- |
| R01 | Acceso no autorizado a MariaDB | 2 | 3 | 6 | Alto |
| R02 | Robo de credenciales administrativas | 3 | 3 | 9 | Alto |
| R03 | Pérdida de información por avería | 2 | 3 | 6 | Alto |
| R04 | Interceptación de comunicaciones | 2 | 3 | 6 | Alto |
| R05 | Exposición pública de copias de seguridad | 2 | 3 | 6 | Alto |
| R06 | Vulnerabilidades en WordPress | 3 | 3 | 9 | Alto |
| R07 | Eliminación accidental de información | 2 | 3 | 6 | Alto |
| R08 | Indisponibilidad del servidor | 2 | 3 | 6 | Alto |
| R09 | Conservación excesiva de datos personales | 2 | 2 | 4 | Medio |
| R10 | Falta de detección de incidentes | 2 | 3 | 6 | Alto |
| R11 | Divulgación de modelos 3D de clientes | 2 | 2 | 4 | Medio |
| R12 | Publicación accidental de credenciales en GitHub | 2 | 3 | 6 | Alto |

Los valores representan una estimación inicial del riesgo
antes de aplicar las medidas propuestas.

La valoración deberá revisarse después de la implantación
para determinar el riesgo residual.

### 4.2. Medidas asociadas a los riesgos

| Riesgo | Medida de seguridad |
| --- | --- |
| R01 | Aislamiento de MariaDB y permisos mínimos |
| R02 | Autenticación multifactor y cuentas individuales |
| R03 | Copias de seguridad externas en Amazon S3 |
| R04 | Comunicaciones cifradas mediante HTTPS y SSH |
| R05 | Bloqueo del acceso público a S3 y cifrado |
| R06 | Actualizaciones y revisión de complementos |
| R07 | Versionado y pruebas de restauración |
| R08 | Monitorización y procedimientos de recuperación |
| R09 | Política de conservación y eliminación periódica |
| R10 | Centralización de registros y alertas |
| R11 | Permisos restringidos sobre archivos de clientes |
| R12 | Gestión de secretos y revisión previa a la publicación |

## 5. Control de acceso a la información

### 5.1. Principio de mínimo privilegio

Cada usuario dispondrá exclusivamente de los permisos
necesarios para realizar sus funciones.

El acceso administrativo no implicará automáticamente
autorización para consultar los datos personales
de los clientes.

Se utilizarán cuentas individuales para identificar
a las personas responsables de cada actuación.

### 5.2. Matriz de permisos

Se propone la siguiente distribución de responsabilidades.

| Perfil | Clientes | Pedidos | Facturación | Administración técnica | Copias |
| --- | --- | --- | --- | --- | --- |
| Responsable de RHLD 3D | Gestión | Gestión | Gestión | Supervisión | Autorización |
| Personal comercial autorizado | Consulta y actualización | Gestión | Sin acceso | Sin acceso | Sin acceso |
| Personal de producción | Datos mínimos necesarios | Consulta técnica | Sin acceso | Sin acceso | Sin acceso |
| Personal de contabilidad autorizado | Datos fiscales necesarios | Consulta necesaria | Gestión | Sin acceso | Sin acceso |
| Administrador de CuatroSistemas | Acceso excepcional autorizado | Acceso excepcional autorizado | Acceso excepcional autorizado | Gestión | Gestión técnica |
| Visitante web | Sin acceso | Sin acceso | Sin acceso | Sin acceso | Sin acceso |

Los perfiles representan funciones empresariales previstas.
Una misma persona podrá desempeñar varias funciones
cuando exista autorización y se mantenga el control
de los permisos asignados.

### 5.3. Cuentas administrativas

El proyecto intermodular contempla inicialmente cuatro
cuentas administrativas individuales de WordPress.

Se aplicarán las siguientes medidas:

- Identificadores individuales para cada usuario.
- Prohibición del uso de cuentas compartidas.
- Contraseñas robustas y únicas.
- Autenticación multifactor.
- Revisión trimestral de permisos.
- Desactivación inmediata de cuentas sin autorización.
- Registro de accesos administrativos.
- Limitación de intentos fallidos de autenticación.
- Cierre de sesiones inactivas.

Se revisará la necesidad de mantener privilegios completos
en las cuatro cuentas, asignando roles más restrictivos
cuando las funciones realizadas lo permitan.

### 5.4. Altas, modificaciones y bajas

| Operación | Procedimiento |
| --- | --- |
| Alta | Autorización previa, creación de cuenta individual y asignación de permisos |
| Modificación | Revisión de funciones y actualización de privilegios |
| Baja | Desactivación de cuenta, revocación de sesiones y retirada de permisos |
| Revisión | Comprobación trimestral de usuarios y privilegios |
| Acceso excepcional | Autorización temporal, registro y revocación posterior |

Las autorizaciones de acceso quedarán documentadas.

## 6. Seguridad de la infraestructura AWS

### 6.1. Protección de la instancia Amazon EC2

La instancia EC2 utilizará Ubuntu Server como sistema
operativo y alojará los servicios necesarios para
el funcionamiento de la página web.

Se aplicarán las siguientes medidas:

- Instalación de actualizaciones de seguridad.
- Eliminación de servicios innecesarios.
- Restricción de permisos sobre archivos.
- Separación de usuarios y servicios.
- Cifrado de los volúmenes Amazon EBS.
- Supervisión del consumo de recursos.
- Revisión de los registros del sistema.
- Configuración del cortafuegos del sistema operativo.

Estas medidas permitirán reducir la superficie de
exposición del servidor.

Riesgos relacionados: R01, R02, R06 y R08.

### 6.2. Control del tráfico mediante Security Groups

Se configurarán reglas de entrada que permitan
únicamente las comunicaciones necesarias.

| Servicio | Puerto | Protocolo | Origen autorizado | Finalidad |
| --- | --- | --- | --- | --- |
| HTTP | 80 | TCP | Internet | Redirección a HTTPS y validación del certificado cuando proceda |
| HTTPS | 443 | TCP | Internet | Acceso cifrado a la web |
| SSH | 22 | TCP | IP pública autorizada /32 | Administración remota |
| MariaDB | 3306 | TCP | Sin regla de entrada pública | Comunicación interna |
| Otros servicios | Resto | Según corresponda | Sin autorización inicial | Evitar accesos innecesarios |

El acceso SSH quedará restringido a las direcciones
de administración expresamente autorizadas.

MariaDB no estará expuesto directamente a Internet.

Las reglas de salida también se revisarán para limitar
las comunicaciones a los servicios necesarios.

Riesgos relacionados: R01, R02 y R04.

### 6.3. Administración segura mediante SSH

El acceso remoto al servidor se realizará mediante SSH.

Se establecerán los siguientes controles:

- Autenticación mediante claves criptográficas individuales.
- Desactivación del acceso directo del usuario root.
- Desactivación de la autenticación por contraseña
  una vez verificado el acceso mediante claves.
- Utilización de sudo para operaciones privilegiadas.
- Restricción de direcciones IP autorizadas.
- Registro de conexiones administrativas.
- Revocación de claves que dejen de ser necesarias.
- Protección de las claves privadas.

Las claves privadas no se almacenarán en el repositorio
público de GitHub.

Antes de modificar los mecanismos de autenticación,
se comprobará que existe un procedimiento de acceso
alternativo autorizado para evitar bloqueos administrativos.

Riesgos relacionados: R02 y R12.

### 6.4. Gestión de identidades mediante AWS IAM

La administración de los recursos de AWS se realizará
mediante identidades y permisos diferenciados.

Se aplicarán las siguientes medidas:

- Autenticación multifactor para accesos administrativos.
- Utilización de roles IAM para los servicios de AWS.
- Aplicación del principio de mínimo privilegio.
- Restricción del uso de la cuenta raíz.
- Revisión periódica de las políticas de permisos.
- Revocación de credenciales innecesarias.
- Registro de actividad mediante AWS CloudTrail.

La instancia EC2 dispondrá de un rol específico para
realizar las operaciones necesarias sobre las copias
de seguridad de Amazon S3.

Se evitará almacenar claves de acceso permanentes
dentro de los scripts de respaldo.

Riesgos relacionados: R02, R05 y R12.

## 7. Seguridad de la base de datos MariaDB

La base de datos contendrá información identificativa,
datos de contacto y registros relacionados con la
actividad comercial de RHLD 3D.

### 7.1. Aislamiento de la base de datos

Cuando MariaDB y WordPress se encuentren en la misma
instancia EC2, la comunicación se limitará al entorno local
mediante socket Unix o dirección de bucle local.

En caso de separar ambos servicios en el futuro,
se utilizarán comunicaciones privadas y reglas de acceso
específicas.

### 7.2. Usuarios y privilegios

| Cuenta funcional propuesta | Permisos previstos |
| --- | --- |
| Administrador de base de datos | Administración restringida y autorizada |
| Usuario de WordPress | Operaciones necesarias sobre su propia base de datos |
| Usuario de copias de seguridad | Lectura y privilegios mínimos necesarios para el respaldo |
| Usuario de auditoría | Consulta autorizada sin modificación de información |

WordPress no utilizará la cuenta root de MariaDB.

Los permisos adicionales necesarios para determinadas
operaciones de mantenimiento se concederán únicamente
durante el tiempo imprescindible.

### 7.3. Protección de la información

- Cifrado de los volúmenes de almacenamiento.
- Protección de los archivos de configuración.
- Contraseñas únicas para las cuentas de servicio.
- Restricción de permisos sobre wp-config.php.
- Utilización de consultas parametrizadas.
- Validación de los datos recibidos.
- Actualización periódica de MariaDB.
- Registro de accesos y operaciones administrativas.
- Eliminación de cuentas innecesarias.

Riesgos relacionados: R01, R02 y R07.

## 8. Seguridad de Nginx y WordPress

### 8.1. Cifrado de las comunicaciones

Se configurará un certificado TLS válido para proteger
las comunicaciones mediante HTTPS.

Las conexiones HTTP serán redirigidas a HTTPS.

Se supervisará la caducidad del certificado y se
configurará su renovación automática cuando sea posible.

De esta forma se protegerán los datos transmitidos
durante el acceso a la página y la gestión de solicitudes.

### 8.2. Protección de WordPress

- Mantener actualizado el núcleo de WordPress.
- Revisar periódicamente los complementos instalados.
- Eliminar temas y complementos innecesarios.
- Utilizar componentes procedentes de fuentes confiables.
- Aplicar autenticación multifactor.
- Restringir los permisos de escritura.
- Limitar los intentos fallidos de inicio de sesión.
- Desactivar la edición de código desde el panel
  cuando no resulte necesaria.
- Realizar copias antes de actualizaciones importantes.

### 8.3. Protección de formularios

La futura versión operativa del formulario incorporará:

- Validación en el navegador y en el servidor.
- Comprobación del formato y longitud de los campos.
- Protección frente a solicitudes automatizadas abusivas.
- Consultas parametrizadas para acceder a la base de datos.
- Protección frente a solicitudes falsificadas.
- Información sobre protección de datos.
- Registro del consentimiento cuando corresponda.
- Comunicaciones cifradas mediante HTTPS.

La validación realizada únicamente mediante JavaScript
en GitHub Pages deberá complementarse con controles
del servidor durante la implantación en AWS.

Riesgos relacionados: R04 y R06.

## 9. Protección de los archivos de impresión 3D

La actividad de RHLD 3D puede requerir el tratamiento
de modelos tridimensionales facilitados por clientes.

Estos archivos pueden contener diseños exclusivos,
referencias comerciales o información vinculada
con una persona identificada.

Se establecerán los siguientes controles:

- Acceso restringido al personal autorizado.
- Separación de archivos por cliente y pedido.
- Almacenamiento fuera de directorios públicos.
- Utilización de identificadores internos.
- Restricción de enlaces públicos de descarga.
- Validación de formatos y tamaños de archivo.
- Análisis de archivos antes de su procesamiento.
- Eliminación cuando dejen de ser necesarios.
- Copias de seguridad protegidas.

Los modelos tridimensionales no se utilizarán para
publicidad o exposición en la galería sin disponer
de la autorización correspondiente.

Riesgo relacionado: R11.

## 10. Copias de seguridad y recuperación

### 10.1. Política de copias de seguridad

RHLD 3D establecerá un sistema automatizado de respaldos
para reducir el riesgo de pérdida de información.

| Elemento | Configuración propuesta |
| --- | --- |
| Frecuencia | Diaria |
| Destino | Amazon S3 |
| Retención ordinaria | 30 días |
| Cifrado | Almacenamiento cifrado |
| Acceso público | Bloqueado |
| Automatización | Script programado |
| Verificación | Comprobación de integridad |
| Restauración de prueba | Mensual |
| Supervisión | Registro de ejecución y alertas |

Se realizarán copias de los siguientes elementos:

- Base de datos MariaDB.
- Archivos de WordPress.
- Archivos de configuración necesarios.
- Modelos 3D que deban conservarse.
- Información necesaria para recuperar los servicios.

Los archivos de configuración que incluyan secretos
requerirán medidas adicionales de protección.

### 10.2. Protección de Amazon S3

- Activación de S3 Block Public Access.
- Cifrado de los objetos almacenados.
- Restricción de permisos mediante IAM.
- Acceso mediante conexiones cifradas.
- Activación del versionado.
- Configuración de políticas de ciclo de vida.
- Registro de operaciones relevantes.
- Revisión de permisos de lectura, escritura y eliminación.

Las políticas de ciclo de vida contemplarán también
las versiones anteriores para evitar una conservación
indefinida de información personal.

Las instantáneas de Amazon EBS complementarán el sistema
de recuperación de la instancia.

### 10.3. Objetivos de recuperación

Se establecen los siguientes objetivos iniciales
de continuidad del servicio.

| Indicador | Objetivo propuesto | Significado |
| --- | --- | --- |
| RPO | 24 horas | Pérdida máxima de información que se pretende tolerar |
| RTO | 4 horas | Tiempo objetivo para recuperar el servicio |

Estos valores deberán validarse mediante pruebas reales
de recuperación y ajustarse a las necesidades de RHLD 3D.

### 10.4. Procedimiento de restauración

1. Identificar el incidente y los sistemas afectados.
2. Seleccionar una copia de seguridad válida.
3. Preparar un entorno aislado de recuperación.
4. Comprobar la integridad de los archivos.
5. Restaurar la base de datos MariaDB.
6. Recuperar los archivos de WordPress.
7. Revisar la configuración y los permisos.
8. Aplicar las supresiones y restricciones pendientes.
9. Comprobar el funcionamiento de los servicios.
10. Autorizar la puesta en producción.
11. Documentar los resultados de la restauración.

La revisión de supresiones se realizará conforme
al procedimiento establecido en el bloque G.

Riesgos relacionados: R03, R05, R07 y R08.

## 11. Monitorización y registros de seguridad

### 11.1. Supervisión mediante Amazon CloudWatch

Se utilizará Amazon CloudWatch para supervisar
el estado de la infraestructura y detectar incidencias.

| Indicador | Riesgo detectado | Actuación prevista |
| --- | --- | --- |
| Utilización elevada de CPU | Saturación del servidor | Analizar procesos y generar alerta |
| Memoria disponible | Agotamiento de recursos | Revisar consumo y servicios |
| Espacio disponible en disco | Interrupción del almacenamiento | Liberar espacio o ampliar capacidad |
| Estado de EC2 | Fallo de la instancia | Iniciar procedimiento de recuperación |
| Disponibilidad web | Interrupción del servicio | Comprobar Nginx y conectividad |
| Fallos de autenticación | Accesos indebidos | Revisar registros y restringir accesos |
| Fallos de copias | Pérdida de capacidad de recuperación | Revisar el proceso y repetir el respaldo |

Para obtener métricas internas de memoria y almacenamiento
se configurará el agente de CloudWatch en Ubuntu Server.

La disponibilidad de la web se comprobará mediante
una supervisión HTTP o HTTPS específica.

Se configurarán notificaciones por correo electrónico
mediante Amazon SNS para los eventos que requieran
intervención.

### 11.2. Registros que se supervisarán

| Origen | Información registrada |
| --- | --- |
| Nginx | Accesos, recursos solicitados y errores |
| Ubuntu Server | Eventos del sistema y autenticaciones |
| SSH | Conexiones y accesos fallidos |
| WordPress | Accesos administrativos y eventos relevantes |
| MariaDB | Errores y operaciones administrativas seleccionadas |
| AWS CloudTrail | Operaciones realizadas sobre recursos de AWS |
| Copias de seguridad | Fecha, resultado e incidencias de ejecución |

Los registros que requieran componentes adicionales
se habilitarán durante la implantación.

### 11.3. Conservación de registros

Los registros técnicos de seguridad de la infraestructura
administrada en AWS tendrán una conservación ordinaria
propuesta de 90 días.

Cuando exista un incidente de seguridad, podrán conservarse
los registros necesarios durante un periodo adicional
debidamente justificado.

No se registrarán contraseñas, claves privadas,
contenidos completos de formularios ni información
personal innecesaria.

El acceso estará restringido al personal autorizado
de administración y seguridad.

Riesgos relacionados: R02, R08, R09 y R10.

## 12. Gestión de incidentes de seguridad

RHLD 3D y CuatroSistemas establecerán un procedimiento
para identificar, contener y resolver incidentes.

### 12.1. Fases de actuación

1. Detectar el incidente.
2. Registrar la fecha y hora de detección.
3. Identificar los sistemas afectados.
4. Contener el incidente.
5. Preservar las evidencias necesarias.
6. Determinar los datos personales comprometidos.
7. Evaluar el riesgo para las personas afectadas.
8. Recuperar los servicios.
9. Aplicar medidas correctivas.
10. Documentar las actuaciones realizadas.

### 12.2. Brechas de datos personales

Cuando CuatroSistemas detecte una violación de seguridad
de datos personales tratados por cuenta de RHLD 3D,
deberá informar al responsable sin dilación indebida.

RHLD 3D evaluará la necesidad de notificar la brecha
a la Agencia Española de Protección de Datos.

Cuando corresponda, la notificación se realizará
sin dilación indebida y, de ser posible, dentro
de las 72 horas siguientes a que el responsable
tenga constancia de la brecha, conforme al artículo
33 del RGPD.

No será necesaria la notificación a la autoridad
cuando sea improbable que la brecha constituya
un riesgo para los derechos y libertades de las personas.

Si la brecha entraña un alto riesgo, se comunicará
también a los afectados sin dilación indebida,
salvo que resulte aplicable alguna de las excepciones
del artículo 34 del RGPD.

Todas las brechas de datos personales deberán documentarse,
incluidas aquellas que no requieran notificación.

## 13. Medidas de seguridad por actividad de tratamiento

Las medidas se relacionan con el registro del bloque B.

| Tratamiento | Riesgo principal | Medidas propuestas |
| --- | --- | --- |
| Consultas y presupuestos | Exposición de datos de contacto | HTTPS, validación, permisos y eliminación periódica |
| Clientes y pedidos | Acceso no autorizado | Roles, cifrado, MFA y copias |
| Facturación y contabilidad | Divulgación de información fiscal | Acceso restringido, cifrado y trazabilidad |
| Administración de usuarios | Robo de credenciales | MFA, cuentas individuales y mínimo privilegio |
| Registros y monitorización | Acceso indebido a registros | Permisos, alertas y conservación limitada |
| Copias de seguridad | Pérdida o exposición de información | S3 privado, cifrado y restauración verificada durante la implantación |
| Ejercicio de derechos | Entrega de información a terceros | Verificación de identidad, acceso restringido y comunicaciones seguras |

El registro completo se encuentra disponible en
[B. Registro de actividades de tratamiento](B_registro_tratamientos.md).

El procedimiento de ejercicio de derechos se desarrolla
en [G. Ejercicio de derechos](G_ejercicio_derechos.md).

## 14. Comparación entre ISO/IEC 27001 y ENS

### 14.1. ISO/IEC 27001

ISO/IEC 27001:2022 es una norma internacional que define
los requisitos para establecer, implantar, mantener
y mejorar continuamente un Sistema de Gestión de
Seguridad de la Información (SGSI).

Su aplicación permite:

- Identificar activos de información.
- Evaluar y gestionar riesgos.
- Establecer controles de seguridad.
- Asignar responsabilidades.
- Gestionar incidentes.
- Realizar auditorías internas.
- Aplicar procesos de mejora continua.

Puede utilizarse en organizaciones públicas y privadas,
independientemente de su tamaño o actividad.

### 14.2. Esquema Nacional de Seguridad

El Esquema Nacional de Seguridad (ENS) está regulado
por el Real Decreto 311/2022, de 3 de mayo.

Establece los principios básicos y requisitos mínimos
de seguridad aplicables a los sistemas incluidos
en su ámbito de aplicación.

Está orientado principalmente al sector público español
y también puede alcanzar a entidades privadas que,
en virtud de una relación contractual, presten servicios
o proporcionen soluciones al sector público en los
supuestos establecidos por la normativa.

El ENS contempla tres categorías de sistemas:

- Básica.
- Media.
- Alta.

### 14.3. Tabla comparativa

| Característica | ISO/IEC 27001 | ENS |
| --- | --- | --- |
| Ámbito | Internacional | España |
| Naturaleza | Norma internacional de gestión | Marco normativo de seguridad |
| Regulación | ISO/IEC 27001:2022 | Real Decreto 311/2022 |
| Aplicación | Organizaciones públicas y privadas | Entidades y sistemas incluidos en su ámbito legal |
| Obligatoriedad | Generalmente voluntaria, salvo exigencia específica | Obligatorio dentro de su ámbito de aplicación |
| Enfoque | Gestión de riesgos y mejora continua | Principios, requisitos y medidas según categoría |
| Evaluación | Auditorías y certificación del SGSI | Evaluación de conformidad según categoría y normativa |
| Finalidad | Gestión sistemática de la seguridad | Protección de sistemas y servicios sujetos al ENS |

### 14.4. Norma seleccionada para RHLD 3D

Consideramos que ISO/IEC 27001 constituye el marco
de referencia más adecuado para RHLD 3D.

La empresa desarrolla una actividad privada dedicada
al diseño y fabricación de piezas mediante impresión 3D.

Sus principales clientes son particulares, talleres,
profesionales y empresas privadas.

Actualmente, el proyecto no contempla contratos con
administraciones públicas que determinen la aplicación
obligatoria del ENS.

ISO/IEC 27001 permite adaptar las medidas de seguridad
al tamaño de la empresa, sus recursos disponibles
y los riesgos relacionados con su actividad.

Su aplicación resultaría especialmente útil para:

- Proteger los datos personales de los clientes.
- Garantizar la confidencialidad de los modelos 3D.
- Controlar el acceso a los sistemas.
- Gestionar los riesgos de la infraestructura AWS.
- Establecer procedimientos de recuperación.
- Mejorar la confianza de los clientes.
- Organizar auditorías internas.

RHLD 3D utilizará los principios de esta norma como
referencia para organizar su seguridad, sin afirmar
que dispone de una certificación ISO/IEC 27001.

En caso de prestar servicios al sector público,
se revisará la posible aplicación del ENS.

## 15. Relación con el proyecto intermodular

Las medidas propuestas se relacionan directamente
con los objetivos específicos definidos en el proyecto
de infraestructura de RHLD 3D.

| Objetivo | Actuación | Relación con SAD |
| --- | --- | --- |
| OE1 | Despliegue de EC2 y configuración de red | Control de tráfico, puertos y accesos autorizados |
| OE2 | Instalación de Nginx, PHP-FPM, MariaDB y WordPress | Protección de servicios y permisos |
| OE3 | Seguridad de la infraestructura web | HTTPS, SSH, configuración segura y credenciales |
| OE4 | Copias de seguridad y recuperación | Respaldos en S3 y restauración verificada |
| OE5 | Monitorización y administración | CloudWatch, registros y alertas |

La implantación de estas medidas permitirá trasladar
los requisitos de protección de datos establecidos
en la web a la infraestructura empresarial definitiva.

## 16. Verificación y mejora continua

Se propone el siguiente calendario de revisión.

| Actuación | Frecuencia propuesta |
| --- | --- |
| Copias de seguridad | Diaria |
| Revisión de alertas | Diaria y ante incidentes |
| Actualizaciones de seguridad | Según criticidad y disponibilidad |
| Revisión de permisos | Trimestral |
| Pruebas de restauración | Mensual |
| Revisión de reglas de red | Trimestral |
| Revisión de conservación de datos | Trimestral |
| Revisión de riesgos | Anual y ante cambios relevantes |
| Auditoría interna | Anual y ante cambios significativos |

Los resultados de las revisiones permitirán identificar
deficiencias, documentar incidencias y establecer
acciones correctivas.

## 17. Referencias

- [Reglamento General de Protección de Datos](https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX%3A32016R0679)
- [Ley Orgánica 3/2018](https://www.boe.es/buscar/act.php?id=BOE-A-2018-16673)
- [Esquema Nacional de Seguridad](https://www.boe.es/buscar/act.php?id=BOE-A-2022-7191)
- [ISO/IEC 27001:2022](https://www.iso.org/standard/27001)
- [Agencia Española de Protección de Datos](https://www.aepd.es/)
- [Seguridad en AWS](https://aws.amazon.com/es/security/)

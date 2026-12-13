# Inmobiliaria · Sistema de diseño

**Proyecto final de DAW · Tarea 1.8**

En este documento se recogen las decisiones de diseño de nuestra página web inmobiliaria. El objetivo es crear una plataforma sencilla donde los usuarios puedan buscar viviendas, consultar sus características y solicitar visitas.

## 1. Priorización de funcionalidades (Feature prioritization)

Hemos organizado las funcionalidades según su importancia para el funcionamiento de la web.

| Prioridad | Funcionalidades |
|---|---|
| Alta | Buscar viviendas, consultar inmuebles, registrarse e iniciar sesión, solicitar visitas y gestionar inmuebles. |
| Media | Mi cuenta, consultar solicitudes, gestionar usuarios y gestionar empleados. |
| Baja | Añadir favoritos, consultar estadísticas y preguntas frecuentes. |

Las funcionalidades de prioridad alta son las más importantes, ya que permiten utilizar los servicios principales de la inmobiliaria.

## 2. Identidad de marca y logotipo

La identidad visual de nuestra inmobiliaria busca transmitir confianza, cercanía y profesionalidad.

El logotipo estará formado por el nombre de la inmobiliaria y un símbolo relacionado con una vivienda, como una casa o un tejado.

### Uso del logotipo

| Situación | Aplicación |
|---|---|
| Cabecera | Logotipo sobre fondo blanco. |
| Fondo oscuro | Utilizar el logotipo en blanco. |
| Espacio reducido | Utilizar únicamente el símbolo de la casa. |
| Separación | Dejar espacio suficiente alrededor del logotipo. |

### Estilo de comunicación

Utilizaremos un lenguaje sencillo y directo, con textos fáciles de entender.

Algunos ejemplos serían:

- Buscar viviendas.
- Solicitar una visita.
- Publicar inmueble.
- Consultar mis solicitudes.

## 3. Guía de estilo (UI Guidelines)

Para mantener una apariencia uniforme en toda la página, utilizaremos los siguientes colores y estilos.

### Colores

| Color | Código | Uso |
|---|---|---|
| Azul oscuro | `#243B53` | Cabecera y títulos. |
| Azul | `#486581` | Botones y enlaces. |
| Gris claro | `#F1F3F5` | Fondos. |
| Blanco | `#FFFFFF` | Formularios y tarjetas. |
| Gris oscuro | `#333333` | Textos. |
| Rojo | `#C0392B` | Mensajes de error. |
| Verde | `#27864A` | Confirmaciones. |

### Tipografía

Utilizaremos Arial o Inter por ser tipografías sencillas y fáciles de leer.

| Elemento | Tamaño |
|---|---|
| Títulos principales | 28 px |
| Títulos de sección | 22 px |
| Texto normal | 16 px |
| Texto secundario | 14 px |

### Componentes

- **Botones:** tendrán colores azules y textos claros.
- **Formularios:** serán sencillos y tendrán campos bien identificados.
- **Tarjetas:** mostrarán la información de cada vivienda.
- **Menús:** permitirán acceder fácilmente a las diferentes secciones.
- **Mensajes:** utilizarán colores para diferenciar errores y confirmaciones.

## 4. Diseño defensivo y patrones

La página tendrá en cuenta diferentes situaciones que pueden ocurrir durante su utilización.

### Página de error 404

Si el usuario intenta acceder a una página que no existe, aparecerá un mensaje indicando que no se ha encontrado la página y un botón para volver al inicio.

### Validación de formularios

Los formularios comprobarán que los datos introducidos sean correctos.

Por ejemplo:

- Comprobar que el correo electrónico tenga un formato válido.
- Evitar que los campos obligatorios estén vacíos.
- Comprobar que la contraseña cumpla los requisitos establecidos.
- Mostrar un mensaje si algún dato es incorrecto.

### Búsqueda sin resultados

Si no se encuentran viviendas con los filtros seleccionados, aparecerá un mensaje indicando que no hay resultados y se permitirá modificar la búsqueda.

### Carga y errores de conexión

Mientras se buscan viviendas, aparecerá un mensaje como «Buscando viviendas disponibles...».

Si ocurre algún problema de conexión, se mostrará un aviso y la opción de volver a intentarlo.

### Confirmación de solicitudes

Cuando un usuario solicite una visita correctamente, aparecerá un mensaje indicando que la solicitud se ha enviado.

Si ocurre algún error, se mantendrán los datos introducidos para que el usuario no tenga que rellenar el formulario de nuevo.

## 5. Repositorio del proyecto

El proyecto estará disponible en GitHub para poder consultar los archivos y los cambios realizados durante su desarrollo.

**Enlace al repositorio:** [Añadir aquí el enlace de GitHub del proyecto].


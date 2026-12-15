# Estudio de voces · Navidad 2026

La promesa que iluminó la noche — Dirección general: Eluard.

## 1. Qué contiene

Aplicación web para los nueve participantes, con los textos y la dirección vocal extraídos del guion Word aprobado para este reparto. 89 intervenciones originales: 87 individuales y dos colectivas (cada participante graba ambas); total 105 WAV esperados. Cada usuario tiene un enlace privado, sin crear cuenta. El director puede escuchar, descargar individualmente o descargar un ZIP por participante y retirar grabaciones si se deben repetir.

El audio se captura desde el navegador y se convierte a WAV PCM, mono, 44.100 Hz, 16 bits. Máximo 45 segundos por toma. El nombre se asigna automáticamente, por ejemplo `E01_V02_Ivaneska_Maria_viajera_M01.wav`. El participante puede escuchar, descartar, volver a grabar, descargar una copia, enviar, retirar o reemplazar su grabación. Se mantiene una sola toma enviada por código y participante. Los borradores sin enviar se guardan en el navegador cuando IndexedDB está disponible, pero no se sincronizan entre dispositivos. Si no se puede guardar el borrador, se indica en pantalla; conviene descargarlo antes de salir.

## 2. Publicación (recomendada: GitHub + Netlify)

1. Extrae el ZIP. Dentro de `estudio-voces` están `package.json`, `netlify.toml`, `public`, `lib`, `netlify`, `tests` y este documento. No cambies la estructura.
2. En https://github.com/new crea un repositorio **privado** llamado `estudio-voces-navidad`. No hace falta añadir un README desde GitHub. En la página del repositorio, usa el enlace **uploading an existing file** (o **Add file > Upload files**). Selecciona o arrastra el contenido de `estudio-voces` completo, conservando sus carpetas. Pulsa **Commit changes**. No subas el ZIP como un solo archivo ni la carpeta envolvente como raíz: `netlify.toml` debe verse en la raíz del repositorio.
3. Abre https://app.netlify.com/ e inicia sesión con tu cuenta. Busca **Add new project / Import an existing project** (o **Add new site / Import an existing project**). Selecciona GitHub, autoriza el repositorio y elige `estudio-voces-navidad`. Rama `main` (o la que creaste). La configuración se carga desde `netlify.toml`: build command `npm run build`, publish directory `public`, functions directory `netlify/functions`. Base directory vacía.
4. En la configuración de variables de entorno antes del despliegue (o después, desde **Project configuration > Environment variables**), crea `ADMIN_PASSWORD`. Elige una contraseña propia, larga y aleatoria: mínimo 16 caracteres, preferentemente 24 o más, con letras ASCII, números y símbolos. Usa **All scopes** si tu plan no permite seleccionar Functions; si permite elegir, habilita el scope **Functions**. Marca como secreto si está disponible. No escribas la contraseña en GitHub ni en el código. No compartas esta contraseña con los participantes.
5. Pulsa **Deploy**. Si agregaste la variable después del primer despliegue, abre **Deploys > Trigger deploy > Deploy site** (o **Deploy project**). Espera a que el deploy aparezca como Published. Abre la URL HTTPS `https://[nombre-de-tu-sitio].netlify.app` que Netlify te asigne.
6. Entra con tu contraseña en **Acceso de dirección**. Comprueba que aparezcan nueve personas, 105 archivos esperados y el panel de audios. En **Ver audios** copia el enlace de cada participante; no envíes el enlace de otra persona. Para tus propias líneas como narrador, abre el enlace de Eluard en otra pestaña.

IMPORTANTE: no uses únicamente Netlify Drop para subir la carpeta `public`: esa carpeta por sí sola no instala la función de almacenamiento ni configura la contraseña. El sitio necesita tanto los archivos web como la función de servidor. La importación desde un repositorio permite construir y publicar todo el proyecto.

## 3. Alternativa sin GitHub: terminal de Windows

Instala Node.js LTS (22 o superior) desde https://nodejs.org/. Abre PowerShell dentro de la carpeta extraída `estudio-voces`. Ejecuta:

```powershell
npm install
npm test
npx netlify-cli@latest login
npx netlify-cli@latest deploy --prod
```

Sigue las indicaciones de Netlify CLI para crear o vincular un proyecto de tu cuenta. Después crea `ADMIN_PASSWORD` en la interfaz de Netlify como en el paso 4 y vuelve a ejecutar `npx netlify-cli@latest deploy --prod`. Si la CLI pide confirmación o selección de equipo, elige tu propio equipo. Esta ruta depende de los menús de la versión instalada; si prefieres no usar comandos, usa GitHub.

## 4. Prueba antes de enviar los enlaces

- En tu panel, abre a Eluard y copia su enlace. Ábrelo en una pestaña nueva desde un celular real. En Android usa Chrome; en iPhone, Safari. Si llegaste desde WhatsApp, usa Abrir en navegador externo. Permite acceso al micrófono.
- Selecciona una intervención, graba una frase, detén, escucha, borra y graba otra. Envíala. Comprueba que aparece como Entregada y que se escucha correctamente.
- En una pestaña distinta abre el panel de dirección, pulsa Actualizar, abre Eluard y descarga el WAV y el ZIP. Comprueba que se reproduce en tu editor de audio. Retira la prueba si no corresponde al guion.
- Comprueba también un iPhone y un Android antes de la entrega masiva. No cierres ni bloquees el celular durante una grabación o subida. Mantén una copia local si la conexión es inestable.

## 5. Mensaje para el grupo de WhatsApp

Equipo, para el teatro de sombras grabaremos las voces desde un estudio web. Cada uno recibirá su enlace personal. Ábranlo en Chrome o Safari, permitan el micrófono, lean la dirección del personaje y graben cada diálogo. Escuchen antes de enviarlo; si no les gusta, pueden borrar y volver a grabar. Los nombres y el formato se generan automáticamente. Graben en un lugar silencioso, sin música, a unos 15–20 cm del micrófono. No envíen notas de voz de WhatsApp. Una vez que aparezca «Entregada», pueden continuar al siguiente diálogo. No compartan sus enlaces personales.

## 6. Descargar y conservar las grabaciones

Entra al sitio principal sin el fragmento `#voz=...`. Inicia sesión como director, pulsa Actualizar, selecciona la persona y pulsa **Descargar ZIP de [nombre]**. También puedes descargar un WAV individual o escucharlo. El ZIP se crea en tu navegador, así que para descargar varias grabaciones mantenlo abierto, preferentemente en una computadora. Puedes usar los códigos E01_V01, etc., para montar las pistas en orden. Los archivos de los coros y declaración final tienen el código común y el nombre individual: superpón las voces.

Los archivos enviados se guardan en Netlify Blobs, almacenamiento del proyecto, y persisten entre despliegues del mismo proyecto. No se guardan en Google Drive automáticamente. Si eliminas una toma o se reemplaza, no hay historial automático; descarga copias de seguridad periódicamente. Si cambias ADMIN_PASSWORD, los enlaces privados anteriores dejan de funcionar y tendrás que repartir otros. Los enlaces funcionan como credenciales: quien tenga uno puede grabar, escuchar o retirar las tomas de ese participante. No los compartas públicamente. Conserva el repositorio privado. El director puede acceder a todos los audios, y las personas con acceso administrativo a tu cuenta Netlify también pueden acceder al almacenamiento. Tras el evento, exporta los audios y elimina las grabaciones de la nube cuando ya no las necesites.

## 7. Costos y soporte

Netlify tiene un plan Free con límite de créditos; revisa el consumo en tu cuenta. El proyecto no usa servicios de pago externos, pero no se puede garantizar que todas las subidas, descargas y pruebas entren en tu cuota. No publiques ni compartas el enlace hasta terminar la prueba real. Cada toma tiene un máximo de 45 s para mantener el WAV por debajo del límite de carga binaria de una Netlify Function. Si una intervención supera ese tiempo, consulta al director; no aceleres la lectura para forzarla.

Verificaciones realizadas en desarrollo: 89 intervenciones y 105 asignaciones comprobadas; pruebas automatizadas de autenticación, aislamiento entre participantes, carga, reemplazo, borrado, validación WAV y generación ZIP con almacenamiento simulado. No se ha desplegado a tu cuenta y no se ha probado el micrófono real ni Netlify Blobs en producción. El entorno de prueba bloqueó la navegación local automatizada, por lo que debes ejecutar la prueba del paso 4 antes de repartir enlaces.

Documentación oficial: https://docs.netlify.com/deploy/create-deploys/ · https://docs.netlify.com/build/data-and-storage/netlify-blobs/ · https://docs.netlify.com/build/functions/environment-variables/ · https://www.netlify.com/pricing/

## Actualización de reparto (v1.0.1)

Ivaneska interpreta a María viajera (20 diálogos y dos colectivos). Julissa interpreta al Consejero, Mensajero y Pastor 1 (8 diálogos y dos colectivos). Los demás personajes y códigos no cambian. Si el sitio ya está publicado, descarga las grabaciones existentes antes de actualizar. Los enlaces privados siguen siendo válidos si se conserva ADMIN_PASSWORD. Los archivos ya enviados para personajes reasignados no se trasladan a la nueva persona; deben grabarse de nuevo. Las demás grabaciones permanecen en el mismo almacenamiento.

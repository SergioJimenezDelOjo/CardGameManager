# CardGameManager

Gestor personal de mazos de Magic: The Gathering para cargar barajas,
probarlas, analizar sinergias y buscar mejoras.

## Login y mazos guardados

Usa el mismo proyecto de Firebase que el resto de repos
(`dam-calendario`), con Firebase Authentication y Firestore.
Cada usuario guarda sus mazos en `CardGameManager/{uid}/Mazos`.

Sin configurar nada, la web funciona en **modo local** y guarda varios
mazos en el navegador.

### Activar el modo cuenta

1. Pega la `apiKey` de tu configuración de Firebase en
   [`config.js`](config.js). Es la misma que ya tienes en tus otros repos;
   el resto de valores ya están puestos.
2. En la consola de Firebase, **Authentication > Sign-in method**, activa
   **Correo electrónico/contraseña** y, si quieres el botón, **Google**.
   Ojo: tus otras páginas usan un login propio guardado en Firestore, no
   Firebase Authentication, así que este paso es nuevo.
3. En **Authentication > Settings > Authorized domains**, añade el dominio
   de la web (`sergiojimenezdelojo.github.io` si se publica en GitHub Pages).
4. En **Firestore > Rules**, añade el bloque `CardGameManager` de
   [`firebase/firestore.rules`](firebase/firestore.rules) a tus reglas
   actuales. No las sustituyas enteras: tus otras páginas usan las rutas
   `Clase/...` y `Codigo/...` sin autenticación y dejarían de funcionar.

La configuración web de Firebase es un identificador, no un secreto.
Lo que protege los mazos son las reglas de Firestore: cada usuario solo
puede leer y cambiar los mazos de su propio `uid`.

## Cifrado

Además de las reglas, los mazos se cifran de extremo a extremo en el
navegador antes de guardarse, tanto en Firebase como en modo local:

- Cada usuario elige una frase de cifrado. De ella se deriva una clave
  AES-GCM de 256 bits con PBKDF2-SHA256 (600.000 iteraciones y sal aleatoria).
- En Firestore solo se guarda el texto cifrado, el IV y las fechas.
  Ni el nombre, ni el formato, ni la lista de cartas van en claro.
- La frase y la clave nunca salen del navegador. Solo se guarda la sal y
  un verificador cifrado para comprobar la frase al desbloquear.
- El mazo que estás editando tampoco se guarda en claro en el navegador.

Si olvidas la frase de cifrado, los mazos no se pueden recuperar:
ni Firebase ni nadie tiene una copia de la clave. Guárdala en un
gestor de contraseñas.

## Datos de cartas

Los datos e imágenes de las cartas vienen de la API de
[Scryfall](https://scryfall.com/docs/api).

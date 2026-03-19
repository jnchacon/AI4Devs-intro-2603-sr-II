# Prompts utilizado para realizar la tarea

## Prompt 1

Aistente: fragments
Resultado: fallido, sólo generó el .js usando React!

```txt
Tengo dos archivos, uno que es un index.html y otro un script.js
Ambos en el mismo directorio.

Aquí te dejo el contenido del index.html:

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Reverse String</title>    
</head>
<body>
<script src="script.js"></script>
</body>
</html>

El archivo script.js está vacio.

Quiero que, me ayudes a modificar ambos archivos para hacer una página web que invierta un string que el usuario ingrese en un input. Por ejemplo, si el usuario ingresa "Hola mundo", la salida será "odnum aloH".

La página tendrá 3 elementos:
- un input box
- un botón "reverse"
- un espacio para mostrar el texto revertido.

El comportamiento será de la siguiente forma.
- El usuario ingresa el texto en el input box y le da click al botón.
- En el evento on click del botón desatará la función JS que invertirá el string y lo devolverá en el div para este propósito.
- El input mantendrá el texto para que el usuario pueda inspeccionar si el reverse se hizo correctamente. 
```

## Prompt 2 

Asistente: Gemini Pro, con Canvas activo
Resultado: Correcto, el código funciona, pero no generó los dos archivos que queria.

```txt
Quiero que me ayudes a hacer una página web que le permita al usuario revertir un string.



Trabajaremos sólo con Vanilla JS.



Tengo dos archivos un script.js que está vacio y un index.html cuyo contenido te indico a continuación:



<!DOCTYPE html>

<html lang="en">

<head>

    <meta charset="UTF-8">

    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>Reverse String</title>    

</head>

<body>

<script src="script.js"></script>

</body>

</html>



La pagina será muy sencilla. Tendrá:

- Un titulo que dira "Reverse String"

- Un input, donde el usuario podrá ingresar el texto a revertir

- Un botón que el usuario clicará cuando quiera revertir el string.



El input del usuario no se debe borrar para que pueda comparar el texto de entrada y el salida.



Aquí tiene un ejemplo:

- Texto de entrada: "Hola mundo"

- Texto de salida: "odnum aloH"
```

## Prompt 3

Asistente: Gemini Fast, sin canvas
Resultado: Correcto. De hecho siguí mejor las instrucciones que pro!

```text
Quiero que me ayudes a hacer una página web que le permita al usuario revertir un string.



Trabajaremos sólo con Vanilla JS.



Usaremos dos archivos un index.html y un script.js. (no pongas el JavaScript en el html).



El archivo script.js inicial está vacio y el index.html tiene este contenido:



<!DOCTYPE html>

<html lang="en">

<head>

    <meta charset="UTF-8">

    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>Reverse String</title>    

</head>

<body>

<script src="script.js"></script>

</body>

</html>



La pagina será muy sencilla. Tendrá:

- Un H1 que dira "Reverse String"

- Un input, donde el usuario podrá ingresar el texto a revertir

- Un botón que el usuario clicará cuando quiera revertir el string.

- Un texto que dirá "Reverted String" y un div para mostrar el resultado.



Al darle click al botón, correrá el script que invierte el string y lo mostrará en el div de resultado.

Para que el usuario pueda ver el string inicial y lo pueda comprar, no borraremos el contenido del input



Aquí tiene un ejemplo:

- Texto de entrada: "Hola mundo"

- Texto de salida: "odnum aloH"
```


## Prompt 4

Nota: Mateniendo la conversación del prompt 3.

Asistente: Gemini Fast, sin canvas
Resultado: Correcto. De hecho siguí mejor las instrucciones que pro!

```text
Ahora quiero cambiar el comportamiento.

Vamos a quitar el botón, y vamos a revertir automáticamente el texto, pero sólo si el largo del string en el input tiene un largo superior a 3 caracteres (excluyendo espacios).

Para ello, tendremos que procesar cada "key up", pero sólo actualizar el div de resultado cuando se cumpla la condición.
```

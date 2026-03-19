const input = document.getElementById('userInput');
const display = document.getElementById('result');

// Escuchamos cada cambio en el input
input.addEventListener('input', () => {
    const rawText = input.value;
    
    // Calculamos el largo real excluyendo espacios en blanco
    // Usamos una Regex para quitar espacios: /\s/g coincide con cualquier espacio, tab, etc.
    const cleanTextLength = rawText.replace(/\s/g, '').length;

    if (cleanTextLength > 3) {
        // Lógica de reversión
        const reversedText = rawText.split('').reverse().join('');
        display.textContent = reversedText;
    } else {
        // Opcional: Limpiar el resultado si no cumple la condición
        display.textContent = "";
    }
});
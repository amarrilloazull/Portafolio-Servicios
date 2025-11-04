function copiarCodigo(buttonElement) {
    // Encontrar el código: subir al contenedor principal y buscar el <code>
    const contenedor = buttonElement.closest('.codigo-contenedor');
    const codigoElemento = contenedor.querySelector('code');
    const textoCodigo = codigoElemento.innerText; // Esta propiedad extrae todo el texto sin formato HTML
    
    // Herramienta para copiar en el portapeles (API del navegador para interactuaar con el portapapeles del SO)
    navigator.clipboard.writeText(textoCodigo)
        .then(() => {
            // Cambia el icono por texto para saber que ya se copio
            const originalIcon = buttonElement.innerHTML; 
            buttonElement.innerHTML = '¡Copiado!'; // Muestra "¡Copiado!"
            
            setTimeout(() => {
                buttonElement.innerHTML = originalIcon; // Regresa al icono original
            }, 2000); // Función qeu ejecuta un código después de un tiempo específico (2 seg)
        })
        .catch(err => {
            console.error('Error al intentar copiar: ', err);
            alert("No se pudo copiar el código. Inténtalo manualmente.");
        });
}
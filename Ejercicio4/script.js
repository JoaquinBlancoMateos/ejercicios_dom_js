// =============================================================================
// EJERCICIO 4: Manejo de Eventos en el DOM
// =============================================================================

document.addEventListener('DOMContentLoaded', () => {
  // -----------------------------------------------------------------------------
  // 1.1 Evento 'click' en el botón #btnToClick que muestra el objeto evento
  // -----------------------------------------------------------------------------
  const btnToClick = document.querySelector('#btnToClick');

  if (btnToClick) {
    btnToClick.addEventListener('click', (event) => {
      console.log('1.1 Información del evento de click:', event);
    });
  } else {
    console.warn('1.1 No se encontró el botón #btnToClick en el DOM');
  }


  // -----------------------------------------------------------------------------
  // 1.2 Evento 'focus' que ejecuta un console.log con el valor del input
  // -----------------------------------------------------------------------------
  const focusInput = document.querySelector('input.focus');

  if (focusInput) {
    focusInput.addEventListener('focus', (event) => {
      // event.target hace referencia al elemento <input> que recibió el foco
      console.log('1.2 Valor al hacer focus:', event.target.value);
    });
  } else {
    console.warn('1.2 No se encontró input.focus en el DOM');
  }


  // -----------------------------------------------------------------------------
  // 1.3 Evento 'input' que ejecuta un console.log con el valor en tiempo real
  // -----------------------------------------------------------------------------
  const valueInput = document.querySelector('input.value');

  if (valueInput) {
    valueInput.addEventListener('input', (event) => {
      // Se ejecuta cada vez que el usuario escribe, borra o modifica el texto
      console.log('1.3 Valor en tiempo real (input):', event.target.value);
    });
  } else {
    console.warn('1.3 No se encontró input.value en el DOM');
  }




  // Array de datos proporcionado
  const albums = [
    "De Mysteriis Dom Sathanas",
    "Reign of Blood",
    "Ride the Lightning",
    "Painkiller",
    "Iron Fist",
  ];

  // 1. Creamos la etiqueta contenedora <ul>
  const ulAlbums = document.createElement('ul');

  // 2. Creamos un fragmento en memoria para agrupar los <li>
  const fragment = document.createDocumentFragment();

  // 3. Recorremos el array y creamos cada <li>
  albums.forEach((album) => {
    const li = document.createElement('li');
    li.textContent = album; // Usamos textContent por seguridad
    fragment.appendChild(li); // Agregamos al fragmento invisible
  });

  // 4. Insertamos todos los <li> dentro de la <ul>
  ulAlbums.appendChild(fragment);

  // 5. Añadimos la lista completa al <body>
  document.body.appendChild(ulAlbums);

});
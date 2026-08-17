
// -----------------------------------------------------------------------------
// 1.1 Basándote en el array siguiente, crea una lista ul > li dinámicamente
// -----------------------------------------------------------------------------
const countriesList = ['Japón', 'Nicaragua', 'Suiza', 'Australia', 'Venezuela'];

const ulCountries = document.createElement('ul');
const fragmentCountries = document.createDocumentFragment();

countriesList.forEach(country => {
  const li = document.createElement('li');
  li.textContent = country;
  fragmentCountries.appendChild(li);
});

ulCountries.appendChild(fragmentCountries);
document.body.appendChild(ulCountries);


// -----------------------------------------------------------------------------
// 1.2 Elimina el elemento que tenga la clase .fn-remove-me
// -----------------------------------------------------------------------------
const elementToRemove = document.querySelector('.fn-remove-me');
if (elementToRemove) {
  elementToRemove.remove();
}


// -----------------------------------------------------------------------------
// 1.3 Utiliza el array para crear dinámicamente una lista ul > li en el div
//     con el atributo data-function="printHere"
// -----------------------------------------------------------------------------
const cars = ['Mazda 6', 'Ford fiesta', 'Audi A4', 'Toyota corola'];

const containerPrintHere = document.querySelector('[data-function="printHere"]');

if (containerPrintHere) {
  const ulCars = document.createElement('ul');
  const fragmentCars = document.createDocumentFragment();

  cars.forEach(car => {
    const li = document.createElement('li');
    li.textContent = car;
    fragmentCars.appendChild(li);
  });

  ulCars.appendChild(fragmentCars);
  containerPrintHere.appendChild(ulCars);
}


// -----------------------------------------------------------------------------
// 1.4 Crea dinámicamente una serie de divs con h4 (título) e img (imagen)
// 1.6 Incluye un botón en cada div para eliminar ese mismo elemento
// -----------------------------------------------------------------------------
const countriesData = [
  { title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=1' },
  { title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=2' },
  { title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=3' },
  { title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=4' },
  { title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=5' }
];

// Contenedor principal para organizar la serie de divs
const cardsContainer = document.createElement('div');
cardsContainer.classList.add('cards-container');

countriesData.forEach(item => {
  const cardDiv = document.createElement('div');
  cardDiv.classList.add('country-card');

  const title = document.createElement('h4');
  title.textContent = item.title;

// =============================================================================
// EJERCICIO 3: Eventos, Creación de Componentes e Interacción
// =============================================================================

document.addEventListener('DOMContentLoaded', () => {
  const image = document.createElement('img');
  image.src = item.imgUrl;
  image.alt = item.title;
  image.loading = 'lazy';

  // --- Punto 1.6: Botón para eliminar ESTE div específico ---
  const deleteThisBtn = document.createElement('button');
  deleteThisBtn.textContent = 'Eliminar esta tarjeta';
  
  deleteThisBtn.addEventListener('click', () => {
    cardDiv.remove();
  });

  cardDiv.appendChild(title);
  cardDiv.appendChild(image);
  cardDiv.appendChild(deleteThisBtn);

  cardsContainer.appendChild(cardDiv);
});

  document.body.appendChild(cardsContainer);


// -----------------------------------------------------------------------------
// 1.5 Botón que elimina el ÚLTIMO elemento de la serie de divs
// -----------------------------------------------------------------------------
const deleteLastBtn = document.createElement('button');
deleteLastBtn.textContent = 'Eliminar el último div';

deleteLastBtn.addEventListener('click', () => {
  // Buscamos todas las tarjetas actuales dentro del contenedor
  const currentCards = cardsContainer.querySelectorAll('.country-card');
  
  if (currentCards.length > 0) {
    // Seleccionamos el último elemento de la NodeList y lo eliminamos
    const lastCard = currentCards[currentCards.length - 1];
    lastCard.remove();
  }
});

  // Insertamos el botón global antes de las tarjetas
  cardsContainer.before(deleteLastBtn);

});
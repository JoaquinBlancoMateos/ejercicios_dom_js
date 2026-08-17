// =============================================================================
// EJERCICIO 2: Creación, Modificación y Eliminación en el DOM
// =============================================================================

document.addEventListener('DOMContentLoaded', () => {

// 2.1 Inserta dinámicamente un div vacío en el body
const emptyDiv = document.createElement('div');
document.body.appendChild(emptyDiv);


// 2.2 Inserta dinámicamente un div que contenga una p
const divWithP = document.createElement('div');
const pInsideDiv = document.createElement('p');

pInsideDiv.textContent = 'Párrafo dentro del div';
divWithP.appendChild(pInsideDiv);
document.body.appendChild(divWithP);


// 2.3 Inserta dinámicamente un div que contenga 6 p utilizando un loop
// Uso de DocumentFragment para insertar las 6 <p> en un solo impacto al DOM (eficiencia)
const divWithSixP = document.createElement('div');
const fragmentSixP = document.createDocumentFragment();

for (let i = 1; i <= 6; i++) {
  const p = document.createElement('p');
  p.textContent = `Párrafo número ${i}`;
  fragmentSixP.appendChild(p);
}

divWithSixP.appendChild(fragmentSixP);
document.body.appendChild(divWithSixP);


// 2.4 Inserta dinámicamente una p con el texto 'Soy dinámico!'
const dynamicP = document.createElement('p');
dynamicP.textContent = 'Soy dinámico!';
document.body.appendChild(dynamicP);


// 2.5 Inserta en el h2 con la clase .fn-insert-here el texto 'Wubba Lubba dub dub'
const targetH2 = document.querySelector('h2.fn-insert-here');
if (targetH2) {
  targetH2.textContent = 'Wubba Lubba dub dub';
}


// 2.6 Crea una lista ul > li con los textos del array
const apps = ['Facebook', 'Netflix', 'Instagram', 'Snapchat', 'Twitter'];

const ulApps = document.createElement('ul');
const fragmentApps = document.createDocumentFragment();

apps.forEach(app => {
  const li = document.createElement('li');
  li.textContent = app;
  fragmentApps.appendChild(li);
});

ulApps.appendChild(fragmentApps);
document.body.appendChild(ulApps);


// 2.7 Elimina todos los nodos que tengan la clase .fn-remove-me
const elementsToRemove = document.querySelectorAll('.fn-remove-me');
elementsToRemove.forEach(element => element.remove());


// 2.8 Inserta una p con el texto 'Voy en medio!' entre los dos div.
// Seleccionamos los divs simples (sin clase)
const allDivs = document.querySelectorAll('div');

// Buscamos los divs que no tienen la clase .fn-insert-here
const simpleDivs = Array.from(allDivs).filter(div => !div.classList.contains('fn-insert-here'));

if (simpleDivs.length >= 2) {
  const middleP = document.createElement('p');
  middleP.textContent = 'Voy en medio!';
  
  // Usamos el método moderno .before() en el segundo div para insertarlo antes de este
  simpleDivs[1].before(middleP);
}


// 2.9 Inserta p con el texto 'Voy dentro!', dentro de todos los div con la clase .fn-insert-here
const insertHereDivs = document.querySelectorAll('div.fn-insert-here');

insertHereDivs.forEach(div => {
  const insideP = document.createElement('p');
  insideP.textContent = 'Voy dentro!';
  div.appendChild(insideP);
});

});
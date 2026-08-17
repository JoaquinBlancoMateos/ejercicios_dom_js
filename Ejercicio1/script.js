// =============================================================================
// EJERCICIO 1: Selecciones del DOM
// =============================================================================

document.addEventListener('DOMContentLoaded', () => {
	// 1.1 Usa querySelector para mostrar por consola el botón con la clase .showme
	const showmeBtn = document.querySelector('.showme');
	console.log('1.1 Botón .showme:', showmeBtn);

	// 1.2 Usa querySelector para mostrar por consola el h1 con el id #pillado
	const mainHeader = document.querySelector('#pillado');
	console.log('1.2 H1 #pillado:', mainHeader);

	// 1.3 Usa querySelector para mostrar por consola todos los p
	const allParagraphs = document.querySelectorAll('p');
	console.log('1.3 Todos los párrafos:', allParagraphs);

	// 1.4 Usa querySelector para mostrar por consola todos los elementos con la clase .pokemon
	const pokemonElements = document.querySelectorAll('.pokemon');
	console.log('1.4 Elementos .pokemon:', pokemonElements);

	// 1.5 Usa querySelector para mostrar por consola todos los elementos con el atributo data-function="testMe"
	const testMeElements = document.querySelectorAll('[data-function="testMe"]');
	console.log('1.5 Elementos con data-function="testMe":', testMeElements);

	// 1.6 Usa querySelector para mostrar por consola el 3º personaje con el atributo data-function="testMe"
	if (testMeElements.length >= 3) {
		console.log('1.6 3º personaje data-function="testMe":', testMeElements[2]);
	} else {
		console.warn('1.6 No hay 3 elementos con data-function="testMe" (encontrados:', testMeElements.length, ')');
	}
});
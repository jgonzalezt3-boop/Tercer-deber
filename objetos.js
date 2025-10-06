debugger

    const biblioteca = {
        libros: [
            { titulo: "El Quijote", autor: "Miguel de Cervantes", año: 1605 },
            { titulo: "Cien Años de Soledad", autor: "Gabriel García Márquez", año: 1967 },
            { titulo: "1984", autor: "George Orwell", año: 1949 },
            { titulo: " Donde los árboles cantan", autor: "Laura Gallego", año: 2011 },
            { titulo: " La Sombra del Viento", autor: "Carlos Ruiz Zafón", año: 2001 }
        ]
    };      
    console.log(biblioteca.libros);

function buscarLibro(titulo) {
    titulo = prompt("Ingrese el título del libro que desea buscar:");
    for (let i = 0; i < biblioteca.libros.length; i++) {
        libro = biblioteca.libros[i];
        if (libro.titulo === titulo) {
            return libro;
        }   
    }  
    return null;
}
//buscarLibro();

function contarLibros(libro) {
    let contador = 0;
    for (let i = 0; i < biblioteca.libros.length; i++) {
        libro = biblioteca.libros[i];
        if (libro.año > 2000) {
            contador++;
        }
    }
    //console.log("Libros publicados después del año 2000:", contador);
    return contador;
}
//contarLibros();

function concatenarTitulos(libro) {
    let titulos = [];
    for (let i = 0; i < biblioteca.libros.length; i++) {
        libro = biblioteca.libros[i];
        titulos.push(libro.titulo) //+ ", ";
    }
    return titulos
}
//concatenarTitulos();
function actualizarAnoLibro() {
    const titulo = prompt("Ingrese el título del libro que desea actualizar:");
    const nuevoAno = parseInt(prompt("Ingrese el nuevo año de publicación:"), 10);
    for (let i = 0; i < biblioteca.libros.length; i++) {
        if (biblioteca.libros[i].titulo === titulo) {
            biblioteca.libros[i].año = nuevoAno;
        }
    }
    return biblioteca.libros;
}
//actualizarAnoLibro();

/*---------------------------------------/----/----/----/----/----/----/BLOQUE 2 PILA DE OBJETOS/----/----/----/----/----/----/------------------------------------------------*/
    let pila = {libro:[]};

function insertarObjeto(titulo, autor, año) {

    let n = parseInt(prompt("¿Cuántos libros desea agregar a la pila?"));
for (let i = 1; i <= n; i++) {
    titulo = prompt("Ingrese el título del libro " + i + ":");
    pila.libro.push({titulo}),
    autor = prompt("Ingrese el autor del libro " + i + ":");
    pila.libro.push({autor}),
    año = parseInt(prompt("Ingrese el año de publicación del libro " + i + ":"), 10);
    pila.libro.push({año});
    }
    console.log(pila.libro);
    return pila.libro[{titulo, autor, año}];
    
}
//insertarObjeto();

/*function eliminarUltimoObjeto() {
    const libroEliminado = pila.libro.pop();
    return libroEliminado;
}*/
function eliminarUltimoObjeto() {
    const libroEliminado = pila.libro.pop();
    return libroEliminado;
}
//eliminarUltimoObjeto();
function verCima(){
    const libroCima = biblioteca.libros.peek()
    console.log(`libro de la cima, titulo: ${libroCima.titulo}, autor: ${libroCima.autor}, año: ${libroCima.año}`);
    return libroCima;
}
//verCima();

function verificarPilaVacia() {
    if (pila.libro.length === 0) {
        console.log("La pila está vacía.");
        return true;
    } else {
        console.log("La pila no está vacía.");
        return false;
    }
}
//verificarPilaVacia();
function vaciarPila(pilaVacia) {
   for (let i = biblioteca.libros.length; i > 0; i--) {
        pilaVacia = biblioteca.libros.pop();
    }
    return pilaVacia;
}
//vaciarPila();
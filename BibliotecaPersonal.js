const librosNuevos = [
    { titulo: 'Eloquent JavaScript', autor: 'Marijn Haverbeke', leido: true },
    { titulo: 'You Do not kwon JS: Async & Performance', autor: 'Kyle Simpson', leido: false },
    { titulo: 'Aprendiendo JavaScript: desde cero hasta ECMAScript 6', autor: 'Carlos Azaustre', leido: false },
    { titulo: 'JavaScript The Good Parts', autor: 'Douglas Crockford', leido: true },
    { titulo: 'JavaScript Design Patterns', autor: 'Addy Osmani', leido: true },
]

const biblioteca = {
    libros: [],
    agregarLibro: function (librosLista) {
        for (let i = 0; i < librosLista.length; i++) {
            let tituloEspecifico = librosLista[i].titulo
            let autorEspecifico = librosLista[i].autor
            let estado = librosLista[i].leido

            this.libros.push({ titulo: tituloEspecifico, autor: autorEspecifico, leido: estado })
        }
        return this.libros
    },
    listarLibrosPendientes: function (librosLista) {
        let pendientes = []
        for (let i = 0; i < librosLista.length; i++) {
            let titulos = librosLista[i].titulo
            if (!librosLista[i].leido) {
                pendientes.push(titulos);
            }
        }
        return pendientes;
    },
    estadisticas: function (librosLista) {
        let cantidadLibros = librosLista.length
        let libroLeido = 0;
        let libroNoLeido = 0;
        for (let i = 0; i < cantidadLibros; i++) {
            if (librosLista[i].leido) {
                libroLeido++
            }
            else {
                libroNoLeido++
            }

        }
        return {
            leidos: (libroLeido*100)/cantidadLibros+`%`,
            noLeidos: (libroNoLeido*100)/cantidadLibros+`%`
        }
    }
};

const primero = biblioteca.agregarLibro(librosNuevos);
const pendientes = biblioteca.listarLibrosPendientes(primero);
const resultados = biblioteca.estadisticas(primero);
console.log(primero);
console.log(`Libros Pendientes\n`, pendientes);
console.log(`Estadisticas\n`, resultados)

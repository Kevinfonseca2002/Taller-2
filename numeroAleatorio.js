function adivinar() {
    const numeroAleatorio = Math.floor(Math.random() * 10) + 1;

    let i = 0;
    let intentos = 5;

    while (i < intentos) {
        let numeroSeleccionado = Number(prompt(`Ingrese un número entre 1 a 10`));

        if (numeroSeleccionado == numeroAleatorio) {
            alert(`¡Haz adivinado!`);
            i = 5;
        } else if (numeroSeleccionado < numeroAleatorio) {
            alert(`Intenta un numero más alto que ${numeroSeleccionado}`);
        } else if (numeroSeleccionado > numeroAleatorio) {

            alert(`Ingresa un numero menor que ${numeroSeleccionado}`);
        }
        i++
    }
}

adivinar();


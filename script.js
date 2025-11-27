document.addEventListener('DOMContentLoaded', () => {
    let tarjetaArrastrada = null;
    const tablero = document.getElementById('tablero');

    tablero.addEventListener('click', (e) => {
        const target = e.target;

        if (target.classList.contains('btn-mostrar-form')) {
            target.hidden = true;
            target.nextElementSibling.hidden = false;
            target.nextElementSibling.querySelector('textarea').focus();
        }

        if (target.classList.contains('btn-cerrar')) {
            const form = target.closest('.formulario');
            form.hidden = true;
            form.previousElementSibling.hidden = false;
            form.querySelector('textarea').value = '';
        }

        if (target.classList.contains('btn-agregar')) {
            const form = target.closest('.formulario');
            const texto = form.querySelector('textarea').value;
            
            if (texto.trim()) {
                const nuevaTarjeta = crearTarjeta(texto);
                const columna = form.closest('.columna');
                columna.querySelector('.lista-tareas').appendChild(nuevaTarjeta);
                form.querySelector('.btn-cerrar').click();
            }
        }

        if (target.classList.contains('borrar')) {
            target.closest('.tarjeta').remove();
        }
    });

    function crearTarjeta(texto) {
        const div = document.createElement('div');
        div.className = 'tarjeta';
        div.draggable = true;
        div.innerHTML = `<p>${texto}</p><button class="borrar">X</button>`;
        agregarEventosDrag(div);
        return div;
    }

    function agregarEventosDrag(el) {
        el.addEventListener('dragstart', () => {
            tarjetaArrastrada = el;
            el.classList.add('arrastrando');
        });
        el.addEventListener('dragend', () => {
            tarjetaArrastrada = null;
            el.classList.remove('arrastrando');
        });
    }

    const listas = document.querySelectorAll('.lista-tareas');
    listas.forEach(lista => {
        lista.addEventListener('dragover', (e) => {
            e.preventDefault();
            const elDebajo = obtenerElementoDebajo(lista, e.clientY);
            if (elDebajo) {
                lista.insertBefore(tarjetaArrastrada, elDebajo);
            } else {
                lista.appendChild(tarjetaArrastrada);
            }
        });
    });

    function obtenerElementoDebajo(contenedor, y) {
        const posibles = [...contenedor.querySelectorAll('.tarjeta:not(.arrastrando)')];
        
        let masCercano = null;
        let offsetMasCercano = Number.NEGATIVE_INFINITY;

        posibles.forEach(tarea => {
            const box = tarea.getBoundingClientRect();
            const offset = y - box.top - box.height / 2;
            
            if (offset < 0 && offset > offsetMasCercano) {
                offsetMasCercano = offset;
                masCercano = tarea;
            }
        });
        return masCercano;
    }
});
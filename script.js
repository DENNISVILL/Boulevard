document.addEventListener('DOMContentLoaded', () => {
    // FASE 1 ELEMENTOS
    const cocheContenedor = document.getElementById('coche-contenedor');
    const fraseInicio = document.getElementById('frase-inicio');
    const textoConducir = document.getElementById('texto-conducir');
    const escenarioViaje = document.getElementById('escenario-viaje');
    const escenarioBoulevard = document.getElementById('escenario-boulevard');

    // FASE 2 ELEMENTOS
    const bgBoulevard = document.getElementById('bg-boulevard');
    const imgPersonajes = document.getElementById('img-personajes');
    const cajaPregunta = document.getElementById('caja-pregunta');
    const modalConfirmacion = document.getElementById('modal-confirmacion');
    
    // BOTONES
    const btnSi = document.getElementById('btn-si');
    const btnNo = document.getElementById('btn-no');

    let animacionIniciada = false;

    // ORQUESTADOR DE LA ANIMACIÓN
    cocheContenedor.addEventListener('click', () => {
        if (animacionIniciada) return;
        animacionIniciada = true;

        // 1. Desaparecer textos iniciales
        textoConducir.style.opacity = '0';
        fraseInicio.style.opacity = '0';
        cocheContenedor.classList.remove('coche-pulso');

        // 2. El coche arranca — pasa de largo hacia la derecha y desaparece
        setTimeout(() => {
            cocheContenedor.classList.add('carro-manejando');
        }, 400);

        // 3. Transición de Escenarios: fade out viaje, fade in Boulevard
        setTimeout(() => {
            escenarioViaje.style.opacity = '0';
            escenarioViaje.style.transition = 'opacity 0.4s';
            setTimeout(() => {
                escenarioViaje.style.display = 'none';
                escenarioBoulevard.classList.add('activa');
                bgBoulevard.classList.add('visible');
            }, 400);
        }, 2200);

        // 4. Mostrar Personajes suavemente
        setTimeout(() => {
            imgPersonajes.classList.remove('oculto');
            imgPersonajes.classList.add('visible');
        }, 3200);

        // 5. Hacer la pregunta
        setTimeout(() => {
            cajaPregunta.classList.remove('oculto');
            cajaPregunta.classList.add('visible');
        }, 5500);
    });

    // LÓGICA BOTÓN "NO" EVASIVO
    const esquivar = () => {
        const viewport = document.getElementById('mobile-viewport');
        
        if(!btnNo.classList.contains('btn-no-evasivo')) {
            btnNo.classList.add('btn-no-evasivo');
            // Mover el botón al nivel de viewport para que las coordenadas (top, left) calcen perfecto y no desaparezca
            viewport.appendChild(btnNo);
        }

        // Limites reales del contenedor
        const vw = viewport.clientWidth;
        const vh = viewport.clientHeight;

        const maxX = Math.max(10, vw - btnNo.clientWidth - 40);
        const maxY = Math.max(10, vh - btnNo.clientHeight - 40);

        const randomX = Math.floor(Math.random() * maxX);
        const randomY = Math.floor(Math.random() * maxY);

        btnNo.style.left = `${randomX + 20}px`;
        btnNo.style.top = `${randomY + 20}px`;
    };

    btnNo.addEventListener('mouseover', esquivar);
    btnNo.addEventListener('touchstart', esquivar);
    btnNo.addEventListener('click', esquivar);

    // LÓGICA BOTÓN "SI"
    btnSi.addEventListener('click', () => {
        cajaPregunta.style.opacity = '0';
        btnNo.style.opacity = '0'; // Ocultar el botón 'No' porque ahora es hijo del viewport
        setTimeout(() => {
            cajaPregunta.style.display = 'none';
            btnNo.style.display = 'none';
            modalConfirmacion.classList.remove('oculto');
            modalConfirmacion.classList.add('visible');
        }, 500);
    });

});

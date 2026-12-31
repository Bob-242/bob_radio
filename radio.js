    const player = document.getElementById('miReproductor');
    const srcHls = document.getElementById('srcHls');
    const estado = document.getElementById('estado');

    // Diagnóstico útil en iOS
    player.addEventListener('canplay', () => console.log('canplay -> listo'));
    player.addEventListener('error', () => {
      console.error('Error de reproducción:', player.error);
     });

async function reproducir(url, nombre) {
  try {
    
    player.pause();
    player.removeAttribute('src'); // Limpia cualquier stream anterior en Safari
    player.src = url;              // Asigna directo al <audio>, sin type fijo
    player.load();                 // Prepara el nuevo stream en Apple
    await player.play();           // Arranca con el toque del usuario
    
    nombreEmisora.textContent = nombre;
    ecualizador.classList.add('reproduciendo');
    actualizarEstado(true);
  } catch (err) {
    console.log('Error al reproducir:', err);
   
  }
}


function cambiarVolumen(valor) {
  player.volume = valor;
}

    function togglePlay() {
      
      if (player.paused) {
        player.play();
        actualizarEstado(true);
      } else {
        player.pause();
        actualizarEstado(false);
        srcHls.src = '';
        if (typeof player.load === 'function') player.load();
      }
    }



    function actualizarEstado(sonando) {
      if (sonando) {
        btnPlay.textContent = '■';
        ecualizador.classList.add('reproduciendo');
      } else {
        btnPlay.textContent = '▶';
        ecualizador.classList.remove('reproduciendo');
      }
    }

    // Botón Detener: corta el audio y libera el manifest
    document.getElementById('btnStop').addEventListener('click', () => {
      try {
        player.pause();
        srcHls.src = '';
        if (typeof player.load === 'function') player.load();
        estado.innerText = 'Reproducción detenida.';
      } catch(_) {}
    });

    // Botón Cerrar / Salir: intenta cerrar y aplica fallbacks
    document.getElementById('btnExit').addEventListener('click', () => {
      // siempre detenemos antes
      try {
        player.pause();
        srcHls.src = '';
        player.load?.();
      } catch(_) {}

      // 1) cierre (solo si la pestaña fue abierta por window.open)
      window.close();

      // 2) volver atrás si hay historial
      if (history.length > 1) {
        history.back();
        return;
      }

      // 3) salir a página mínima
      window.location.replace('about:blank');
    });
  

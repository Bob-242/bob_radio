    const player = document.getElementById('miReproductor');
    const srcHls = document.getElementById('srcHls');
    const estado = document.getElementById('estado');
    let sonando = 2;
    // Diagnóstico útil en iOS
    //player.addEventListener('canplay', () => console.log('canplay -> listo'));
    //player.addEventListener('error', () => { console.error('Error de reproducción:', player.error); });

async function reproducir(url, nombre) {

    player.pause();
    player.removeAttribute('src'); // Limpia cualquier stream anterior en Safari
    player.src = url;              // Asigna directo al <audio>, sin type fijo
    player.load();                 // Prepara el nuevo stream en Apple
    await player.play();           // Arranca con el toque del usuario
    
    sonando = 1;
    nombreEmisora.textContent = nombre;
    btnPlay.textContent = '■';
    ecualizador.classList.add('reproduciendo');

}

function botonPlayer() {

  if (sonando == 1) {
    player.pause();
    btnPlay.textContent = '▶';
    ecualizador.classList.remove('reproduciendo');
    sonando = 0;

  }
  else if (sonando == 0) {
    player.load();
    player.play();
    btnPlay.textContent = '■';
    ecualizador.classList.add('reproduciendo');
    sonando=1;
  }
}


document.getElementById('btnExit').addEventListener('click', () => {
  try {
    player.pause();
    srcHls.src = '';
    player.load?.();
  } catch(_) {}

  window.close();
  if (history.length > 1) {
    history.back();
    return;
  }
window.location.replace('about:blank');
});

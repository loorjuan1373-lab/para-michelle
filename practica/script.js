document.addEventListener('DOMContentLoaded', () => {

    const btnEntrar   = document.getElementById('btnEntrar');
    const pantallaIni = document.getElementById('inicio');
    const contenido   = document.getElementById('contenido');

    const audio = document.getElementById('audio/');

    btnEntrar.addEventListener('click', () => {
        pantallaIni.style.display = 'none';
        contenido.style.display   = 'block';
    });

    const btnPlay  = document.getElementById('btnPlay');
    const btnPause = document.getElementById('btnPause');

    btnPlay.addEventListener('click', () => {
        audio.play(); 
    });

    btnPause.addEventListener('click', () => {
        audio.pause();
    });

});

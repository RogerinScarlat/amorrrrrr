let progress = document.getElementById("progress-bar");
let audio = document.getElementById("audio");
let ctrlIcon = document.getElementById("ctrlIcon");
let playPauseBtn = document.getElementById("play-pause");
let currentTimeEl = document.getElementById("current-time");
let durationEl = document.getElementById("duration");

// Quando a música carregar, define o tempo máximo da barra
audio.onloadedmetadata = function() {
    progress.max = audio.duration;
    progress.value = audio.currentTime;

    // Formatar a duração total (Ex: 3:45)
    let min = Math.floor(audio.duration / 60);
    let sec = Math.floor(audio.duration % 60);
    if(sec < 10) { sec = "0" + sec; }
    durationEl.innerHTML = `${min}:${sec}`;
}

// Função para Play e Pause
playPauseBtn.addEventListener("click", () => {
    if(audio.paused) {
        audio.play();
        ctrlIcon.classList.remove("fa-play");
        ctrlIcon.classList.add("fa-pause");
    } else {
        audio.pause();
        ctrlIcon.classList.remove("fa-pause");
        ctrlIcon.classList.add("fa-play");
    }
});

// Atualizar a barra e o tempo atual conforme a música toca
audio.addEventListener("timeupdate", () => {
    progress.value = audio.currentTime;

    let min = Math.floor(audio.currentTime / 60);
    let sec = Math.floor(audio.currentTime % 60);
    if(sec < 10) { sec = "0" + sec; }
    currentTimeEl.innerHTML = `${min}:${sec}`;
});

// Permitir arrastar a barra de progresso para mudar a música de lugar
progress.addEventListener("input", () => {
    audio.play();
    audio.currentTime = progress.value;
    ctrlIcon.classList.remove("fa-play");
    ctrlIcon.classList.add("fa-pause");
});

/* =========================================
   GERADOR DE CORAÇÕES CAINDO
   ========================================= */

function createFallingHeart() {
    // Cria um novo elemento (o coração)
    const heart = document.createElement("div");
    heart.classList.add("falling-heart");

    // Adiciona o ícone de coração do FontAwesome que já estamos usando no HTML
    heart.innerHTML = '<i class="fa-solid fa-heart"></i>';

    // Sorteia um tamanho entre 10px e 25px
    const size = Math.random() * 15 + 10;
    heart.style.fontSize = `${size}px`;

    // Sorteia a posição horizontal (da esquerda para a direita)
    heart.style.left = Math.random() * 100 + "vw";

    // Sorteia o tempo de queda (entre 4 e 8 segundos para ficar suave)
    const duration = Math.random() * 4 + 4;
    heart.style.animationDuration = `${duration}s`;

    // Sorteia a transparência para alguns parecerem mais longe e outros mais perto
    heart.style.opacity = Math.random() * 0.5 + 0.3;

    // Adiciona o coração na tela
    document.body.appendChild(heart);

    // Remove o coração do código depois que ele cai para não travar o celular/PC
    setTimeout(() => {
        heart.remove();
    }, duration * 1000);
}

// Cria um novo coração a cada 300 milissegundos
setInterval(createFallingHeart, 300);
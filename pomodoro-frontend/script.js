const API = "http://localhost:8080/pomodoro";

const circle = document.getElementById("progressCircle");
const radius = 90;
const circumference = 2 * Math.PI * radius;

circle.style.strokeDasharray = circumference;

let tempoTotal = 25 * 60;

if (Notification.permission !== "granted") {
    Notification.requestPermission();
}

function atualizarCirculo(tempoRestante) {
    const progresso = tempoRestante / tempoTotal;
    const offset = circumference * (1 - progresso);
    circle.style.strokeDashoffset = offset;
}

function mostrarNotificacao(titulo, mensagem) {
    if (Notification.permission === "granted") {
        new Notification(titulo, {
            body: mensagem,
            icon: "https://cdn-icons-png.flaticon.com/512/2921/2921222.png"
        });
    }
}

let ultimoTempo = null;

async function atualizarTempo() {
    const res = await fetch(API + "/tempo");
    const tempo = await res.json();

    const tempoEl = document.getElementById("tempo");
    tempoEl.innerText = formatar(tempo);

    atualizarCirculo(tempo);

    // detecta quando chegou a zero
    if (tempo === 0 && ultimoTempo !== 0) {
        mostrarNotificacao("Pomodoro", "Tempo acabou!");
    }

    ultimoTempo = tempo;
}

async function atualizarModo() {
    const res = await fetch(API + "/status");
    const modo = await res.text();

    document.getElementById("modo").innerText = modo;

    // muda tempo total dependendo do modo
    if (modo === "FOCO") {
        tempoTotal = modo === "FOCO" ? 
            document.getElementById("focoInput").value * 60 || 1500 :
            document.getElementById("pausaInput").value * 60 || 300;
        circle.style.stroke = "#00ff88";
    } else {
        tempoTotal = 5 * 60;
        circle.style.stroke = "#00aaff";
    }

    if (modo === "FOCO") {
    document.body.className = "foco";
    } else {
    document.body.className = "pausa";
    }
}

async function configurar() {
    const foco = document.getElementById("focoInput").value;
    const pausa = document.getElementById("pausaInput").value;

    await fetch(`${API}/configurar?foco=${foco}&pausa=${pausa}`, {
        method: "POST"
    });
}

function formatar(segundos) {
    const min = Math.floor(segundos / 60);
    const sec = segundos % 60;
    return `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
}

async function iniciar() {
    await fetch(API + "/iniciar", { method: "POST" });
}

async function pausar() {
    await fetch(API + "/pausar", { method: "POST" });
}

async function resetar() {
    await fetch(API + "/resetar", { method: "POST" });
}

setInterval(() => {
    atualizarTempo();
    atualizarModo();
}, 1000);
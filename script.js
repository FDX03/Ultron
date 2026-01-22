import { ejecutar as mate } from "./plugins/matematicas.js";

const chat = document.getElementById("chat");
const entrada = document.getElementById("entrada");
const personalidad = document.getElementById("personalidad");

let memoria = {
  conocimientos: {
    "inteligencia artificial": "Rama de la informática que simula inteligencia humana",
    "javascript": "Lenguaje de programación para la web"
  },
  modo: "normal"
};

function agregar(texto, clase) {
  const d = document.createElement("div");
  d.className = clase;
  d.textContent = texto;
  chat.appendChild(d);
  chat.scrollTop = chat.scrollHeight;
}

async function enviar() {
  const texto = entrada.value.toLowerCase();
  agregar("Tú: " + texto, "usuario");

  let respuesta =
    mate(texto) ||
    aprender(texto) ||
    memoria.conocimientos[texto] ||
    buscarBackend(texto) ||
    "No tengo información.";

  if (personalidad.value === "villano") {
    respuesta = "😈 " + respuesta.toUpperCase();
  }

  agregar("ULTRON: " + respuesta, "ultron");
  entrada.value = "";
}

function aprender(t) {
  if (t.includes(" es ")) {
    const [c,d] = t.split(" es ");
    memoria.conocimientos[c] = d;
    guardarMemoria();
    return `Aprendido: ${c}`;
  }
}

async function buscarBackend(t) {
  if (!t.startsWith("buscar ")) return;
  const q = t.replace("buscar ","");
  const r = await fetch(`http://localhost:3000/buscar?q=${q}`);
  const j = await r.json();
  return j.resumen;
}

async function guardarMemoria() {
  await fetch("http://localhost:3000/memoria", {
    method:"POST",
    headers:{ "Content-Type":"application/json" },
    body: JSON.stringify(memoria)
  });
}

entrada.addEventListener("keypress", e => {
  if (e.key === "Enter") enviar();
});

agregar("ULTRON en línea.", "ultron");

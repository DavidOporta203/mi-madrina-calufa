const characters = [
  {
    id: "juan", initials: "JR", name: "Juan Ramón", fullName: "Juan Ramón Artavia",
    role: "Ahijado y narrador", label: "Ahijado de ña Chon",
    goal: "De niño busca comida y curiosidades con Canelo. Al avanzar en la escuela, quiere estudiar medicina.",
    conflict: "La orfandad y la pobreza limitan sus opciones. La enfermedad de su madrina amenaza el hogar donde creció.",
    ties: "Ña Chon lo cría, Canelo lo acompaña y don Rafael orienta sus estudios.",
    change: "Pasa de las escapadas del muchacho al esfuerzo de un estudiante que empieza a imaginar una profesión. Ya adulto cuenta esa infancia.",
    pages: "6–9, 62–63 y 76–81",
  },
  {
    id: "chon", initials: "ÑC", name: "Ña Chon", fullName: "Doña Encarnación (ña Chon)",
    role: "Madrina de Juan Ramón", label: "Cría a Juan Ramón",
    goal: "Sostener su casa y conseguir que su ahijado estudie.",
    conflict: "La falta de dinero la lleva a aceptar encargos y pagos. Su reputación y su conciencia se resienten ante lo que dicen de ella.",
    ties: "Es la figura materna de Juan Ramón. Se apoya en doña Mercedes y Bernardo. Fidelina termina acusándola en público.",
    change: "De rezadora y curandera pobre pasa a tener clientela y ahorros. Su preocupación por el futuro del muchacho atraviesa todo ese cambio.",
    pages: "8–9, 29–36, 62–63 y 79–81",
  },
  {
    id: "mercedes", initials: "MM", name: "Doña Mercedes", fullName: "Doña Mercedes Molina",
    role: "Amiga y consejera", label: "Defiende a ña Chon",
    goal: "Ayudar a su amiga a sostener el hogar y a encaminar la educación del niño.",
    conflict: "Las murmuraciones hacen que ña Chon tema perjudicarla con su mala fama.",
    ties: "Aconseja y respalda a la madrina. Habla bien de ella ante don Rafael y ofrece apoyo a Juan Ramón.",
    change: "Su papel pasa del consejo privado a intervenir directamente en la red de apoyo del muchacho.",
    pages: "29–30, 35–36, 61 y 81",
  },
  {
    id: "rafael", initials: "RS", name: "Don Rafael", fullName: "Don Rafael Solano",
    role: "Director de la escuela", label: "Orienta a Juan Ramón",
    goal: "Que Juan Ramón aproveche su capacidad y continúe sus estudios.",
    conflict: "El muchacho entra con atraso escolar y requiere recursos y apoyo para seguir después de primaria.",
    ties: "Conoce a ña Chon por referencias de doña Mercedes. Se convierte en mentor de Juan Ramón.",
    change: "Empieza como director que lo recibe y alienta. Luego presta libros, promete gestionar una beca y acaba ofreciéndole hogar.",
    pages: "61–64 y 76–81",
  },
  {
    id: "bernardo", initials: "B", name: "Bernardo", fullName: "Bernardo",
    role: "Amigo de la familia", label: "Respalda a ña Chon",
    goal: "Corresponder al cariño de la familia y ver a Juan Ramón ejercer como médico de la gente pobre.",
    conflict: "Vive de pedir ayuda y tiene una discapacidad física. Escucha los rumores que dañan la reputación de su amiga.",
    ties: "Ña Chon reserva para él alimentos y dinero. Bernardo la defiende y celebra los avances de Juan Ramón.",
    change: "De recibir hospitalidad pasa a ser un apoyo moral explícito. Su esperanza de que el niño sea médico da un sentido comunitario a los estudios.",
    pages: "30 y 35–36, 62–63",
  },
  {
    id: "fidelina", initials: "FB", name: "Fidelina", fullName: "Fidelina Bravo",
    role: "Vecina de ña Chon", label: "Acusa a ña Chon",
    goal: "Proteger a su familia y sus animales. Tras la muerte de Crisanto, busca una explicación para lo ocurrido.",
    conflict: "Los problemas del hogar y la muerte de Crisanto agravan su enfrentamiento con ña Chon.",
    ties: "Es esposa de Crisanto y madre de Rosaura. Envenena a Canelo y acusa a su dueña.",
    change: "El resentimiento por las gallinas termina en una acusación pública de brujería. En ese mismo discurso admite el envenenamiento.",
    pages: "77–80",
  },
  {
    id: "canelo", initials: "C", name: "Canelo", fullName: "Canelo",
    role: "Perro de la casa", label: "Acompaña a Juan Ramón",
    goal: "Acompaña al niño en sus escapadas y comparte con él la fruta que consigue.",
    conflict: "Al comienzo pasa hambre con la familia. El conflicto con las gallinas de Fidelina acaba por alcanzarlo.",
    ties: "Juan Ramón lo cuenta entre los miembros de su familia y ña Chon expresa su cariño cuando lo pierde.",
    change: "Su muerte transforma un conflicto vecinal en una pérdida familiar y desencadena los reproches de Fidelina.",
    pages: "7–9 y 77–80",
  },
  {
    id: "crisanto", initials: "CS", name: "Crisanto", fullName: "Crisanto Soto",
    role: "Barbero y vecino", label: "Es amigo de Juan Ramón",
    goal: "Busca trabajo en Limón y desea tener suerte cuando se dispone a viajar.",
    conflict: "La violencia familiar, la bebida y su angustia frente a lo que ocurre con Rosaura complican sus relaciones.",
    ties: "Es esposo de Fidelina y padre de Rosaura. Trata con cariño a Juan Ramón y busca a ña Chon antes de ir a Limón.",
    change: "El vecino bromista al que Juan Ramón le lee muestra también su violencia en casa. Su muerte desencadena la acusación final.",
    pages: "60–61, 66–69 y 79–80",
  },
  {
    id: "rosaura", initials: "R", name: "Rosaura", fullName: "Rosaura",
    role: "Hija de Crisanto y Fidelina", label: "Convive con Juan Ramón",
    goal: "Busca salir del control de su casa. La música y las actividades de la iglesia le ofrecen otros espacios.",
    conflict: "Cuando los rumores sobre sus visitas llegan a Crisanto, su padre la golpea y le prohíbe salir.",
    ties: "Comparte juegos y conversaciones con Juan Ramón. El padre Carlos la atrae con regalos y la posibilidad de aprender armonio.",
    change: "Se distancia de los niños del barrio, participa más en las actividades de la iglesia y después queda expuesta al rumor y la violencia familiar.",
    pages: "59–60, 65–68 y 73–74",
  },
];

const relationships = [
  ["juan", "chon"],
  ["chon", "mercedes"],
  ["juan", "rafael"],
  ["chon", "bernardo"],
  ["chon", "fidelina"],
  ["juan", "canelo"],
  ["juan", "crisanto"],
  ["juan", "rosaura"],
];

const map = document.querySelector("#character-map");
const dialog = document.querySelector("#character-dialog");
const characterButtons = new Map();
const svgNamespace = "http://www.w3.org/2000/svg";
const connectors = document.createElementNS(svgNamespace, "svg");
connectors.classList.add("map-connectors");
connectors.setAttribute("aria-hidden", "true");
map.append(connectors);

function showCharacter(character) {
  const fields = {
    name: character.fullName,
    role: character.role,
    goal: character.goal,
    conflict: character.conflict,
    ties: character.ties,
    change: character.change,
  };

  for (const [field, value] of Object.entries(fields)) {
    document.querySelector("#character-" + field).textContent = value;
  }
  dialog.showModal();
}

for (const character of characters) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "character";
  button.setAttribute("aria-haspopup", "dialog");

  const initials = document.createElement("span");
  initials.className = "character-initials";
  initials.setAttribute("aria-hidden", "true");
  initials.textContent = character.initials;

  const name = document.createElement("strong");
  name.textContent = character.name;
  const relationship = document.createElement("small");
  relationship.textContent = character.label;
  button.append(initials, name, relationship);

  button.addEventListener("click", () => showCharacter(character));
  characterButtons.set(character.id, initials);
  map.append(button);
}

function drawConnections() {
  const bounds = connectors.getBoundingClientRect();
  connectors.replaceChildren();
  if (bounds.width === 0 || bounds.height === 0) return;

  for (const [from, to] of relationships) {
    const start = characterButtons.get(from).getBoundingClientRect();
    const end = characterButtons.get(to).getBoundingClientRect();
    const line = document.createElementNS(svgNamespace, "line");
    line.setAttribute("x1", start.left + start.width / 2 - bounds.left);
    line.setAttribute("y1", start.top + start.height / 2 - bounds.top);
    line.setAttribute("x2", end.left + end.width / 2 - bounds.left);
    line.setAttribute("y2", end.top + end.height / 2 - bounds.top);
    connectors.append(line);
  }
}

new ResizeObserver(drawConnections).observe(map);

function showConfiguredLink(selector, value) {
  if (!value.trim()) return false;

  const url = URL.canParse(value) ? new URL(value) : null;
  if (!url || url.protocol !== "https:") return false;

  const link = document.querySelector(selector);
  link.href = url.href;
  link.hidden = false;
  return true;
}

document.querySelector("#researcher-name").textContent = siteConfig.researcher.trim();
document.querySelector("#defense-pending").hidden = showConfiguredLink("#defense-link", siteConfig.defenseUrl);
showConfiguredLink("#gallery-link", siteConfig.galleryUrl);

const answer = document.querySelector("#challenge-answer");
const copyButton = document.querySelector("#copy-answer");
const status = document.querySelector("#challenge-status");

function updateCopyButton() {
  copyButton.disabled = !answer.value.trim();
  status.textContent = "";
}

answer.addEventListener("input", updateCopyButton);
window.addEventListener("pageshow", updateCopyButton);

copyButton.addEventListener("click", async () => {
  const response = answer.value.trim();
  if (!response) return;

  try {
    await navigator.clipboard.writeText(response);
    status.textContent = "Respuesta copiada. Puedes pegarla en la galería del curso.";
  } catch {
    answer.focus();
    answer.select();
    status.textContent = "Texto seleccionado. Usa Ctrl+C, Cmd+C o la opción Copiar de tu teléfono.";
  }
});

function initializeStoryCarousel() {
  const carousel = document.querySelector("#story-carousel");
  const scenes = [...carousel.querySelectorAll(".story-scene")];
  const controls = carousel.querySelector(".scene-controls");
  const picker = controls.querySelector(".scene-picker");
  const choices = [...picker.querySelectorAll("button")];
  const count = controls.querySelector(".scene-count");
  const announcement = controls.querySelector("[role='status']");
  let active = 0;

  function showScene(index, announce = true) {
    active = (index + scenes.length) % scenes.length;

    scenes.forEach((scene, position) => {
      const selected = position === active;
      scene.hidden = !selected;
      choices[position].setAttribute("aria-pressed", String(selected));
    });

    count.textContent = (active + 1) + " / " + scenes.length;

    if (announce) {
      const title = scenes[active].querySelector("h3").textContent;
      announcement.textContent = "Escena " + (active + 1) + " de " + scenes.length + ". " + title;
    }
  }

  choices.forEach((button, index) => {
    button.addEventListener("click", () => showScene(index));
  });
  controls.querySelector(".scene-prev").addEventListener("click", () => showScene(active - 1));
  controls.querySelector(".scene-next").addEventListener("click", () => showScene(active + 1));

  picker.addEventListener("keydown", (event) => {
    const direction = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!direction || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    showScene(choices.indexOf(event.target) + direction);
    choices[active].focus();
  });

  showScene(0, false);
  carousel.classList.add("is-interactive");
  controls.hidden = false;
}

initializeStoryCarousel();

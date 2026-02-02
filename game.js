const startButton = document.querySelector("#start-game");
const playerNameInput = document.querySelector("#player-name");
const sceneTitle = document.querySelector("#scene-title");
const chapterIndicator = document.querySelector("#chapter-indicator");
const storyText = document.querySelector("#story-text");
const actionButtons = document.querySelector("#action-buttons");
const statHp = document.querySelector("#stat-hp");
const statMana = document.querySelector("#stat-mana");
const statGold = document.querySelector("#stat-gold");
const statLevel = document.querySelector("#stat-level");
const inventoryList = document.querySelector("#inventory-list");
const eventLog = document.querySelector("#event-log");

const basePlayer = {
  name: "",
  hp: 32,
  maxHp: 32,
  mana: 18,
  maxMana: 18,
  gold: 12,
  level: 1,
  inventory: ["Mapa amassado", "Cantíl", "Adaga simples"],
};

let player = { ...basePlayer };
let chapter = 1;
let currentScene = "intro";

const scenes = {
  intro: {
    title: "Portões da Bruma",
    text:
      "A neblina cobre o vale e o som do sino ecoa pelo vilarejo. Você sente que algo antigo desperta entre as montanhas.",
    actions: [
      { label: "Ir ao vilarejo", next: "vilarejo" },
      { label: "Seguir a trilha da floresta", next: "floresta" },
    ],
  },
  vilarejo: {
    title: "Vilarejo de Bruma",
    text:
      "Os moradores falam de sombras nas ruínas próximas. A taverna está cheia, e o ferreiro trabalha sem descanso.",
    actions: [
      { label: "Conversar na taverna", next: "taverna" },
      { label: "Treinar no pátio", effect: trainAtCourtyard },
      { label: "Explorar as ruínas", next: "ruinas" },
    ],
  },
  floresta: {
    title: "Floresta da Névoa",
    text:
      "O cheiro de pinho se mistura com magia antiga. Você ouve passos leves entre as árvores.",
    actions: [
      { label: "Investigar o som", effect: forestEncounter },
      { label: "Coletar ervas", effect: gatherHerbs },
      { label: "Voltar ao vilarejo", next: "vilarejo" },
    ],
  },
  taverna: {
    title: "Taverna do Lobo Cinzento",
    text:
      "Histórias e canecas se chocam. Uma barda oferece informações em troca de ajuda.",
    actions: [
      { label: "Ouvir o segredo", effect: hearRumor },
      { label: "Descansar", effect: restAtTavern },
      { label: "Voltar ao vilarejo", next: "vilarejo" },
    ],
  },
  ruinas: {
    title: "Ruínas de Kor",
    text:
      "Pedras antigas cobertas por musgo. Um brilho azul pulsa do interior do santuário quebrado.",
    actions: [
      { label: "Entrar com cautela", effect: ruinEncounter },
      { label: "Estudar os símbolos", effect: studyRunes },
      { label: "Retornar ao vilarejo", next: "vilarejo" },
    ],
  },
};

function updateStats() {
  statHp.textContent = `${player.hp}/${player.maxHp}`;
  statMana.textContent = `${player.mana}/${player.maxMana}`;
  statGold.textContent = player.gold;
  statLevel.textContent = player.level;
}

function updateInventory() {
  inventoryList.innerHTML = "";
  player.inventory.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    inventoryList.appendChild(li);
  });
}

function addLog(message) {
  const li = document.createElement("li");
  li.textContent = message;
  eventLog.prepend(li);
  while (eventLog.children.length > 6) {
    eventLog.removeChild(eventLog.lastChild);
  }
}

function setScene(sceneKey) {
  currentScene = sceneKey;
  const scene = scenes[sceneKey];
  sceneTitle.textContent = scene.title;
  storyText.textContent = scene.text;
  chapterIndicator.textContent = `Capítulo ${chapter}`;
  renderActions(scene.actions);
}

function renderActions(actions) {
  actionButtons.innerHTML = "";
  actions.forEach((action) => {
    const button = document.createElement("button");
    button.className = "action-button";
    button.textContent = action.label;
    button.addEventListener("click", () => handleAction(action));
    actionButtons.appendChild(button);
  });
}

function handleAction(action) {
  if (action.next) {
    setScene(action.next);
    addLog(`Você segue para: ${scenes[action.next].title}.`);
  }
  if (action.effect) {
    action.effect();
  }
  updateStats();
  updateInventory();
}

function trainAtCourtyard() {
  player.level += 1;
  player.maxHp += 4;
  player.hp = player.maxHp;
  addLog("Treino intenso! Você sobe de nível e recupera a vida.");
}

function forestEncounter() {
  const roll = Math.random();
  if (roll < 0.5) {
    const damage = 4 + Math.floor(Math.random() * 4);
    player.hp = Math.max(player.hp - damage, 1);
    player.gold += 6;
    addLog(`Você enfrenta um lobo sombrio e perde ${damage} de vida, mas encontra 6 ouro.`);
  } else {
    player.mana = Math.min(player.mana + 4, player.maxMana);
    player.inventory.push("Essência de neblina");
    addLog("Você encontra uma clareira mágica e recupera mana. Ganhou Essência de neblina.");
  }
}

function gatherHerbs() {
  player.inventory.push("Ervas de cura");
  addLog("Você coleta Ervas de cura úteis para o próximo desafio.");
}

function hearRumor() {
  chapter += 1;
  player.gold = Math.max(player.gold - 4, 0);
  addLog("A barda revela a passagem secreta nas ruínas. Capítulo avançado!");
  storyText.textContent =
    "A informação muda tudo: há uma passagem secreta sob o altar quebrado. Você sente o peso do destino.";
  chapterIndicator.textContent = `Capítulo ${chapter}`;
}

function restAtTavern() {
  player.hp = player.maxHp;
  player.mana = player.maxMana;
  player.gold = Math.max(player.gold - 2, 0);
  addLog("Descanso completo. Vida e mana recuperadas.");
}

function ruinEncounter() {
  const roll = Math.random();
  if (roll < 0.4) {
    const damage = 6 + Math.floor(Math.random() * 4);
    player.hp = Math.max(player.hp - damage, 1);
    player.inventory.push("Fragmento rúnico");
    addLog(`Uma sentinela desperta! Você perde ${damage} de vida e encontra um Fragmento rúnico.`);
  } else {
    player.gold += 12;
    player.mana = Math.max(player.mana - 3, 0);
    addLog("Você evita armadilhas e encontra 12 ouro escondidos." );
  }
}

function studyRunes() {
  player.mana = Math.min(player.mana + 3, player.maxMana);
  player.level += 1;
  addLog("Você decifra runas antigas e sente sua magia crescer. +1 nível!");
}

function startGame() {
  const name = playerNameInput.value.trim() || "Viajante";
  player = { ...basePlayer, name };
  chapter = 1;
  setScene("intro");
  updateStats();
  updateInventory();
  eventLog.innerHTML = "";
  addLog(`A jornada de ${player.name} começou.`);
}

startButton.addEventListener("click", startGame);
playerNameInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    startGame();
  }
});

updateStats();
updateInventory();

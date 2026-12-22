const quotes = {
  kaien: "« Je pensais le protéger du monde. Je n'avais pas compris qu'il me protégeait de moi-même. »",
  haru: "« Kaien parle peu de ce qu'il ressent. Alors j'ai appris à écouter tout ce qu'il ne dit pas. »",
};

const chapters = {
  pluie: {
    eyebrow: "Chapitre I · Pluie · 00:47",
    title: "Le parapluie oublié",
    text: "La pluie effaçait les contours de la ville. Haru attendait sous un auvent trop étroit quand une main lui tendit un parapluie noir. Kaien ne demanda pas son nom. Il dit seulement : « Tu trembles. Prends-le. » Le lendemain, Haru revint au même endroit. Pas seulement pour rendre le parapluie.",
    signature: "Le hasard frappe rarement deux fois au même endroit",
  },
  toit: {
    eyebrow: "Chapitre II · Vent · 19:12",
    title: "Au bord du ciel",
    text: "Sur le toit, la ville semblait enfin silencieuse. Haru s'assit près de Kaien, sans envahir l'espace qu'il gardait entre eux. Leurs épaules se frôlèrent pourtant. Kaien ne bougea pas. Pour lui, c'était déjà une confession.",
    signature: "Six centimètres, et aucun endroit où se cacher",
  },
  aube: {
    eyebrow: "Chapitre III · Silence · 05:03",
    title: "Avant que le jour se lève",
    text: "L'aube posa une lumière pâle sur le visage de Haru. Kaien chercha une phrase assez solide pour retenir cet instant. Il ne trouva que trois mots, fragiles et sincères : « Reste avec moi. » Haru glissa sa main dans la sienne. La réponse était là.",
    signature: "Certaines promesses n'ont pas besoin de voix",
  },
  "derniere-rame": {
    eyebrow: "Chapitre IV · Tokyo · 23:58",
    title: "La dernière rame",
    text: "Les portes du métro allaient se refermer lorsque Haru aperçut Kaien sur le quai opposé. Ils avaient passé la journée à s'éviter après une dispute idiote. Kaien leva la main, hésita, puis désigna la rame qui attendait encore. Haru courut. Quand les portes se fermèrent derrière eux, aucun des deux ne parla. Leurs épaules se touchèrent, et cette fois, aucun ne s'écarta.",
    signature: "Parfois, revenir est déjà une déclaration",
  },
  etoiles: {
    eyebrow: "Chapitre V · Nuit · 21:36",
    title: "La promesse sous les étoiles",
    text: "Sur le toit, la ville brillait comme une mer lointaine. Haru demanda à Kaien s'il avait peur de perdre les gens auxquels il tenait. Kaien répondit par un silence, puis retira sa veste pour la poser sur les épaules de Haru. « Je ne sais pas toujours comment te le montrer », murmura-t-il. Haru entrelaça leurs doigts. « Alors reste. On apprendra ensemble. »",
    signature: "Les promesses les plus fortes se font à voix basse",
  },
  matin: {
    eyebrow: "Chapitre VI · Aube · 06:14",
    title: "Le matin où tu es resté",
    text: "La lumière du matin traversait les rideaux. Haru se réveilla le premier et découvrit Kaien endormi dans le fauteuil, toujours là malgré la nuit difficile. Il posa doucement une couverture sur lui. Kaien ouvrit les yeux et attrapa sa main, encore à moitié endormi. « Tu peux rester », souffla Haru. Pour une fois, Kaien n'eut pas besoin de prétendre qu'il avait une autre destination.",
    signature: "Le foyer peut être une personne",
  },
  "jusqua-laube": {
    eyebrow: "Chapitre VII · Promesse · 05:41",
    title: "Reste jusqu'à l'aube",
    text: "La librairie avait rouvert. Sous le même auvent, Kaien tenait le parapluie noir, fermé cette fois : il ne pleuvait pas. « Alors pourquoi tu l'as pris ? » demanda Haru. Kaien détourna les yeux vers le ciel encore sombre. « Pour avoir une raison de venir. » Haru sourit. « Tu n'en as plus besoin. » Kaien resta silencieux un long moment, puis murmura : « Reste jusqu'à l'aube. » Ce n'était pas un ordre. Haru s'assit sur la marche et lui fit une place.",
    signature: "Cette fois, personne n'a besoin d'un prétexte",
  },
  "premiere-neige": {
    eyebrow: "Chapitre VIII · Neige · 07:20",
    title: "Le premier hiver",
    text: "Il avait neigé pendant la nuit. Haru ouvrit les rideaux et resta immobile devant la ville toute blanche. Kaien, lui, n'avait jamais possédé d'écharpe : il disait que le froid ne l'atteignait pas. Haru lui enroula la sienne autour du cou sans demander la permission. Kaien ne protesta pas. Il la porta jusqu'au métro, puis jusqu'au soir, et la rendit seulement en haussant les épaules : « Garde-la. Elle sent comme chez nous. »",
    signature: "Certains mots ne se disent qu'en passant",
  },
  "pere": {
    eyebrow: "Chapitre IX · Silence · 15:30",
    title: "La porte entrouverte",
    text: "Kaien reconnut la silhouette sur le palier avant même de voir son visage. Son père, qu'il n'avait pas revu depuis des années, tenait un sac à la main et cherchait quoi dire. Kaien sentit l'ancien réflexe monter : partir le premier. Une main se glissa dans la sienne. Haru ne dit rien. Il resta simplement à son côté, et Kaien comprit qu'il n'avait plus à fuir pour ne pas être quitté. « Entre, dit-il enfin. On va parler. »",
    signature: "Rester, c'est aussi faire face",
  },
  "feux": {
    eyebrow: "Chapitre X · Festival · 20:45",
    title: "Les feux de l'été",
    text: "Le quartier entier s'était rassemblé au bord de la rivière. Dans la foule, Haru perdit Kaien de vue, puis sentit sa main le retrouver. Le premier feu d'artifice éclata, doré, puis un autre, bleu pâle. Kaien se pencha vers son oreille. Sous le fracas, il murmura les mots qu'il avait gardés si longtemps. Haru fit semblant de ne rien entendre, souriant, les yeux brillants. Puis il serra sa main un peu plus fort. « J'ai entendu », dit-il.",
    signature: "Il n'a jamais été question de silence, seulement de temps",
  },
};

const quoteButtons = document.querySelectorAll("[data-pov]");
const quote = document.querySelector("#pov-quote");

quoteButtons.forEach((button) => {
  button.addEventListener("click", () => {
    quoteButtons.forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-selected", "false");
    });
    button.classList.add("active");
    button.setAttribute("aria-selected", "true");
    quote.animate([{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 450, easing: "ease" });
    quote.textContent = quotes[button.dataset.pov];
  });
});

/* Sur téléphone, le décompte commence à 9 pas. */
const isPhone = window.matchMedia("(max-width: 600px)");
const startDistance = () => (isPhone.matches ? 9 : 12);
const closerButton = document.querySelector("#closer-button");
const bondValue = document.querySelector("#bond-value");
const bondStage = document.querySelector(".bond-stage");
let distance;

function showDistance(value) {
  distance = value;
  // Sur téléphone, les images ont un cran de retard : 9 pas montre la position de 12, etc.
  const delay = isPhone.matches ? 3 : 0;
  bondStage.style.setProperty("--progress", (12 - distance - delay) / 12);
  bondStage.classList.toggle("together", distance === 0);
  bondValue.textContent = distance === 0 ? "Enfin côte à côte" : `${distance} pas`;
  closerButton.textContent = distance === 0 ? "Recommencer" : "Les rapprocher";
}

showDistance(startDistance());
isPhone.addEventListener("change", () => showDistance(startDistance()));
closerButton.addEventListener("click", () => {
  showDistance(distance === 0 ? startDistance() : distance - 3);
});

const dialog = document.querySelector("#chapter-dialog");
const chapterIds = Object.keys(chapters);
const prevButton = document.querySelector("#chapter-prev");
const nextButton = document.querySelector("#chapter-next");
let current = 0;

function showChapter(index) {
  current = index;
  const chapter = chapters[chapterIds[index]];
  for (const field of ["eyebrow", "title", "text", "signature"]) {
    document.querySelector(`#dialog-${field}`).textContent = chapter[field];
  }
  prevButton.disabled = index === 0;
  nextButton.disabled = index === chapterIds.length - 1;
  dialog.scrollTop = 0;
}

document.querySelectorAll("[data-chapter]").forEach((button) => {
  button.addEventListener("click", () => {
    showChapter(chapterIds.indexOf(button.dataset.chapter));
    dialog.showModal();
  });
});
prevButton.addEventListener("click", () => showChapter(current - 1));
nextButton.addEventListener("click", () => showChapter(current + 1));

document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

const observer = new IntersectionObserver(
  (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("visible")),
  { threshold: 0.12 },
);
document.querySelectorAll(".reveal").forEach((element, index) => {
  element.style.transitionDelay = `${Math.min(index % 4, 3) * 80}ms`;
  observer.observe(element);
});

/* Ambiance : pluie synthétisée avec Web Audio, sans fichier à charger. */
const soundToggle = document.querySelector(".sound-toggle");
let audio;

function createRain() {
  const context = new AudioContext();
  const buffer = context.createBuffer(1, context.sampleRate * 4, context.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  const source = new AudioBufferSourceNode(context, { buffer, loop: true });
  const low = new BiquadFilterNode(context, { type: "lowpass", frequency: 2200 });
  const high = new BiquadFilterNode(context, { type: "highpass", frequency: 300 });
  const gain = new GainNode(context, { gain: 0.07 });
  source.connect(high).connect(low).connect(gain).connect(context.destination);
  source.start();
  return context;
}

function setRain(enabled) {
  soundToggle.setAttribute("aria-pressed", String(enabled));
  if (enabled && !audio) audio = createRain();
  else if (enabled) audio.resume();
  else audio?.suspend();
}

soundToggle.addEventListener("click", () => {
  setRain(soundToggle.getAttribute("aria-pressed") !== "true");
});


/* Lecture des scènes : une seule vidéo peut jouer à la fois. */
const sceneVideos = document.querySelectorAll(".video-frame video");
sceneVideos.forEach((video) => {
  video.addEventListener("play", () => {
    setRain(false); // la pluie ne couvre pas la scène
    sceneVideos.forEach((otherVideo) => {
      if (otherVideo !== video && !otherVideo.paused) otherVideo.pause();
    });
  });
});

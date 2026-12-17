const MODEL_URL = "https://teachablemachine.withgoogle.com/models/itCGd4Iqz/"; // ← 여기에 Teachable Machine 모델 링크

/* ===== 1. 데이터 ===== */
const CDN = "https://cdn.shopify.com/s/files/1/0271/7351/9412/files/";
const STORE = "https://sukoshi.com/products/";
const unsplash = (id) => `https://images.unsplash.com/photo-${id}?w=600&q=70&fm=jpg`;
const pexels = (id) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=600`;

// 립: 이름, 사진 파일, 상품 번호, 색
const tint = (name, file, id, color) => ({
  line: "롬앤 쥬시 래스팅 틴트", name, color, item: "롬앤 틴트 " + name,
  img: CDN + "rom-nd-" + file + "&width=300",
  link: STORE + "rom-nd-juicy-lasting-tint-renewal?variant=" + id
});
// 블러셔: 사진 한 장에 색이 여러 개라서 위치(pos)로 잘라 보여 줘요
const cheek = (name, sheet, pos, id, color) => ({
  line: "롬앤 베러 댄 치크", name, color, pos, item: "롬앤 블러셔 " + name,
  img: CDN + "romand-better-than-cheek-renewal-shades-" + sheet + ".png?v=1710963072&width=500",
  link: STORE + "rom-nd-better-than-cheek-renewal?variant=" + id
});

const seasons = {
  spring: {
    name: "봄 웜", emoji: "🌷", desc: "밝고 따뜻한 색이 잘 어울려요",
    words: ["화사한", "생기 있는", "발랄한"],
    metal: "✨ 액세서리는 반짝이는 골드가 잘 어울려요.",
    theme: { a: "#d93f2b", soft: "#ffe4da", g1: "#ffd27a", g2: "#ff8273", on: "#3d1307", bg: "#fff7f3" },
    good: [["코랄", "#FF7F66"], ["피치", "#FFB38A"], ["옐로우", "#FFD34E"], ["연두", "#9ED36A"], ["민트", "#40C4B4"], ["아이보리", "#FFF1D6"]],
    bad: [["블랙", "#1C1C1C"], ["차콜", "#4B4B55"], ["버건디", "#6E1F35"]],
    makeup: [
      tint("05 쥬쥬브", "the-juicy-lasting-tint-05-jujube.jpg?v=1754510234", "45704295645346", "#E8705F"),
      tint("08 핑크 펌킨", "the-juicy-lasting-tint-08-pink-pumpkin.jpg?v=1754510265", "45704306229410", "#E9797C"),
      cheek("W03 애프리콧 밀크", 2, "79% 100%", "44208236265634", "#F6C29C")
    ],
    hair: [["밀크 브라운", "#A87452"], ["골드 브라운", "#B5813F"], ["오렌지 브라운", "#9C5230"]],
    tops: [["아이보리 니트", "#FFF1D6"], ["코랄 블라우스", "#FF7F66"], ["민트 셔츠", "#40C4B4"]],
    outfits: [
      ["학교", "아이보리 니트 + 연청바지", unsplash("1731936757642-09bccaf8b495")],
      ["데이트", "연두 재킷 + 니트 탑 + 연청 쇼츠", pexels("9788954")]
    ]
  },
  summer: {
    name: "여름 쿨", emoji: "🌊", desc: "부드럽고 시원한 색이 잘 어울려요",
    words: ["청순한", "부드러운", "우아한"],
    metal: "✨ 액세서리는 은은한 실버가 잘 어울려요.",
    theme: { a: "#4f5fc4", soft: "#e2e6fb", g1: "#c3dcfa", g2: "#dcc2f2", on: "#1c2350", bg: "#f5f6fd" },
    good: [["파우더 블루", "#A7C7E7"], ["라벤더", "#C9B1E4"], ["로즈 핑크", "#EFA3BC"], ["블루 그레이", "#9FB1C1"], ["쿨 민트", "#BFE3DA"], ["소프트 화이트", "#F5F5FA"]],
    bad: [["오렌지", "#E2711D"], ["머스터드", "#C9981C"], ["카키", "#6F6B2F"]],
    makeup: [
      tint("04 피그피그", "the-juicy-lasting-tint-04-figfig.jpg?v=1754510225", "45704295612578", "#B9606C"),
      tint("15 베어 피그", "the-juicy-lasting-tint-15-bare-fig.jpg?v=1754510326", "45704306458786", "#A8626F"),
      cheek("C02 블루베리 칩", 3, "79% 87%", "44208236331170", "#E5ADC0")
    ],
    hair: [["애쉬 브라운", "#7D6B63"], ["로즈 브라운", "#80565A"], ["소프트 블랙", "#2F2B30"]],
    tops: [["파우더 블루 셔츠", "#A7C7E7"], ["라벤더 니트", "#C9B1E4"], ["소프트 화이트 블라우스", "#F5F5FA"]],
    outfits: [
      ["학교", "흰 티 + 그레이 진", unsplash("1467043237213-65f2da53396f")],
      ["데이트", "레이스 탑 + 더스티 핑크 쇼츠 + 스카프", pexels("5405644")],
      ["면접 (남성)", "블루 정장 + 그레이 셔츠", unsplash("1593032554190-0bf30dc936b4")]
    ]
  },
  fall: {
    name: "가을 웜", emoji: "🍂", desc: "깊고 따뜻한 색이 잘 어울려요",
    words: ["고급스러운", "차분한", "깊이 있는"],
    metal: "✨ 액세서리는 앤틱 골드가 잘 어울려요.",
    theme: { a: "#8f4318", soft: "#f2e0cd", g1: "#b9692e", g2: "#5b321c", on: "#ffffff", bg: "#faf5ee" },
    good: [["카멜", "#C19A6B"], ["브릭", "#A0432C"], ["머스터드", "#C68E17"], ["카키", "#7C7A3A"], ["브라운", "#6F4528"], ["크림", "#F0E0C0"]],
    bad: [["핫 핑크", "#FF4FA3"], ["아이스 블루", "#CDEBFF"], ["퓨어 화이트", "#FFFFFF"]],
    makeup: [
      tint("13 잇 도토리", "the-juicy-lasting-tint-13-eat-dotori.jpg?v=1754510309", "45704306393250", "#A4563F"),
      tint("12 애플 브라운", "the-juicy-lasting-tint-12-apple-brown.jpg?v=1754510300", "45704306360482", "#9C4A3A"),
      cheek("N01 너티 누드", 1, "79% 43%", "42795614372002", "#DDAF8C")
    ],
    hair: [["다크 브라운", "#4A2E1F"], ["카키 브라운", "#6B5636"], ["마호가니", "#6E2F22"]],
    tops: [["카멜 니트", "#C19A6B"], ["카키 셔츠", "#7C7A3A"], ["머스터드 가디건", "#C68E17"]],
    outfits: [
      ["학교", "니트 + 브릭 팬츠 + 브라운 슈즈", unsplash("1632469188022-b5db09a70fbc")],
      ["데이트", "플라워 탑 + 청바지 + 브라운 백", unsplash("1717201395289-03e4700ca8b6")]
    ]
  },
  winter: {
    name: "겨울 쿨", emoji: "❄️", desc: "선명하고 차가운 색이 잘 어울려요",
    words: ["도시적인", "선명한", "세련된"],
    metal: "✨ 액세서리는 깨끗한 실버나 화이트 골드가 잘 어울려요.",
    theme: { a: "#3b2bb8", soft: "#e5e2fa", g1: "#2440b0", g2: "#4d1062", on: "#ffffff", bg: "#f4f3fc" },
    good: [["블랙", "#111111"], ["퓨어 화이트", "#FFFFFF"], ["레드", "#C8102E"], ["로열 블루", "#1F3A93"], ["퍼플", "#6A1B9A"], ["핫 핑크", "#E0218A"]],
    bad: [["카멜", "#C9A66B"], ["오렌지", "#F4A460"], ["올리브", "#808000"]],
    makeup: [
      tint("07 체리 밤", "the-juicy-lasting-tint-07-cherry-bomb.jpg?v=1754510255", "45704306196642", "#C32F45"),
      tint("21 그레이프 밤", "juicy-lasting-tint-21-grape-bomb.webp?v=1788315128", "47610126172322", "#A83561"),
      cheek("W01 오디 밀크", 2, "79% 19%", "44208236200098", "#E6C3E0")
    ],
    hair: [["블루 블랙", "#141A2B"], ["블랙", "#111111"], ["버건디", "#4E1426"]],
    tops: [["퓨어 화이트 셔츠", "#FFFFFF"], ["로열 블루 니트", "#1F3A93"], ["블랙 재킷", "#111111"]],
    outfits: [
      ["학교", "흰 셔츠 + 청바지 + 레드 포인트", unsplash("1525507119028-ed4c629a60a3")],
      ["데이트", "도트 탑 + 진청 + 버건디", "https://i.pinimg.com/736x/da/35/71/da3571cd5c2564f8cae641370e291ed8.jpg"],
      ["면접 (남성)", "네이비 정장 + 흰 셔츠", unsplash("1592878798022-3be8fcd44b1b")]
    ]
  }
};
const keys = Object.keys(seasons);

/* ===== 2. 도우미 · 저장 ===== */
const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);

function load(name) {
  try { return JSON.parse(localStorage.getItem(name)) || []; } catch (e) { return []; }
}
function save(name, value) {
  try { localStorage.setItem(name, JSON.stringify(value)); } catch (e) {}
}

let likes = load("likes");       // 찜한 코디 ("spring-0" 모양)
let shopList = load("shopList"); // 쇼핑리스트
let records = load("records");   // 진단 기록
let current = null;              // 지금 보고 있는 결과

let toastTimer;
function toast(text) {
  $("#toast").textContent = text;
  $("#toast").classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $("#toast").classList.remove("show"), 1800);
}

/* ===== 3. 화면 이동 ===== */
function openTab(name) {
  $$(".page").forEach((page) => page.classList.toggle("active", page.id === name));
  $$(".tabbar button").forEach((b) => b.classList.toggle("active", b.dataset.tab === name));
  window.scrollTo(0, 0);
}

// 결과 1 → 2 → 3 페이지
function goStep(number) {
  $$(".step").forEach((step) => (step.hidden = step.dataset.step !== String(number)));
  $$(".steps button").forEach((b) => {
    if (b.dataset.go === String(number)) b.setAttribute("aria-current", "step");
    else b.removeAttribute("aria-current");
  });
  window.scrollTo(0, 0);
}

function setTheme(theme) {
  ["a", "soft", "g1", "g2", "on", "bg"].forEach((name) => {
    if (theme) document.body.style.setProperty("--" + name, theme[name]);
    else document.body.style.removeProperty("--" + name);
  });
}

// 다시 분석하기: 시작 화면으로
function showStart() {
  setTheme(null);
  $("#result").hidden = true;
  $("#start").hidden = $("#how").hidden = false;
  showSource("empty");
  window.scrollTo(0, 0);
}

/* ===== 4. 사진 올리기 · AI 분석 ===== */
let model = null;
let run = 0; // 새 분석을 시작하면 이전 분석은 취소
let photoUrl = "";

const say = (text) => ($("#status").textContent = text);

function showSource(id) {
  ["empty", "photo"].forEach((x) => ($("#" + x).hidden = x !== id));
}

// 올린 사진을 화면에 넣고 바로 분석
function handleFile(file) {
  if (!file) return;
  if (!file.type.startsWith("image/")) return say("사진 파일(jpg, png)만 올릴 수 있어요.");
  if (photoUrl) URL.revokeObjectURL(photoUrl);
  photoUrl = URL.createObjectURL(file);
  $("#photo").onload = () => analyze($("#photo"));
  $("#photo").onerror = () => say("사진을 열 수 없어요. 다른 사진을 올려 주세요.");
  $("#photo").src = photoUrl;
  showSource("photo");
}

// 지금 사진을 캔버스에 그리기
function snapshot(source) {
  const canvas = document.createElement("canvas");
  canvas.width = source.naturalWidth;
  canvas.height = source.naturalHeight;
  canvas.getContext("2d").drawImage(source, 0, 0);
  return canvas;
}

// 결과에 보여 줄 정사각형 얼굴 사진
function squareFace(source) {
  const size = Math.min(source.width, source.height);
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 480;
  canvas.getContext("2d").drawImage(source, (source.width - size) / 2, (source.height - size) / 2, size, size, 0, 0, 480, 480);
  return canvas.toDataURL("image/jpeg", 0.9);
}

// 모델의 클래스 이름 → 계절
function findSeason(label) {
  const clean = label.replace(/\s/g, "").toLowerCase();
  return keys.find((k) => clean === k || clean === seasons[k].name.replace(" ", ""));
}

async function analyze(source) {
  const myRun = ++run;
  if (!MODEL_URL) return say("script.js 첫 줄에 모델 링크를 넣어 주세요.");
  if (typeof tmImage === "undefined") return say("AI를 불러오지 못했어요. 인터넷 연결을 확인하세요.");
  $("#busy").hidden = false;
  try {
    say("AI를 준비하고 있어요…");
    const base = MODEL_URL.endsWith("/") ? MODEL_URL : MODEL_URL + "/";
    model = model || (await tmImage.load(base + "model.json", base + "metadata.json"));

    say("분석 중이에요…");
    const shot = snapshot(source);
    const predictions = await model.predict(shot);
    if (myRun !== run) return;

    const scores = { spring: 0, summer: 0, fall: 0, winter: 0 };
    let found = 0;
    predictions.forEach((p) => {
      const key = findSeason(p.className);
      if (key) { scores[key] = p.probability; found++; }
    });
    if (!found) return say("클래스 이름을 확인하세요: 봄 웜, 여름 쿨, 가을 웜, 겨울 쿨");

    showResult(scores, squareFace(shot));
    addRecord();
    say("");
  } catch (e) {
    console.error(e);
    say("분석하지 못했어요. 모델 링크를 확인하세요.");
  } finally {
    if (myRun === run) $("#busy").hidden = true;
  }
}

/* ===== 5. 결과 보여주기 ===== */
function showResult(scores, face) {
  const order = [...keys].sort((a, b) => scores[b] - scores[a]);
  const key = order[0];
  const s = seasons[key];
  current = { key, scores, face, percent: Math.round(scores[key] * 100) };
  setTheme(s.theme);

  // 1페이지: 컬러
  $("#me").hidden = !face;
  if (face) $("#me").src = face;
  $("#seasonName").textContent = s.name;
  $("#desc").textContent = s.desc;
  $("#words").innerHTML = s.words.map((w) => `<li>${w}</li>`).join("");
  $("#warn").hidden = current.percent >= 50;
  $("#scores").innerHTML = order.map((k) => {
    const percent = Math.round(scores[k] * 100);
    return `<div class="score"><span>${seasons[k].name}</span>
      <div><i style="width:${percent}%; background:${seasons[k].theme.a}"></i></div>
      <span>${percent}%</span></div>`;
  }).join("");
  const swatch = ([name, color]) =>
    `<div class="swatch"><i style="background:${color}"></i><b>${name}</b><small>${color}</small></div>`;
  $("#good").innerHTML = s.good.map(swatch).join("");
  $("#bad").innerHTML = s.bad.map(swatch).join("");

  // 2페이지: 메이크업 · 헤어
  $("#makeup").innerHTML = s.makeup.map(productCard).join("");
  $("#hair").innerHTML = s.hair.map(([name, color]) => `
    <div class="product">
      <img class="pimg" src="${hairTexture(color)}" alt="${name} 머리색">
      <b>${name}</b>
    </div>`).join("");

  // 3페이지: 코디 · 쇼핑
  $("#outfits").innerHTML = s.outfits.map((_, i) => outfitCard(`${key}-${i}`)).join("");
  $("#metal").textContent = s.metal;
  $("#suggest").innerHTML = suggestions(s).map(([type, name, color]) => `
    <li><i class="dot" style="background:${color}"></i>
      <span class="text"><small>${type}</small>${name}</span>
      <button class="add" data-add="${name}" data-color="${color}"></button></li>`).join("");

  $("#start").hidden = $("#how").hidden = true;
  $("#result").hidden = false;
  markAdded();
  openTab("home");
  goStep(1);
  showWeather();
}

function productCard(p) {
  // 블러셔는 큰 사진의 한 부분만 보여 줘요
  const picture = p.pos
    ? `<div class="pimg" role="img" aria-label="${p.name}" style="background-color:${p.color}; background-image:url('${p.img}'); background-position:${p.pos}; background-size:250%"></div>`
    : `<img class="pimg" src="${p.img}" alt="${p.name}" style="background-color:${p.color}">`;
  return `<div class="product">
    <a href="${p.link}" target="_blank" rel="noopener">${picture}</a>
    <small>${p.line}</small>
    <b>${p.name}</b>
    <button class="add" data-add="${p.item}" data-color="${p.color}"></button>
  </div>`;
}

// 머리카락 질감 그리기
function hairTexture(color) {
  const size = 240;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const c = canvas.getContext("2d");
  c.fillStyle = color;
  c.fillRect(0, 0, size, size);

  // 가는 선 여러 개 = 머리카락
  for (let i = 0; i < 700; i++) {
    const x = Math.random() * (size + 40) - 20;
    const wave = 18 + Math.random() * 6;
    c.strokeStyle = Math.random() < 0.5
      ? `rgba(255,235,210,${Math.random() * 0.22})`
      : `rgba(0,0,0,${Math.random() * 0.35})`;
    c.lineWidth = 0.5 + Math.random() * 1.5;
    c.beginPath();
    c.moveTo(x, -10);
    c.bezierCurveTo(x + wave, size * 0.33, x - wave, size * 0.66, x, size + 10);
    c.stroke();
  }

  // 윤기
  const shine = c.createLinearGradient(0, 0, 0, size);
  shine.addColorStop(0, "rgba(0,0,0,0.2)");
  shine.addColorStop(0.35, "rgba(255,255,255,0.22)");
  shine.addColorStop(0.6, "rgba(255,255,255,0)");
  shine.addColorStop(1, "rgba(0,0,0,0.3)");
  c.fillStyle = shine;
  c.fillRect(0, 0, size, size);
  return canvas.toDataURL("image/png");
}

/* ===== 6. 결과 카드 ===== */
function loadImage(src) {
  return new Promise((done, fail) => {
    const image = new Image();
    image.onload = () => done(image);
    image.onerror = fail;
    image.src = src;
  });
}

async function makeResultCard() {
  const s = seasons[current.key];
  const font = '"Pretendard Variable", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif';
  try { await document.fonts.load(`900 100px ${font}`, s.name); } catch (e) {}

  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1350;
  const c = canvas.getContext("2d");
  c.textAlign = "center";

  const write = (text, x, y, size, color, weight = 500) => {
    c.fillStyle = color;
    c.font = `${weight} ${size}px ${font}`;
    c.fillText(text, x, y);
  };
  const circle = (x, y, r, color) => {
    c.beginPath();
    c.arc(x, y, r, 0, Math.PI * 2);
    c.fillStyle = color;
    c.fill();
  };
  const box = (x, y, w, h, r, color) => {
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.fillStyle = color;
    c.fill();
  };

  // 배경
  const gradient = c.createLinearGradient(0, 0, 700, 1350);
  gradient.addColorStop(0, s.theme.g1);
  gradient.addColorStop(1, s.theme.g2);
  c.fillStyle = gradient;
  c.fillRect(0, 0, 1080, 1350);

  // 내 사진 (동그라미)
  circle(540, 260, 184, "#ffffff");
  if (current.face) {
    const face = await loadImage(current.face);
    c.save();
    c.beginPath();
    c.arc(540, 260, 170, 0, Math.PI * 2);
    c.clip();
    c.drawImage(face, 370, 90, 340, 340);
    c.restore();
  } else {
    write(s.emoji, 540, 320, 170, "#000000");
  }

  write("나의 퍼스널 컬러", 540, 525, 36, s.theme.on, 600);
  write(s.name, 540, 668, 150, s.theme.on, 900);
  write(s.words.join(" · "), 540, 735, 34, s.theme.on, 600);

  // 아래 흰 카드
  box(60, 790, 960, 500, 48, "#ffffff");
  write("잘 어울리는 색", 540, 862, 32, "#16131c", 800);
  s.good.forEach(([name, color], i) => {
    const x = 160 + i * 152;
    circle(x, 945, 58, "#e4e1ea");
    circle(x, 945, 55, color);
    write(name, x, 1040, 23, "#16131c", 600);
  });
  [...s.makeup, ...s.hair.map(([name, color]) => ({ name, color }))].forEach((p, i) => {
    const x = 120 + (i % 3) * 310;
    const y = 1120 + Math.floor(i / 3) * 80;
    circle(x, y, 24, p.color);
    c.textAlign = "left";
    write(p.name, x + 38, y + 9, 24, "#16131c", 600);
    c.textAlign = "center";
  });
  write("AI 분석 결과는 참고용이에요", 540, 1325, 22, s.theme.on);
  return canvas.toDataURL("image/png");
}

async function openCard() {
  $("#cardBtn").disabled = true;
  try {
    const image = await makeResultCard();
    openModal(`
      <img class="big" src="${image}" alt="퍼스널 컬러 결과 카드">
      <a class="save" href="${image}" download="personal-color.png">이미지 저장</a>
      <p class="note">저장이 안 되면 이미지를 길게 눌러 저장하세요.</p>`);
  } catch (e) {
    console.error(e);
    toast("카드를 만들지 못했어요");
  }
  $("#cardBtn").disabled = false;
}

/* ===== 7. 창 (코디 상세 · 결과 카드) ===== */
let opener = null;

function openModal(html) {
  opener = document.activeElement;
  $("#sheetBody").innerHTML = html;
  $("#modal").hidden = false;
  document.body.style.overflow = "hidden";
  $("#close").focus();
  markAdded();
}

function closeModal() {
  if ($("#modal").hidden) return;
  $("#modal").hidden = true;
  document.body.style.overflow = "";
  if (opener) opener.focus();
}

/* ===== 8. 코디 · 찜 ===== */
function findOutfit(id) {
  const [key, i] = id.split("-");
  const s = seasons[key];
  if (!s || !s.outfits[i]) return null;
  const [occasion, title, image] = s.outfits[i];
  return { s, occasion, title, image };
}

function outfitCard(id) {
  const o = findOutfit(id);
  const fit = o.image.includes("pinimg") ? "contain" : "";
  const liked = likes.includes(id);
  return `<article class="card">
    <button class="shot" data-outfit="${id}" aria-label="${o.title} 자세히 보기">
      <img class="${fit}" src="${o.image}" alt="${o.title}">
    </button>
    <div class="info">
      <div><small>${o.s.name} · ${o.occasion}</small><b>${o.title}</b></div>
      <button class="heart" data-like="${id}" aria-label="찜" aria-pressed="${liked}">${liked ? "♥" : "♡"}</button>
    </div>
  </article>`;
}

function openOutfit(id) {
  const o = findOutfit(id);
  openModal(`
    <img class="big" src="${o.image}" alt="${o.title}">
    <p class="note">${o.s.name} · ${o.occasion}</p>
    <h4>${o.title}</h4>
    <ul class="list">${o.title.split(" + ").map((name) =>
      `<li><span class="text">${name}</span><button class="add" data-add="${name}"></button></li>`).join("")}</ul>
    <b>함께 어울리는 색</b>
    <div class="dots">${o.s.good.map(([name, color]) =>
      `<i class="dot" title="${name}" style="background:${color}"></i>`).join("")}</div>
    <p class="note"><a href="${o.image}" target="_blank" rel="noopener">원본 사진 보기</a></p>`);
}

function toggleLike(id) {
  const liked = !likes.includes(id);
  likes = liked ? [...likes, id] : likes.filter((x) => x !== id);
  save("likes", likes);
  $$(`[data-like="${id}"]`).forEach((b) => {
    b.textContent = liked ? "♥" : "♡";
    b.setAttribute("aria-pressed", liked);
  });
  renderLikes();
  toast(liked ? "찜했어요 ♥" : "찜에서 뺐어요");
}

function renderLikes() {
  const list = likes.filter(findOutfit);
  $("#likeCount").textContent = list.length || "";
  $("#likeList").innerHTML = list.length
    ? list.map(outfitCard).join("")
    : '<p class="empty">아직 찜한 코디가 없어요.<br>진단 결과의 코디에서 ♡를 눌러 보세요.</p>';
}

/* ===== 9. 쇼핑리스트 ===== */
// 진단 후 추천: 메이크업 3개 + 상의 3개
function suggestions(s) {
  return [
    ...s.makeup.map((p) => [p.line, p.item, p.color]),
    ...s.tops.map(([name, color]) => ["상의", name, color])
  ];
}

function addItem(name, color) {
  if (!name) return;
  if (shopList.some((item) => item.name === name)) return toast("이미 담겨 있어요");
  shopList.push({ name, color: color || "", done: false });
  updateShop();
  toast("담았어요 🛍");
}

function updateShop() {
  save("shopList", shopList);
  renderShop();
  markAdded();
}

// "담기" 버튼 상태 바꾸기
function markAdded() {
  $$("[data-add]").forEach((button) => {
    const has = shopList.some((item) => item.name === button.dataset.add);
    button.textContent = has ? "✓ 담음" : "+ 담기";
    button.disabled = has;
  });
}

function renderShop() {
  const done = shopList.filter((item) => item.done).length;
  $("#shopCount").textContent = shopList.length - done || "";
  $("#shopInfo").textContent = shopList.length ? `전체 ${shopList.length}개 · 완료 ${done}개` : "";
  $("#clearDone").hidden = done === 0;

  const list = $("#shopItems");
  list.innerHTML = shopList.length ? "" : '<li class="empty">아직 담은 것이 없어요.<br>직접 적거나 진단 결과에서 담아 보세요.</li>';
  shopList.forEach((item, index) => {
    const li = document.createElement("li");
    li.className = item.done ? "done" : "";
    li.innerHTML = `<input type="checkbox" data-check="${index}" aria-label="완료">
      <i class="dot"></i><span class="text"></span>
      <button class="del" data-remove="${index}" aria-label="삭제">✕</button>`;
    li.querySelector("input").checked = item.done;
    li.querySelector(".dot").style.background = item.color || "#e4e1ea";
    li.querySelector(".text").textContent = item.name; // 직접 쓴 글자는 안전하게
    list.append(li);
  });
}

/* ===== 10. 진단 기록 ===== */
function addRecord() {
  records.unshift({ time: Date.now(), key: current.key, percent: current.percent, scores: current.scores });
  records = records.slice(0, 20); // 최근 20개만
  save("records", records);
  renderRecords();
}

function openRecord(index) {
  const record = records[index];
  // 예전 기록에는 비율이 하나만 있어요
  const scores = record.scores || { spring: 0, summer: 0, fall: 0, winter: 0, [record.key]: (record.percent || 100) / 100 };
  showResult(scores, "");
}

function renderRecords() {
  const list = $("#recordList");
  list.innerHTML = records.length ? "" : '<li class="empty">아직 진단 기록이 없어요.</li>';
  records.forEach((record, index) => {
    const s = seasons[record.key];
    if (!s) return;
    const date = new Date(record.time).toLocaleString("ko-KR", { month: "long", day: "numeric", hour: "2-digit", minute: "2-digit" });
    list.insertAdjacentHTML("beforeend", `<li>
      <button class="open" data-record="${index}">
        <i class="dot" style="background:linear-gradient(160deg, ${s.theme.g1}, ${s.theme.g2})"></i>
        <span class="text"><small>${date}</small>${s.emoji} ${s.name}${record.percent ? " " + record.percent + "%" : ""}</span>
      </button>
      <button class="del" data-del-record="${index}" aria-label="삭제">✕</button>
    </li>`);
  });
  $("#clearRecords").hidden = records.length === 0;
}

// 전체 초기화: 두 번 눌러야 지워져요
let askTimer;
function clearRecords() {
  const button = $("#clearRecords");
  clearTimeout(askTimer);
  if (button.dataset.ask) {
    records = [];
    save("records", records);
    renderRecords();
  } else {
    button.dataset.ask = "1";
    button.textContent = "정말 지울까요? 한 번 더!";
    askTimer = setTimeout(resetClearButton, 3000);
    return;
  }
  resetClearButton();
}
function resetClearButton() {
  delete $("#clearRecords").dataset.ask;
  $("#clearRecords").textContent = "전체 초기화";
}

/* ===== 11. 날씨 API (Open-Meteo) ===== */
// 도시 이름, 위도, 경도
const cities = {
  busan: ["부산", 35.18, 129.08], seoul: ["서울", 37.57, 126.98], daegu: ["대구", 35.87, 128.6],
  incheon: ["인천", 37.46, 126.71], gwangju: ["광주", 35.16, 126.85], daejeon: ["대전", 36.35, 127.38],
  jeju: ["제주", 33.5, 126.53]
};
const weatherNames = (code) => {
  if (code === 0) return ["☀️", "맑음"];
  if (code <= 2) return ["🌤", "대체로 맑음"];
  if (code === 3) return ["☁️", "흐림"];
  if (code === 45 || code === 48) return ["🌫", "안개"];
  if (code >= 51 && code <= 57) return ["🌦", "이슬비"];
  if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82)) return ["🌧", "비"];
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return ["❄️", "눈"];
  if (code >= 95) return ["⛈", "천둥번개"];
  return ["🌡", "날씨"];
};

// 기온에 맞는 옷: [기준 기온, 설명, 아이템]
const byTemp = [
  [28, "아주 더워요", "반팔 티"],
  [23, "더운 편이에요", "얇은 셔츠"],
  [17, "선선해요", "가디건"],
  [12, "쌀쌀해요", "재킷"],
  [6, "추워요", "코트"],
  [-99, "매우 추워요", "패딩"]
];
let weatherToken = 0;

// 서버에서 오늘 날씨 가져오기 (fetch)
async function getWeather(city) {
  const [, lat, lon] = cities[city];
  const url = "https://api.open-meteo.com/v1/forecast?latitude=" + lat + "&longitude=" + lon +
    "&current=temperature_2m,apparent_temperature,weather_code" +
    "&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max" +
    "&timezone=Asia%2FSeoul&forecast_days=1";
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000); // 8초 넘으면 포기
  try {
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) throw new Error("HTTP " + response.status);
    const data = await response.json();
    return {
      temp: data.current.temperature_2m,
      feels: data.current.apparent_temperature,
      code: data.current.weather_code,
      min: data.daily.temperature_2m_min[0],
      max: data.daily.temperature_2m_max[0],
      rain: data.daily.precipitation_probability_max[0] || 0
    };
  } finally {
    clearTimeout(timer);
  }
}

async function showWeather() {
  if (!current) return;
  const myToken = ++weatherToken;
  const box = $("#weather");
  const s = seasons[current.key];
  const city = $("#city").value;
  box.innerHTML = '<p class="wmsg">날씨를 불러오는 중이에요…</p>';
  try {
    const w = await getWeather(city);
    if (myToken !== weatherToken) return; // 도시를 또 바꿨으면 이전 결과는 버려요
    const [emoji, label] = weatherNames(w.code);
    const [, mood, thing] = byTemp.find(([limit]) => w.feels >= limit);
    const [colorName, color] = s.good[0];
    const item = colorName + " " + thing;
    box.innerHTML = `
      <div class="now">
        <span class="emoji">${emoji}</span>
        <div><span class="temp">${Math.round(w.temp)}°</span>
          <small>${cities[city][0]} · ${label} · 체감 ${Math.round(w.feels)}° · ${Math.round(w.min)}° / ${Math.round(w.max)}°</small></div>
      </div>
      <div class="advice">
        <span class="mood">오늘은 ${mood}</span>
        <div class="pick"><small>추천 아이템</small><b>${thing}</b></div>
        ${w.rain >= 50 ? "<br>☂️ 비 올 확률이 " + w.rain + "%예요. 우산을 챙기세요." : ""}
        <div class="item"><span><i class="dot" style="background:${color}"></i>${item}</span>
          <button class="add" data-add="${item}" data-color="${color}"></button></div>
      </div>`;
    markAdded();
  } catch (e) {
    console.error(e);
    if (myToken !== weatherToken) return;
    box.innerHTML = '<p class="wmsg">날씨를 불러오지 못했어요. 인터넷 연결을 확인해 주세요.<br><button data-weather="1">다시 시도</button></p>';
  }
}

function setupCity() {
  let saved = "busan";
  try { saved = localStorage.getItem("city") || "busan"; } catch (e) {}
  if (!cities[saved]) saved = "busan";
  $("#city").innerHTML = Object.entries(cities).map(([id, [name]]) => `<option value="${id}">${name}</option>`).join("");
  $("#city").value = saved;
  $("#city").addEventListener("change", () => {
    try { localStorage.setItem("city", $("#city").value); } catch (e) {}
    showWeather();
  });
}

/* ===== 12. 버튼 연결 ===== */
document.addEventListener("click", (e) => {
  const button = e.target.closest("button");
  if (!button) return;
  const data = button.dataset;
  if (data.tab) openTab(data.tab);
  if (data.go) goStep(data.go);
  if (data.again) showStart();
  if (data.weather) showWeather();
  if (data.add) addItem(data.add, data.color);
  if (data.like) toggleLike(data.like);
  if (data.outfit) openOutfit(data.outfit);
  if (data.record) openRecord(Number(data.record));
  if (data.remove) { shopList.splice(Number(data.remove), 1); updateShop(); }
  if (data.delRecord) { records.splice(Number(data.delRecord), 1); save("records", records); renderRecords(); }
});

$("#fileBtn").addEventListener("click", () => $("#file").click());
$("#stage").addEventListener("click", () => $("#file").click());
$("#file").addEventListener("change", (e) => {
  handleFile(e.target.files[0]);
  e.target.value = "";
});
// 사진을 끌어다 놓기 (컴퓨터)
["dragenter", "dragover"].forEach((name) =>
  $("#stage").addEventListener(name, (e) => { e.preventDefault(); $("#stage").classList.add("drag"); }));
["dragleave", "drop"].forEach((name) =>
  $("#stage").addEventListener(name, (e) => { e.preventDefault(); $("#stage").classList.remove("drag"); }));
$("#stage").addEventListener("drop", (e) => handleFile(e.dataTransfer.files[0]));
$("#cardBtn").addEventListener("click", openCard);
$("#addAll").addEventListener("click", () => {
  const before = shopList.length;
  suggestions(seasons[current.key]).forEach(([, name, color]) => addItem(name, color));
  toast(shopList.length > before ? `${shopList.length - before}개 담았어요 🛍` : "이미 모두 담겨 있어요");
});

$("#shopForm").addEventListener("submit", (e) => {
  e.preventDefault();
  addItem($("#shopInput").value.trim());
  $("#shopInput").value = "";
});
$("#shopItems").addEventListener("change", (e) => {
  const item = shopList[e.target.dataset.check];
  if (item) { item.done = e.target.checked; updateShop(); }
});
$("#clearDone").addEventListener("click", () => {
  shopList = shopList.filter((item) => !item.done);
  updateShop();
});
$("#clearRecords").addEventListener("click", clearRecords);

$("#close").addEventListener("click", closeModal);
$("#modal").addEventListener("click", (e) => { if (e.target.id === "modal") closeModal(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

// 사진을 못 불러오면 깨진 아이콘 대신 색만 보여 줘요
document.addEventListener("error", (e) => {
  if (e.target.tagName === "IMG") e.target.classList.add("broken");
}, true);

$("#topBtn").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
window.addEventListener("scroll", () => ($("#topBtn").hidden = window.scrollY < 400));

setupCity();
renderLikes();
renderShop();
renderRecords();

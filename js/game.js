/* =========================================
   《愛語檢查器：拆除對話地雷》多版本核心遊戲引擎
   - 支援三大情境版本分頁：大學生版 (campus)、社會人版 (work)、家庭版 (family)
   - 每版本 30 題完整題庫，每次隨機抽取 4 關（均衡跨主題且各版獨立避開上局題目）
   - 每步後台 6 張備選牌，每次動態抽出 4 張給玩家：
     1 張必出最佳愛語牌 (best)
     + 1 張隨機「好笑但沒什麼用」牌 (funny)
     + 2 張隨機「乍聽可以卻暗含雷」牌 (subtle)
   ========================================= */
(function () {
  "use strict";

  const ROUNDS_PER_GAME = 4;
  const INITIAL_ENERGY = 70;
  const INITIAL_SAFETY = 50;
  const DATA = window.AIYU_DATA || { campus: [], work: [], family: [] };

  const MODE_META = {
    campus: {
      name: "大學生版",
      icon: "🎓",
      tag: "大學生版 × 四攝法實戰",
      subHTML: "高共鳴不一定需要高字數。<br>收錄 30 個校園日常現場，每次隨機抽選 4 關挑戰。",
      nightTime: "01:30 AM・宿舍床邊",
      nightNextBtn: "結束今天・回到宿舍床邊",
      nightDescDebt: "外面的對話與聚會早就散場了，宿舍燈也關了，但你躺在床上翻來覆去，腦海裡還在重播剛才的互動…",
      nightDescClean: "今天隨機遇到的 4 場校園互動全部結束。你沒有偷偷記下任何一筆人情債，心裡清爽得像洗完熱水澡。"
    },
    work: {
      name: "社會人版",
      icon: "💼",
      tag: "社會人版 × 職場節能實戰",
      subHTML: "職場不用演成八面玲瓏。<br>收錄 30 個辦公室與下班現場，每次隨機抽選 4 關挑戰。",
      nightTime: "11:45 PM・加班後的客廳沙發",
      nightNextBtn: "結束今天・回到客廳沙發",
      nightDescDebt: "早就打卡下班回家了，公司燈也關了，但你靠在沙發上刷著手機，腦海裡還在反覆重播今天與同事主管的對話…",
      nightDescClean: "今天隨機遇到的 4 場職場互動全部結束。你沒有把工作情緒跟人情債帶回家，心裡清爽得像準時打卡下班。"
    },
    family: {
      name: "家庭版",
      icon: "🏡",
      tag: "家庭版 × 親情邊界實戰",
      subHTML: "最親近的人，更需要不刺耳的實話。<br>收錄 30 個伴侶、親子與長輩現場，每次隨機抽選 4 關挑戰。",
      nightTime: "11:30 PM・家人都睡後的安靜客廳",
      nightNextBtn: "結束今天・回到安靜客廳",
      nightDescDebt: "家裡已經安靜下來了，但你躺在枕頭上心裡還在算著剛剛那幾句話與人情往來，越想越難入睡…",
      nightDescClean: "今天隨機遇到的 4 場家庭互動全部結束。你給出了真實的關心也守住了界線，心裡安穩沒有留下一筆親情帳本。"
    }
  };

  /* =========================================
     遊戲狀態管理 (Game State)
     ========================================= */
  const state = {
    currentMode: "campus",
    sessionLevels: [],
    lastPlayedByMode: { campus: [], work: [], family: [] },
    levelIndex: 0,
    energy: INITIAL_ENERGY,
    safety: INITIAL_SAFETY,
    ledger: 0,
    funnyCount: 0,
    selectedA: null,
    selectedB: null,
    lightHits: { zhen: 0, shan: 0, shi: 0, yi: 0 },
    reportText: ""
  };

  /* =========================================
     DOM 元素快取
     ========================================= */
  const el = {
    modeTabs: document.querySelectorAll(".mode-tab"),
    heroIcon: document.getElementById("hero-icon"),
    heroTag: document.getElementById("hero-tag"),
    heroSub: document.getElementById("hero-sub"),
    poolHint: document.getElementById("pool-hint"),

    hud: document.getElementById("hud"),
    hudStage: document.getElementById("hud-stage"),
    hudLedger: document.getElementById("hud-ledger"),
    valEnergy: document.getElementById("val-energy"),
    barEnergy: document.getElementById("bar-energy"),
    valSafety: document.getElementById("val-safety"),
    barSafety: document.getElementById("bar-safety"),

    screens: {
      start: document.getElementById("screen-start"),
      game: document.getElementById("screen-game"),
      settlement: document.getElementById("screen-settlement"),
      report: document.getElementById("screen-report")
    },

    scLabel: document.getElementById("sc-label"),
    scCat: document.getElementById("sc-cat"),
    scTitle: document.getElementById("sc-title"),
    scSender: document.getElementById("sc-sender"),
    scText: document.getElementById("sc-text"),

    playArea: document.getElementById("play-area"),
    comboStatus: document.getElementById("combo-status"),
    slotA: document.getElementById("slot-a"),
    slotB: document.getElementById("slot-b"),
    listA: document.getElementById("list-a"),
    listB: document.getElementById("list-b"),
    btnSubmit: document.getElementById("btn-submit"),

    feedbackArea: document.getElementById("feedback-area"),
    feedbackPanel: document.getElementById("feedback-panel"),
    lights: {
      zhen: document.getElementById("light-zhen"),
      shan: document.getElementById("light-shan"),
      shi: document.getElementById("light-shi"),
      yi: document.getElementById("light-yi")
    },
    verdictBadge: document.getElementById("verdict-badge"),
    feedbackOs: document.getElementById("feedback-os"),
    deltaChips: document.getElementById("delta-chips"),
    feedbackAnalysis: document.getElementById("feedback-analysis"),
    btnNext: document.getElementById("btn-next"),

    nightTime: document.getElementById("night-time"),
    nightDesc: document.getElementById("night-desc"),
    ledgerPaper: document.getElementById("ledger-paper"),
    ledgerPaperTitle: document.getElementById("ledger-paper-title"),
    ledgerPaperText: document.getElementById("ledger-paper-text"),
    pondRipple: document.getElementById("pond-ripple"),
    btnTear: document.getElementById("btn-tear"),
    btnToReport: document.getElementById("btn-to-report"),

    repBadge: document.getElementById("rep-badge"),
    repTitle: document.getElementById("rep-title"),
    repDesc: document.getElementById("rep-desc"),
    repEnergy: document.getElementById("rep-energy"),
    repSafety: document.getElementById("rep-safety"),
    repLedger: document.getElementById("rep-ledger"),
    sumZhen: document.getElementById("sum-zhen"),
    sumShan: document.getElementById("sum-shan"),
    sumShi: document.getElementById("sum-shi"),
    sumYi: document.getElementById("sum-yi"),
    playedList: document.getElementById("played-list"),
    repQuote: document.getElementById("rep-quote"),

    modalCheat: document.getElementById("modal-cheat"),
    toast: document.getElementById("toast")
  };

  /* =========================================
     工具函式、版本切換與 6 抽 4 抽牌邏輯
     ========================================= */
  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function getCurrentPool() {
    return DATA[state.currentMode] || [];
  }

  function switchMode(mode) {
    if (!MODE_META[mode]) return;
    state.currentMode = mode;

    el.modeTabs.forEach(tab => {
      tab.classList.toggle("active", tab.dataset.mode === mode);
    });

    const meta = MODE_META[mode];
    const pool = getCurrentPool();
    el.heroIcon.textContent = meta.icon;
    el.heroTag.textContent = meta.tag;
    el.heroSub.innerHTML = meta.subHTML;
    el.poolHint.textContent = `目前【${meta.name}】題庫共 ${pool.length} 個情境（每步 6 張備選牌隨機抽 4 張）`;

    showScreen("start");
  }

  function pickRandomScenarios(count) {
    const pool = getCurrentPool();
    const lastIds = state.lastPlayedByMode[state.currentMode] || [];
    const freshPool = pool.filter(s => !lastIds.includes(s.id));
    const source = freshPool.length >= count ? freshPool : pool;

    const pools = ["empathy", "boundary", "presence"];
    const picked = [];
    const pickedIds = new Set();

    pools.forEach(poolName => {
      const candidates = shuffleArray(source.filter(s => s.pool === poolName && !pickedIds.has(s.id)));
      if (candidates.length > 0 && picked.length < count) {
        picked.push(candidates[0]);
        pickedIds.add(candidates[0].id);
      }
    });

    const remaining = shuffleArray(source.filter(s => !pickedIds.has(s.id)));
    while (picked.length < count && remaining.length > 0) {
      const next = remaining.shift();
      picked.push(next);
      pickedIds.add(next.id);
    }

    return shuffleArray(picked);
  }

  // 後台 6 張備選牌 → 每次呈現 4 張：必出 1 張 best + 隨機 1 張 funny + 隨機 2 張 subtle
  function drawHandCards(cards) {
    const bestCards = cards.filter(c => c.role === "best");
    const funnyCards = shuffleArray(cards.filter(c => c.role === "funny"));
    const subtleCards = shuffleArray(cards.filter(c => c.role === "subtle"));

    const hand = [];
    if (bestCards.length > 0) hand.push(bestCards[0]);
    if (funnyCards.length > 0) hand.push(funnyCards[0]);
    hand.push(...subtleCards.slice(0, 2));

    if (hand.length < 4) {
      const used = new Set(hand.map(c => c.id));
      const extras = shuffleArray(cards.filter(c => !used.has(c.id)));
      while (hand.length < 4 && extras.length > 0) {
        hand.push(extras.shift());
      }
    }

    return shuffleArray(hand);
  }

  function showScreen(name) {
    Object.values(el.screens).forEach(s => s.classList.remove("active"));
    el.screens[name].classList.add("active");
    el.hud.style.display = (name === "game") ? "block" : "none";
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function updateHUD() {
    const total = state.sessionLevels.length || ROUNDS_PER_GAME;
    el.hudStage.textContent = `第 ${state.levelIndex + 1} / ${total} 關`;
    el.valEnergy.textContent = `${state.energy}%`;
    el.barEnergy.style.width = `${state.energy}%`;
    el.barEnergy.classList.toggle("low", state.energy <= 25);

    el.valSafety.textContent = `${state.safety}%`;
    el.barSafety.style.width = `${state.safety}%`;

    el.hudLedger.textContent = `📓 帳本 ${state.ledger} 頁`;
    el.hudLedger.classList.toggle("has-debt", state.ledger > 0);
  }

  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.add("show");
    setTimeout(() => el.toast.classList.remove("show"), 2200);
  }

  /* =========================================
     關卡渲染與選牌互動
     ========================================= */
  function loadLevel(index) {
    const lv = state.sessionLevels[index];
    state.selectedA = null;
    state.selectedB = null;

    el.scLabel.textContent = `情境 #${String(lv.id).padStart(2, "0")}・${lv.label}`;
    el.scCat.textContent = lv.category;
    el.scTitle.textContent = lv.title;
    el.scSender.textContent = lv.sender;
    el.scText.textContent = lv.text;

    el.playArea.style.display = "block";
    el.feedbackArea.style.display = "none";

    updatePreviewSlots();
    renderCardList(el.listA, drawHandCards(lv.cardsA), "A");
    renderCardList(el.listB, drawHandCards(lv.cardsB), "B");
    updateHUD();
  }

  function renderCardList(container, cards, group) {
    container.innerHTML = "";
    cards.forEach(card => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "choice-card";
      btn.textContent = card.text;
      btn.addEventListener("click", () => {
        container.querySelectorAll(".choice-card").forEach(c => c.classList.remove("selected"));
        btn.classList.add("selected");
        if (group === "A") state.selectedA = card;
        else state.selectedB = card;
        updatePreviewSlots();
      });
      container.appendChild(btn);
    });
  }

  function updatePreviewSlots() {
    if (state.selectedA) {
      el.slotA.textContent = `① ${state.selectedA.text}`;
      el.slotA.classList.remove("empty");
    } else {
      el.slotA.textContent = "① 尚未選擇觀察鏡頭卡";
      el.slotA.classList.add("empty");
    }

    if (state.selectedB) {
      el.slotB.textContent = `② ${state.selectedB.text}`;
      el.slotB.classList.remove("empty");
    } else {
      el.slotB.textContent = "② 尚未選擇後續行動卡";
      el.slotB.classList.add("empty");
    }

    const ready = Boolean(state.selectedA && state.selectedB);
    el.btnSubmit.disabled = !ready;
    el.comboStatus.textContent = ready ? "已就緒，可啟動檢查器" : "請選滿 2 張卡";
  }

  /* =========================================
     核心驗算邏輯 (真、善、適、益四燈判定)
     ========================================= */
  function evaluateCombo() {
    const a = state.selectedA;
    const b = state.selectedB;
    if (!a || !b) return;

    const keys = ["zhen", "shan", "shi", "yi"];
    const lightResults = {};
    let passCount = 0;
    let failCount = 0;

    keys.forEach(k => {
      const va = a.lights[k];
      const vb = b.lights[k];
      if (va === 2 && vb === 2) {
        lightResults[k] = "pass";
        passCount++;
        state.lightHits[k]++;
      } else if (va === 0 || vb === 0) {
        lightResults[k] = "fail";
        failCount++;
      } else {
        lightResults[k] = "warn";
      }
    });

    const energyDelta = a.energy + b.energy;
    const safetyDelta = a.safety + b.safety;
    const ledgerDelta = a.ledger + b.ledger;
    const pickedFunny = (a.role === "funny" || b.role === "funny");
    const bothFunny = (a.role === "funny" && b.role === "funny");

    if (a.role === "funny") state.funnyCount++;
    if (b.role === "funny") state.funnyCount++;

    state.energy = clamp(state.energy + energyDelta, 0, 100);
    state.safety = clamp(state.safety + safetyDelta, 0, 100);
    state.ledger += ledgerDelta;
    updateHUD();

    let verdictText = "";
    let verdictClass = "";
    let panelAnim = "";

    if (ledgerDelta >= 2) {
      verdictText = "📓 隱形帳本悄悄開張";
      verdictClass = "verdict-ledger";
      panelAnim = "shake";
    } else if (passCount === 4) {
      verdictText = "✨ 完美拆除・高共鳴節能";
      verdictClass = "verdict-perfect";
      panelAnim = "glow";
    } else if (bothFunny) {
      verdictText = "🃏 全場笑翻・但問題還在原地";
      verdictClass = "verdict-funny";
      panelAnim = "";
    } else if (pickedFunny && failCount <= 1) {
      verdictText = "🃏 氣氛搞笑・但好像沒幫到忙";
      verdictClass = "verdict-funny";
      panelAnim = "";
    } else if (failCount === 0 && passCount >= 2) {
      verdictText = "🌤️ 乍聽不錯・微幅漏電";
      verdictClass = "verdict-warm";
      panelAnim = "";
    } else if (failCount <= 1 && passCount >= 1) {
      verdictText = "⚡ 驚險過關・暗藏微雷";
      verdictClass = "verdict-ok";
      panelAnim = "";
    } else {
      verdictText = "💥 踩中隱形對話地雷";
      verdictClass = "verdict-mine";
      panelAnim = "shake";
    }

    const scoreA = a.lights.zhen + a.lights.shan + a.lights.shi + a.lights.yi;
    const scoreB = b.lights.zhen + b.lights.shan + b.lights.shi + b.lights.yi;
    let combinedOs = "";

    if (passCount === 4 || failCount === 0 || bothFunny) {
      combinedOs = `${a.os} ${b.os}`;
    } else if (ledgerDelta >= 2) {
      combinedOs = (b.ledger >= a.ledger) ? b.os : a.os;
    } else if (pickedFunny && failCount <= 1) {
      combinedOs = (a.role === "funny") ? a.os : b.os;
    } else if (scoreA <= scoreB) {
      combinedOs = a.os;
    } else {
      combinedOs = b.os;
    }

    const analysisHTML = `
      <div style="margin-bottom: 5px;">• 起手觀察：${a.note}</div>
      <div>• 後續行動：${b.note}</div>
    `;

    el.playArea.style.display = "none";
    el.feedbackArea.style.display = "block";
    el.feedbackPanel.className = "feedback-panel";
    if (panelAnim) {
      void el.feedbackPanel.offsetWidth;
      el.feedbackPanel.classList.add(panelAnim);
    }

    keys.forEach((k, idx) => {
      const node = el.lights[k];
      node.className = "light-item";
      setTimeout(() => {
        node.classList.add("lit", lightResults[k]);
      }, 160 * (idx + 1));
    });

    el.verdictBadge.textContent = verdictText;
    el.verdictBadge.className = `verdict-badge ${verdictClass}`;
    el.feedbackOs.textContent = combinedOs;
    el.feedbackAnalysis.innerHTML = analysisHTML;

    el.deltaChips.innerHTML = "";
    addDeltaChip(`🔋 電量 ${energyDelta >= 0 ? "+" : ""}${energyDelta}%`, energyDelta > 0 ? "pos" : (energyDelta === 0 ? "neu" : "neg"));
    addDeltaChip(`🕊️ 安心 ${safetyDelta >= 0 ? "+" : ""}${safetyDelta}%`, safetyDelta > 0 ? "pos" : (safetyDelta === 0 ? "neu" : "neg"));
    if (ledgerDelta > 0) {
      addDeltaChip(`📓 隱形帳本 +${ledgerDelta} 頁`, "neg");
    }

    const meta = MODE_META[state.currentMode];
    el.btnNext.textContent = (state.levelIndex < state.sessionLevels.length - 1)
      ? "前往下一關"
      : meta.nightNextBtn;

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function addDeltaChip(text, tone) {
    const span = document.createElement("span");
    span.className = `delta-chip ${tone}`;
    span.textContent = text;
    el.deltaChips.appendChild(span);
  }

  /* =========================================
     睡前結算
     ========================================= */
  function enterSettlement() {
    showScreen("settlement");
    const meta = MODE_META[state.currentMode];
    el.nightTime.textContent = meta.nightTime;

    el.ledgerPaper.classList.remove("torn");
    el.ledgerPaper.style.display = "block";
    el.pondRipple.classList.remove("show");
    el.btnTear.style.display = "block";
    el.btnToReport.style.display = "none";

    if (state.ledger > 0) {
      const tax = state.ledger * 8;
      state.energy = clamp(state.energy - tax, 0, 100);
      el.nightDesc.textContent = meta.nightDescDebt;
      el.ledgerPaperTitle.textContent = `📓 觸發「帳本反噬稅」（累積 ${state.ledger} 頁）`;
      el.ledgerPaperText.textContent = `傘已經收起來了，你的心還在撐著！睡前翻來覆去對帳，社交電量額外扣除 ${tax}%（目前剩餘 ${state.energy}%）。`;
      el.btnTear.textContent = "撕掉人情帳本・讓心下班";
    } else {
      el.nightDesc.textContent = meta.nightDescClean;
      el.ledgerPaperTitle.textContent = "✨ 零帳本達成";
      el.ledgerPaperText.textContent = "給出去的善意已經圓滿，不用在半夜爬起來對帳。輕輕點一下，讓今天的心情徹底下班。";
      el.btnTear.textContent = "輕輕放手・讓心下班";
    }
  }

  /* =========================================
     最終診斷報告 (6 種結局稱號)
     ========================================= */
  function showFinalReport() {
    showScreen("report");

    const meta = MODE_META[state.currentMode];
    const pool = getCurrentPool();
    const total = state.sessionLevels.length || ROUNDS_PER_GAME;
    const e = state.energy;
    const s = state.safety;
    const l = state.ledger;
    const h = state.lightHits;

    const totalLights = h.zhen + h.shan + h.shi + h.yi;
    const minLight = Math.min(h.zhen, h.shan, h.shi, h.yi);

    let title = "";
    let desc = "";
    let quote = "";

    if (totalLights >= 13 && minLight >= 3 && e >= 80 && s >= 85 && l <= 1) {
      title = "【雁過寒潭・節能大宗師】";
      desc = "你深諳四攝法的省電精髓！四盞愛語燈幾乎全數過關，即使面對乍聽合理的暗雷與搞笑誘餌，也能把鏡頭溫柔轉向眼前的人，給完就瀟灑放手。跟你相處不用武裝，你自己也能保有滿滿電量。";
      quote = "「少一點『我一定要怎樣』，多一點『我願意看見你』。」";
    } else if (totalLights >= 10 && minLight >= 2 && e >= 72 && s >= 75 && l <= 1) {
      title = "【溫潤如玉・高共鳴實踐家】";
      desc = "你的整體應對已經非常穩健！多數時候都能接住對方並守住界線，只有偶爾會被一兩張看似溫和的微漏電牌帶偏。再稍微留意『適時』與『有益』，就離節能大宗師只差一步了！";
      quote = "「高共鳴不一定需要高字數，準確看見眼前的人就夠了。」";
    } else if (state.funnyCount >= 3) {
      title = "【冷面笑匠・歪樓氣氛組】";
      desc = "你超會用幽默感化解尷尬，跟你聊天絕對不會冷場，也沒什麼人情壓力！只是笑完之後，對方真正的心情或界線往往還留在原地（所以適與益的分數偏低）。下次搞笑完不妨補一句真誠的看見！";
      quote = "「高共鳴不一定需要很會講梗，先接住感受再幽默更加分。」";
    } else if (l >= 3) {
      title = "【人情帳本・資深會計長】";
      desc = "你其實非常體貼善良，總想讓現場每個人都舒服，卻不小心把善意變成了期貨交易。表面維持了和平，心裡那本隱形帳本卻把你的電量悄悄榨乾。試著幫完就放手，把對帳的力氣留給自己吧！";
      quote = "「善意可以留下，帳本不要留下。」";
    } else if (h.zhen >= 3 && (h.shi <= 1 || h.shan <= 1)) {
      title = "【人形解題・理智拆屋手】";
      desc = "你的觀察與邏輯超清晰，說出口的話多半屬實，只是常常在對方需要陪伴的當下，忍不住先給建議或進行檢討。下次開口前先停三秒接住感受，你的真誠會變得更有溫度！";
      quote = "「高共鳴不一定需要高字數，先接住感受再談解法。」";
    } else if (s < 55 && e >= 50) {
      title = "【3% 生存・已讀瞬移忍者】";
      desc = "你非常懂得保護自己的社交電量，遇到壓力能瞬間抽離現場。只是過度防禦或禮貌句點，有時會讓想靠近你的人吃閉門羹。練習在守住界線的同時，多留一句溫和的台階給彼此吧！";
      quote = "「拒絕一個邀約，不等於拒絕這個人。」";
    } else {
      title = "【見習愛語・微光練習生】";
      desc = "你正在把自拍鏡頭轉出去的路上！這局雖然維持住基本和平，但四盞愛語燈還有不少進步空間，偶爾容易被「乍聽也可以」的慣性回覆或搞笑選項帶偏。多換幾組情境練習『真、善、適、益』，會越來越順手。";
      quote = "「現在，我能不能讓眼前這個人稍微自在一點？」";
    }

    el.repBadge.textContent = `${meta.icon} ${meta.name}・社交節能診斷書`;
    el.repTitle.textContent = title;
    el.repDesc.textContent = desc;
    el.repEnergy.textContent = `${e}%`;
    el.repSafety.textContent = `${s}%`;
    el.repLedger.textContent = `${l} 頁`;
    el.sumZhen.textContent = h.zhen;
    el.sumShan.textContent = h.shan;
    el.sumShi.textContent = h.shi;
    el.sumYi.textContent = h.yi;
    document.querySelectorAll(".sum-total").forEach(n => { n.textContent = total; });
    el.repQuote.textContent = quote;

    const tagsHTML = state.sessionLevels
      .map(lv => `<span class="played-tag">#${String(lv.id).padStart(2, "0")} ${lv.title.replace(/[《》]/g, "")}</span>`)
      .join("");
    el.playedList.innerHTML = `
      <strong>🎲 本局【${meta.name}】隨機抽到的 ${total} 個情境（該版共 ${pool.length} 題）：</strong>
      <div class="played-tags">${tagsHTML}</div>
    `;

    state.reportText =
      `【愛語檢查器・${meta.name}】我的社交節能診斷：\n` +
      `稱號：${title}\n` +
      `🔋 最終電量：${e}% ｜ 🕊️ 對方安心度：${s}% ｜ 📓 累積帳本：${l} 頁\n` +
      `✨ 四燈命中：真 ${h.zhen}/${total}・善 ${h.shan}/${total}・適 ${h.shi}/${total}・益 ${h.yi}/${total}\n` +
      `${quote}`;
  }

  /* =========================================
     初始化與事件綁定
     ========================================= */
  function startNewSession() {
    state.sessionLevels = pickRandomScenarios(ROUNDS_PER_GAME);
    state.lastPlayedByMode[state.currentMode] = state.sessionLevels.map(s => s.id);
    state.levelIndex = 0;
    state.energy = INITIAL_ENERGY;
    state.safety = INITIAL_SAFETY;
    state.ledger = 0;
    state.funnyCount = 0;
    state.selectedA = null;
    state.selectedB = null;
    state.lightHits = { zhen: 0, shan: 0, shi: 0, yi: 0 };

    showScreen("game");
    loadLevel(0);
  }

  function init() {
    el.modeTabs.forEach(tab => {
      tab.addEventListener("click", () => {
        const target = tab.dataset.mode;
        if (target !== state.currentMode || !el.screens.start.classList.contains("active")) {
          switchMode(target);
        }
      });
    });

    switchMode("campus");

    document.getElementById("btn-start").addEventListener("click", startNewSession);
    document.getElementById("btn-restart").addEventListener("click", startNewSession);
    el.btnSubmit.addEventListener("click", evaluateCombo);

    el.btnNext.addEventListener("click", () => {
      if (state.levelIndex < state.sessionLevels.length - 1) {
        state.levelIndex++;
        loadLevel(state.levelIndex);
      } else {
        enterSettlement();
      }
    });

    el.btnTear.addEventListener("click", () => {
      el.ledgerPaper.classList.add("torn");
      el.btnTear.style.display = "none";
      setTimeout(() => {
        el.ledgerPaper.style.display = "none";
        el.pondRipple.classList.add("show");
        el.btnToReport.style.display = "block";
      }, 650);
    });

    el.btnToReport.addEventListener("click", showFinalReport);

    document.getElementById("btn-copy").addEventListener("click", () => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(state.reportText).then(
          () => showToast("已複製戰績文字，快去貼給朋友看！"),
          () => fallbackCopy()
        );
      } else {
        fallbackCopy();
      }
    });

    document.getElementById("btn-open-cheat").addEventListener("click", () => {
      el.modalCheat.classList.add("open");
    });

    document.getElementById("btn-close-cheat").addEventListener("click", () => {
      el.modalCheat.classList.remove("open");
    });

    el.modalCheat.addEventListener("click", (e) => {
      if (e.target === el.modalCheat) el.modalCheat.classList.remove("open");
    });
  }

  function fallbackCopy() {
    try {
      const textarea = document.createElement("textarea");
      textarea.value = state.reportText;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      showToast("已複製戰績文字，快去貼給朋友看！");
    } catch (err) {
      showToast("複製失敗，請手動截圖分享！");
    }
  }

  init();
})();

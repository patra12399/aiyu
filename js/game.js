/* =========================================
   《愛語檢查器：拆除對話地雷》多版本核心遊戲引擎 v4.0
   - 支援四大頂部分頁：大學生版 (campus)、社會人版 (work)、家庭版 (family)、複習題庫 (review)
   - 每版本 50 題完整題庫（總計 150 題 / 1,800 張牌），正常遊玩隨機抽選 4 關
   - 每步後台 6 張備選牌，正常遊玩動態抽出 4 張（1 best + 1 funny + 2 subtle）
   - 複習模式支援選版本、篩主題、選題號 (#01–#50)、重現同組選項重複練習、切換全部 6 張牌對照
   - 內建 12 種特色結局稱號、結局圖鑑與複習滿燈紀錄（localStorage）
   ========================================= */
(function () {
  "use strict";

  const ROUNDS_PER_GAME = 4;
  const INITIAL_ENERGY = 70;
  const INITIAL_SAFETY = 50;
  const STORAGE_KEY = "aiyu_unlocked_endings_v1";
  const MASTERED_KEY = "aiyu_mastered_v1";
  const DATA = window.AIYU_DATA || { campus: [], work: [], family: [] };

  const MODE_META = {
    campus: {
      name: "大學生版",
      icon: "🎓",
      tag: "大學生版 × 四攝法實戰",
      subHTML: "高共鳴不一定需要高字數。<br>收錄 50 個校園日常現場，每次隨機抽選 4 關挑戰。",
      nightTime: "01:30 AM・宿舍床邊",
      nightNextBtn: "結束今天・回到宿舍床邊",
      nightDescDebt: "外面的對話與聚會早就散場了，宿舍燈也關了，但你躺在床上翻來覆去，腦海裡還在重播剛才的互動…",
      nightDescClean: "今天隨機遇到的 4 場校園互動全部結束。你沒有偷偷記下任何一筆人情債，心裡清爽得像洗完熱水澡。"
    },
    work: {
      name: "社會人版",
      icon: "💼",
      tag: "社會人版 × 職場節能實戰",
      subHTML: "職場不用演成八面玲瓏。<br>收錄 50 個辦公室與下班現場，每次隨機抽選 4 關挑戰。",
      nightTime: "11:45 PM・加班後的客廳沙發",
      nightNextBtn: "結束今天・回到客廳沙發",
      nightDescDebt: "早就打卡下班回家了，公司燈也關了，但你靠在沙發上刷著手機，腦海裡還在反覆重播今天與同事主管的對話…",
      nightDescClean: "今天隨機遇到的 4 場職場互動全部結束。你沒有把工作情緒跟人情債帶回家，心裡清爽得像準時打卡下班。"
    },
    family: {
      name: "家庭版",
      icon: "🏡",
      tag: "家庭版 × 親情邊界實戰",
      subHTML: "最親近的人，更需要不刺耳的實話。<br>收錄 50 個伴侶、親子與長輩現場，每次隨機抽選 4 關挑戰。",
      nightTime: "11:30 PM・家人都睡後的安靜客廳",
      nightNextBtn: "結束今天・回到安靜客廳",
      nightDescDebt: "家裡已經安靜下來了，但你躺在枕頭上心裡還在算著剛剛那幾句話與人情往來，越想越難入睡…",
      nightDescClean: "今天隨機遇到的 4 場家庭互動全部結束。你給出了真實的關心也守住了界線，心裡安穩沒有留下一筆親情帳本。"
    }
  };

  /* =========================================
     12 種結局稱號百科（供診斷與圖鑑解鎖使用）
     ========================================= */
  const ENDINGS = [
    {
      id: "perfect_legend",
      title: "【滿電傳說・四攝法完全體】",
      hint: "提示：四關 16 盞愛語燈全數點綠，且零人情帳本。",
      desc: "不可思議的滿分演出！四個隨機現場、十六盞「真、善、適、益」燈全數點亮，還一頁人情帳本都沒留。你完美示範了什麼叫做「不用硬聊也能讓人徹底安心，同時自己電量全滿」！",
      quote: "「布施不是多做一點，是少抓一點；愛語不是話多，是準確看見。」"
    },
    {
      id: "grandmaster",
      title: "【雁過寒潭・節能大宗師】",
      hint: "提示：四燈表現極高（≥13 燈）、高電量與高安心度，且幾乎不記帳。",
      desc: "你深諳四攝法的省電精髓！即使面對乍聽合理的暗雷與搞笑誘餌，也能把鏡頭溫柔轉向眼前的人，給完善意就瀟灑放手。跟你相處不用武裝，你自己也能保有滿滿電量。",
      quote: "「少一點『我一定要怎樣』，多一點『我願意看見你』。」"
    },
    {
      id: "comedy_king",
      title: "【爆笑拆台・脫口秀專場王】",
      hint: "提示：在一局 8 張牌裡，忍不住選了 5 張以上好笑但沒什麼用的牌。",
      desc: "你直接把愛語檢查器玩成了個人單口喜劇專場！每一關都精準挑出最鬧、最有梗的台詞，全場笑聲不斷、氣氛零壓力，唯一的小問題是——大家笑完之後，原本的煩惱好像原封不動還在桌上！",
      quote: "「幽默是最棒的潤滑劑，笑完補一句真誠看見就是無敵。」"
    },
    {
      id: "funny_vibe",
      title: "【冷面笑匠・歪樓氣氛組】",
      hint: "提示：一局內選了 3～4 張好笑但沒什麼用的牌。",
      desc: "你很擅長用幽默感化解尷尬，跟你聊天絕對不會冷場，也沒什麼人情壓力！只是笑完之後，對方真正的心情或界線偶爾還留在原地。下次搞笑完不妨多補一句真誠的看見！",
      quote: "「高共鳴不一定需要很會講梗，先接住感受再幽默更加分。」"
    },
    {
      id: "chief_accountant",
      title: "【人情帳本・資深會計長】",
      hint: "提示：累積過多人情帳本（≥4 頁，或 ≥3 頁且電量耗損偏低）。",
      desc: "你其實非常體貼善良，總想讓現場每個人都舒服，卻不小心把善意變成了期貨交易。表面維持了和平，心裡那本隱形帳本卻在凌晨一點半把你的電量悄悄榨乾。試著幫完就放手吧！",
      quote: "「善意可以留下，帳本不要留下。」"
    },
    {
      id: "kind_burnout",
      title: "【溫柔過勞・隱形救火隊】",
      hint: "提示：對方安心度很高（≥70%），但你自己的電量被榨到偏低（≤55%）且留有帳本。",
      desc: "身邊的人跟你相處其實超安心、超喜歡你，因為你總是第一個體貼大家、主動攬事！但看看你自己的電量表，已經悄悄掉到危險區了。記得：照顧別人的前提，是別把自己燃燒殆盡。",
      quote: "「真正的慈悲裡有智慧，知道什麼能給，也允許自己說現在沒電。」"
    },
    {
      id: "logic_wrecker",
      title: "【人形解題・理智拆屋手】",
      hint: "提示：「真」的分數很高（≥3/4），但「善」或「適」偏低（≤1/4）。",
      desc: "你的觀察與邏輯超清晰，說出口的話幾乎句句屬實，只是常常在對方需要陪伴的當下，忍不住先給建議或進行檢討。下次開口前先停三秒接住感受，你的真誠會變得更有溫度！",
      quote: "「道理對了，還要加上時機對了，真實才能被人接住。」"
    },
    {
      id: "polite_collector",
      title: "【禮貌好人・似是而非收藏家】",
      hint: "提示：選了 5 張以上「乍聽很合理卻暗含微雷」的牌。",
      desc: "你挑的幾乎每一句話聽起來都超級客氣、超級像社會化好人會講的話——偏偏它們背後都暗藏了微漏電、小敷衍或偷偷留活口！這正好證明了日常對話裡最難防的不是壞話，而是慣性客套。",
      quote: "「少一點慣性客套，多一點真實而簡短的回應。」"
    },
    {
      id: "warm_practitioner",
      title: "【溫潤如玉・高共鳴實踐家】",
      hint: "提示：四燈總計 ≥10 燈、每項 ≥2 燈、安心度 ≥75% 且電量維持穩健。",
      desc: "你的整體應對已經非常穩健！多數時候都能接住對方並守住界線，只有偶爾會被一兩張看似溫和的微漏電牌帶偏。再稍微留意『適時』與『有益』，就離節能大宗師只差一步了！",
      quote: "「高共鳴不一定需要高字數，準確看見眼前的人就夠了。」"
    },
    {
      id: "read_ninja",
      title: "【3% 生存・已讀瞬移忍者】",
      hint: "提示：成功保住自己電量（≥50%），但對方安心度偏低（<55%）。",
      desc: "你非常懂得保護自己的社交電量，遇到壓力能瞬間抽離現場。只是過度防禦或禮貌句點，有時會讓想靠近你的人吃閉門羹。練習在守住界線的同時，多留一句溫和的台階給彼此吧！",
      quote: "「拒絕一個邀約，不等於拒絕這個人。」"
    },
    {
      id: "mine_sweeper",
      title: "【對話爆破・地雷踩踏專家】",
      hint: "提示：四燈總命中數極低（≤5 燈）且對方安心度偏低（<60%）。",
      desc: "這也是一種另類天賦——你幾乎精準避開了所有安全路線，把場上暗藏的對話地雷踩了個遍！別灰心，在遊戲裡先把雷都踩完、看懂對方的真實 OS，現實生活就能直接避開它們囉！",
      quote: "「看見自己的慣性反應，就是放下內耗的第一步。」"
    },
    {
      id: "apprentice",
      title: "【見習愛語・微光練習生】",
      hint: "提示：表現均衡但還在摸索四盞愛語燈的節奏。",
      desc: "你正在把自拍鏡頭轉出去的路上！偶爾還是會被「乍聽也可以」的慣性回覆或搞笑選項帶偏，但你已經開始看見眼前這個人真正的需求。多換幾組情境練習『真、善、適、益』，會越來越順手。",
      quote: "「現在，我能不能讓眼前這個人稍微自在一點？」"
    }
  ];

  const ENDING_MAP = {};
  ENDINGS.forEach(item => { ENDING_MAP[item.id] = item; });

  /* =========================================
     遊戲狀態管理 (Game State)
     ========================================= */
  const state = {
    activeTab: "campus",
    currentMode: "campus",
    isReviewMode: false,
    sessionLevels: [],
    lastPlayedByMode: { campus: [], work: [], family: [] },
    levelIndex: 0,
    energy: INITIAL_ENERGY,
    safety: INITIAL_SAFETY,
    ledger: 0,
    funnyCount: 0,
    subtleCount: 0,
    selectedA: null,
    selectedB: null,
    lightHits: { zhen: 0, shan: 0, shi: 0, yi: 0 },
    reportText: "",

    // 複習模式狀態
    reviewModeKey: "campus",
    reviewFilter: "all",
    reviewSelectedId: 1,
    reviewShowAllSix: false,
    reviewScenario: null,
    reviewHandA: [],
    reviewHandB: [],
    reviewLastPickedAId: null,
    reviewLastPickedBId: null,
    reviewHistory: []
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
      review: document.getElementById("screen-review"),
      game: document.getElementById("screen-game"),
      settlement: document.getElementById("screen-settlement"),
      report: document.getElementById("screen-report")
    },

    // 複習清單畫面元素
    revVerBtns: document.querySelectorAll(".rev-ver-btn"),
    revFilterBtns: document.querySelectorAll(".rev-filter-btn"),
    revProgressBadge: document.getElementById("rev-progress-badge"),
    revPrevLabel: document.getElementById("rev-prev-label"),
    revPrevCat: document.getElementById("rev-prev-cat"),
    revPrevTitle: document.getElementById("rev-prev-title"),
    revPrevText: document.getElementById("rev-prev-text"),
    btnRevStart4: document.getElementById("btn-rev-start-4"),
    btnRevStart6: document.getElementById("btn-rev-start-6"),
    reviewGrid: document.getElementById("review-grid"),

    // 複習中橫幅與底部操作區
    reviewBanner: document.getElementById("review-banner"),
    revBannerTitle: document.getElementById("rev-banner-title"),
    revHandTag: document.getElementById("rev-hand-tag"),
    btnRevTopCheat: document.getElementById("btn-rev-top-cheat"),
    btnRevTopBack: document.getElementById("btn-rev-top-back"),
    reviewActions: document.getElementById("review-actions"),
    reviewHistoryBox: document.getElementById("review-history-box"),
    reviewHistoryList: document.getElementById("review-history-list"),
    btnReviewReplay: document.getElementById("btn-review-replay"),
    btnReviewToggleSix: document.getElementById("btn-review-toggle-six"),
    btnReviewRedraw: document.getElementById("btn-review-redraw"),
    btnReviewPrev: document.getElementById("btn-review-prev"),
    btnReviewBack: document.getElementById("btn-review-back"),
    btnReviewNext: document.getElementById("btn-review-next"),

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

    galleryProgress: document.getElementById("gallery-progress"),
    galleryModalCount: document.getElementById("gallery-modal-count"),
    galleryList: document.getElementById("gallery-list"),
    modalGallery: document.getElementById("modal-gallery"),
    modalCheat: document.getElementById("modal-cheat"),
    toast: document.getElementById("toast")
  };

  /* =========================================
     本地儲存：結局圖鑑 & 滿燈複習紀錄
     ========================================= */
  function loadStorageList(key) {
    try {
      const raw = localStorage.getItem(key);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (err) {
      return [];
    }
  }

  function saveStorageItem(key, val) {
    const list = loadStorageList(key);
    if (!list.includes(val)) {
      list.push(val);
      try {
        localStorage.setItem(key, JSON.stringify(list));
      } catch (err) {
        // 忽略無痕模式儲存限制
      }
    }
    return list;
  }

  function markMastered(modeKey, scenarioId) {
    return saveStorageItem(MASTERED_KEY, `${modeKey}-${scenarioId}`);
  }

  function isMastered(modeKey, scenarioId) {
    return loadStorageList(MASTERED_KEY).includes(`${modeKey}-${scenarioId}`);
  }

  function renderGallery() {
    const unlocked = loadStorageList(STORAGE_KEY);
    const countText = `${unlocked.length} / ${ENDINGS.length}`;
    if (el.galleryProgress) el.galleryProgress.textContent = countText;
    if (el.galleryModalCount) el.galleryModalCount.textContent = countText;
    if (!el.galleryList) return;

    el.galleryList.innerHTML = ENDINGS.map(item => {
      const isOpen = unlocked.includes(item.id);
      if (isOpen) {
        return `
          <div class="gallery-item unlocked">
            <div class="gallery-item-title">
              <span>${item.title}</span>
              <span>✅</span>
            </div>
            <div class="gallery-item-hint">${item.quote}</div>
          </div>
        `;
      }
      return `
        <div class="gallery-item locked">
          <div class="gallery-item-title">
            <span>🔒 尚未解鎖的神秘稱號</span>
            <span>？</span>
          </div>
          <div class="gallery-item-hint">${item.hint}</div>
        </div>
      `;
    }).join("");
  }

  /* =========================================
     工具函式、分頁切換與 6 抽 4 抽牌邏輯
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

  function getPoolByMode(modeKey) {
    return DATA[modeKey] || [];
  }

  function getCurrentPool() {
    return getPoolByMode(state.currentMode);
  }

  function setActiveTabUI(tabName) {
    state.activeTab = tabName;
    el.modeTabs.forEach(tab => {
      tab.classList.toggle("active", tab.dataset.mode === tabName);
    });
  }

  function switchMode(mode) {
    if (mode === "review") {
      state.isReviewMode = true;
      setActiveTabUI("review");
      renderReviewPicker();
      showScreen("review");
      return;
    }

    if (!MODE_META[mode]) return;
    state.isReviewMode = false;
    state.currentMode = mode;
    setActiveTabUI(mode);

    const meta = MODE_META[mode];
    const pool = getCurrentPool();
    el.heroIcon.textContent = meta.icon;
    el.heroTag.textContent = meta.tag;
    el.heroSub.innerHTML = meta.subHTML;
    el.poolHint.textContent = `目前【${meta.name}】題庫共 ${pool.length} 個情境（每步 6 抽 4・含 ${ENDINGS.length} 種結局稱號）`;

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
    el.hud.style.display = (name === "game" && !state.isReviewMode) ? "block" : "none";
    el.reviewBanner.style.display = (name === "game" && state.isReviewMode) ? "flex" : "none";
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
     複習分頁：題號選擇器與預覽
     ========================================= */
  function renderReviewPicker() {
    const modeKey = state.reviewModeKey;
    const allItems = getPoolByMode(modeKey);
    const masteredList = loadStorageList(MASTERED_KEY);
    const masteredCount = allItems.filter(sc => masteredList.includes(`${modeKey}-${sc.id}`)).length;

    el.revVerBtns.forEach(btn => {
      btn.classList.toggle("active", btn.dataset.revMode === modeKey);
    });
    el.revFilterBtns.forEach(btn => {
      btn.classList.toggle("active", btn.dataset.pool === state.reviewFilter);
    });
    el.revProgressBadge.textContent = `✨ 已滿燈 ${masteredCount} / ${allItems.length}`;

    const filtered = state.reviewFilter === "all"
      ? allItems
      : allItems.filter(sc => sc.pool === state.reviewFilter);

    if (!filtered.some(sc => sc.id === state.reviewSelectedId) && filtered.length > 0) {
      state.reviewSelectedId = filtered[0].id;
    }

    el.reviewGrid.innerHTML = "";
    filtered.forEach(sc => {
      const btn = document.createElement("button");
      btn.type = "button";
      const mastered = masteredList.includes(`${modeKey}-${sc.id}`);
      const selected = sc.id === state.reviewSelectedId;
      btn.className = `rev-num-btn${mastered ? " mastered" : ""}${selected ? " selected" : ""}`;
      btn.title = `#${String(sc.id).padStart(2, "0")} ${sc.title}`;
      btn.innerHTML = `<span class="rev-num-code">#${String(sc.id).padStart(2, "0")}</span>${mastered ? '<span class="rev-check">✓</span>' : ""}`;
      btn.addEventListener("click", () => {
        state.reviewSelectedId = sc.id;
        el.reviewGrid.querySelectorAll(".rev-num-btn").forEach(b => b.classList.remove("selected"));
        btn.classList.add("selected");
        renderReviewPreview(sc);
      });
      el.reviewGrid.appendChild(btn);
    });

    const currentSc = filtered.find(sc => sc.id === state.reviewSelectedId) || filtered[0];
    if (currentSc) {
      renderReviewPreview(currentSc);
    }
  }

  function renderReviewPreview(sc) {
    const meta = MODE_META[state.reviewModeKey];
    const mastered = isMastered(state.reviewModeKey, sc.id);
    el.revPrevLabel.textContent = `${meta.icon} ${meta.name}・情境 #${String(sc.id).padStart(2, "0")}${mastered ? " ✅ 已滿燈" : ""}`;
    el.revPrevCat.textContent = sc.category;
    el.revPrevTitle.textContent = sc.title;
    el.revPrevText.textContent = `${sc.sender}：「${sc.text}」`;
  }

  function startReviewPractice(modeKey, scenarioId, showAllSix) {
    const pool = getPoolByMode(modeKey);
    const sc = pool.find(item => item.id === scenarioId);
    if (!sc) return;

    state.isReviewMode = true;
    state.reviewModeKey = modeKey;
    state.reviewSelectedId = scenarioId;
    state.reviewShowAllSix = Boolean(showAllSix);
    state.reviewScenario = sc;
    state.reviewLastPickedAId = null;
    state.reviewLastPickedBId = null;
    state.reviewHistory = [];

    if (state.reviewShowAllSix) {
      state.reviewHandA = shuffleArray(sc.cardsA);
      state.reviewHandB = shuffleArray(sc.cardsB);
    } else {
      state.reviewHandA = drawHandCards(sc.cardsA);
      state.reviewHandB = drawHandCards(sc.cardsB);
    }

    setActiveTabUI("review");
    showScreen("game");
    renderReviewLevel(false);
  }

  function renderReviewLevel(isReplay) {
    const sc = state.reviewScenario;
    if (!sc) return;

    const meta = MODE_META[state.reviewModeKey];
    state.selectedA = null;
    state.selectedB = null;

    el.revBannerTitle.textContent = `📖 複習・${meta.name} #${String(sc.id).padStart(2, "0")}`;
    el.revHandTag.textContent = state.reviewShowAllSix ? "全部 6 張牌" : "4 張隨機手牌";

    el.scLabel.textContent = `情境 #${String(sc.id).padStart(2, "0")}・${sc.label}`;
    el.scCat.textContent = sc.category;
    el.scTitle.textContent = sc.title;
    el.scSender.textContent = sc.sender;
    el.scText.textContent = sc.text;

    el.playArea.style.display = "block";
    el.feedbackArea.style.display = "none";

    updatePreviewSlots();
    renderCardList(el.listA, state.reviewHandA, "A", isReplay ? state.reviewLastPickedAId : null);
    renderCardList(el.listB, state.reviewHandB, "B", isReplay ? state.reviewLastPickedBId : null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderReviewHistory() {
    if (state.reviewHistory.length === 0) {
      el.reviewHistoryBox.style.display = "none";
      return;
    }
    el.reviewHistoryBox.style.display = "block";
    el.reviewHistoryList.innerHTML = state.reviewHistory.map((item, idx) => `
      <div class="review-history-item">
        <div class="review-history-head">
          <strong>第 ${idx + 1} 次試練</strong>
          <span>${item.verdict}</span>
        </div>
        <div class="review-history-lights">
          真${item.icons.zhen} 善${item.icons.shan} 適${item.icons.shi} 益${item.icons.yi}
        </div>
      </div>
    `).join("");
  }

  /* =========================================
     關卡渲染與選牌互動（共用正常模式與複習模式）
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
    renderCardList(el.listA, drawHandCards(lv.cardsA), "A", null);
    renderCardList(el.listB, drawHandCards(lv.cardsB), "B", null);
    updateHUD();
  }

  function renderCardList(container, cards, group, lastPickedId) {
    container.innerHTML = "";
    cards.forEach(card => {
      const btn = document.createElement("button");
      btn.type = "button";
      const isLast = Boolean(lastPickedId && card.id === lastPickedId);
      btn.className = `choice-card${isLast ? " last-picked" : ""}`;
      if (isLast) {
        btn.innerHTML = `<span class="last-picked-badge">上次選過</span>${card.text}`;
      } else {
        btn.textContent = card.text;
      }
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
    const lightIcons = {};
    let passCount = 0;
    let failCount = 0;

    keys.forEach(k => {
      const va = a.lights[k];
      const vb = b.lights[k];
      if (va === 2 && vb === 2) {
        lightResults[k] = "pass";
        lightIcons[k] = "🟢";
        passCount++;
        if (!state.isReviewMode) state.lightHits[k]++;
      } else if (va === 0 || vb === 0) {
        lightResults[k] = "fail";
        lightIcons[k] = "🔴";
        failCount++;
      } else {
        lightResults[k] = "warn";
        lightIcons[k] = "🟡";
      }
    });

    const energyDelta = a.energy + b.energy;
    const safetyDelta = a.safety + b.safety;
    const ledgerDelta = a.ledger + b.ledger;
    const pickedFunny = (a.role === "funny" || b.role === "funny");
    const bothFunny = (a.role === "funny" && b.role === "funny");

    if (passCount === 4) {
      if (state.isReviewMode && state.reviewScenario) {
        markMastered(state.reviewModeKey, state.reviewScenario.id);
      } else if (state.sessionLevels[state.levelIndex]) {
        markMastered(state.currentMode, state.sessionLevels[state.levelIndex].id);
      }
    }

    if (!state.isReviewMode) {
      if (a.role === "funny") state.funnyCount++;
      if (b.role === "funny") state.funnyCount++;
      if (a.role === "subtle") state.subtleCount++;
      if (b.role === "subtle") state.subtleCount++;

      state.energy = clamp(state.energy + energyDelta, 0, 100);
      state.safety = clamp(state.safety + safetyDelta, 0, 100);
      state.ledger += ledgerDelta;
      updateHUD();
    }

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

    if (state.isReviewMode) {
      el.btnNext.style.display = "none";
      el.reviewActions.style.display = "flex";
      state.reviewLastPickedAId = a.id;
      state.reviewLastPickedBId = b.id;
      state.reviewHistory.push({ verdict: verdictText, icons: lightIcons });
      renderReviewHistory();

      el.btnReviewToggleSix.textContent = state.reviewShowAllSix
        ? "🎯 切回 4 張隨機練習"
        : "📚 展開全部 6 張牌";
      el.btnReviewRedraw.style.display = state.reviewShowAllSix ? "none" : "block";

      const pool = getPoolByMode(state.reviewModeKey);
      const curIdx = pool.findIndex(item => item.id === state.reviewScenario.id);
      el.btnReviewPrev.disabled = curIdx <= 0;
      el.btnReviewNext.disabled = curIdx >= pool.length - 1;
    } else {
      el.btnNext.style.display = "block";
      el.reviewActions.style.display = "none";
      const meta = MODE_META[state.currentMode];
      el.btnNext.textContent = (state.levelIndex < state.sessionLevels.length - 1)
        ? "前往下一關"
        : meta.nightNextBtn;
    }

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
     12 種結局判定函式
     ========================================= */
  function resolveEnding() {
    const e = state.energy;
    const s = state.safety;
    const l = state.ledger;
    const h = state.lightHits;
    const totalLights = h.zhen + h.shan + h.shi + h.yi;
    const minLight = Math.min(h.zhen, h.shan, h.shi, h.yi);

    if (totalLights === 16 && l === 0) {
      return { item: ENDING_MAP.perfect_legend };
    }
    if (totalLights >= 13 && minLight >= 3 && e >= 80 && s >= 85 && l <= 1) {
      return { item: ENDING_MAP.grandmaster };
    }
    if (state.funnyCount >= 5) {
      return { item: ENDING_MAP.comedy_king };
    }
    if (state.funnyCount >= 3) {
      return { item: ENDING_MAP.funny_vibe };
    }
    if (l >= 4 || (l >= 3 && e < 60)) {
      return { item: ENDING_MAP.chief_accountant };
    }
    if (s >= 70 && e <= 55 && l >= 2) {
      return { item: ENDING_MAP.kind_burnout };
    }
    if (h.zhen >= 3 && (h.shi <= 1 || h.shan <= 1)) {
      return { item: ENDING_MAP.logic_wrecker };
    }
    if (totalLights >= 10 && minLight >= 2 && e >= 60 && s >= 75 && l <= 2) {
      const customDesc = (l === 2)
        ? "你的整體應對其實非常穩健，四盞愛語燈表現也很亮眼！只是偶爾太體貼、不小心多扛了一點人情帳本，讓睡前電量稍微扣了些稅。記得幫完就灑脫放手，就離節能大宗師只差一步了！"
        : ENDING_MAP.warm_practitioner.desc;
      return { item: ENDING_MAP.warm_practitioner, customDesc };
    }
    if (state.subtleCount >= 5 && totalLights <= 10) {
      return { item: ENDING_MAP.polite_collector };
    }
    if (totalLights <= 5 && s < 60) {
      return { item: ENDING_MAP.mine_sweeper };
    }
    if (s < 55 && e >= 50) {
      return { item: ENDING_MAP.read_ninja };
    }
    return { item: ENDING_MAP.apprentice };
  }

  /* =========================================
     最終診斷報告（支援直接點擊本局題號進入複習）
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

    const result = resolveEnding();
    const ending = result.item;
    const title = ending.title;
    const desc = result.customDesc || ending.desc;
    const quote = ending.quote;

    const unlocked = saveStorageItem(STORAGE_KEY, ending.id);
    renderGallery();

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

    el.playedList.innerHTML = `
      <strong>🎲 本局【${meta.name}】隨機抽到的 ${total} 個情境（點擊題號可直接複習）：</strong>
      <div class="played-tags" id="played-tags-wrap"></div>
    `;
    const wrap = document.getElementById("played-tags-wrap");
    state.sessionLevels.forEach(lv => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "played-tag played-tag-btn";
      btn.textContent = `#${String(lv.id).padStart(2, "0")} ${lv.title.replace(/[《》]/g, "")} ↗`;
      btn.addEventListener("click", () => {
        startReviewPractice(state.currentMode, lv.id, false);
      });
      wrap.appendChild(btn);
    });

    state.reportText =
      `【愛語檢查器・${meta.name}】我的社交節能診斷：\n` +
      `稱號：${title}（已收集 ${unlocked.length}/${ENDINGS.length} 種結局）\n` +
      `🔋 最終電量：${e}% ｜ 🕊️ 對方安心度：${s}% ｜ 📓 累積帳本：${l} 頁\n` +
      `✨ 四燈命中：真 ${h.zhen}/${total}・善 ${h.shan}/${total}・適 ${h.shi}/${total}・益 ${h.yi}/${total}\n` +
      `${quote}`;
  }

  /* =========================================
     初始化與事件綁定
     ========================================= */
  function startNewSession() {
    state.isReviewMode = false;
    state.sessionLevels = pickRandomScenarios(ROUNDS_PER_GAME);
    state.lastPlayedByMode[state.currentMode] = state.sessionLevels.map(s => s.id);
    state.levelIndex = 0;
    state.energy = INITIAL_ENERGY;
    state.safety = INITIAL_SAFETY;
    state.ledger = 0;
    state.funnyCount = 0;
    state.subtleCount = 0;
    state.selectedA = null;
    state.selectedB = null;
    state.lightHits = { zhen: 0, shan: 0, shi: 0, yi: 0 };

    showScreen("game");
    loadLevel(0);
  }

  function init() {
    // 頂部 4 分頁切換
    el.modeTabs.forEach(tab => {
      tab.addEventListener("click", () => {
        const target = tab.dataset.mode;
        if (target === "review") {
          switchMode("review");
        } else if (target !== state.activeTab || !el.screens.start.classList.contains("active")) {
          switchMode(target);
        }
      });
    });

    // 複習分頁：版本切換
    el.revVerBtns.forEach(btn => {
      btn.addEventListener("click", () => {
        state.reviewModeKey = btn.dataset.revMode;
        state.reviewSelectedId = 1;
        renderReviewPicker();
      });
    });

    // 複習分頁：主題篩選
    el.revFilterBtns.forEach(btn => {
      btn.addEventListener("click", () => {
        state.reviewFilter = btn.dataset.pool;
        renderReviewPicker();
      });
    });

    // 複習分頁：啟動練習按鈕
    el.btnRevStart4.addEventListener("click", () => {
      startReviewPractice(state.reviewModeKey, state.reviewSelectedId, false);
    });
    el.btnRevStart6.addEventListener("click", () => {
      startReviewPractice(state.reviewModeKey, state.reviewSelectedId, true);
    });

    // 複習模式頂部工具列
    el.btnRevTopCheat.addEventListener("click", () => {
      el.modalCheat.classList.add("open");
    });
    el.btnRevTopBack.addEventListener("click", () => {
      renderReviewPicker();
      showScreen("review");
    });

    // 複習模式驗算後操作區
    el.btnReviewReplay.addEventListener("click", () => {
      renderReviewLevel(true);
    });

    el.btnReviewToggleSix.addEventListener("click", () => {
      const sc = state.reviewScenario;
      if (!sc) return;
      state.reviewShowAllSix = !state.reviewShowAllSix;
      if (state.reviewShowAllSix) {
        state.reviewHandA = shuffleArray(sc.cardsA);
        state.reviewHandB = shuffleArray(sc.cardsB);
      } else {
        state.reviewHandA = drawHandCards(sc.cardsA);
        state.reviewHandB = drawHandCards(sc.cardsB);
      }
      renderReviewLevel(true);
    });

    el.btnReviewRedraw.addEventListener("click", () => {
      const sc = state.reviewScenario;
      if (!sc) return;
      state.reviewShowAllSix = false;
      state.reviewHandA = drawHandCards(sc.cardsA);
      state.reviewHandB = drawHandCards(sc.cardsB);
      renderReviewLevel(false);
    });

    el.btnReviewPrev.addEventListener("click", () => {
      const pool = getPoolByMode(state.reviewModeKey);
      const curIdx = pool.findIndex(item => item.id === state.reviewScenario.id);
      if (curIdx > 0) {
        startReviewPractice(state.reviewModeKey, pool[curIdx - 1].id, state.reviewShowAllSix);
      }
    });

    el.btnReviewNext.addEventListener("click", () => {
      const pool = getPoolByMode(state.reviewModeKey);
      const curIdx = pool.findIndex(item => item.id === state.reviewScenario.id);
      if (curIdx >= 0 && curIdx < pool.length - 1) {
        startReviewPractice(state.reviewModeKey, pool[curIdx + 1].id, state.reviewShowAllSix);
      }
    });

    el.btnReviewBack.addEventListener("click", () => {
      renderReviewPicker();
      showScreen("review");
    });

    switchMode("campus");
    renderGallery();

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

    document.getElementById("btn-open-gallery").addEventListener("click", () => {
      renderGallery();
      el.modalGallery.classList.add("open");
    });

    document.getElementById("btn-close-gallery").addEventListener("click", () => {
      el.modalGallery.classList.remove("open");
    });

    el.modalGallery.addEventListener("click", (e) => {
      if (e.target === el.modalGallery) el.modalGallery.classList.remove("open");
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

/* =========================================
   社會人版題庫 Part 3：茶水間破冰、慶悅與三輪放手（第 21–30 題）
   每步後台 6 張備選牌（1 best + 2 funny + 3 subtle）
   ========================================= */
window.AIYU_DATA = window.AIYU_DATA || { campus: [], work: [], family: [] };

window.AIYU_DATA.work.push(
  {
    id: 21,
    pool: "presence",
    category: "無畏破冰",
    label: "電梯三十秒",
    title: "《電梯裡遇見不熟的別部門主管》",
    sender: "點頭之交的別部門主管",
    text: "早上進大樓搭電梯從一樓到十二樓，電梯裡只有你跟一位見過兩次面但沒共事過的別部門主管，門關上後安靜得只聽見冷氣聲。",
    cardsA: [
      {
        id: "W21A1", role: "best",
        text: "微笑點頭打聲招呼「早安！」，接著自然看著樓層數字，不硬擠沒話找話。",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「很有禮貌又不會硬聊，搭這趟電梯好輕鬆！」",
        note: "和顏悅色施加上留白：禮貌到位後允許安靜，雙方都最省電。"
      },
      {
        id: "W21A2", role: "funny",
        text: "硬擠出一句「主管早！今天天氣不錯吼！」，結果發現兩個人手裡都拿著滴水的雨傘。",
        lights: { zhen: 0, shan: 2, shi: 0, yi: 0 },
        energy: -4, safety: 1, ledger: 0,
        os: "「哈哈外面正在下暴雨耶，看來你還沒睡醒喔！」",
        note: "經典電梯尬聊名場面！雖然有點可愛好笑，但腳趾直接抓緊地板。"
      },
      {
        id: "W21A3", role: "funny",
        text: "全程以研究太空梭儀表板的專注眼神盯著樓層跳動，在心裡默數還有幾秒解放。",
        lights: { zhen: 1, shan: 1, shi: 1, yi: 0 },
        energy: -2, safety: 1, ledger: 0,
        os: "「（他看起來滿專心在思考工作的，我也不打擾他好了）」",
        note: "超真實的上班族電梯姿態，好笑歸好笑，補一聲早安會更有溫度。"
      },
      {
        id: "W21A4", role: "subtle",
        text: "禮貌說聲「早安！」，順手幫他按好他部門樓層的按鈕。",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 3, safety: 9, ledger: 0,
        os: "「哇真細心還記得我們部門在幾樓，謝謝！」",
        note: "零耗電的小小身施，話不多卻超加分。"
      },
      {
        id: "W21A5", role: "subtle",
        text: "怕冷場覺得不禮貌，趕快主動問主管最近公司新專案進度、週末去哪裡玩。",
        lights: { zhen: 1, shan: 2, shi: 0, yi: 0 },
        energy: -9, safety: -3, ledger: 0,
        os: "「才剛進電梯還沒喝咖啡，怎麼突然開始面試式閒聊了…」",
        note: "過度害怕沉默而硬聊，反而讓還沒醒腦的雙方一起耗電。"
      },
      {
        id: "W21A6", role: "subtle",
        text: "一進電梯就趕快低頭狂滑手機假裝在回急件，全程不敢抬頭對眼。",
        lights: { zhen: 0, shan: 1, shi: 0, yi: 0 },
        energy: -6, safety: -5, ledger: 0,
        os: "「（連聲早安都沒說，大概是真的很趕吧…）」",
        note: "過度防衛想躲開互動，其實一聲早安比裝忙輕鬆得多。"
      }
    ],
    cardsB: [
      {
        id: "W21B1", role: "best",
        text: "出電梯時順手輕按一下開門鍵，微笑說聲「先走囉」，轉身就徹底翻頁進座位。",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「這個同事氣質好穩又貼心！」",
        note: "輕盈的身施加上不回頭內耗，是最優雅的辦公室省電術。"
      },
      {
        id: "W21B2", role: "funny",
        text: "走出電梯門瞬間在心裡按下計時器：「太好了，今日 28 秒極限電梯生存挑戰過關！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 1, safety: 2, ledger: 0,
        os: "「（完全不知道你內心正在頒發生存獎盃）」",
        note: "可愛的上班族內心戲，笑完就安心去泡咖啡吧。"
      },
      {
        id: "W21B3", role: "funny",
        text: "心想「明天一定要提早三分鐘出門，避開這個神祕的電梯巧遇時段」。",
        lights: { zhen: 1, shan: 1, shi: 1, yi: 0 },
        energy: -2, safety: 0, ledger: 0,
        os: "「（其實人家根本沒覺得剛剛尷尬喔！）」",
        note: "很真實的社恐策略，好笑但其實沒必要這麼防備。"
      },
      {
        id: "W21B4", role: "subtle",
        text: "若對方剛好順口問一句「最近忙嗎？」，就簡短微笑回「還不錯，慢慢推進中！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 2, safety: 8, ledger: 0,
        os: "「簡潔大方，聊起來很舒服！」",
        note: "不搶話也不句點，順著對方的球輕輕接住即可。"
      },
      {
        id: "W21B5", role: "subtle",
        text: "回到座位後忍不住想：「我剛才在電梯裡沒找話題，主管會不會覺得我很木訥？」",
        lights: { zhen: 1, shan: 1, shi: 1, yi: 0 },
        energy: -9, safety: 0, ledger: 0,
        os: "「（我出電梯三秒就去想早會簡報了，完全沒多想）」",
        note: "三十秒的電梯早已結束，心還留在裡面自己扣分。"
      },
      {
        id: "W21B6", role: "subtle",
        text: "刻意等主管先走遠十步才敢走出電梯，深怕走在同一條走廊上又要再聊一次。",
        lights: { zhen: 1, shan: 1, shi: 0, yi: 0 },
        energy: -7, safety: -2, ledger: 0,
        os: "「他怎麼在電梯口停住不走，是忘記拿東西嗎？」",
        note: "過度預演走道上的尷尬，反而讓自己動作變得不自然。"
      }
    ]
  },
  {
    id: 22,
    pool: "presence",
    category: "無畏破冰",
    label: "跨組會議",
    title: "《五個不熟同事的第一次實體會》",
    sender: "新成立的跨部門專案會議室",
    text: "五個來自不同部門的同事第一次坐進會議室，距離開會還有三分鐘，大家各自盯著筆電螢幕，空氣安靜到連冷氣運轉聲都超清楚。",
    cardsA: [
      {
        id: "W22A1", role: "best",
        text: "微笑掃視大家一眼：「嗨各位，趁人差不多到齊，我先開一下今天的共編議程投上螢幕喔！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「太好了！直接進入畫面完全不用尬聊，肩膀瞬間放鬆！」",
        note: "把全場焦點自然引導到共同任務（無畏施），比硬找閒聊話題省電十倍。"
      },
      {
        id: "W22A2", role: "funny",
        text: "「這間會議室安靜得像圖書館自修區，大家是不是都在各自偷寫別的案子？」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈哈被看穿了，剛趁三分鐘偷回兩封信！」",
        note: "幽默戳破上班族日常能讓大家笑出來，接著記得順勢把議程帶出來。"
      },
      {
        id: "W22A3", role: "funny",
        text: "「請問這個投影機線是走感應連線，還是需要我們五個人一起對它祈禱？」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈這間的轉接頭每次都要插兩次才會有畫面！」",
        note: "用共同痛點（會議室設備）破冰挺好笑的，輕鬆無壓力。"
      },
      {
        id: "W22A4", role: "subtle",
        text: "「嗨大家！不然開會前我們先輪流自我介紹一下名字、部門跟平常興趣好不好？」",
        lights: { zhen: 2, shan: 2, shi: 0, yi: 0 },
        energy: -7, safety: -7, ledger: 0,
        os: "「報名字跟部門可以，但上班開會突然問興趣有點像團康活動…」",
        note: "職場會議裡過度拉高社交刺激，反而讓內向同事提早耗電。"
      },
      {
        id: "W22A5", role: "subtle",
        text: "「大家早安，時間差不多了，那我們就照邀請信上的議程開始囉。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 1 },
        energy: 2, safety: 6, ledger: 0,
        os: "「乾淨俐落，滿專業的！」",
        note: "簡潔有效率，已經很穩妥；若加一點微笑緩衝氣氛會更柔和。"
      },
      {
        id: "W22A6", role: "subtle",
        text: "繼續低頭假裝整理資料，心想「反正主辦人等一下自己會開口打破沉默」。",
        lights: { zhen: 1, shan: 1, shi: 0, yi: 0 },
        energy: -7, safety: -3, ledger: 0,
        os: "「（結果過了五分鐘大家還在各自沉默看螢幕）」",
        note: "被動等待時心裡其實一直緊繃，順手遞個開頭反而更輕鬆。"
      }
    ],
    cardsB: [
      {
        id: "W22B1", role: "best",
        text: "「等等討論如果有想到什麼隨時插話或直接打在共編文件裡都行，大家輕鬆聊！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「可以打在共編文件也太友善！這專案合作起來一定很順！」",
        note: "提供文字與口頭雙軌參與方式，讓不擅長搶話的同事也能安心貢獻。"
      },
      {
        id: "W22B2", role: "funny",
        text: "「目標很簡單：我們今天準時散會，絕不耽誤大家十二點準時搶電梯吃午餐！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 1 },
        energy: 2, safety: 6, ledger: 0,
        os: "「哈哈這句話全場通過！馬上進入正題！」",
        note: "超受歡迎的上班族幽默共識，瞬間拉近距離又有效率。"
      },
      {
        id: "W22B3", role: "funny",
        text: "「桌上我有帶幾顆薄荷糖，如果等下聽一聽眼神開始放空歡迎自取提神！」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 0 },
        energy: 1, safety: 4, ledger: 0,
        os: "「哈哈超貼心，先拿一顆備用！」",
        note: "小小財施加上輕鬆自嘲，氣氛一下子就暖起來。"
      },
      {
        id: "W22B4", role: "subtle",
        text: "「我們先花三分鐘各自報一下負責的窗口範圍，這樣後面比較好對接！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 2, safety: 8, ledger: 0,
        os: "「有明確邊界超清楚，合作效率高！」",
        note: "務實又省電的開局方式，對職場人來說很有安全感。"
      },
      {
        id: "W22B5", role: "subtle",
        text: "直接看著角落最安靜的新同事問：「你剛剛都沒講話，你對這個時程有沒有意見？」",
        lights: { zhen: 1, shan: 1, shi: 0, yi: 0 },
        energy: -4, safety: -9, ledger: 0,
        os: "「救命！我只是還在消化文件，突然被全場盯著看腦袋一片空白…」",
        note: "突然點名安靜的夥伴容易觸發防衛警報，改用開放式詢問會溫和許多。"
      },
      {
        id: "W22B6", role: "subtle",
        text: "怕冷場乾脆主動說：「沒關係，會議紀錄、追蹤表跟下週投影片都我來統整就好！」",
        lights: { zhen: 0, shan: 2, shi: 0, yi: 0 },
        energy: -14, safety: 3, ledger: 2,
        os: "「哇這組好罩，那行政雜事都交給他囉！」",
        note: "為了當好人把雜事全包下來，後面幾個月累垮只會越做越悶。"
      }
    ]
  },
  {
    id: 23,
    pool: "presence",
    category: "慶悅看見",
    label: "幕後功臣",
    title: "《安靜同事默默做出自動化表單》",
    sender: "平常很少說話的技術同事",
    text: "平常在茶水間幾乎不聊天的同事，這週悄悄寫好一個自動化彙整表單，幫全組每週省下整整兩小時的重複複製貼上。",
    cardsA: [
      {
        id: "W23A1", role: "best",
        text: "「剛剛試用了你做的新表單，原本要複製貼上兩小時的報表現在五分鐘就跑完，真的省超大！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「太好了有幫上忙！原本還擔心大家會不會不習慣新格式！」",
        note: "慶悅語：講出『兩小時縮成五分鐘』的具體效益，讓內向高手真正感到被看見。"
      },
      {
        id: "W23A2", role: "funny",
        text: "「你這個表單根本是拯救本組滑鼠左鍵壽命的大恩人，我的食指託我跟你說謝謝！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈食指不用謝，用得順手就好！」",
        note: "幽默有趣的誇法，能逗笑一下，再補上具體幫了什麼忙會更有重量。"
      },
      {
        id: "W23A3", role: "funny",
        text: "「原本以為每週五下午複製貼上是我們的宿命，沒想到你默默幫大家提早下班了！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈能準時下班最重要！」",
        note: "上班族超有共鳴的搞笑稱讚，氣氛很暖。"
      },
      {
        id: "W23A4", role: "subtle",
        text: "「謝謝你做的新表單喔，看起來很專業，辛苦了！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 1 },
        energy: 2, safety: 5, ledger: 0,
        os: "「不會啦，小事而已。」",
        note: "禮貌暖心也省電，若點出具體省下多少時間，共鳴感會立刻升級。"
      },
      {
        id: "W23A5", role: "subtle",
        text: "「你這自動化功力太強了吧！以後我們部門所有報表優化都要靠你救援了！」",
        lights: { zhen: 1, shan: 2, shi: 0, yi: 0 },
        energy: -4, safety: -6, ledger: 1,
        os: "「呃…我只是剛好順手做一下，聽起來好像會被塞一堆額外工單…」",
        note: "稱讚裡偷偷綁上未來工作期待，容易讓默默付出的人嚇到不敢再主動。"
      },
      {
        id: "W23A6", role: "subtle",
        text: "心想「太好用了」，但覺得平常跟他不熟，特地私訊誇獎好像太刻意就沒講。",
        lights: { zhen: 1, shan: 1, shi: 0, yi: 0 },
        energy: 0, safety: -3, ledger: 0,
        os: "「（花三個晚上寫的表單，好像沒什麼人特別有感…算了能用就好）」",
        note: "把真誠感謝藏在心裡，錯過了一句就能點亮別人一天的省電愛語。"
      }
    ],
    cardsB: [
      {
        id: "W23B1", role: "best",
        text: "講完就自在道謝收尾，不硬留他尷尬閒聊，也在週會順口提一句這表單幫了大忙。",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「被公開肯定又不用被迫寒暄，這同事也太懂我了吧！」",
        note: "給出高質量的肯定同時尊重對方安靜的節奏，最頂級的職場善緣。"
      },
      {
        id: "W23B2", role: "funny",
        text: "「下次週會我準備幫這個表單起立鼓掌三秒鐘，記得不要害羞喔！」",
        lights: { zhen: 1, shan: 2, shi: 0, yi: 0 },
        energy: 0, safety: 1, ledger: 0,
        os: "「哈哈千萬不要起立鼓掌啦，我會原地蒸發！」",
        note: "開玩笑滿可愛，但對害羞同事來說公開大陣仗反而有點壓力。"
      },
      {
        id: "W23B3", role: "funny",
        text: "「既然省了兩小時，我決定把這兩小時拿來專心思考今天午餐要吃什麼！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈這個時間投資滿划算的！」",
        note: "幽默收尾，輕鬆無壓。"
      },
      {
        id: "W23B4", role: "subtle",
        text: "「操作說明寫得也很清楚，大家馬上就上手了，真的感謝！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 2, safety: 8, ledger: 0,
        os: "「有看懂說明太好了！」",
        note: "多看見一個細節（操作說明），溫和真誠又不給壓力。"
      },
      {
        id: "W23B5", role: "subtle",
        text: "順口補一句：「對了，如果右下角能再多加一個自動寄信按鈕就更完美了，你方便順便加上嗎？」",
        lights: { zhen: 2, shan: 1, shi: 0, yi: 0 },
        energy: -4, safety: -8, ledger: 0,
        os: "「剛主動做好一個工具，感謝都還沒講完立刻又來新許願…」",
        note: "剛收下別人的好意就馬上加碼提需求，最容易消磨熱忱。"
      },
      {
        id: "W23B6", role: "subtle",
        text: "堅持說：「這真的省我太多事，明天午餐一定要讓我請客不然我過意不去！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: -8, safety: 1, ledger: 2,
        os: "「不用特地請客啦，還要約吃飯我反而覺得好拘束…」",
        note: "把純粹的團隊互助變成要回請的應酬壓力，對社恐來說反而負擔。"
      }
    ]
  },
  {
    id: 24,
    pool: "presence",
    category: "無畏破冰",
    label: "新人報到",
    title: "《茶水間不知所措的新同事》",
    sender: "今天剛報到的新人",
    text: "茶水間裡，今天剛報到的新同事拿著空馬克杯站在咖啡機前面研究老半天，臉上寫著緊張與「這台到底要按哪一顆」。",
    cardsA: [
      {
        id: "W24A1", role: "best",
        text: "微笑走過去指一下：「這台要先把右邊開關往上撥才會出水，我剛來第一天也在這邊研究了五分鐘！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「太好了不是只有我看不懂！前輩人也太親切了吧！」",
        note: "先幫對方解除操作困境，再用自嘲卸下『我好笨』的緊張感（無畏施）。"
      },
      {
        id: "W24A2", role: "funny",
        text: "「這台咖啡機有個隱藏個性：要先溫柔拍它一下再按開始，它才會乖乖滴咖啡喔。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈真的假的？害我差點真的伸手去拍它！」",
        note: "幽默開場氣氛很鬆，記得馬上告訴他真正的按鈕在哪裡。"
      },
      {
        id: "W24A3", role: "funny",
        text: "「歡迎挑戰本公司新人第一關：猜出這台咖啡機上七顆沒有中文標籤的按鈕！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈哈真的全部都英文縮寫，我剛剛超怕按到自動清洗！」",
        note: "很貼切的職場冷幽默，能馬上破冰。"
      },
      {
        id: "W24A4", role: "subtle",
        text: "「哈囉歡迎加入！按左邊那顆就會出熱美式囉。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 1 },
        energy: 2, safety: 6, ledger: 0,
        os: "「謝謝前輩！終於喝到咖啡了。」",
        note: "簡潔友善又省電，已經很能幫到對方。"
      },
      {
        id: "W24A5", role: "subtle",
        text: "熱情問他：「嗨新同事！你之前在哪間公司？住哪一區？通勤要多久？平常假日都做什麼？」",
        lights: { zhen: 2, shan: 2, shi: 0, yi: 0 },
        energy: -8, safety: -9, ledger: 0,
        os: "「救命！我只是想倒杯水，怎麼像在進行第二輪人資面試…」",
        note: "熱心過度變成連環身家調查，會把第一天報到的新人嚇到沒電。"
      },
      {
        id: "W24A6", role: "subtle",
        text: "怕自己多事顯得怪，裝完水就默默轉身回座位，讓他自己慢慢研究。",
        lights: { zhen: 1, shan: 1, shi: 0, yi: 0 },
        energy: -2, safety: -6, ledger: 0,
        os: "「看來這間公司大家都很安靜獨立…好緊張喔…」",
        note: "舉手之勞就能給出極大安全感，錯過滿可惜的。"
      }
    ],
    cardsB: [
      {
        id: "W24B1", role: "best",
        text: "「旁邊櫃子裡有零食可以自取，剛來頭一週都慢慢熟悉就好，有小問題隨時敲我！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「覺得這間公司好溫暖！而且沒有硬拉我聊天超自在！」",
        note: "給出資訊與安全感，接著乾脆收尾不黏膩，零壓力的職場無畏施。"
      },
      {
        id: "W24B2", role: "funny",
        text: "「順便劇透一下，茶水間的餅乾通常在下午三點半就會被秒殺，記得設鬧鐘！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈這個情報太珍貴了，謝謝前輩！」",
        note: "超實用的幽默生存情報，氣氛瞬間親切起來。"
      },
      {
        id: "W24B3", role: "funny",
        text: "「恭喜你成功解鎖咖啡機，下一關是印表機卡紙，到時候再召喚我！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈哈印表機聽起來像大魔王，先謝謝前輩！」",
        note: "輕鬆有趣的收尾，讓新人感覺之後求助不會不好意思。"
      },
      {
        id: "W24B4", role: "subtle",
        text: "「我是企劃組的，座位就在靠窗那排，有需要再叫我喔！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 2, safety: 8, ledger: 0,
        os: "「記住了，謝謝你！」",
        note: "自然大方的自我介紹加上開放協助，省電又得體。"
      },
      {
        id: "W24B5", role: "subtle",
        text: "立刻帶著他繞整個樓層介紹十五位同事的名字與職稱，想讓他一次認識大家。",
        lights: { zhen: 2, shan: 2, shi: 0, yi: 0 },
        energy: -9, safety: -8, ledger: 0,
        os: "「我現在連第三個人叫什麼都已經忘記了，腦袋要炸開了…」",
        note: "一次塞太多人際資訊，對剛報到的大腦來說是極大超載。"
      },
      {
        id: "W24B6", role: "subtle",
        text: "整天每隔兩小時就私訊問他「還適應嗎？有沒有哪裡看不懂？中午要不要跟我們吃？」",
        lights: { zhen: 1, shan: 2, shi: 0, yi: 0 },
        energy: -9, safety: -4, ledger: 1,
        os: "「前輩人很好，但一直被追蹤關心反而讓我好緊張…」",
        note: "過度殷勤反而剝奪了新人自己安靜消化環境的空間。"
      }
    ]
  },
  {
    id: 25,
    pool: "presence",
    category: "無畏破冰",
    label: "群組冷場",
    title: "《部門群組問聚餐意見一片死寂》",
    sender: "十二人部門 LINE 群組",
    text: "福委在群組問：「下個月部門聚餐大家想吃什麼類型？歡迎許願！」過了半天已讀 10 人，卻沒有半個人敢先出聲。",
    cardsA: [
      {
        id: "W25A1", role: "best",
        text: "「感謝福委張羅！我先拋磚引玉一下，個人覺得火鍋或日式定食都滿方便大家各自點的！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「感謝救場！還貼心想到大家方便各自點，其他人終於敢接話了！」",
        note: "先看見主辦人的辛苦（慶悅語），再丟出低門檻的共識方向破冰。"
      },
      {
        id: "W25A2", role: "funny",
        text: "「看到已讀 10 沒人講話，大家是不是都得了『怕提議被討厭』的職場集體症狀？」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈確實！不過笑完大家還是沒說要吃什麼耶…」",
        note: "幽默戳中大家的心理，但沒順手丟一個具體選項出來。"
      },
      {
        id: "W25A3", role: "funny",
        text: "「如果大家都沒意見，那我們就決定去公司樓下便利商店舉辦『御飯糰吃到飽』囉？」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈哈不要啦！那我提議吃泰式料理！」",
        note: "用荒謬底線逗出大家真正意見，好笑又有奇效，但少了一句感謝福委。"
      },
      {
        id: "W25A4", role: "subtle",
        text: "「我都可以喔，看大家想吃什麼我都配合！」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 0 },
        energy: -1, safety: 1, ledger: 0,
        os: "「（接下來又出現五個『我都可以 +1』，福委更加頭痛）」",
        note: "看起來最隨和好相處，實際上把決策壓力全留給了主辦人。"
      },
      {
        id: "W25A5", role: "subtle",
        text: "「怎麼大家都已讀不回啊？福委很辛苦耶，快點給點意見啦！」",
        lights: { zhen: 2, shan: 1, shi: 0, yi: 0 },
        energy: -5, safety: -8, ledger: 0,
        os: "「原本只是在忙還沒想好，突然被公開指責反而更尷尬…」",
        note: "想幫福委抱不平，卻用責備語氣讓整個群組瞬間更僵硬。"
      },
      {
        id: "W25A6", role: "subtle",
        text: "腦海裡想了三家超好吃的店，但怕有人不吃辣或嫌遠，猶豫半天最後決定繼續潛水。",
        lights: { zhen: 1, shan: 1, shi: 0, yi: 0 },
        energy: -8, safety: -2, ledger: 0,
        os: "「（福委看著已讀 11 一臉無助）」",
        note: "過度預演別人會不會不喜歡，結果消耗自己電量又沒幫上忙。"
      }
    ],
    cardsB: [
      {
        id: "W25B1", role: "best",
        text: "「福委也可以直接開三個選項讓大家按投票，不用一一收集意見比較省事！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「太棒的建議了！我馬上開投票，省我超多時間！」",
        note: "替主辦與社恐同事同時降低門檻，雙贏的現代版無畏施。"
      },
      {
        id: "W25B2", role: "funny",
        text: "「我先聲明只要不是要自己烤到滿身油煙的，我都願意帶著一顆虔誠的胃出席！」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈收到！先排除自己烤的！」",
        note: "幽默表達偏好，輕鬆好玩。"
      },
      {
        id: "W25B3", role: "funny",
        text: "傳一張貓咪拿著碗敲桌子的貼圖：「只要有冷氣跟飲料，本貓無條件跟隨！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈超可愛，氣氛終於活起來了！」",
        note: "貼圖暖場挺討喜的，能帶動後面的人出來講話。"
      },
      {
        id: "W25B4", role: "subtle",
        text: "「我剛剛好有兩家公司附近評價不錯的口袋名單，需要參考我可以私訊貼給你！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 2, safety: 8, ledger: 0,
        os: "「太感謝了！馬上傳給我參考！」",
        note: "不搶主辦風頭又實質幫上忙，非常體貼得體。"
      },
      {
        id: "W25B5", role: "subtle",
        text: "發完意見後每隔十分鐘點開群組看有沒有人按讚，擔心自己提的餐廳是不是太普通。",
        lights: { zhen: 1, shan: 1, shi: 1, yi: 0 },
        energy: -9, safety: 0, ledger: 0,
        os: "「（大家其實覺得提議很棒，只是在忙還沒點開）」",
        note: "意見都送出去了，心還抓著別人的反應不放，白白漏電。"
      },
      {
        id: "W25B6", role: "subtle",
        text: "直接熱心接手：「福委你最近很忙吧？不然訂位跟統計菜單全部交給我來處理就好！」",
        lights: { zhen: 1, shan: 2, shi: 0, yi: 0 },
        energy: -13, safety: 2, ledger: 2,
        os: "「欸不用啦那是我的工作，全給你弄我反而很不好意思…」",
        note: "過度代勞不只增加自己雜務，有時還會讓原本負責的人覺得越界。"
      }
    ]
  },
  {
    id: 26,
    pool: "presence",
    category: "三輪放手",
    label: "順手代勞",
    title: "《幫同事領包裹他只說放著就好》",
    sender: "正在忙著講電話的同事",
    text: "你去一樓拿自己包裹時，順手幫同組同事也領了一箱有點重的貨搬回他座位，他剛好忙著講電話，只頭也不抬揮手說「喔放旁邊就好」，之後也沒再特別道謝。",
    cardsA: [
      {
        id: "W26A1", role: "best",
        text: "感覺心裡小小卡了一下，看見它並告訴自己：「包裹放好這件事就圓滿了，他剛剛正在忙電話。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「（其實我剛講完那通超急的客戶電話直接忘記回頭說謝謝，不是不領情！）」",
        note: "三輪體空：承認自己有一點失落，看見就好，不把順手之勞變成怨氣帳本。"
      },
      {
        id: "W26A2", role: "funny",
        text: "摸摸自己的二頭肌心想：「不錯嘛，公司免費附贈我一組手臂重訓，賺到了！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 1, safety: 2, ledger: 0,
        os: "「（順便健身的想法滿樂觀的哈哈！）」",
        note: "幽默轉念能馬上消氣，挺可愛的。"
      },
      {
        id: "W26A3", role: "funny",
        text: "在心裡替自己封了個「辦公室無名物流大使」稱號，決定以後只領兩公斤以內的包裹。",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 1, safety: 2, ledger: 0,
        os: "「（兼顧幽默跟量力而為，不錯喔！）」",
        note: "好玩又無害的自嘲。"
      },
      {
        id: "W26A4", role: "subtle",
        text: "想說他剛剛電話聽起來很緊急，沒多想直接回座位繼續做自己的事。",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 3, safety: 8, ledger: 0,
        os: "「（事後他想起來還會覺得你人很大氣！）」",
        note: "不幫別人腦補惡意劇本，最省電的職場心法。"
      },
      {
        id: "W26A5", role: "subtle",
        text: "故意走回他座位旁邊再補一句「這箱還滿重的喔，我幫你搬上來的！」，想聽他說聲謝謝。",
        lights: { zhen: 1, shan: 1, shi: 0, yi: 0 },
        energy: -7, safety: -4, ledger: 2,
        os: "「啊對不起謝謝你！（雖然道謝了，但怎麼有點討賞的感覺…）」",
        note: "善意裡藏著『你應該要感謝我』的兌換券，硬要來的謝謝反而變味。"
      },
      {
        id: "W26A6", role: "subtle",
        text: "心裡默默記上一筆：「連聲謝謝都不會說，以後他的包裹就算在旁邊我也絕對不幫忙領。」",
        lights: { zhen: 1, shan: 0, shi: 0, yi: 0 },
        energy: -10, safety: -4, ledger: 2,
        os: "「（下次見面突然覺得你對他冷冷的，完全摸不著頭緒）」",
        note: "因為一次沒收到預期回應就關上善意，讓一件小事變成了長期心結。"
      }
    ],
    cardsB: [
      {
        id: "W26B1", role: "best",
        text: "把這件事輕輕放過，下次順路又有餘裕再幫、如果太重或很趕就不逞強。",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「（有善意也有智慧界線，相處起來最舒服！）」",
        note: "布施不是硬撐，而是給得起的時候甘願給、給完就放手。"
      },
      {
        id: "W26B2", role: "funny",
        text: "給自己倒一杯溫水慶祝：「今天已完成每日日行一善 KPI，可以安心下班了。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 1, safety: 2, ledger: 0,
        os: "「（記得三輪體空連 KPI 也可以不用記喔哈哈！）」",
        note: "輕鬆可愛的自我安撫。"
      },
      {
        id: "W26B3", role: "funny",
        text: "默默在心裡祈禱那箱裡面裝的是辦公室零食，下午說不定大家都有得分！",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 1, safety: 2, ledger: 0,
        os: "「（結果打開真的是團購蛋捲，直接分你兩根！）」",
        note: "吃貨式樂觀思考，無害好笑。"
      },
      {
        id: "W26B4", role: "subtle",
        text: "等他忙完路過茶水間時，一樣自然微笑點頭打招呼，不提包裹的事。",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 3, safety: 8, ledger: 0,
        os: "「啊對了！謝謝你剛才幫我搬那箱超重的包裹！」",
        note: "不抓著帳本不放，善意往往會以最自然的方式流動回來。"
      },
      {
        id: "W26B5", role: "subtle",
        text: "下午傳訊跟其他同事小聲抱怨：「剛幫他搬一箱超重的貨，他連個謝謝都沒說耶。」",
        lights: { zhen: 2, shan: 0, shi: 0, yi: 0 },
        energy: -8, safety: -7, ledger: 2,
        os: "「（小事一傳開反而讓辦公室氣氛變得很微妙）」",
        note: "把沒放下的帳本拿去跟別人對帳，不只耗電還傷團隊和氣。"
      },
      {
        id: "W26B6", role: "subtle",
        text: "忍不住一直偷看他拆開包裹後的反應，期待他打開看到寄件單會回頭來道謝。",
        lights: { zhen: 1, shan: 1, shi: 1, yi: 0 },
        energy: -9, safety: 0, ledger: 2,
        os: "「（包裹搬上來了，你的心卻還沒放下）」",
        note: "典型的『傘收起來了，心還在撐著』，白白消耗一整個下午的注意力。"
      }
    ]
  },
  {
    id: 27,
    pool: "presence",
    category: "三輪放手",
    label: "訊息落差",
    title: "《整理資料給新人只收到「收到」》",
    sender: "剛入職的新同事（公司通訊軟體）",
    text: "你花了二十分鐘把常用檔案連結跟注意事項整理得超詳細傳給新人，他隔了十分鐘只回兩個字「收到」加一個點頭貼圖。",
    cardsA: [
      {
        id: "W27A1", role: "best",
        text: "察覺自己有點期待他多說幾句感謝，笑著放開它：「資料送到幫得上忙就好了，他可能正在專心看。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「（其實我正在超認真一條一條存書籤，怕打太長打擾前輩工作！）」",
        note: "放下『我寫三百字你應該回一百字』的隱形劇本，心瞬間變輕盈。"
      },
      {
        id: "W27A2", role: "funny",
        text: "心想「太好了，這屆新人已習得職場最高境界：極簡回覆不浪費雙方頻寬」。",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 1, safety: 3, ledger: 0,
        os: "「（真的！我是怕回一堆客套話害前輩一直跳通知！）」",
        note: "幽默換個角度解讀，馬上就不糾結了。"
      },
      {
        id: "W27A3", role: "funny",
        text: "看了一下那個點頭貼圖：「至少點頭的角度有超過 45 度，誠意看起來有達標！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 1, safety: 2, ledger: 0,
        os: "「哈哈好精細的角度評估！」",
        note: "可愛的冷幽默，能替自己消解一點失落。"
      },
      {
        id: "W27A4", role: "subtle",
        text: "心想「很多年輕人傳工作訊息本來就習慣精簡回收到，不代表沒禮貌」。",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 3, safety: 8, ledger: 0,
        os: "「（沒錯，對我來說回『收到』就是最快讓前輩安心的方式！）」",
        note: "理解不同人的溝通習慣，不把簡短回覆升級成禮貌判決。"
      },
      {
        id: "W27A5", role: "subtle",
        text: "忍不住再敲他問：「裡面的連結都可以開嗎？我有特別把容易踩雷的地方標紅字喔！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: -7, safety: 1, ledger: 2,
        os: "「可以開！謝謝前輩特別標紅字！（其實他只是想確認我有沒有認真看吧…）」",
        note: "表面是確認檔案，背後其實藏著想確認自己用心有沒有被看見的期待。"
      },
      {
        id: "W27A6", role: "subtle",
        text: "心裡有點不是滋味：「花二十分鐘幫他整理，連句謝謝都省了，以後給連結就好別寫這麼細。」",
        lights: { zhen: 1, shan: 0, shi: 0, yi: 0 },
        energy: -10, safety: -4, ledger: 2,
        os: "「（其實我存完書籤原本打算午休當面謝謝前輩的…）」",
        note: "因為沒收到預期字數的回報就收回善意，讓自己多了一筆壞帳。"
      }
    ],
    cardsB: [
      {
        id: "W27B1", role: "best",
        text: "按個大拇指或直接關掉視窗專心工作，把那二十分鐘的整理留給未來的自己與團隊也能用。",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「（前輩超俐落不囉唆，有問題我會很安心去問！）」",
        note: "把這份整理當作留給團隊的共編資產，不綁定單個人的回應，最自在。"
      },
      {
        id: "W27B2", role: "funny",
        text: "也回一個「OK」貼圖，兩人正式達成零廢話高效通訊協議。",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 1 },
        energy: 2, safety: 5, ledger: 0,
        os: "「（超棒的默契！）」",
        note: "輕鬆省電的幽默收尾。"
      },
      {
        id: "W27B3", role: "funny",
        text: "心想「太好了，這份精華筆記我直接存進雲端，以後每來一個新人都能一鍵複製貼上」。",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 1 },
        energy: 2, safety: 4, ledger: 0,
        os: "「（一次投入終身受益，超聰明！）」",
        note: "既好笑又務實的省電思維。"
      },
      {
        id: "W27B4", role: "subtle",
        text: "補一句「慢慢看不用急，有卡關的地方隨時敲我！」，接著就回到手邊任務。",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 2, safety: 8, ledger: 0,
        os: "「謝謝前輩，超級受用！」",
        note: "溫暖又有界線的收尾，讓新人非常安心。"
      },
      {
        id: "W27B5", role: "subtle",
        text: "委婉私訊提醒他：「職場上收到別人整理的資料，多回一句謝謝會讓人感覺比較好喔。」",
        lights: { zhen: 2, shan: 1, shi: 0, yi: 0 },
        energy: -5, safety: -8, ledger: 1,
        os: "「天啊對不起！我剛剛太緊張忘了打謝謝，前輩一定對我印象超差…」",
        note: "為了沒聽到謝謝而立刻進行職場禮儀教學，容易讓新人嚇到更緊繃。"
      },
      {
        id: "W27B6", role: "subtle",
        text: "整個下午時不時切回聊天室看他有沒有再補一句話，工作一直分心。",
        lights: { zhen: 1, shan: 1, shi: 1, yi: 0 },
        energy: -10, safety: 0, ledger: 1,
        os: "「（我早就專心照著你的攻略把第一件任務做完了！）」",
        note: "停留在等待回覆的狀態裡，是最耗損專注力的漏電程式。"
      }
    ]
  },
  {
    id: 28,
    pool: "presence",
    category: "無畏破冰",
    label: "迎新聚餐",
    title: "《大圓桌都在聊房市插不上話》",
    sender: "部門迎新聚餐大圓桌",
    text: "部門迎新聚餐，主桌幾位資深前輩聊高爾夫跟買房聊得超嗨，你完全插不上話，發現旁邊坐著另一位同樣安靜吃蝦的新人。",
    cardsA: [
      {
        id: "W28A1", role: "best",
        text: "放下要融入主桌的壓力，順手幫旁邊新人轉一下轉盤夾菜，微笑說：「這道豆腐滿好吃的！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「哇謝謝！在這桌坐你旁邊瞬間沒那麼緊張了！」",
        note: "把注意力轉向身邊同樣安靜的人，一個順手小動作就能創造安全小角落。"
      },
      {
        id: "W28A2", role: "funny",
        text: "小聲跟旁邊新人說：「對面聊的單位都是幾千萬起跳，我們這邊先專心把這盤炒飯吃回本！」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 1 },
        energy: 1, safety: 6, ledger: 0,
        os: "「哈哈哈真的，我連頭期款的零頭都還沒存到呢！」",
        note: "幽默又有戰友感，瞬間卸下兩個人的尷尬。"
      },
      {
        id: "W28A3", role: "funny",
        text: "把聚餐當成沉浸式美食評測現場，專心研究每道菜的火候，並以優雅點頭回應所有笑聲。",
        lights: { zhen: 2, shan: 1, shi: 1, yi: 0 },
        energy: 1, safety: 2, ledger: 0,
        os: "「（這招雖然省電好笑，但旁邊新人還是有點孤單喔！）」",
        note: "自得其樂滿可愛，若順手照顧一下旁邊安靜的夥伴就更棒了。"
      },
      {
        id: "W28A4", role: "subtle",
        text: "小聲跟旁邊新人閒聊一句：「今天這家菜色還習慣嗎？你平常午餐都在附近吃什麼？」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 2, safety: 8, ledger: 0,
        os: "「滿好吃的！呼，終於有人可以輕鬆一對一聊幾句了。」",
        note: "把大圓桌高耗能局自然轉成輕鬆雙人對話，非常聰明。"
      },
      {
        id: "W28A5", role: "subtle",
        text: "一直盯著主桌找空檔想插一句話，結果錯過三次後開始覺得自己今天來得好沒存在感。",
        lights: { zhen: 1, shan: 1, shi: 0, yi: 0 },
        energy: -11, safety: -1, ledger: 0,
        os: "「（大家其實吃得很開心，完全沒覺得你安靜有什麼不對）」",
        note: "把『有沒有在主桌講到話』當成聚餐成績單，鏡頭一直對著自己當然越吃越累。"
      },
      {
        id: "W28A6", role: "subtle",
        text: "好心想幫旁邊安靜的新人製造曝光，大聲跟主桌說：「欸新人剛剛都沒講話，來分享一下感想啦！」",
        lights: { zhen: 1, shan: 2, shi: 0, yi: 0 },
        energy: -4, safety: -10, ledger: 0,
        os: "「救命！我安靜吃蝦吃得很開心，不要突然把十個人的眼睛全部轉過來啊…」",
        note: "好意怕新人被冷落，卻不小心把聚光燈強行打在對方臉上。"
      }
    ],
    cardsB: [
      {
        id: "W28B1", role: "best",
        text: "輕鬆聽大家聊、偶爾微笑點頭，有話就自然接一句，沒話就安心享受美食。",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「跟你同桌吃飯超放鬆，完全沒有要表演的壓力！」",
        note: "允許自己在群體裡當個溫和的傾聽者，既省電又讓人覺得穩重。"
      },
      {
        id: "W28B2", role: "funny",
        text: "在心裡替今天的每道菜偷偷打星等，決定回家把最好吃那道存進個人口袋名單。",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 0 },
        energy: 1, safety: 2, ledger: 0,
        os: "「（吃飽喝足還收穫美食名單，滿划算的！）」",
        note: "無害又省電的小樂趣。"
      },
      {
        id: "W28B3", role: "funny",
        text: "悄悄在心裡統計「高爾夫」跟「重劃區」今晚總共出現了幾次，當成隱藏賓果遊戲。",
        lights: { zhen: 1, shan: 1, shi: 1, yi: 0 },
        energy: 0, safety: 1, ledger: 0,
        os: "「（已經連線三條了，但記得眼神不要太放空喔哈哈！）」",
        note: "可愛的上班族內心小遊戲，笑完還是可以自然參與現場。"
      },
      {
        id: "W28B4", role: "subtle",
        text: "等主桌話題轉到旅遊或美食時，順勢分享一句自己的小經驗，講完就微笑收尾。",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 2, safety: 7, ledger: 0,
        os: "「喔那家我也去過，超讚的！」",
        note: "不搶話也不硬憋，挑自己自在的話題講一句就收，節奏剛剛好。"
      },
      {
        id: "W28B5", role: "subtle",
        text: "覺得自己融不進去，全程低頭猛滑手機回 LINE 直到散場。",
        lights: { zhen: 1, shan: 0, shi: 0, yi: 0 },
        energy: -3, safety: -8, ledger: 0,
        os: "「他一直低頭滑手機，是不是很不喜歡參加部門聚餐啊…」",
        note: "徹底低頭隔絕雖然當下不用應對，卻釋出了『生人勿近』的訊號。"
      },
      {
        id: "W28B6", role: "subtle",
        text: "聚餐結束回家躺在床上檢討自己整晚講不到五句話，覺得表現超失敗。",
        lights: { zhen: 1, shan: 1, shi: 1, yi: 0 },
        energy: -11, safety: 0, ledger: 0,
        os: "「（大家吃飽喝足各自回家，根本沒人統計誰講了幾句）」",
        note: "外在聚餐早已散場，心裡的品管員卻還在深夜加班。"
      }
    ]
  },
  {
    id: 29,
    pool: "presence",
    category: "慶悅看見",
    label: "久別重逢",
    title: "《離職前輩回來辦公室探班》",
    sender: "半年沒見的離職前輩",
    text: "以前帶過你半年的前輩提著飲料回來公司探班，大家圍過去寒暄了一陣，現在剛好輪到你跟他對上眼，但你手邊還有點事不想聊太久。",
    cardsA: [
      {
        id: "W29A1", role: "best",
        text: "笑著上前打招呼：「前輩好久不見！你氣色看起來比以前在這裡時亮超多，新環境應該很不錯喔！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「哈哈真的嗎？換了新環境作息正常好多，謝謝你還記得我！」",
        note: "高共鳴不一定需要高字數：一句具體的氣色觀察（慶悅語），瞬間拉滿溫度。"
      },
      {
        id: "W29A2", role: "funny",
        text: "「前輩回來探班還帶飲料，這是要來展現『自由之身』的幸福光環羨煞我們嗎？」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈哈沒有啦，就是剛好路過順手買給大家喝！」",
        note: "幽默有趣的寒暄，氣氛輕鬆，補一句真誠關心近況會更完整。"
      },
      {
        id: "W29A3", role: "funny",
        text: "「你走之後辦公室的冷氣好像都沒那麼涼了，今天終於感覺空氣清新一點！」",
        lights: { zhen: 0, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈什麼土味情話啦，嘴變甜囉！」",
        note: "搞笑客套話滿好笑的，但稍微少了點真實的交流感。"
      },
      {
        id: "W29A4", role: "subtle",
        text: "「好久不見前輩！最近過得還好嗎？謝謝你的飲料喔！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 1 },
        energy: 2, safety: 6, ledger: 0,
        os: "「還不錯喔，你也辛苦了！」",
        note: "自然有禮又省電，很穩妥的日常招呼。"
      },
      {
        id: "W29A5", role: "subtle",
        text: "「前輩你在新公司薪水有漲很多嗎？聽說那邊福利超好，有沒有缺人可以內推？」",
        lights: { zhen: 2, shan: 1, shi: 0, yi: 0 },
        energy: -5, safety: -7, ledger: 0,
        os: "「呃…這裡還在你們辦公室，直接問薪水跟內推好像有點尷尬…」",
        note: "在現任公司現場直接問薪資與跳槽，違反了『適時』與場合感。"
      },
      {
        id: "W29A6", role: "subtle",
        text: "怕聊起來走不掉，只遠遠點個頭就繼續盯著螢幕裝忙，等他走後才去拿飲料。",
        lights: { zhen: 1, shan: 0, shi: 0, yi: 0 },
        energy: -3, safety: -7, ledger: 0,
        os: "「他剛剛好像很忙，那我就不過去打擾他了…」",
        note: "過度擔心會被拖住，結果錯過了三十秒就能完成的溫暖問候。"
      }
    ],
    cardsB: [
      {
        id: "W29B1", role: "best",
        text: "「謝謝飲料！我等下還有個線上會先回位子準備，下次休假再約喝咖啡好好聊！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「快去忙快去忙！休假再約！」",
        note: "乾淨俐落收尾對話，既守住工作進度又留住好交情。"
      },
      {
        id: "W29B2", role: "funny",
        text: "「這杯飲料我一定懷著感恩的心喝完，順便吸收一點前輩的準時下班運氣！」",
        lights: { zhen: 1, shan: 2, shi: 2, yi: 0 },
        energy: 1, safety: 4, ledger: 0,
        os: "「哈哈祝你今天準時下班，先去忙吧！」",
        note: "幽默又討喜的道別，氣氛極佳。"
      },
      {
        id: "W29B3", role: "funny",
        text: "「我先回去對付我的報表大軍，前輩記得在外面替我們多呼吸兩口自由空氣！」",
        lights: { zhen: 1, shan: 2, shi: 2, yi: 0 },
        energy: 1, safety: 4, ledger: 0,
        os: "「哈哈沒問題，加油喔！」",
        note: "可愛的上班族自嘲，輕鬆自然結束寒暄。"
      },
      {
        id: "W29B4", role: "subtle",
        text: "「你以前教我的那個快捷鍵我到現在每天都在用超順手，先去忙囉掰掰！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 3, safety: 9, ledger: 0,
        os: "「哇你竟然還記得！好開心，快去忙吧！」",
        note: "用一個真實的細節表達感謝，短短一句殺傷力十足。"
      },
      {
        id: "W29B5", role: "subtle",
        text: "怕提前走開不禮貌，硬站著陪聊了三十分鐘，結果自己原本要交的檔案差點延誤。",
        lights: { zhen: 0, shan: 2, shi: 0, yi: 0 },
        energy: -11, safety: 3, ledger: 1,
        os: "「（其實你有事直接說先去忙，前輩完全不會介意！）」",
        note: "不懂好好結束對話，反而害自己後面忙到崩潰。"
      },
      {
        id: "W29B6", role: "subtle",
        text: "立刻跟他說：「前輩難得來，今晚下班我請你吃頓大餐吧！」（其實你今晚超累）",
        lights: { zhen: 0, shan: 2, shi: 0, yi: 0 },
        energy: -12, safety: 2, ledger: 2,
        os: "「好啊！（結果你今晚累到不行還硬撐去應酬）」",
        note: "一時客套開出超出自己電量的邀約，最後苦的還是自己。"
      }
    ]
  },
  {
    id: 30,
    pool: "presence",
    category: "無畏破冰",
    label: "下班同行",
    title: "《加班後一起走去捷運站安靜五分鐘》",
    sender: "一起加完班的同組同事",
    text: "晚上八點半，你跟同事剛一起趕完專案走出大樓，並肩走去捷運站的路上已經安靜了五分鐘沒說話，晚風吹起來很涼爽。",
    cardsA: [
      {
        id: "W30A1", role: "best",
        text: "允許這段沉默自然存在，放鬆肩膀吹著晚風一起慢慢走。",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「加完班腦袋超脹，能這樣安靜一起走去搭車真的好舒服！」",
        note: "留白的布施：不用填滿每一秒空氣，能自在共享安靜是最高段的默契。"
      },
      {
        id: "W30A2", role: "funny",
        text: "突然小聲說：「我們剛剛安靜走了三百公尺，算不算自動開啟下班省電同步模式？」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈完全同步，我剛剛大腦真的處於待機狀態！」",
        note: "可愛幽默的小打破，不過其實不說話也很棒喔！"
      },
      {
        id: "W30A3", role: "funny",
        text: "「晚上八點半的風吹起來特別自由，連路邊的紅綠燈看起來都比平常溫柔耶。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈你真的加班加到變詩人了喔！」",
        note: "文青式冷幽默，輕鬆好笑沒壓力。"
      },
      {
        id: "W30A4", role: "subtle",
        text: "輕輕問一句：「今天終於告一段落了，你晚餐還沒吃吧，回去想吃什麼？」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 2, safety: 8, ledger: 0,
        os: "「真的超餓，打算回家巷口買個滷味配劇！」",
        note: "自然柔和的日常問候，完全不逼迫長聊，非常舒服。"
      },
      {
        id: "W30A5", role: "subtle",
        text: "覺得安靜五分鐘好像有點乾，開始順口聊起明天早會要討論的專案細節。",
        lights: { zhen: 2, shan: 1, shi: 0, yi: 0 },
        energy: -8, safety: -6, ledger: 0,
        os: "「好不容易打卡走出公司，拜託讓我下班放空十分鐘好嗎…」",
        note: "把沉默誤判成冷場，又把工作帶到下班路上，讓雙方都無法喘息。"
      },
      {
        id: "W30A6", role: "subtle",
        text: "有點擔心地問他：「你看起來好安靜，是不是剛才專案哪裡我不小心惹到你了？」",
        lights: { zhen: 1, shan: 2, shi: 0, yi: 0 },
        energy: -8, safety: -6, ledger: 0,
        os: "「沒有啦！我只是單純累到不想講話，不用這麼緊張…」",
        note: "把對方單純的疲累往自己身上攬，反而讓累壞的同事還得安撫你。"
      }
    ],
    cardsB: [
      {
        id: "W30B1", role: "best",
        text: "走到捷運口笑著說：「今天辛苦了，能這樣安靜走一段超放鬆的，明天見！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「你也辛苦了！跟你一起加班真的沒什麼壓力，明天見！」",
        note: "一句真誠的看見，把剛才的安靜定調成舒服的信任感。"
      },
      {
        id: "W30B2", role: "funny",
        text: "「恭喜我們兩位安全抵達捷運站入口，接下來請各自開啟『與世隔絕聽歌模式』！」",
        lights: { zhen: 1, shan: 2, shi: 2, yi: 0 },
        energy: 1, safety: 5, ledger: 0,
        os: "「哈哈耳機已就位，明天見！」",
        note: "幽默又貼心的道別，輕鬆愉快。"
      },
      {
        id: "W30B3", role: "funny",
        text: "「今晚回家記得幫自己加一顆荷包蛋，算是本公司遲來的精神慰問！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 1, safety: 4, ledger: 0,
        os: "「哈哈必須加兩顆！拜拜！」",
        note: "可愛暖心的職場幹話，收尾很舒服。"
      },
      {
        id: "W30B4", role: "subtle",
        text: "刷卡進站時自然揮揮手說「辛苦囉，早點休息！」，上車後放心聽音樂。",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 3, safety: 8, ledger: 0,
        os: "「掰掰，明天見！」",
        note: "簡潔乾脆，零負擔收尾。"
      },
      {
        id: "W30B5", role: "subtle",
        text: "搭捷運回家路上一直想：「剛剛走五分鐘都沒找話題，他會不會覺得我超難聊？」",
        lights: { zhen: 1, shan: 1, shi: 1, yi: 0 },
        energy: -11, safety: 0, ledger: 0,
        os: "「（我上車兩分鐘就靠著窗戶睡著了，根本覺得剛剛很舒服）」",
        note: "腦袋裡的品管員又在深夜加演小劇場，白白耗掉下班電量。"
      },
      {
        id: "W30B6", role: "subtle",
        text: "為了彌補剛才沒聊天，進站前特地衝去超商買兩瓶飲料塞給他一瓶。",
        lights: { zhen: 0, shan: 2, shi: 0, yi: 0 },
        energy: -8, safety: 1, ledger: 2,
        os: "「欸不用特地買啦，其實剛剛安靜走路滿舒服的耶…」",
        note: "安靜並不是冷場犯錯，不需要用破財送禮來替沉默賠罪。"
      }
    ]
  }
);

/* =========================================
   家庭版題庫 Part 1：家人情緒與慰喻接住（第 1–10 題）
   每步後台 6 張備選牌（1 best + 2 funny + 3 subtle）
   ========================================= */
window.AIYU_DATA = window.AIYU_DATA || { campus: [], work: [], family: [] };

window.AIYU_DATA.family.push(
  {
    id: 1,
    pool: "empathy",
    category: "慰喻接住",
    label: "伴侶私訊",
    title: "《今天心情不好買了蛋糕》",
    sender: "伴侶（下班回家前傳訊）",
    text: "「我今天心情很不好，剛路過甜點店買了一塊起司蛋糕回家。」",
    cardsA: [
      {
        id: "F1A1", role: "best",
        text: "「聽起來你今天過得很悶，發生什麼事讓你心情這麼不好？」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「太好了，你第一眼看見的是我心情不好，沒有只問蛋糕！」",
        note: "跳過誘餌『起司蛋糕』，直接把鏡頭對準伴侶的心情，標準慰喻語。"
      },
      {
        id: "F1A2", role: "funny",
        text: "「這塊起司蛋糕責任好重大，需要我先幫它準備一支最亮的小叉子嗎？」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈有點可愛啦，但你還沒問我為什麼心情不好耶！」",
        note: "俏皮幽默能逗笑兩秒，但還沒接住伴侶想被關心的訊號。"
      },
      {
        id: "F1A3", role: "funny",
        text: "「等等！冰箱裡不是還有一盒布丁嗎？你該不會想舉辦小型甜點高峰會？」",
        lights: { zhen: 2, shan: 1, shi: 0, yi: 0 },
        energy: 0, safety: -1, ledger: 0,
        os: "「誰在跟你開甜點高峰會，我今天是真的心情很差啦！」",
        note: "像新聞裡『家裡還有一堆麵包』的邏輯梗，好笑但完全漏接情緒。"
      },
      {
        id: "F1A4", role: "subtle",
        text: "「買了哪一家呀？那你剛買完心情有稍微好一點了嗎？」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 1 },
        energy: -2, safety: 3, ledger: 0,
        os: "「有稍微問到心情啦，但怎麼先問哪一家蛋糕店…」",
        note: "前半句被物件帶走、後半句才補問心情，共鳴度稍微打折。"
      },
      {
        id: "F1A5", role: "subtle",
        text: "「怎麼了？又是公司那個同事惹你，還是家裡有什麼事讓你煩？快跟我說！」",
        lights: { zhen: 2, shan: 2, shi: 0, yi: 1 },
        energy: -5, safety: -5, ledger: 0,
        os: "「我還在搭車回家，還沒力氣打一大串字交代前因後果…」",
        note: "熱心猜測加追問，容易讓剛下班沒電的伴侶感到交代壓力。"
      },
      {
        id: "F1A6", role: "subtle",
        text: "「懂你，我今天也超累的，剛剛在公司也是差點氣到去買炸雞…」",
        lights: { zhen: 2, shan: 1, shi: 0, yi: 0 },
        energy: -5, safety: -6, ledger: 0,
        os: "「好喔，那我回家先聽你講你今天多累好了…」",
        note: "想表達同病相憐，卻不小心把焦點搶回自己身上。"
      }
    ],
    cardsB: [
      {
        id: "F1B1", role: "best",
        text: "「我先幫你泡杯熱茶等著，回家慢慢吃蛋糕，想講或想先安靜放空我都陪你。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「一回家就有熱茶又沒壓力，瞬間覺得被穩穩接住了！」",
        note: "小小身施（泡茶）加上把節奏交給對方，省電又高共鳴。"
      },
      {
        id: "F1B2", role: "funny",
        text: "「好，我現在宣布今晚起司蛋糕的熱量全部由我口頭代收，你放心大口吃！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈哈如果熱量真的能轉給你我就買兩塊了！」",
        note: "很甜的冷幽默，氣氛立刻變暖，再補一句陪他聊聊會更完整。"
      },
      {
        id: "F1B3", role: "funny",
        text: "「那你回家的時候記得保護好蛋糕盒，千萬別在公車上把它晃成起司奶昔喔！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 2, ledger: 0,
        os: "「哈哈我會抓緊的！不過回家記得聽我吐苦水喔。」",
        note: "可愛的生活提醒，笑果不錯，但沒對焦到後續的情緒陪伴。"
      },
      {
        id: "F1B4", role: "subtle",
        text: "「偶爾吃點甜的對心情很好啦，吃完早點去洗個熱水澡睡一覺就沒事了！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 1 },
        energy: -2, safety: 2, ledger: 0,
        os: "「嗯…聽起來你好像希望我吃完就快點沒事，不太想聽我抱怨。」",
        note: "語氣溫暖但帶著『快點結束低落』的收尾感，容易縮短傾訴空間。"
      },
      {
        id: "F1B5", role: "subtle",
        text: "「不過起司蛋糕熱量跟糖分滿高的，等等配點無糖茶，吃一半明天再吃比較不負擔喔！」",
        lights: { zhen: 2, shan: 2, shi: 0, yi: 0 },
        energy: -5, safety: -8, ledger: 0,
        os: "「我心情不好買塊蛋糕，怎麼回家還要先過營養師這關…」",
        note: "包裝成關心的飲食控管，在對方想自我療癒的當下最容易踩雷。"
      },
      {
        id: "F1B6", role: "subtle",
        text: "「你今天辛苦了，這週家事跟煮飯我全包了，你回家直接躺平什麼都不要做！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: -13, safety: 3, ledger: 2,
        os: "「不用全包整週啦，你平常也很忙，這樣我反而不好意思…」",
        note: "一時心疼過度承諾，自己做到累垮反而容易在幾天後爆發委屈。"
      }
    ]
  },
  {
    id: 2,
    pool: "empathy",
    category: "慰喻接住",
    label: "放學回家",
    title: "《孩子說段考考砸了》",
    sender: "悶悶不樂的孩子",
    text: "孩子放學回來把書包放在角落，低著頭小聲說：「這次數學段考我考得很爛，原本以為都會寫的…」",
    cardsA: [
      {
        id: "F2A1", role: "best",
        text: "「你考前其實練了很多題，考出來跟預期的落差這麼大，心裡一定很難過。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「對…我真的有讀，看到分數的時候差點哭出來，謝謝你沒先罵我。」",
        note: "先看見孩子的努力與失望，把『安全感』放回親子關係第一位。"
      },
      {
        id: "F2A2", role: "funny",
        text: "「看來這次數學考卷的出題老師，不小心把大學微積分混進來考你們了喔？」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈哪有微積分啦，但真的有一題超怪的…」",
        note: "輕鬆幽默能卸下怕被罵的緊張，但仍需要認真接住他的挫敗。"
      },
      {
        id: "F2A3", role: "funny",
        text: "「沒關係，至少你的座號跟姓名兩欄都有寫對，基本盤守得非常穩！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 2, ledger: 0,
        os: "「哈哈這算什麼稱讚啦，不過你沒生氣我放心多了！」",
        note: "無害冷笑話能讓孩子鬆一口氣，但對後續面對考卷幫助不大。"
      },
      {
        id: "F2A4", role: "subtle",
        text: "「沒關係啦一次考不好沒什麼！下次再多努力一點就好了，不用難過！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 1 },
        energy: -2, safety: 3, ledger: 0,
        os: "「可是我這次就已經很努力了啊，下次要怎麼更努力…」",
        note: "語氣很溫和，但『下次再多努力』常讓已經努力過的孩子覺得無力。"
      },
      {
        id: "F2A5", role: "subtle",
        text: "「考卷拿出來給我看看，你是粗心算錯還是前面觀念沒弄懂？趁早訂正比較重要。」",
        lights: { zhen: 2, shan: 2, shi: 0, yi: 1 },
        energy: -5, safety: -7, ledger: 0,
        os: "「書包都還沒放下就要立刻被檢討考卷，好想逃回房間…」",
        note: "非常有責任感的做法，但跳過情緒直接進入訂正，會讓孩子更害怕開口。"
      },
      {
        id: "F2A6", role: "subtle",
        text: "「是不是這禮拜手機滑比較久，或是睡太晚精神不好才寫錯？」",
        lights: { zhen: 2, shan: 1, shi: 0, yi: 0 },
        energy: -6, safety: -9, ledger: 0,
        os: "「每次考不好就先怪手機，早知道就不主動講了…」",
        note: "聽起來像在幫忙找原因，實則像在偵訊定罪，容易關上親子對話大門。"
      }
    ],
    cardsB: [
      {
        id: "F2B1", role: "best",
        text: "「先去洗手吃點水果休息一下，等晚上吃完飯心情好一點，我們再一起看哪裡卡住。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「好！先吃水果，吃完飯我再拿考卷出來一起看！」",
        note: "先給喘息空間，再約好一起面對，既不縱容也不急著審判。"
      },
      {
        id: "F2B2", role: "funny",
        text: "「走，我們先去冰箱找布丁壓壓驚，畢竟空著肚子是沒辦法跟數學和解的！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈好喔！先吃布丁！」",
        note: "溫暖搞笑的減壓法，孩子會覺得很安全，記得晚點再約時間看考卷。"
      },
      {
        id: "F2B3", role: "funny",
        text: "「其實我以前念書的時候數學也考過超驚人的分數，要不要聽我自爆黑歷史？」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「真的假的？！快講給我聽！」",
        note: "自嘲黑歷史很能拉近距離，但記得最後還是要回到陪伴孩子。"
      },
      {
        id: "F2B4", role: "subtle",
        text: "「這週末我陪你把這章節的題目重新寫一遍，一定可以把觀念補起來！」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 1 },
        energy: -5, safety: 3, ledger: 1,
        os: "「謝謝…不過週末原本想稍微休息一下的…」",
        note: "熱心陪伴出發點很好，但沒先問孩子節奏就直接排滿週末，略微沉重。"
      },
      {
        id: "F2B5", role: "subtle",
        text: "「全班平均大概幾分啊？如果大家都考不好，那你這個分數其實也還好啦！」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 0 },
        energy: -2, safety: -2, ledger: 0,
        os: "「可是我還是不太會寫那幾題啊…」",
        note: "把焦點轉向跟全班比較，反而忽略了孩子自己對不會寫的在意。"
      },
      {
        id: "F2B6", role: "subtle",
        text: "「要不要幫你多找一個數學家教？不然我下班回來每天晚上緊盯你寫評量！」",
        lights: { zhen: 1, shan: 2, shi: 0, yi: 0 },
        energy: -12, safety: -5, ledger: 2,
        os: "「只是考砸一次就要被緊盯加補習，下次我真的不敢說了…」",
        note: "焦慮驅動的過度介入，讓父母跟孩子雙雙陷入高耗電迴圈。"
      }
    ]
  },
  {
    id: 3,
    pool: "empathy",
    category: "慰喻接住",
    label: "長輩抱怨",
    title: "《爸媽嫌醫院掛號等超久》",
    sender: "剛看診完打電話來的爸媽",
    text: "「現在去醫院看個病麻煩死了！掛號還要用手機什麼 App，現場等了兩個小時才看五分鐘，真是越來越搞不懂現在的東西！」",
    cardsA: [
      {
        id: "F3A1", role: "best",
        text: "「等了兩個小時才看五分鐘真的超累人，加上手機介面又小，難怪你會這麼煩。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「對嘛！字又小又一直跳畫面，坐到腰都痠了！」",
        note: "精準接住長輩『久等身體累』與『跟不上數位系統的挫折』，瞬間消氣一半。"
      },
      {
        id: "F3A2", role: "funny",
        text: "「現在醫院的 App 設計得比飛船儀表板還複雜，連我年輕人點進去都要找三分鐘耶！」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 1 },
        energy: 1, safety: 5, ledger: 0,
        os: "「哈哈真的喔？我還以為只有我看不懂！」",
        note: "用幽默幫長輩卸下『我老了不懂』的自卑，很暖，差一點就滿分。"
      },
      {
        id: "F3A3", role: "funny",
        text: "「等兩小時看五分鐘，算起來平均等二十四分鐘換一分鐘，這比排人氣拉麵店還硬耶！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈哪有人拿看病比排拉麵的啦，不過真的等超久！」",
        note: "輕鬆有趣的比喻，能逗長輩笑一下，再補一句關心身體會更貼心。"
      },
      {
        id: "F3A4", role: "subtle",
        text: "「大醫院本來人都超多啦，醫生病人看不完也沒辦法，至少有平安看到診就好！」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 0 },
        energy: -2, safety: -1, ledger: 0,
        os: "「我知道醫生忙啊，我就只是想跟你抱怨一下等好累嘛…」",
        note: "客觀替醫院解釋沒錯，但長輩當下只是想被體貼，不想聽公道話。"
      },
      {
        id: "F3A5", role: "subtle",
        text: "「我上次不是有教你怎麼在手機上看診進度嗎？出門前先看號碼就不用在現場乾等了！」",
        lights: { zhen: 2, shan: 2, shi: 0, yi: 0 },
        energy: -5, safety: -8, ledger: 0,
        os: "「我就忘記按哪裡了嘛，講得好像我故意不學一樣…」",
        note: "看似提醒省時間的方法，實則讓長輩覺得自己記性差又被唸。"
      },
      {
        id: "F3A6", role: "subtle",
        text: "「那醫生剛剛看完怎麼說？藥單有沒有拿齊？報告數值都正常嗎？」",
        lights: { zhen: 2, shan: 2, shi: 0, yi: 1 },
        energy: -4, safety: -3, ledger: 0,
        os: "「都正常啦，我還沒講完今天有多累你就一直問藥單…」",
        note: "出於關心直接跳進任務核對，略過了長輩想被心疼的情緒。"
      }
    ],
    cardsB: [
      {
        id: "F3B1", role: "best",
        text: "「今天跑醫院辛苦了，先回家坐著喝杯溫水休息。下次要回診前跟我說一聲，我幫你把看診進度設在手機桌面！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「好喔謝謝你！設在桌面我就好找多了！」",
        note: "先安撫今天辛苦，再提供具體又省力的小幫忙，完全不造成壓力。"
      },
      {
        id: "F3B2", role: "funny",
        text: "「下次去醫院前我幫你把那個查詢按鈕的圖示放到跟麻將牌一樣大，保證一秒點中！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈哈放那麼大我手機螢幕只剩一顆按鈕啦！」",
        note: "可愛的親子互動幽默，長輩聽了會很開心。"
      },
      {
        id: "F3B3", role: "funny",
        text: "「既然等了兩小時，今天回家就理直氣壯地把煮晚飯外包給巷口便當店吧！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈這提議不錯，今天真的不想開火了！」",
        note: "幽默勸休息很討喜，輕鬆無壓。"
      },
      {
        id: "F3B4", role: "subtle",
        text: "「週末我回家再一步一步教你用那個醫院 App，多練幾次就會很順手了！」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 1 },
        energy: -3, safety: 3, ledger: 0,
        os: "「好啦…（心裡其實有點怕到時候學不會又被嫌慢）」",
        note: "很有孝心想教會爸媽，但不如先幫他們把流程簡化來得零壓力。"
      },
      {
        id: "F3B5", role: "subtle",
        text: "「不然以後你每次回診我都跟公司請特休專程載你去、全程陪你等好了！」",
        lights: { zhen: 1, shan: 2, shi: 0, yi: 0 },
        energy: -14, safety: 2, ledger: 2,
        os: "「不用一直請假啦，害你扣薪水我反而更過意不去…」",
        note: "過度犧牲自己工作時間，不只累垮自己，長輩心裡也會不安。"
      },
      {
        id: "F3B6", role: "subtle",
        text: "「下次記得早點去或是改掛下午診，上午診老人家最多本來就會等比較久。」",
        lights: { zhen: 2, shan: 2, shi: 0, yi: 0 },
        energy: -3, safety: -5, ledger: 0,
        os: "「我知道啦，但這位醫師就只有上午有診嘛…」",
        note: "沒先了解實際狀況就給建議，容易變成不對症的叮嚀。"
      }
    ]
  },
  {
    id: 4,
    pool: "empathy",
    category: "慰喻接住",
    label: "回家玄關",
    title: "《伴侶下班狂吐主管苦水》",
    sender: "剛進門換拖鞋的伴侶",
    text: "伴侶一進家門就邊放包包邊激動地說：「我們主管今天真的超誇張，明明上週說好照 A 方案，今天開會竟然當眾問我為什麼沒做 B 方案！」",
    cardsA: [
      {
        id: "F4A1", role: "best",
        text: "「上週明明說好照 A 方案，今天卻當眾反悔，這換作誰都會氣炸吧！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「對嘛！我明明照他的意思做，結果搞得像我沒聽懂一樣！」",
        note: "直接站在伴侶的情緒同一側，精準複述他最氣的點。"
      },
      {
        id: "F4A2", role: "funny",
        text: "「你們主管的記憶體是不是每週一早上九點都會自動格式化重來？」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈哈真的！每次開會都像全新開機一樣！」",
        note: "幽默吐槽能逗笑伴侶，稍微順一下氣，再補一句同理就更完美。"
      },
      {
        id: "F4A3", role: "funny",
        text: "「聽起來你主管非常適合去演懸疑劇，因為永遠沒人猜得到他下一集要改什麼劇本。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈而且我還是那個永遠被劇情反轉坑到的苦情配角！」",
        note: "好笑的比喻能緩和剛進門的火氣，但別忘了認真聽完他的委屈。"
      },
      {
        id: "F4A4", role: "subtle",
        text: "「主管是不是同時管太多案子把 A 跟 B 搞混了？你當時有提醒他上週的紀錄嗎？」",
        lights: { zhen: 2, shan: 2, shi: 0, yi: 1 },
        energy: -5, safety: -7, ledger: 0,
        os: "「我剛進家門還沒坐下，你怎麼先幫主管找理由又檢討我有沒有提醒他…」",
        note: "立刻進入理性辦案模式，最容易讓回家想取暖的伴侶一秒熄火。"
      },
      {
        id: "F4A5", role: "subtle",
        text: "「好啦好啦別氣了，回家就不要再想公司的事了，越講只會越生氣喔！」",
        lights: { zhen: 1, shan: 2, shi: 0, yi: 0 },
        energy: -3, safety: -7, ledger: 0,
        os: "「我都還沒講完三句你就不想聽了喔…」",
        note: "看似體貼不想讓他氣壞身體，實際上把對方的傾訴門直接關上。"
      },
      {
        id: "F4A6", role: "subtle",
        text: "「以後跟這種善變的主管開會，記得每次都要寄會議紀錄給他確認，才不會吃虧！」",
        lights: { zhen: 2, shan: 2, shi: 0, yi: 1 },
        energy: -4, safety: -5, ledger: 0,
        os: "「我知道要留紀錄啊，現在只是想罵一下都不行嗎…」",
        note: "建議完全正確，但在玄關換鞋的那十秒講出來就是不對時機。"
      }
    ],
    cardsB: [
      {
        id: "F4B1", role: "best",
        text: "「先去洗洗手坐下來，你想邊吃飯邊把這件荒謬事講完，還是先休息一下再聊都行！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「好，我洗個手就來把整件事跟你從頭吐槽一遍！」",
        note: "不急著當軍師，穩穩給出一個可以安心倒垃圾的空間。"
      },
      {
        id: "F4B2", role: "funny",
        text: "「來，沙發上那顆抱枕今天正式授權給你當出氣筒，拍三下就能自動降壓！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈這顆抱枕好無辜喔，但有比較消氣了！」",
        note: "可愛又輕鬆的居家小幽默，緩和氣氛很有用。"
      },
      {
        id: "F4B3", role: "funny",
        text: "「為了補償你今天的驚嚇，我宣布晚餐桌上的那塊雞腿自動升級歸你！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈哈雞腿歸我這招太有效了，謝謝！」",
        note: "很討喜的夫妻／伴侶日常幽默。"
      },
      {
        id: "F4B4", role: "subtle",
        text: "「那明天上班你打算怎麼回他？要不要等等一起想一個不傷和氣的說法？」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 2 },
        energy: -3, safety: 4, ledger: 0,
        os: "「嗯，等等吃飽飯再來想好了，現在腦袋還熱熱的。」",
        note: "很願意並肩作戰，若先留一點單純抱怨的時間會更順耳。"
      },
      {
        id: "F4B5", role: "subtle",
        text: "邊滑手機邊回：「真的喔，超誇張的，那後來呢？」",
        lights: { zhen: 0, shan: 1, shi: 0, yi: 0 },
        energy: -4, safety: -9, ledger: 0,
        os: "「你眼睛根本沒離開手機螢幕，算了我不講了。」",
        note: "缺少『注意力布施』，嘴巴在應聲卻讓伴侶覺得自己像在對空氣說話。"
      },
      {
        id: "F4B6", role: "subtle",
        text: "「這主管太扯了啦！你明天直接離職算了，家裡開銷我先一個人撐著沒關係！」",
        lights: { zhen: 0, shan: 2, shi: 0, yi: 0 },
        energy: -12, safety: 1, ledger: 2,
        os: "「欸冷靜一點啦，我只是抱怨一下，沒必要突然裸辭造成你壓力…」",
        note: "情緒跟著過頭而開出超出負荷的承諾，反而讓雙方都變緊張。"
      }
    ]
  },
  {
    id: 5,
    pool: "empathy",
    category: "慰喻接住",
    label: "手足來電",
    title: "《弟妹打來說覺得人生很卡》",
    sender: "晚上打電話來的弟弟／妹妹",
    text: "「最近上班覺得好沒動力，想換工作又怕越換越差，覺得自己好像卡在一個不知道往哪走的狀態…」",
    cardsA: [
      {
        id: "F5A1", role: "best",
        text: "「卡在想走又怕換不好的中間地帶，真的會每天都很耗心神。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「對！就是那種不上不下的懸空感最累人！」",
        note: "準確說出『卡住』本身的消耗感，讓手足感覺你懂他，而不是居高臨下。"
      },
      {
        id: "F5A2", role: "funny",
        text: "「恭喜你正式進入二十五到三十五歲人類必經的『人生系統更新卡在 67%』階段！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈卡在 67% 也太精準了，那請問什麼時候才會跑完啊？」",
        note: "幽默正常化人生迷惘，能讓氣氛輕鬆不少，再補點真誠傾聽更好。"
      },
      {
        id: "F5A3", role: "funny",
        text: "「其實大部分成年人看起來走得很穩，私底下也都是邊走邊開 Google 地圖重新規劃路線啦！」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 1 },
        energy: 1, safety: 5, ledger: 0,
        os: "「哈哈這比喻讓我安心好多，原來大家都在重新規劃路線！」",
        note: "有智慧又好笑的比喻，很溫暖，只差沒先直接複述他此刻的糾結。"
      },
      {
        id: "F5A4", role: "subtle",
        text: "「其實你現在這份工作福利還不錯啦，很多人想進去還進不去，先待著比較穩喔！」",
        lights: { zhen: 2, shan: 2, shi: 0, yi: 0 },
        energy: -3, safety: -6, ledger: 0,
        os: "「我知道算穩定啊，但每天上班不開心也是真的嘛…」",
        note: "站在兄姊角度給穩妥建議，卻不小心把對方的真實迷惘壓下去。"
      },
      {
        id: "F5A5", role: "subtle",
        text: "「你列一張表把現職跟想換的優缺點寫出來比較啊，光用想的只會越想越亂。」",
        lights: { zhen: 2, shan: 2, shi: 0, yi: 1 },
        energy: -4, safety: -5, ledger: 0,
        os: "「我現在連自己想要什麼都還很模糊，還沒辦法列優缺點表啦…」",
        note: "方法很理性，但在對方還沒整理好情緒前直接給作業，容易有距離感。"
      },
      {
        id: "F5A6", role: "subtle",
        text: "「不要想太多啦，工作本來就只是為了賺錢，下班培養個興趣就不會覺得卡了！」",
        lights: { zhen: 1, shan: 2, shi: 0, yi: 0 },
        energy: -2, safety: -6, ledger: 0,
        os: "「聽起來好像覺得我太挑剔一樣…」",
        note: "把對方的生涯困惑簡化成『想太多』，容易讓手足下次不再打來談心。"
      }
    ],
    cardsB: [
      {
        id: "F5B1", role: "best",
        text: "「不用急著這禮拜就做決定，你現在想先跟我把心裡的糾結講一講，還是一起慢慢盤點選項？」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「先讓我把最近覺得很卡的幾件事講出來就好，謝謝你聽我說！」",
        note: "把主導權還給手足，當個穩定的聽眾而不是替他決定人生的導師。"
      },
      {
        id: "F5B2", role: "funny",
        text: "「不然這週末我們去吃頓吃到飽，讓胃先充實起來，人生卡住的事下週再說！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈吃飽再說聽起來滿有道理的，週末約！」",
        note: "可愛又輕鬆的手足邀約，暖心但不算直接回應到他的問題。"
      },
      {
        id: "F5B3", role: "funny",
        text: "「要不我幫你擲個硬幣？正面留著、反面換工作，如果立起來就去環遊世界！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈哈硬幣哪會立起來啦，不過笑完沒那麼焦慮了！」",
        note: "幽默感讓電話那頭輕鬆很多，但還是要問問他真正需要什麼。"
      },
      {
        id: "F5B4", role: "subtle",
        text: "「不管你最後決定留還是換，我都支持你，慢慢想清楚就好！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 1 },
        energy: 2, safety: 7, ledger: 0,
        os: "「謝謝你，有這句話安心多了！」",
        note: "溫和又有支持感，已經非常穩妥。"
      },
      {
        id: "F5B5", role: "subtle",
        text: "「這件事先不要跟爸媽講喔，不然他們又會擔心東擔心西一直唸你。」",
        lights: { zhen: 2, shan: 2, shi: 0, yi: 0 },
        energy: -3, safety: -3, ledger: 0,
        os: "「知道啦，我就是不敢跟爸媽講才打給你的…」",
        note: "雖是好意提醒，但突然提起爸媽反而又把家庭壓力搬回通話裡。"
      },
      {
        id: "F5B6", role: "subtle",
        text: "「你把履歷傳給我，我這週末幫你全部重寫一遍再幫你篩選十家公司！」",
        lights: { zhen: 1, shan: 2, shi: 0, yi: 0 },
        energy: -13, safety: 2, ledger: 2,
        os: "「不用這麼大工程啦，我其實還沒確定要不要換工作…」",
        note: "兄姊包辦魂發作，既消耗自己假日也替對方做了還沒準備好的決定。"
      }
    ]
  },
  {
    id: 6,
    pool: "empathy",
    category: "慰喻接住",
    label: "廚房插曲",
    title: "《媽媽打破碗自責變老沒用》",
    sender: "在廚房不小心打破碗的媽媽",
    text: "洗碗時不小心手滑摔破一個瓷碗，媽媽蹲下來看著碎片悶悶地說：「唉，年紀大了手腳越來越不靈光，連個碗都拿不穩…」",
    cardsA: [
      {
        id: "F6A1", role: "best",
        text: "先確認她的手：「有沒有割到？碗滑手摔破誰都會遇到，剛那聲響一定嚇一跳吧。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「沒割到啦，真的嚇了一跳，還好你沒唸我！」",
        note: "先關心人而非碗，並把意外正常化，瞬間接住長輩面對衰老的脆弱。"
      },
      {
        id: "F6A2", role: "funny",
        text: "「沒事沒事，這叫『歲歲平安』！而且那個舊碗剛好缺了一小角，它自己決定退休了！」",
        lights: { zhen: 1, shan: 2, shi: 2, yi: 1 },
        energy: 1, safety: 6, ledger: 0,
        os: "「哈哈你很會說話欸，確實那碗也用好幾年了！」",
        note: "超經典討喜的台灣吉祥話幽默，長輩很吃這套，先確認沒割傷會更滿分。"
      },
      {
        id: "F6A3", role: "funny",
        text: "「洗碗精太滑了啦，根本是洗碗精的陰謀，跟我媽的握力一點關係都沒有！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈哪有洗碗精的陰謀啦，不過被你逗笑了！」",
        note: "可愛幽默的護航，能迅速化解自責氣氛。"
      },
      {
        id: "F6A4", role: "subtle",
        text: "「哪有老！你平常煮飯做家事比我俐落多了，不要這樣亂講自己！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 1 },
        energy: -2, safety: 4, ledger: 0,
        os: "「嘴真甜啦…不過我自己真的覺得體力跟以前不太一樣了。」",
        note: "出發點很暖，但立刻否認她的老化感受，有時會讓長輩覺得沒地方說心裡話。"
      },
      {
        id: "F6A5", role: "subtle",
        text: "「跟你說過洗碗要戴防滑手套啊，手上有泡泡沒戴手套本來就很容易滑掉！」",
        lights: { zhen: 2, shan: 2, shi: 0, yi: 0 },
        energy: -4, safety: -8, ledger: 0,
        os: "「我知道要戴手套啊，剛破一個碗就被唸…」",
        note: "關心安全卻用責備口氣說出來，讓本來就自責的媽媽更難受。"
      },
      {
        id: "F6A6", role: "subtle",
        text: "「一個碗才幾十塊而已，破了再買就有，有什麼好難過的啦！」",
        lights: { zhen: 2, shan: 1, shi: 0, yi: 0 },
        energy: -2, safety: -6, ledger: 0,
        os: "「我又不是心疼那幾十塊，我是覺得自己手腳越來越不中用…」",
        note: "只看見『碗的價格』，沒看見長輩背後對『變老』的失落感。"
      }
    ],
    cardsB: [
      {
        id: "F6B1", role: "best",
        text: "拿掃把幫忙把碎片掃乾淨包好：「你先去客廳坐著，地上交給我清，等下一起喝杯熱茶！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「謝謝你，手不用一直碰碎片安心多了！」",
        note: "直接用一個溫和的身施接手危險的清理，不說教、不囉唆。"
      },
      {
        id: "F6B2", role: "funny",
        text: "「趁這個機會週末一起去挑一組超輕又摔不破的新花色餐具，順便逛街喝下午茶！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 1 },
        energy: 0, safety: 5, ledger: 0,
        os: "「哈哈好啊，剛好我也想逛逛看新碗盤！」",
        note: "把小意外變成溫馨約會，有趣又討喜。"
      },
      {
        id: "F6B3", role: "funny",
        text: "「我先去拿掃把來拯救地板，請媽媽先退回客廳安全指揮中心！」",
        lights: { zhen: 1, shan: 2, shi: 2, yi: 0 },
        energy: 1, safety: 5, ledger: 0,
        os: "「哈哈好喔，那指揮官先去沙發坐著了！」",
        note: "輕鬆幽默地請長輩退開免得踩到碎片，既安全又歡樂。"
      },
      {
        id: "F6B4", role: "subtle",
        text: "「這批瓷碗其實滿重的，改天我買幾個輕一點的碗回來，洗起來手腕比較輕鬆。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 2, safety: 8, ledger: 0,
        os: "「對耶這個碗真的比較厚重，謝謝你這麼細心！」",
        note: "從改善工具出發而不是檢討人，體貼又實用。"
      },
      {
        id: "F6B5", role: "subtle",
        text: "「以後晚飯後的碗都不要你洗了，全部留著我下班回來洗就好！」",
        lights: { zhen: 0, shan: 2, shi: 0, yi: 0 },
        energy: -11, safety: -2, ledger: 2,
        os: "「不用這樣啦，我還沒老到連碗都不能洗喔…」",
        note: "一時心急全數接管，有時反而讓長輩更有『我真的沒用了』的失落感。"
      },
      {
        id: "F6B6", role: "subtle",
        text: "擔心地說：「你最近是不是手比較沒力？要不要下週我帶你去醫院檢查一下神經內科？」",
        lights: { zhen: 1, shan: 2, shi: 0, yi: 0 },
        energy: -5, safety: -7, ledger: 0,
        os: "「只是手滑打破一個碗就要去掛神經內科，聽起來好可怕…」",
        note: "把一次單純手滑過度醫療化，反而加重長輩對衰老的恐懼。"
      }
    ]
  },
  {
    id: 7,
    pool: "empathy",
    category: "慰喻接住",
    label: "睡前談心",
    title: "《孩子跟同學鬧翻不想上學》",
    sender: "低著頭的孩子",
    text: "晚飯後孩子小聲說：「今天下課我跟原本最好的朋友吵架了，他跑去跟別人玩不理我，我明天不想去學校…」",
    cardsA: [
      {
        id: "F7A1", role: "best",
        text: "「跟平常最好的朋友鬧翻又被冷落，心裡一定又孤單又難受。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「對…我一整節課都覺得好孤單，連下課都不知道要去哪裡。」",
        note: "先接住孩子被排擠與孤單的痛，他才願意接著告訴你發生了什麼。"
      },
      {
        id: "F7A2", role: "funny",
        text: "「朋友吵架就像手機暫時斷訊一樣，現在可能只剩一格訊號，等氣消就會重新連線囉？」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「可是我怕他永遠都不想跟我重新連線了…」",
        note: "可愛的比喻能稍微放鬆氣氛，但沒先接住孩子害怕失去朋友的恐懼。"
      },
      {
        id: "F7A3", role: "funny",
        text: "「那明天我先借你一件隱形斗篷去學校，只在上課的時候現身好不好？」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈哪有隱形斗篷啦！不過如果是真的就好了…」",
        note: "童趣幽默能逗笑孩子，但笑完還是需要大人穩穩陪伴。"
      },
      {
        id: "F7A4", role: "subtle",
        text: "「小朋友吵架隔天就和好了啦，班上還有那麼多其他同學，不用為了他不想去上學！」",
        lights: { zhen: 1, shan: 2, shi: 0, yi: 0 },
        energy: -3, safety: -7, ledger: 0,
        os: "「可是對我來說這件事現在真的很大，不是隔天就沒事啦…」",
        note: "用大人的視角輕描淡寫，容易讓孩子覺得自己的傷心不被當一回事。"
      },
      {
        id: "F7A5", role: "subtle",
        text: "「你們是因為什麼事吵架？你先跟我說清楚，是不是你講話太衝惹到人家？」",
        lights: { zhen: 2, shan: 2, shi: 0, yi: 0 },
        energy: -5, safety: -8, ledger: 0,
        os: "「我才剛開口，你怎麼就先懷疑是我的錯…」",
        note: "急著釐清對錯跟檢討自己孩子，會讓孩子覺得回家也沒有避風港。"
      },
      {
        id: "F7A6", role: "subtle",
        text: "「他不跟你玩也沒關係，明天媽媽去跟老師說一下，請老師幫忙調座位！」",
        lights: { zhen: 1, shan: 2, shi: 0, yi: 0 },
        energy: -7, safety: -6, ledger: 1,
        os: "「不要找老師啦！這樣全班都知道我告狀，明天更尷尬…」",
        note: "大人立刻想衝去代為處理，反而剝奪孩子的自主感並加重同儕壓力。"
      }
    ],
    cardsB: [
      {
        id: "F7B1", role: "best",
        text: "「你願意的話，可以慢慢跟我講今天發生什麼事；如果現在不想細講，我先陪你安靜坐一下也可以。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「那我跟你說喔，其實是因為今天午休的時候…」",
        note: "給孩子無壓力的傾訴安全網，讓他自己決定步調。"
      },
      {
        id: "F7B2", role: "funny",
        text: "「我們先來吃兩塊餅乾補充勇氣值，吃完再決定明天要用哪一招面對他！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈好，餅乾可以吃巧克力口味的嗎？」",
        note: "溫暖可愛的過渡方式，氣氛很安全。"
      },
      {
        id: "F7B3", role: "funny",
        text: "「不然我們等下一起演一次『酷酷路過但其實心裡想和好』的奧斯卡小劇場？」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈哈好尷尬喔誰要演這個啦！」",
        note: "輕鬆搞笑能幫孩子轉念，但先聽完原因再練習會更對症。"
      },
      {
        id: "F7B4", role: "subtle",
        text: "「明天去學校時，你可以試著先跟他說一句『昨天我也有點激動』，說不定就和好了！」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 1 },
        energy: -3, safety: 2, ledger: 0,
        os: "「可是我還沒說清楚今天到底發生什麼事，也不一定是我的錯啊…」",
        note: "教導溝通技巧很有善意，但還沒聽完前因後果就急著給劇本太早了。"
      },
      {
        id: "F7B5", role: "subtle",
        text: "「那你明天還是要乖乖去上學喔，不能因為跟同學吵架就請假逃避問題。」",
        lights: { zhen: 2, shan: 1, shi: 0, yi: 0 },
        energy: -4, safety: -7, ledger: 0,
        os: "「好啦我知道要去上學，但現在講這個讓我明天更害怕了…」",
        note: "道理沒錯，但在情緒剛冒頭時立刻立規矩，會讓孩子關上心門。"
      },
      {
        id: "F7B6", role: "subtle",
        text: "「那種動不動就不理人的朋友不要也罷，你以後不要理他了，去交別的新朋友！」",
        lights: { zhen: 1, shan: 1, shi: 0, yi: 0 },
        energy: -4, safety: -5, ledger: 0,
        os: "「可是我們以前真的很好啊，我其實還是想跟他當朋友…」",
        note: "大人急著幫忙選邊站切割，反而沒聽見孩子心裡其實還在乎那份友誼。"
      }
    ]
  },
  {
    id: 8,
    pool: "empathy",
    category: "慰喻接住",
    label: "餐桌意外",
    title: "《伴侶精心煮的晚餐不小心燒焦》",
    sender: "端菜上桌一臉沮喪的伴侶",
    text: "伴侶花了一個多小時照食譜煮紅燒肉，結果顧接一通電話不小心收汁燒焦了，端上桌時臉色超沮喪說：「完蛋了，煮焦了，浪費這麼多食材跟時間…」",
    cardsA: [
      {
        id: "F8A1", role: "best",
        text: "「你站廚房忙了一個多小時才不小心燒焦，一定超心疼又懊惱的！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「對啊！我連蔥薑蒜都切超久，就差最後五分鐘…」",
        note: "先看見他這一個多小時的用心與此刻的懊惱，不急著說教也不硬演好吃。"
      },
      {
        id: "F8A2", role: "funny",
        text: "「這不叫燒焦，在法式高級餐廳這叫做『法式煙燻焦糖脆皮風味』，外面賣超貴喔！」",
        lights: { zhen: 1, shan: 2, shi: 2, yi: 1 },
        energy: 1, safety: 6, ledger: 0,
        os: "「哈哈哈什麼焦糖脆皮啦，謝謝你幫我取這麼高級的名字！」",
        note: "超討喜的廚房神圓場，一秒化解沮喪氣氛！"
      },
      {
        id: "F8A3", role: "funny",
        text: "「至少鍋子跟廚房都還健在，消防車沒有來按門鈴，今天算圓滿達成任務！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈你對我的廚藝標準也設太低了吧！」",
        note: "幽默歸幽默，但稍微有點虧到對方的廚藝，要看交情。"
      },
      {
        id: "F8A4", role: "subtle",
        text: "「沒關係啦把上面沒焦的部分夾出來還是可以吃！反正家常菜本來就這樣。」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 1 },
        energy: 0, safety: 4, ledger: 0,
        os: "「好吧…其實我原本想讓你吃一頓很棒的晚餐的。」",
        note: "務實溫和，算是不錯的接話，若先肯定他忙了一小時的心意會更暖。"
      },
      {
        id: "F8A5", role: "subtle",
        text: "「收汁的時候火真的要轉最小而且不能離開爐台，接電話前先關火就不會焦了啦。」",
        lights: { zhen: 2, shan: 2, shi: 0, yi: 0 },
        energy: -4, safety: -9, ledger: 0,
        os: "「我知道接電話要先關火啊，現在講這個是來當料理評審嗎…」",
        note: "烹飪常識完全正確，但在對方正沮喪的餐桌旁教學，殺傷力極強。"
      },
      {
        id: "F8A6", role: "subtle",
        text: "夾了一口黑掉的肉硬吞下去說：「不會啊超好吃的！完全沒有焦味！」",
        lights: { zhen: 0, shan: 2, shi: 1, yi: 0 },
        energy: -5, safety: 1, ledger: 1,
        os: "「我自己都聞得到焦味了，不要為了安慰我硬吃烤焦的東西啦…」",
        note: "過度違背事實的討好硬吃，既不健康也讓對方覺得你在演戲。"
      }
    ],
    cardsB: [
      {
        id: "F8B1", role: "best",
        text: "「另外兩道青菜跟湯看起來都超香！把上面沒焦的肉夾出來配飯，這頓還是超豐盛，鍋子等下我來泡水刷！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「聽到你幫我泡鍋子整個鬆一口氣！快趁熱吃其他兩道！」",
        note: "真實稱讚沒焦的菜（慶悅語）加上主動分擔刷焦鍋（身施），滿分！"
      },
      {
        id: "F8B2", role: "funny",
        text: "「把沒焦的救出來當主角，另外順手叫一份外送鹹酥雞來當救援投手，今晚雙主菜！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈雙主菜太豪華了吧，好，馬上點！」",
        note: "歡樂的補救方案，輕鬆有趣。"
      },
      {
        id: "F8B3", role: "funny",
        text: "「來，我們給這個焦鍋舉行一分鐘默哀，然後用小蘇打粉展開絕地大搶救！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈好啦小蘇打粉在流理台下面，麻煩你了！」",
        note: "幽默帶點實際行動，氣氛很輕鬆。"
      },
      {
        id: "F8B4", role: "subtle",
        text: "「沒事啦，不然我們現在直接出門去巷口吃麵，這鍋倒掉算了別勉強吃。」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 1 },
        energy: -1, safety: 2, ledger: 0,
        os: "「好吧…雖然我還有另外煮兩道菜沒焦，但去吃麵也行…」",
        note: "想幫對方解圍，但一併放棄了另外兩道沒焦的心血菜，稍微可惜。"
      },
      {
        id: "F8B5", role: "subtle",
        text: "「以後紅燒肉這種要顧火的菜還是週末我們兩個都在家的時候再煮比較好啦。」",
        lights: { zhen: 2, shan: 1, shi: 0, yi: 0 },
        energy: -3, safety: -6, ledger: 0,
        os: "「意思是我平日一個人就煮不好囉…」",
        note: "看似務實建議，在剛失敗的當下聽起來卻像質疑對方能力。"
      },
      {
        id: "F8B6", role: "subtle",
        text: "「唉這口新買的不沾鍋不知道會不會刷壞，我先去幫你看看塗層有沒有刮傷。」",
        lights: { zhen: 2, shan: 0, shi: 0, yi: 0 },
        energy: -4, safety: -9, ledger: 0,
        os: "「原來你比較擔心鍋子而不是我的心情…」",
        note: "焦點落在物品價值而非人，直接踩中『重視物件大於重視人』的地雷。"
      }
    ]
  },
  {
    id: 9,
    pool: "empathy",
    category: "慰喻接住",
    label: "聚會返程",
    title: "《家族聚餐後伴侶覺得被酸了》",
    sender: "剛離開你親戚家的伴侶（車上）",
    text: "剛從你親戚家吃完聚餐出來，伴侶坐上車悶悶地說：「剛剛大姑在飯桌上一直問怎麼還沒買大一點的房子，聽起來好像覺得我們不夠努力…」",
    cardsA: [
      {
        id: "F9A1", role: "best",
        text: "「剛剛大姑那樣一直追問，當下坐在飯桌上真的會覺得很不舒服又委屈。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「謝謝你懂那種感覺！我不是小心眼，是真的被問到很有壓力。」",
        note: "第一時間站穩在伴侶的感受這邊，不急著替自己親戚辯護。"
      },
      {
        id: "F9A2", role: "funny",
        text: "「大姑的聊天開場白大概跟自動語音系統一樣，永遠只有『買房、生小孩、股票』三個按鈕！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈確實像自動語音系統，但下次可不可以幫我按靜音啊！」",
        note: "幽默化解一點火氣，但伴侶還需要知道你有沒有真的站在他這邊。"
      },
      {
        id: "F9A3", role: "funny",
        text: "「大姑如果這麼關心我們換大房子，下次我們把頭期款 QR Code 放飯桌正中間好了！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈哈這個點子太狠了，笑出來氣消一半！」",
        note: "幽默又挺伴侶，能讓車上氣氛鬆下來，再補一句安撫會更好。"
      },
      {
        id: "F9A4", role: "subtle",
        text: "「大姑講話一向就是這樣沒惡意啦，她只是比較關心我們住得舒不舒服而已。」",
        lights: { zhen: 2, shan: 2, shi: 0, yi: 0 },
        energy: -4, safety: -9, ledger: 0,
        os: "「每次都說她沒惡意，那覺得不舒服的我就是愛計較囉？」",
        note: "最經典的家庭地雷：急著幫自己親戚緩頰，會讓伴侶瞬間感到孤立無援。"
      },
      {
        id: "F9A5", role: "subtle",
        text: "「你聽聽就好不要往心裡去啦，反正一年才見兩次面，忍一下就過去了。」",
        lights: { zhen: 2, shan: 1, shi: 0, yi: 0 },
        energy: -3, safety: -7, ledger: 0,
        os: "「你當然覺得忍一下就過去，因為被問的不是你啊…」",
        note: "看似理性省事，實際上忽略了伴侶在陌生親戚場域裡的緊繃感。"
      },
      {
        id: "F9A6", role: "subtle",
        text: "「剛剛我在旁邊其實也有點尷尬，但我怕當場頂撞長輩大家面子掛不住才沒接話…」",
        lights: { zhen: 2, shan: 1, shi: 0, yi: 0 },
        energy: -5, safety: -5, ledger: 0,
        os: "「所以你現在是在解釋自己的難處，要我反過來體諒你嗎？」",
        note: "急著為自己剛剛沒出聲辯護，把焦點從伴侶的委屈拉回自己身上。"
      }
    ],
    cardsB: [
      {
        id: "F9B1", role: "best",
        text: "「剛才我沒第一時間幫你把話題岔開是我的疏忽，下次長輩再問房子跟錢的事，統一交給我來擋！現在先去買杯你愛喝的飲料！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「聽到你這樣說我完全消氣了！有你當隊友真的好安心！」",
        note: "承擔起自己親戚的溝通界線，給出明確的下次做法與當下補償。"
      },
      {
        id: "F9B2", role: "funny",
        text: "「下次我們出發前先約好暗號，只要我摸一下耳朵，你就立刻假裝去接一通超急的電話溜去陽台！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈暗號聽起來像特務出任務，好像不錯玩！」",
        note: "有團隊感的幽默招數，氣氛輕鬆不少。"
      },
      {
        id: "F9B3", role: "funny",
        text: "「走，現在去吃一份最邪惡的鹽酥雞，把剛剛飯桌上的壓力全部油炸掉！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「好！我要點雞皮跟甜不辣！」",
        note: "療癒又搞笑的轉移注意力，但別忘了順口約定下次怎麼應對。"
      },
      {
        id: "F9B4", role: "subtle",
        text: "「那下次如果她再問，我們就一起笑笑說『還在慢慢存錢中』帶過好不好？」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 2 },
        energy: -1, safety: 5, ledger: 0,
        os: "「好吧，至少我們兩個人口徑一致比較不會尷尬。」",
        note: "務實的共同策略，若能由你主動承擔主要回應會讓伴侶更安心。"
      },
      {
        id: "F9B5", role: "subtle",
        text: "「不然以後過年大姑在的聚餐，你就都不要去了，我自己回去吃飯就好！」",
        lights: { zhen: 1, shan: 2, shi: 0, yi: 0 },
        energy: -5, safety: -3, ledger: 1,
        os: "「我不是要跟你親戚斷絕往來，我只是希望當下有人站在我這邊…」",
        note: "用極端切割代替溝通，反而容易讓雙方在未來家庭場合更緊繃。"
      },
      {
        id: "F9B6", role: "subtle",
        text: "「好啦今天陪我回親戚家辛苦你了，這週末換我去陪你家吃飯扯平！」",
        lights: { zhen: 1, shan: 1, shi: 0, yi: 0 },
        energy: -6, safety: -4, ledger: 2,
        os: "「什麼叫扯平…陪家人吃飯不是在互相記點交換好嗎？」",
        note: "把家庭相處變成『你欠我一次、我還你一次』的帳本，越算越心累。"
      }
    ]
  },
  {
    id: 10,
    pool: "empathy",
    category: "慰喻接住",
    label: "照顧壓力",
    title: "《手足照顧生病長輩快累垮》",
    sender: "連續跑醫院兩週的姊姊／哥哥",
    text: "「連續兩週下班還要跑醫院陪爸媽復健，今天又被醫生念飲食沒控制好，我覺得自己真的快撐不住了…」",
    cardsA: [
      {
        id: "F10A1", role: "best",
        text: "「下班還要連跑兩週醫院，盡心盡力還被唸，你真的已經扛太久、太累了。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「對…我覺得我已經盡力了，聽到醫生唸的那一刻真的差點崩潰。」",
        note: "看見主要照顧者的長期消耗與委屈，是最有份量的慰喻語。"
      },
      {
        id: "F10A2", role: "funny",
        text: "「你這兩週跑醫院的打卡頻率比值班護理師還高，醫院警衛應該已經認識你車牌了吧？」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 2, ledger: 0,
        os: "「哈哈警衛真的跟我點頭打招呼了…但我現在真的笑不太出來。」",
        note: "幽默雖然想幫他放鬆，但在快撐不住的臨界點上稍微顯得太輕快。"
      },
      {
        id: "F10A3", role: "funny",
        text: "「爸媽偷吃東西又被醫生抓包，你這兩週根本是在當高階特務兼家庭營養稽查員耶！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 2, ledger: 0,
        os: "「哈哈我真的管不動爸媽偷吃零食啦，好累喔…」",
        note: "輕鬆吐槽能稍微緩和一點，但還需要立刻給出實質分擔。"
      },
      {
        id: "F10A4", role: "subtle",
        text: "「辛苦了啦！爸媽身體最重要，我們當子女的這陣子就多擔待一點，加油！」",
        lights: { zhen: 2, shan: 2, shi: 0, yi: 0 },
        energy: -2, safety: -8, ledger: 0,
        os: "「說『我們多擔待』，可是這兩週每天在跑醫院的幾乎都是我啊…」",
        note: "最容易惹怒照顧者的口頭加油：只有精神喊話卻沒有實際接手。"
      },
      {
        id: "F10A5", role: "subtle",
        text: "「飲食部分你可以把清單印出來貼在冰箱上啊，這樣爸媽自己就會注意，你也不用一直唸。」",
        lights: { zhen: 2, shan: 2, shi: 0, yi: 0 },
        energy: -4, safety: -8, ledger: 0,
        os: "「我早就貼在冰箱上了好嗎！你沒在現場根本不知道有多難管…」",
        note: "遠端當指導棋，對每天在第一線的家人來說最傷感情。"
      },
      {
        id: "F10A6", role: "subtle",
        text: "「醫生講話本來就比較嚴格啦，他也是為了爸媽好，你不要太在意他的口氣。」",
        lights: { zhen: 2, shan: 2, shi: 0, yi: 0 },
        energy: -2, safety: -5, ledger: 0,
        os: "「我知道醫生是好意，但我就是已經累到極限才撐不住嘛…」",
        note: "幫醫生緩頰卻沒看見手足已經過載的警訊。"
      }
    ],
    cardsB: [
      {
        id: "F10B1", role: "best",
        text: "「這禮拜二跟週五晚上換我去陪復健，你這兩天下班直接回家睡覺休息，不要管醫院的事！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「天啊謝謝你！能有兩天晚上徹底休息我真的快感動哭了！」",
        note: "面對長期照顧疲勞，給出明確可執行的『換手排班』勝過千言萬語。"
      },
      {
        id: "F10B2", role: "funny",
        text: "「我先遠端發一張『本週特休許可證』給你，這禮拜你請假去按摩，爸媽的飲食我來幫忙盯！」",
        lights: { zhen: 1, shan: 2, shi: 2, yi: 1 },
        energy: 1, safety: 6, ledger: 0,
        os: "「哈哈好喔！那我真的要預約去按摩了！」",
        note: "幽默中帶著實際分擔，很溫暖，補上確切日期就更完美。"
      },
      {
        id: "F10B3", role: "funny",
        text: "「下次醫生再唸，你就把我的手機號碼給他，說飲食控管組長目前不在場！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 2, ledger: 0,
        os: "「哈哈我才不敢給醫生你電話啦，你還是直接來幫我輪班比較實際！」",
        note: "好笑歸好笑，照顧壓力還是需要具體分工才能真正解除。"
      },
      {
        id: "F10B4", role: "subtle",
        text: "「有需要我幫忙的地方隨時跟我說喔，能幫的我一定幫！」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 1 },
        energy: -1, safety: 2, ledger: 0,
        os: "「每次都說隨時說，結果還要我花力氣分配工作給你…」",
        note: "看似大方客氣，但把『提出需求』的負擔又丟回給已經累垮的人。"
      },
      {
        id: "F10B5", role: "subtle",
        text: "「不然我每個月多轉五千塊給你當交通跟營養費，辛苦你繼續多費心了！」",
        lights: { zhen: 2, shan: 2, shi: 0, yi: 0 },
        energy: -5, safety: -4, ledger: 2,
        os: "「我缺的不是那五千塊，我是需要有人跟我一起分擔時間跟心累…」",
        note: "只用金錢補貼而缺席分擔，容易讓照顧者覺得被外包、心更涼。"
      },
      {
        id: "F10B6", role: "subtle",
        text: "「那接下來兩個月全部換我一個人去跑醫院，你完全都不要再去了！」",
        lights: { zhen: 0, shan: 2, shi: 0, yi: 0 },
        energy: -15, safety: 1, ledger: 2,
        os: "「不用這樣全搶過去啦，我們輪流分擔才走得久…」",
        note: "從沒分擔瞬間跳到全部獨扛，容易換成自己兩個月後崩潰，長期輪班才是正解。"
      }
    ]
  }
);

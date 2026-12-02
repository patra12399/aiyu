/* =========================================
   社會人版題庫 Part 2：職場界線與勝益說 No（第 11–20 題）
   每步後台 6 張備選牌（1 best + 2 funny + 3 subtle）
   ========================================= */
window.AIYU_DATA = window.AIYU_DATA || { campus: [], work: [], family: [] };

window.AIYU_DATA.work.push(
  {
    id: 11,
    pool: "boundary",
    category: "勝益界線",
    label: "下班邀約",
    title: "《週五下班前的熱炒續攤》",
    sender: "熱情的同部門同事",
    text: "週五下午五點半，同事湊過來說：「欸！今晚大家要去吃熱炒順便小酌慶祝結案，一起來啦！」但你這週累到電量只剩 3%，只想回家躺平。",
    cardsA: [
      {
        id: "W11A1", role: "best",
        text: "「謝謝揪我！結案大家真的辛苦了，不過我這週電量徹底見底，今晚先回家充電囉。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「完全懂，這週真的超操，回家好好睡！」",
        note: "先肯定團隊結案的喜悅，再誠實說出沒電，自然又不掃興。"
      },
      {
        id: "W11A2", role: "funny",
        text: "「我今晚的社交電池只夠走到捷運站，去熱炒店大概會直接在炒空心菜旁邊休眠。」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈在炒空心菜旁邊休眠太有畫面，那你到底去不去？」",
        note: "幽默自嘲很可愛，但少了一句清楚的婉拒與感謝。"
      },
      {
        id: "W11A3", role: "funny",
        text: "「我跟家裡的沙發已經約好七點開雙人重要會議，爽約它會對我冷戰。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈好喔，祝你跟沙發開會順利！」",
        note: "搞笑婉拒滿討喜的，但稍微少了肯定大家揪團的溫度。"
      },
      {
        id: "W11A4", role: "subtle",
        text: "「不好意思喔，我今晚家裡剛好已經約好要吃飯了，下次再跟大家去！」",
        lights: { zhen: 0, shan: 2, shi: 2, yi: 1 },
        energy: -4, safety: 5, ledger: 0,
        os: "「好喔沒關係，回家吃飯比較重要！」",
        note: "職場萬用安全藉口，雖然和平，但每次都要編理由久了自己會心虛。"
      },
      {
        id: "W11A5", role: "subtle",
        text: "「好啦那我去坐一下吃兩口就好…」（心裡打算撐一小時找藉口先走）",
        lights: { zhen: 0, shan: 1, shi: 0, yi: 0 },
        energy: -13, safety: 2, ledger: 2,
        os: "「你看起來超累都在放空耶，其實累了可以直接回家啦。」",
        note: "怕被說不合群而勉強出席，不只耗光電量，自己也不開心。"
      },
      {
        id: "W11A6", role: "subtle",
        text: "「我平常下班比較不習慣去太吵的熱炒店，你們自己去吃得開心就好。」",
        lights: { zhen: 2, shan: 1, shi: 0, yi: 0 },
        energy: 0, safety: -7, ledger: 0,
        os: "「呃…好喔，那我下次就不問你了。」",
        note: "說的是實話，但語氣略帶距離感，容易讓熱心揪團的同事覺得被潑冷水。"
      }
    ],
    cardsB: [
      {
        id: "W11B1", role: "best",
        text: "「祝大家吃得開心！下週午休如果約附近新開的簡餐店記得算我一份！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「沒問題！下週午餐我第一個敲你！」",
        note: "畫出下班休息界線的同時，給出自己負擔得起的午休連結邀請。"
      },
      {
        id: "W11B2", role: "funny",
        text: "「幫我多點一盤鳳梨蝦球，我會在被窩裡遠端吸收它的精神熱量。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈沒問題，明天傳空盤照給你看！」",
        note: "輕鬆有趣的道別，氣氛不錯，就是少了點下次相聚的具體線索。"
      },
      {
        id: "W11B3", role: "funny",
        text: "「記得不要喝太晚，不然週一早上九點大家進電梯會集體眼神渙散。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 2, ledger: 0,
        os: "「哈哈今天才禮拜五耶，還有兩天可以睡啦！」",
        note: "無害嘴砲，輕鬆收尾。"
      },
      {
        id: "W11B4", role: "subtle",
        text: "「你們玩得開心喔！改天有空再一起吃飯！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 1 },
        energy: 1, safety: 5, ledger: 0,
        os: "「好喔掰掰～（『改天有空』聽起來有點像客套話）」",
        note: "省電又禮貌，已經很穩妥，補一個具體時段會更真誠。"
      },
      {
        id: "W11B5", role: "subtle",
        text: "「真的很不好意思沒跟到慶功，不然這筆飲料錢我先轉五百塊贊助大家！」",
        lights: { zhen: 1, shan: 2, shi: 0, yi: 0 },
        energy: -11, safety: 2, ledger: 2,
        os: "「不用啦幹嘛破費，不去又沒有對不起大家…」",
        note: "用花錢替拒絕『賠罪』，默默把休息變成了虧欠感。"
      },
      {
        id: "W11B6", role: "subtle",
        text: "回到家一直刷同事限動看熱炒合照，擔心自己沒去會不會明天跟不上話題。",
        lights: { zhen: 1, shan: 1, shi: 1, yi: 0 },
        energy: -10, safety: 0, ledger: 0,
        os: "「（大家吃飽聊完就散場了，根本沒在意誰沒來）」",
        note: "人都回到沙發上了，腦袋卻還在熱炒店加班監控。"
      }
    ]
  },
  {
    id: 12,
    pool: "boundary",
    category: "勝益界線",
    label: "跨部門急件",
    title: "《下班前十分鐘丟來壓線需求》",
    sender: "別部門同事（下午 5:50 傳訊）",
    text: "「哈囉！臨時需要這季的分類報表，明天早上九點開會要用，可以麻煩你幫我整理一下嗎？超感謝！」（這份至少要花兩小時）",
    cardsA: [
      {
        id: "W12A1", role: "best",
        text: "「這份報表整理起來大約需要兩小時，我現在接近下班而且明早也有排程，九點前確實趕不出來。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「喔喔了解，我沒抓好工時抱歉，那我調整一下開會資料！」",
        note: "勝益語典範：不帶情緒抱怨，直接給出客觀工時與現實限制。"
      },
      {
        id: "W12A2", role: "funny",
        text: "「我的 Excel 在下午五點五十分後會自動進入省電休眠模式，現在叫它跑報表它會抗議喔。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈別這樣啦，那你大概幾點能幫我弄好呢？」",
        note: "幽默打哈哈雖然沒撕破臉，但沒把『明天九點不行』講明確，對方會繼續追。"
      },
      {
        id: "W12A3", role: "funny",
        text: "「五點五十分收到明天九點要的報表，這算不算職場版的極限密室逃脫？」",
        lights: { zhen: 1, shan: 1, shi: 1, yi: 0 },
        energy: 0, safety: 0, ledger: 0,
        os: "「哈哈拍謝啦真的很急，拜託救我一次！」",
        note: "帶點自嘲吐槽，但還沒給出清楚的處理底線。"
      },
      {
        id: "W12A4", role: "subtle",
        text: "「我今晚可能不太方便加班耶，明天早上來我再盡量看看能不能幫你趕出來？」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 1 },
        energy: -5, safety: 4, ledger: 1,
        os: "「太好了！那明天九點前就拜託你囉！」",
        note: "口氣客氣卻留了『盡量看看』的模糊空間，結果對方直接當成你答應了。"
      },
      {
        id: "W12A5", role: "subtle",
        text: "「這個需求其實提早兩天講比較合理，每次都下班前才壓線丟過來真的很難配合。」",
        lights: { zhen: 2, shan: 1, shi: 0, yi: 1 },
        energy: -6, safety: -7, ledger: 0,
        os: "「我也是剛剛主管才臨時要的啊，口氣不用這麼衝吧…」",
        note: "說的是對的，但加上『每次』與指責感，容易演變成跨部門心結。"
      },
      {
        id: "W12A6", role: "subtle",
        text: "「好啦那我今晚留一下幫你趕出來，下不為例喔！」（內心其實氣到不行）",
        lights: { zhen: 0, shan: 1, shi: 0, yi: 0 },
        energy: -15, safety: 3, ledger: 3,
        os: "「超感謝你超罩！（下次五點五十分繼續第一個找你）」",
        note: "嘴巴說下不為例但身體還是照單全收，反而訓練對方繼續壓線丟件。"
      }
    ],
    cardsB: [
      {
        id: "W12B1", role: "best",
        text: "「我可以先把現有的原始數據連結給你應急，完整的分類整理最快明天中午前給你，這樣可以嗎？」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「有原始數據就能先開會了，明天中午前完全可以，太感謝！」",
        note: "守住下班界線的同時給出具體替代方案，專業、省電又好配合。"
      },
      {
        id: "W12B2", role: "funny",
        text: "「如果你們開會只要看大概趨勢，我可以現在用三秒鐘口頭報給你聽：就是『有高有低』！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 2, ledger: 0,
        os: "「哈哈我這樣跟主管報告會直接被請出會議室啦！」",
        note: "好笑的幹話緩和氣氛，但還沒給出真正的交件時間點。"
      },
      {
        id: "W12B3", role: "funny",
        text: "「祝你明天九點的會議一切順利，記得咖啡先喝兩杯提神喔！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 1, ledger: 0,
        os: "「呃…所以報表到底什麼時候可以給我？」",
        note: "幽默祝賀但完全沒回答後續時程，對方還是會再敲一次。"
      },
      {
        id: "W12B4", role: "subtle",
        text: "「明天上午我處理完原本的急件後，下午再排進度幫你弄好喔！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 2, safety: 7, ledger: 0,
        os: "「好，那我先跟主管說報表下午補上，謝謝！」",
        note: "清楚排程不委屈自己，已經很穩妥；若能補個應急資料更好。"
      },
      {
        id: "W12B5", role: "subtle",
        text: "直接已讀不回，心想「都快六點了明天早上九點再回他就好」。",
        lights: { zhen: 1, shan: 0, shi: 0, yi: 0 },
        energy: -4, safety: -9, ledger: 0,
        os: "「已讀不回到底是做還是不做啊？我現在要找別人還是等他？」",
        note: "省了打字卻讓對方陷入完全不確定，反而製造不必要的職場摩擦。"
      },
      {
        id: "W12B6", role: "subtle",
        text: "順手把主管也拉進群組裡回報這件事，想讓大家評評理是對方太晚提。",
        lights: { zhen: 2, shan: 0, shi: 0, yi: 0 },
        energy: -8, safety: -11, ledger: 0,
        os: "「不過是問一下能不能幫忙，有必要直接告狀到主管面前嗎…」",
        note: "小事直接升級拉主管，雖然站得住腳，卻把合作關係一次打僵。"
      }
    ]
  },
  {
    id: 13,
    pool: "boundary",
    category: "勝益界線",
    label: "週末訊息",
    title: "《主管週六晚上九點傳 LINE 問進度》",
    sender: "直屬主管（週六晚間）",
    text: "週六晚上九點，你手滑點開主管的 LINE：「下週三簡報的參考案例你找得怎麼樣了？」（並非明天緊急事項）",
    cardsA: [
      {
        id: "W13A1", role: "best",
        text: "「主管好，目前已經先整理好兩個方向，週一進公司後我立刻把完整檔案傳給您確認！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「好喔有方向就安心了，週末好好休息，週一再看！」",
        note: "一句話給足安心感，同時優雅地把工作界線畫回『週一進公司』。"
      },
      {
        id: "W13A2", role: "funny",
        text: "「報告主管，我的大腦目前正在進行週末防毒掃描，週一早上九點準時回傳案例！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈滿幽默的，好啦週一見！（但不知道進度到底整理到哪了）」",
        note: "可愛的幽默回覆，但對重視進度的主管來說少了一點具體現況。"
      },
      {
        id: "W13A3", role: "funny",
        text: "「案例目前跟我的週末一樣正在發酵中，週一早上保證熱騰騰出爐！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 2, ledger: 0,
        os: "「哈哈所以是有找還是還沒找啊？」",
        note: "輕鬆好玩，但沒給出主管想聽的確認感，小心他追問下去。"
      },
      {
        id: "W13A4", role: "subtle",
        text: "「收到！我現在剛好在外面，晚點回到家馬上開筆電把草稿寄給您看！」",
        lights: { zhen: 0, shan: 2, shi: 0, yi: 0 },
        energy: -14, safety: 5, ledger: 2,
        os: "「太敬業了！（心裡默默記住：週末晚上九點敲你也會立刻開筆電）」",
        note: "看似表現積極，實則親手拆掉自己的週末界線，越做越委屈。"
      },
      {
        id: "W13A5", role: "subtle",
        text: "「主管不好意思，週末我比較沒有在看工作檔案，這個可以等週一上班再討論嗎？」",
        lights: { zhen: 2, shan: 1, shi: 1, yi: 1 },
        energy: -2, safety: -3, ledger: 0,
        os: "「喔好喔，我只是隨口問一下，不用這麼嚴肅啦。」",
        note: "界線很清楚也合理，但沒順口報一句現況，聽起來稍微硬了一點。"
      },
      {
        id: "W13A6", role: "subtle",
        text: "已讀後嚇得不敢回，心想「裝沒看到好了」，結果整晚滑手機都在偷想週一會不會被唸。",
        lights: { zhen: 1, shan: 1, shi: 0, yi: 0 },
        energy: -11, safety: -5, ledger: 0,
        os: "「已讀不回是還沒開始找嗎？害我週日也一直惦記著…」",
        note: "表面沒加班，其實整晚心裡都在加班內耗，比花十秒回一句更耗電。"
      }
    ],
    cardsB: [
      {
        id: "W13B1", role: "best",
        text: "傳完就乾脆把工作群組關靜音，繼續放心追劇休息，不再反覆猜主管有沒有不開心。",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「（主管回完『OK 週末愉快』就去陪家人看電視了）」",
        note: "雁過寒潭：該回的回完，心也跟著立刻下班回到週末。"
      },
      {
        id: "W13B2", role: "funny",
        text: "順手把手機螢幕轉成黑白省電模式，宣布接下來 36 小時只接收美食與貓咪資訊。",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 0 },
        energy: 2, safety: 4, ledger: 0,
        os: "「（很有儀式感的數位排毒，不錯喔！）」",
        note: "可愛又無害的物理斷網梗，能幫自己笑著切回休假模式。"
      },
      {
        id: "W13B3", role: "funny",
        text: "在心裡默默把這十秒鐘的回覆換算成週一早上可以多泡一杯咖啡的補償時間。",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 1, safety: 2, ledger: 0,
        os: "「（記得不要真的記成仇恨帳本就好哈哈！）」",
        note: "小劇場很可愛，笑完記得放下。"
      },
      {
        id: "W13B4", role: "subtle",
        text: "補一句「祝主管週末愉快！」，然後把手機放旁邊去洗澡。",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 3, safety: 8, ledger: 0,
        os: "「也祝你週末愉快！」",
        note: "自然有禮又乾脆的收尾，非常穩妥。"
      },
      {
        id: "W13B5", role: "subtle",
        text: "雖然說週一再傳，但心裡還是不踏實，週日下午忍不住打開筆電先改了兩小時。",
        lights: { zhen: 0, shan: 1, shi: 0, yi: 0 },
        energy: -13, safety: 2, ledger: 2,
        os: "「（週一主管其實根本沒急著早上九點看…）」",
        note: "被腦內的自我監控逼著自己加班，最消耗寶貴的假日電量。"
      },
      {
        id: "W13B6", role: "subtle",
        text: "接著又多補了一大段詳細文字把每個案例細節都打出來，怕主管覺得自己沒進度。",
        lights: { zhen: 1, shan: 2, shi: 0, yi: 0 },
        energy: -9, safety: 2, ledger: 1,
        os: "「喔喔其實不用現在打這麼長啦，週一再聊就好！」",
        note: "過度證明自己很認真，反而把週末晚上變成了文字加班會議。"
      }
    ]
  },
  {
    id: 14,
    pool: "boundary",
    category: "勝益界線",
    label: "團購記帳",
    title: "《同事常忘記給團購飲料錢》",
    sender: "常一起訂下午茶的同事",
    text: "辦公室常一起訂下午茶，某位同事已經連續兩次都請你先幫忙墊飲料錢，但喝完過了好幾天又忘記轉給你。",
    cardsA: [
      {
        id: "W14A1", role: "best",
        text: "「哈囉！順手整理一下這兩次的飲料錢總共 135 元，有空再轉我或給現金就好囉！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「天啊對不起我完全忙忘了！馬上拿現金給你！」",
        note: "口氣輕鬆、金額明確、不翻舊帳，讓對方最容易立刻處理不尷尬。"
      },
      {
        id: "W14A2", role: "funny",
        text: "「本週辦公室地下銀行溫馨提醒：您的兩杯珍珠奶茶目前處於待結清狀態喔！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈哈抱歉銀行行員！這兩杯總共多少錢呀？」",
        note: "可愛的幽默提醒，氣氛零尷尬，但沒順手報金額還要再多問一次。"
      },
      {
        id: "W14A3", role: "funny",
        text: "「我桌上的記帳便利貼剛剛跟我抗議，說它已經貼在那邊孤單等了三天。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈對不起啦不要讓便利貼孤單，我現在就去領零錢！」",
        note: "輕鬆有趣的暗示，算滿討喜的，直接附上金額會更省事。"
      },
      {
        id: "W14A4", role: "subtle",
        text: "「欸我剛剛在對這週的團購明細，想確認一下這兩杯你有沒有已經給過我了？怕我漏記。」",
        lights: { zhen: 1, shan: 2, shi: 2, yi: 2 },
        energy: -1, safety: 6, ledger: 0,
        os: "「還沒還沒！不好意思我忘記了，現在馬上轉給你！」",
        note: "很給面子的委婉問法，摩擦極低，算是不錯的日常技巧。"
      },
      {
        id: "W14A5", role: "subtle",
        text: "「不好意思，你上週跟這週的飲料錢都還沒給我喔，以後訂完可以先收現金比較不會忘。」",
        lights: { zhen: 2, shan: 1, shi: 1, yi: 1 },
        energy: -4, safety: -6, ledger: 0,
        os: "「拍謝啦我不是故意的，聽起來好像我很愛佔小便宜…」",
        note: "語氣不算兇但一次強調連續兩次又立規矩，容易讓同事臉上掛不住。"
      },
      {
        id: "W14A6", role: "subtle",
        text: "覺得才一百多塊不好意思開口要，算了當作請同事喝，但心裡決定以後再開團都不找他。",
        lights: { zhen: 0, shan: 0, shi: 0, yi: 0 },
        energy: -11, safety: -4, ledger: 3,
        os: "「（完全不知道自己忘記給錢，還納悶怎麼最近大家訂飲料都不問我）」",
        note: "怕尷尬不說清楚，最後默默在心裡把人封鎖，既破財又傷同事關係。"
      }
    ],
    cardsB: [
      {
        id: "W14B1", role: "best",
        text: "拿到錢笑說「謝啦，這樣帳就平囉！」，下次開團時統一請大家點單順便先收款。",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「先收款對我這種金魚腦真的比較方便，太好了！」",
        note: "用制度代替針對個人，輕鬆結案又不傷感情。"
      },
      {
        id: "W14B2", role: "funny",
        text: "「收到！感謝支持本部門手搖飲永續經營計畫！」",
        lights: { zhen: 1, shan: 2, shi: 2, yi: 0 },
        energy: 1, safety: 4, ledger: 0,
        os: "「哈哈下次我一定當場先給錢！」",
        note: "輕鬆搞笑的結案語，氣氛很棒。"
      },
      {
        id: "W14B3", role: "funny",
        text: "「叮咚！您的金魚腦負債已歸零，可以安心迎接下一波團購了！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈好啦我知道我很健忘，謝啦！」",
        note: "開玩笑虧一下滿可愛，熟同事可以，半熟同事要看交情。"
      },
      {
        id: "W14B4", role: "subtle",
        text: "「沒關係啦大家都很忙，下次一起吃飯的時候再扣掉也行喔！」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 1 },
        energy: -2, safety: 5, ledger: 0,
        os: "「好喔謝啦！（結果下次吃飯兩個人又都忘記要扣掉）」",
        note: "很客氣但把小帳越滾越複雜，乾脆當下結清其實最省事。"
      },
      {
        id: "W14B5", role: "subtle",
        text: "笑著提醒：「你真的超容易忘記給飲料錢耶，以後要記得喔！」",
        lights: { zhen: 2, shan: 1, shi: 0, yi: 0 },
        energy: -3, safety: -6, ledger: 0,
        os: "「哈哈抱歉啦…（已經給錢了還被唸一下有點尷尬）」",
        note: "事情已經解決了就別再補一句標籤，讓它自然過去最好。"
      },
      {
        id: "W14B6", role: "subtle",
        text: "看他翻錢包找零錢很不好意思，趕緊說：「算啦零頭不用找了，那杯算我請！」",
        lights: { zhen: 0, shan: 2, shi: 0, yi: 0 },
        energy: -9, safety: 2, ledger: 2,
        os: "「欸真的不用啦，這樣下次我更不好意思跟你訂了…」",
        note: "原本想收錢卻一時心軟變請客，既沒守住界線又留下小帳本。"
      }
    ]
  },
  {
    id: 15,
    pool: "boundary",
    category: "勝益界線",
    label: "額外加載",
    title: "《被誇獎順勢塞來額外工作》",
    sender: "別組資深同事",
    text: "「你上次那個數據視覺化做得超漂亮！我們組下週簡報剛好缺這塊，你手腳最快，可以順手幫我們弄三頁嗎？」（你手邊已經滿載）",
    cardsA: [
      {
        id: "W15A1", role: "best",
        text: "「謝謝你喜歡上次的圖表！不過我這週排程已經全滿了，真的沒辦法再接額外製作。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「喔喔了解，你最近專案確實很滿，那我們自己研究看看！」",
        note: "大方收下讚美（慶悅），同時堅定清楚說出工作量上限（勝益）。"
      },
      {
        id: "W15A2", role: "funny",
        text: "「謝謝稱讚！但我這週的待辦清單已經長到可以當圍巾圍兩圈了，真的插不進去喔！」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈圍巾也太長！那只需要三頁而已，真的擠不出來嗎？」",
        note: "幽默形象的拒絕，態度輕鬆，但對方可能覺得還有空間再盧看看。"
      },
      {
        id: "W15A3", role: "funny",
        text: "「如果只要三頁純文字配微軟預設藍色底圖，我三分鐘就能完工，但你應該會想退貨吧？」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈那個我們自己也會做啦！好吧那不勉強你！」",
        note: "搞笑降規婉拒滿好笑的，但正經說明工時上限會更專業。"
      },
      {
        id: "W15A4", role: "subtle",
        text: "「我這週其實滿趕的耶…如果週四晚上有空檔我再看看能不能幫你們弄一兩頁？」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 1 },
        energy: -6, safety: 5, ledger: 1,
        os: "「太棒了！那我先把資料寄給你，週四就拜託你囉！」",
        note: "聽起來很樂於助人，但留了活口就等於默默接下了這份加班。"
      },
      {
        id: "W15A5", role: "subtle",
        text: "「這部分應該屬於你們組內的業務範圍吧？直接請我跨組做可能不太符合流程。」",
        lights: { zhen: 2, shan: 1, shi: 0, yi: 1 },
        energy: -4, safety: -7, ledger: 0,
        os: "「我只是想請教幫忙一下，幹嘛講得這麼官腔像在擋流程…」",
        note: "制度上完全沒錯，但搬出職責劃分容易顯得生硬、傷了平時交情。"
      },
      {
        id: "W15A6", role: "subtle",
        text: "「好啊三頁應該還好，我晚上加一下班幫你們趕出來！」（心裡其實壓力山大）",
        lights: { zhen: 0, shan: 1, shi: 0, yi: 0 },
        energy: -15, safety: 4, ledger: 3,
        os: "「哇你人超好！以後有圖表需求都第一個找你喔！」",
        note: "吃下糖衣炮彈硬扛額外工作，從此變成全辦公室的免費美編。"
      }
    ],
    cardsB: [
      {
        id: "W15B1", role: "best",
        text: "「不過我可以把上次用的圖表模板跟色票檔案分享給你，直接貼數據進去套用超快！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「有模板簡直救星！我們自己套數據就好，完全不佔你時間！」",
        note: "零耗電的法施：給對方釣竿（模板），既守住時間又贏得好人緣。"
      },
      {
        id: "W15B2", role: "funny",
        text: "「我可以精神入股這份簡報，開會當天幫你們在心裡默念三次『報告順利』！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 2, ledger: 0,
        os: "「哈哈謝謝你的精神入股，那我先去研究圖表了！」",
        note: "搞笑打圓場，氣氛不錯，但沒給到實質小協助。"
      },
      {
        id: "W15B3", role: "funny",
        text: "「如果真的來不及，把字體全部放大到 36 級字，老闆通常就會覺得看起來很有重點喔！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈哈好像真的有點道理喔！」",
        note: "職場老司機幽默，笑果滿分，但純屬玩笑。"
      },
      {
        id: "W15B4", role: "subtle",
        text: "「如果你們最後真的需要我排進度支援，可能要請你們主管先跟我們主管對一下優先順序喔！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 2, safety: 6, ledger: 0,
        os: "「了解，那我們先自己試著做看看，真的不行再請主管協調。」",
        note: "非常專業成熟的職場護身符，既不當壞人又守住排程主導權。"
      },
      {
        id: "W15B5", role: "subtle",
        text: "拒絕完覺得很過意不去，又補傳長訊解釋自己手邊四個專案的細節證明真的忙。",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: -9, safety: 2, ledger: 1,
        os: "「其實不用跟別組交代這麼細啦，說排程滿我就懂了。」",
        note: "過度解釋源於怕得罪人的自我監控，反而白白耗電。"
      },
      {
        id: "W15B6", role: "subtle",
        text: "順口補一句：「其實那個圖表功能很簡單，上網看五分鐘教學你們自己就會做了！」",
        lights: { zhen: 2, shan: 0, shi: 0, yi: 0 },
        energy: -3, safety: -8, ledger: 0,
        os: "「意思是我連五分鐘教學都懶得看才來煩你囉…」",
        note: "本意是說不難，卻容易聽起來像在嫌對方伸手牌。"
      }
    ]
  },
  {
    id: 16,
    pool: "boundary",
    category: "勝益界線",
    label: "午餐驚魂",
    title: "《前同事約吃飯突然推銷保險》",
    sender: "久違約吃午餐的前同事",
    text: "好久不見的前同事約你吃午餐敘舊，聊了二十分鐘後，他突然從包包拿出平板說：「其實我最近轉行做財務規劃，幫你健檢一下保單好不好？」",
    cardsA: [
      {
        id: "W16A1", role: "best",
        text: "「恭喜你開啟新跑道！不過保險跟財務這塊我目前都有固定規劃，今天我們先單純吃飯敘舊就好！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「好喔沒問題，尊重你！那我們繼續聊以前公司的趣事吧！」",
        note: "先祝福對方轉職（善意），再乾脆俐落畫出今天純敘舊的界線。"
      },
      {
        id: "W16A2", role: "funny",
        text: "「哇你轉行超快的！但我今天的錢包剛做完健康檢查，醫生說它目前需要絕對靜養喔。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈沒關係啦健檢不用花錢，我先花五分鐘幫你看看嘛！」",
        note: "幽默婉拒氣氛不錯，但面對業務人員，沒講明確還是會被順勢接話。"
      },
      {
        id: "W16A3", role: "funny",
        text: "「等一下，這頓午餐該不會等下結帳時，菜單背面會出現簽約欄位吧？」",
        lights: { zhen: 1, shan: 1, shi: 1, yi: 0 },
        energy: 0, safety: 1, ledger: 0,
        os: "「哈哈哈別緊張啦，我就只是分享一下新工作而已！」",
        note: "開玩笑戳破場面雖然好笑，但稍微有一點點防備感。"
      },
      {
        id: "W16A4", role: "subtle",
        text: "「喔喔這樣呀…那你簡單講一下好了，我聽聽看當作參考。」",
        lights: { zhen: 0, shan: 2, shi: 0, yi: 0 },
        energy: -12, safety: 4, ledger: 2,
        os: "「太好了！（立刻展開四十分鐘簡報，飯都涼了）」",
        note: "為了給面子說『聽聽看』，結果整頓敘舊午餐徹底變成業務簡報。"
      },
      {
        id: "W16A5", role: "subtle",
        text: "「其實我平常比較不習慣在跟朋友吃飯的時候談業務，這會讓我覺得有點壓力。」",
        lights: { zhen: 2, shan: 1, shi: 1, yi: 1 },
        energy: -3, safety: -4, ledger: 0,
        os: "「拍謝拍謝，我不是故意讓你不舒服，我把平板收起來就是了。」",
        note: "很真實也守住界線，只是語氣偏嚴肅，氣氛會瞬間冷個三分鐘。"
      },
      {
        id: "W16A6", role: "subtle",
        text: "「我回去再問問看我家人意見啦，我家保險都是我媽在管的。」",
        lights: { zhen: 0, shan: 2, shi: 1, yi: 0 },
        energy: -5, safety: 3, ledger: 1,
        os: "「沒關係！那我把資料傳給你，你這週末順便拿給媽媽看，我下週再敲你！」",
        note: "常見的拖延藉口，看似溫和，實際上反而開啟了後續每週被追蹤的循環。"
      }
    ],
    cardsB: [
      {
        id: "W16B1", role: "best",
        text: "「之後身邊如果真的有朋友需要再幫你介紹，先趁熱吃飯吧，你剛才說的新公司環境聽起來滿酷的！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「謝謝你！好，不聊保單了，先吃飯！」",
        note: "給足對方台階又自然把話題轉回吃飯敘舊，堪稱教科書級圓場。"
      },
      {
        id: "W16B2", role: "funny",
        text: "「走，我們先專心解決眼前這份義大利麵，它再不吃就要比保單條款還硬了！」",
        lights: { zhen: 1, shan: 2, shi: 2, yi: 0 },
        energy: 1, safety: 5, ledger: 0,
        os: "「哈哈好啦先吃麵，我把平板收起來！」",
        note: "幽默轉移焦點滿順手的，輕鬆化解尷尬。"
      },
      {
        id: "W16B3", role: "funny",
        text: "「如果你把平板收起來，今天這頓我陪你把以前老闆的經典語錄再複習一遍！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈哈成交！這比推銷保單好玩多了！」",
        note: "用共同回憶搞笑交換收平板，氣氛瞬間活絡。"
      },
      {
        id: "W16B4", role: "subtle",
        text: "「今天真的很開心見到你，祝你新工作業績長紅喔！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 1 },
        energy: 2, safety: 6, ledger: 0,
        os: "「謝謝你，希望還有機會再約！」",
        note: "體面有禮的收尾，不傷和氣也省電。"
      },
      {
        id: "W16B5", role: "subtle",
        text: "吃完飯為了彌補剛才拒絕他，堅持搶著把兩個人八百塊的午餐全額買單。",
        lights: { zhen: 0, shan: 2, shi: 0, yi: 0 },
        energy: -10, safety: 2, ledger: 2,
        os: "「欸不用你全請啦，搞得我反而更不好意思…」",
        note: "拒絕推銷並不是做錯事，不需要用搶買單來安撫內疚感。"
      },
      {
        id: "W16B6", role: "subtle",
        text: "回家路上越想越氣，覺得對方根本只是想拉業績才約自己，決定直接封鎖他。",
        lights: { zhen: 1, shan: 0, shi: 0, yi: 0 },
        energy: -8, safety: -5, ledger: 1,
        os: "「（其實對方也只是剛轉行很焦慮，已經尊重你收起平板了）」",
        note: "對方已退讓的情況下仍陷入事後怒氣，反而多消耗自己的心情。"
      }
    ]
  },
  {
    id: 17,
    pool: "boundary",
    category: "勝益界線",
    label: "實話回饋",
    title: "《同事問簡報哪裡需要改》",
    sender: "熬夜做完簡報的同事",
    text: "同事把熬夜做完的簡報給你看，裡面字多到像作文、重點全埋在文字海裡，他滿懷期待問你：「老實說，這份簡報看起來還行嗎？」",
    cardsA: [
      {
        id: "W17A1", role: "best",
        text: "「你的資料查得超完整、邏輯也很順！只是每頁字數偏多，老闆遠看可能會抓不到重點。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「喔對耶，我塞太多字了！謝謝你直接幫我點出來！」",
        note: "先看見真實優點，再針對『畫面資訊量』給出不刺耳的實話。"
      },
      {
        id: "W17A2", role: "funny",
        text: "「這份簡報的含金量高到像一部長篇小說，明天開會大家可能要配放大鏡閱讀喔！」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈我知道字太多啦，但具體要刪哪裡比較好？」",
        note: "幽默點出字太多的問題，氣氛輕鬆，但還缺一點對他資料功力的肯定。"
      },
      {
        id: "W17A3", role: "funny",
        text: "「你這份簡報完全治好了我對投影片留白太多的焦慮，每一平方公分都物盡其用！」",
        lights: { zhen: 1, shan: 1, shi: 1, yi: 0 },
        energy: 0, safety: 1, ledger: 0,
        os: "「哈哈聽起來像在暗虧我排版太擠耶…」",
        note: "反諷式幽默雖然好笑，但熬夜做完的人聽了可能稍微有點玻璃心。"
      },
      {
        id: "W17A4", role: "subtle",
        text: "「內容滿扎實的耶，我覺得已經很完整了，明天直接這樣報應該沒問題！」",
        lights: { zhen: 0, shan: 2, shi: 1, yi: 0 },
        energy: -2, safety: 4, ledger: 0,
        os: "「太好了！（結果明天上台被老闆說字太多看不清楚）」",
        note: "為了不傷感情而說好聽話，違背『真』與『益』，反而沒幫到他。"
      },
      {
        id: "W17A5", role: "subtle",
        text: "「老實說這比較像 Word 報告不是簡報，字塞這麼滿，明天老闆大概三秒就放棄看了。」",
        lights: { zhen: 2, shan: 0, shi: 0, yi: 1 },
        energy: -4, safety: -9, ledger: 0,
        os: "「我熬夜做到兩點，被你一句話講得像廢紙一樣…」",
        note: "雖然是真話也有助改善，但太直接刺耳，容易讓對方先起防衛心。"
      },
      {
        id: "W17A6", role: "subtle",
        text: "「大致上不錯啦，就是排版稍微有一點點密，你可以再微調一下。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 1 },
        energy: -1, safety: 3, ledger: 0,
        os: "「微調是指改字體大小還是刪內容？好像不太確定怎麼動…」",
        note: "溫和無害但過於含糊，對方拿不到明確的修改方向。"
      }
    ],
    cardsB: [
      {
        id: "W17B1", role: "best",
        text: "「每頁留三個關鍵字當條列，原本寫好的詳細文字剪到備忘稿當講稿，十分鐘就能改完又超清晰！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「這招超神！原本寫的心血完全沒浪費又能馬上變乾淨！」",
        note: "給出低成本、不浪費對方心血的具體解法，完美符合『勝益語』。"
      },
      {
        id: "W17B2", role: "funny",
        text: "「不然明天開會你開頭先說『這份簡報是為了測試各位的動態視力』，直接把缺點變特色！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈老闆應該會當場叫我重做啦！我還是乖乖刪字好了！」",
        note: "搞笑緩和壓力，但沒給出實質的修改技巧。"
      },
      {
        id: "W17B3", role: "funny",
        text: "「我建議直接把字體全部改成極光紫，這樣至少大家會被顏色吸引而忘記字很多！」",
        lights: { zhen: 0, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 2, ledger: 0,
        os: "「哈哈不要出餿主意啦！」",
        note: "純屬好笑的幹話，對改簡報沒幫助。"
      },
      {
        id: "W17B4", role: "subtle",
        text: "「我推薦你看一本簡報排版的書，裡面有教黃金留白比例，對以後做簡報超有幫助！」",
        lights: { zhen: 2, shan: 2, shi: 0, yi: 0 },
        energy: -2, safety: -3, ledger: 0,
        os: "「明天就要上台了，我哪有時間現在去買書來看啦…」",
        note: "好心分享資源，但緩不濟急，沒對焦明天就要報告的時機。"
      },
      {
        id: "W17B5", role: "subtle",
        text: "「不然把檔案傳給我，我今晚幫你整份重新精簡跟重排一版！」",
        lights: { zhen: 1, shan: 2, shi: 0, yi: 0 },
        energy: -14, safety: 2, ledger: 2,
        os: "「不用啦你幫我重排我會超不好意思，我自己改就好…」",
        note: "給意見變成整包接手，既累垮自己也讓同事欠下大人情。"
      },
      {
        id: "W17B6", role: "subtle",
        text: "接著花二十分鐘從第一頁到最後一頁逐字指出十二個配色與對齊的小毛病。",
        lights: { zhen: 2, shan: 1, shi: 0, yi: 0 },
        energy: -9, safety: -8, ledger: 0,
        os: "「我原本只想問大致行不行，怎麼突然變成設計評圖大會…」",
        note: "追求完美一次給太多批評，只會讓疲憊的同事更挫敗。"
      }
    ]
  },
  {
    id: 18,
    pool: "boundary",
    category: "勝益界線",
    label: "午休充電",
    title: "《午休只想安靜卻被同事狂找聊》",
    sender: "愛分享近況的鄰座同事",
    text: "好不容易到午休一小時，你只想戴上耳機靜靜滑手機或趴睡二十分鐘，隔壁同事卻興致勃勃一直跟你分享他最近追的劇。",
    cardsA: [
      {
        id: "W18A1", role: "best",
        text: "「聽起來這部真的滿精彩的！不過我早上開會太累，午休想先趴一下回血喔。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「喔喔不好意思吵你休息！快睡快睡，改天再聊！」",
        note: "先輕輕承接對方話題，再溫和清楚說出休息需求，自然無尷尬。"
      },
      {
        id: "W18A2", role: "funny",
        text: "「這部聽起來超好看，但我現在的眼皮已經啟動自動下拉系統，再不睡下午會講出外星語！」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 1 },
        energy: 1, safety: 5, ledger: 0,
        os: "「哈哈哈好啦快睡，我不要害你下午講外星語！」",
        note: "可愛又無害的自嘲喊停，氣氛輕鬆，相當接近滿分！"
      },
      {
        id: "W18A3", role: "funny",
        text: "「先幫我把劇情按暫停鍵存檔，等我午睡二十分鐘復活後，我們再看要不要讀檔！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈好喔已存檔！（結果下午一上班他就立刻來讀檔）」",
        note: "幽默好笑，但小心埋下等等繼續長聊的伏筆。"
      },
      {
        id: "W18A4", role: "subtle",
        text: "邊微笑點頭邊默默戴上一邊耳機，希望他自己看出來你想休息了。",
        lights: { zhen: 0, shan: 1, shi: 0, yi: 0 },
        energy: -8, safety: -5, ledger: 0,
        os: "「他一邊戴耳機一邊點頭，是我講太無聊他在暗示我閉嘴嗎…」",
        note: "用冷處理暗示代替好好說話，反而容易讓鄰座同事心裡覺得尷尬。"
      },
      {
        id: "W18A5", role: "subtle",
        text: "怕打斷他不禮貌，硬撐著聽他講了四十分鐘劇情，結果午休結束一口氣都沒歇到。",
        lights: { zhen: 0, shan: 1, shi: 0, yi: 0 },
        energy: -14, safety: 3, ledger: 2,
        os: "「跟你聊天超開心的，明天午休我再跟你講後面幾集！」",
        note: "犧牲自己的休息時間來維持好人形象，結果換來每天午休都沒得睡。"
      },
      {
        id: "W18A6", role: "subtle",
        text: "「不好意思，我午休習慣完全不講話休息，可能沒辦法陪你聊追劇喔。」",
        lights: { zhen: 2, shan: 1, shi: 1, yi: 0 },
        energy: 1, safety: -6, ledger: 0,
        os: "「喔…好，抱歉打擾了。」",
        note: "界線明確很省電，但語氣稍微冷硬，多一句微笑承接會溫暖很多。"
      }
    ],
    cardsB: [
      {
        id: "W18B1", role: "best",
        text: "笑著點頭戴上耳機安心休息，不去內耗擔心對方會不會覺得自己難相處。",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「（同事戴回耳機看自己的影片，彼此都自在！）」",
        note: "守住界線後不自我監控，才能真正享受到午休充電。"
      },
      {
        id: "W18B2", role: "funny",
        text: "把午睡枕立在臉旁邊當成迷你隔音牆，順便貼一張「充電中」小圖案。",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 1, safety: 3, ledger: 0,
        os: "「哈哈好可愛的充電枕，完全懂！」",
        note: "輕鬆有趣的視覺提示，可愛無害。"
      },
      {
        id: "W18B3", role: "funny",
        text: "「如果我睡太熟不小心打呼，請直接用這顆橡皮擦輕輕敲醒我謝謝！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈沒問題，保證輕輕敲！」",
        note: "幽默化解剛剛喊停的小尷尬，挺討喜的。"
      },
      {
        id: "W18B4", role: "subtle",
        text: "「下午茶水間有空再聽你講結局，我先瞇一下囉！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 1 },
        energy: 1, safety: 7, ledger: 0,
        os: "「好喔快睡，下午見！」",
        note: "給了很溫暖的台階，只要確定下午自己真的有餘裕聊幾句就很棒。"
      },
      {
        id: "W18B5", role: "subtle",
        text: "趴在桌上裝睡但完全睡不著，一直在想剛才打斷他會不會很沒禮貌。",
        lights: { zhen: 1, shan: 1, shi: 1, yi: 0 },
        energy: -10, safety: 0, ledger: 0,
        os: "「（我早就滑手機看劇忘了剛剛聊到哪了）」",
        note: "身體在休息，大腦還在自我審判，午休白白浪費了。"
      },
      {
        id: "W18B6", role: "subtle",
        text: "睡醒覺得剛剛好像有點冷淡，特地買了杯飲料放他桌上想補救印象。",
        lights: { zhen: 0, shan: 2, shi: 0, yi: 0 },
        energy: -8, safety: 2, ledger: 2,
        os: "「欸怎麼突然請我喝飲料？你中午真的只是想睡覺而已吧！」",
        note: "把正常的午休需求當成虧欠去賠罪，反而開啟了討好帳本。"
      }
    ]
  },
  {
    id: 19,
    pool: "boundary",
    category: "勝益界線",
    label: "尾牙離場",
    title: "《尾牙吃完想先走不續攤》",
    sender: "準備轉戰 KTV 的同事們",
    text: "公司尾牙已經吃飽也抽完獎，大家興致高昂說要續攤去唱歌，但你覺得今天社交額度已滿，想趁現在搭車回家。",
    cardsA: [
      {
        id: "W19A1", role: "best",
        text: "「今天尾牙超開心，感謝籌備組辛苦了！我今天電量用完先撤退，續攤大家唱得盡興！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「謝謝你今天來玩！回家好好休息，路上小心！」",
        note: "肯定主辦辛苦加上大方道別，有禮貌又不拖泥帶水。"
      },
      {
        id: "W19A2", role: "funny",
        text: "「我的歌喉屬於國家機密等級，為了保護大家的耳膜安全，今晚我決定先回家避風頭！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈哈沒關係啦大家喝開了都唱一樣歪，一起去嘛！」",
        note: "幽默自嘲很有梗，但小心太有趣反而被大家拉著不放。"
      },
      {
        id: "W19A3", role: "funny",
        text: "「我剛剛抽中兩百元安慰獎已經用光今年運氣，現在只想抱著獎金安全回家！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈保護好你的兩百元大鈔，掰掰！」",
        note: "輕鬆搞笑的尾牙自嘲，氣氛很歡樂。"
      },
      {
        id: "W19A4", role: "subtle",
        text: "「不好意思我住比較遠怕等等沒捷運，今晚先陪大家到這邊喔！」",
        lights: { zhen: 1, shan: 2, shi: 2, yi: 2 },
        energy: 1, safety: 6, ledger: 0,
        os: "「好喔趕快去搭車，到家說一聲！」",
        note: "非常安全通用的離場理由，省電又有禮貌。"
      },
      {
        id: "W19A5", role: "subtle",
        text: "怕跟大家說先走太掃興，趁人群往門口移動時自己低調從側門溜走。",
        lights: { zhen: 1, shan: 0, shi: 0, yi: 0 },
        energy: -3, safety: -7, ledger: 0,
        os: "「欸剛剛人呢？怎麼連聲掰掰都沒說就消失了…」",
        note: "不告而別看似省去寒暄，反而容易讓同事覺得莫名其妙。"
      },
      {
        id: "W19A6", role: "subtle",
        text: "怕被主管覺得不合群，硬著頭皮跟著去 KTV 坐到凌晨一點半滑手機。",
        lights: { zhen: 0, shan: 1, shi: 0, yi: 0 },
        energy: -15, safety: 2, ledger: 2,
        os: "「你看起來快睡著了耶，其實剛才就可以先回家的。」",
        note: "為了維持合群形象而過度硬撐，回家只剩滿身疲憊。"
      }
    ],
    cardsB: [
      {
        id: "W19B1", role: "best",
        text: "笑著跟同桌揮手說晚安，坐上車後就徹底放下工作場合，開心享受回家的安靜。",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「好自在喔，明年尾牙再一起玩！」",
        note: "聚會散場心也跟著下班，這就是最清爽的『應無所住』。"
      },
      {
        id: "W19B2", role: "funny",
        text: "「記得幫我把五月天的歌單唱完，明天群組記得發一下誰唱到破音的現場實況！」",
        lights: { zhen: 1, shan: 2, shi: 2, yi: 0 },
        energy: 1, safety: 4, ledger: 0,
        os: "「哈哈沒問題，明天群組見！」",
        note: "可愛又熱鬧的收尾，毫無冷場感。"
      },
      {
        id: "W19B3", role: "funny",
        text: "「我先去跟我的枕頭開年度檢討會了，各位保重！」",
        lights: { zhen: 1, shan: 2, shi: 2, yi: 0 },
        energy: 1, safety: 3, ledger: 0,
        os: "「哈哈晚安！」",
        note: "幽默俐落的道別，輕鬆省電。"
      },
      {
        id: "W19B4", role: "subtle",
        text: "離場前順手跟主管點個頭致意說聲辛苦了，再自在離開會場。",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 2, safety: 8, ledger: 0,
        os: "「謝謝你今天參加，回家路上注意安全！」",
        note: "兼顧職場禮儀與個人界線，非常成熟穩重。"
      },
      {
        id: "W19B5", role: "subtle",
        text: "回家路上一直回想剛剛尾牙敬酒時自己是不是笑得太僵、講錯某句話。",
        lights: { zhen: 1, shan: 1, shi: 1, yi: 0 },
        energy: -11, safety: 0, ledger: 0,
        os: "「（現場那麼吵，根本沒有人記得誰敬酒講了哪一句）」",
        note: "尾牙早就結束了，腦內品管員還在加班打分數。"
      },
      {
        id: "W19B6", role: "subtle",
        text: "覺得先走對同桌不好意思，明天上班特地買了一盒點心分大家吃賠罪。",
        lights: { zhen: 0, shan: 2, shi: 0, yi: 0 },
        energy: -9, safety: 2, ledger: 2,
        os: "「哇謝謝！不過你昨天先回家又沒幹嘛，不用特地買點心啦！」",
        note: "把正常的離場休息變成內疚感，花錢買安心反而更耗電。"
      }
    ]
  },
  {
    id: 20,
    pool: "boundary",
    category: "勝益界線",
    label: "金錢難題",
    title: "《朋友突然私訊借一萬元周轉》",
    sender: "平常還不錯的前同事",
    text: "「不好意思突然問你…我這個月家裡臨時有開銷，卡費差一萬塊周轉，方便先借我到下個月發薪日嗎？」（你不想借錢破壞友誼）",
    cardsA: [
      {
        id: "W20A1", role: "best",
        text: "「聽起來你這陣子開銷真的滿緊的，不過我自己的財務原則是不跟朋友有金錢借貸，這筆真的沒辦法幫忙。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「了解，確實談錢容易傷感情，謝謝你這麼坦白！」",
        note: "先同理對方的處境，再把拒絕歸因於『個人原則』而非不信任對方，最穩妥。"
      },
      {
        id: "W20A2", role: "funny",
        text: "「我的銀行戶頭目前跟我的頭髮一樣岌岌可危，打開來可能連提款機都會對我嘆氣喔。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈好啦那不為難你了，我再想想別的辦法！」",
        note: "用哭窮自嘲滿好笑的，能減緩拒絕尷尬，但少了點對對方焦急的同理。"
      },
      {
        id: "W20A3", role: "funny",
        text: "「我現在全身上下最有價值的資產只剩超商點數 85 點，怕幫不上你的忙哈哈！」",
        lights: { zhen: 1, shan: 1, shi: 0, yi: 0 },
        energy: 0, safety: 0, ledger: 0,
        os: "「呃…我知道你想婉拒，但急用錢時開這個玩笑有點乾…」",
        note: "對方真的急用錢時過度搞笑，容易顯得不夠莊重。"
      },
      {
        id: "W20A4", role: "subtle",
        text: "「拍謝喔我最近剛好把存款全放定存跟股票卡住了，手邊真的沒有多餘現金。」",
        lights: { zhen: 0, shan: 2, shi: 2, yi: 1 },
        energy: -3, safety: 6, ledger: 0,
        os: "「喔喔原來卡在投資，那沒關係謝謝你！」",
        note: "很常見的溫和擋箭牌，雖略帶善意謊言，但能有效守住界線。"
      },
      {
        id: "W20A5", role: "subtle",
        text: "「你平常還是要留一筆緊急預備金啦，刷卡分期利息很高，這樣周轉很危險喔。」",
        lights: { zhen: 2, shan: 1, shi: 0, yi: 0 },
        energy: -5, safety: -9, ledger: 0,
        os: "「不借就不借，現在急著籌錢還被你上理財課，感覺更難堪了…」",
        note: "在對方最窘迫時進行理財說教，會瞬間拉爆對方的羞恥感。"
      },
      {
        id: "W20A6", role: "subtle",
        text: "心軟怕傷了多年交情，咬牙轉了一萬塊過去，結果整個下個月都在焦慮他會不會按時還。",
        lights: { zhen: 0, shan: 1, shi: 0, yi: 0 },
        energy: -16, safety: 3, ledger: 3,
        os: "「超感謝！（結果發薪日過三天還沒消息，兩個人從此變得超尷尬）」",
        note: "勉強借錢不只讓自己整月焦慮，更常讓原本不錯的友誼變質。"
      }
    ],
    cardsB: [
      {
        id: "W20B1", role: "best",
        text: "「希望你這關順利度過，如果只是需要找人吃頓便宜晚餐聊聊紓壓，這週隨時找我！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「謝謝你沒有因為我開口借錢就疏遠我，這樣講好暖。」",
        note: "清楚區分『不借錢』與『珍惜朋友』，讓關係不因一次拒絕而結冰。"
      },
      {
        id: "W20B2", role: "funny",
        text: "「錢沒辦法借，但我可以免費提供一碗超濃精神雞湯外加兩句加油口號！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 2, ledger: 0,
        os: "「哈哈好啦謝囉，有被安慰到一點。」",
        note: "輕鬆打圓場，氣氛尚可，就是稍微少了點實質溫度。"
      },
      {
        id: "W20B3", role: "funny",
        text: "「祝你下個月發票中大獎，直接從此實現財務自由！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 2, ledger: 0,
        os: "「哈哈借你吉言！」",
        note: "無害搞笑祝福，輕鬆收尾。"
      },
      {
        id: "W20B4", role: "subtle",
        text: "「如果金額不大的話，銀行其實有低利短期分期可以問問看，希望你順利解決喔！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 1 },
        energy: 1, safety: 5, ledger: 0,
        os: "「嗯嗯好，我再去查一下銀行方案，謝啦。」",
        note: "務實且客氣的收尾，不傷和氣也守住界線。"
      },
      {
        id: "W20B5", role: "subtle",
        text: "「一萬我真的沒辦法，不然我先借你兩千塊當吃飯錢，不用還也沒關係！」",
        lights: { zhen: 1, shan: 2, shi: 0, yi: 0 },
        energy: -9, safety: 1, ledger: 2,
        os: "「不用啦講不用還反而讓我覺得像在被施捨…」",
        note: "出於內疚改送小額金錢，有時反而讓朋友覺得尷尬或欠下人情。"
      },
      {
        id: "W20B6", role: "subtle",
        text: "拒絕完後覺得以後見面好尷尬，從此看到他的限動都不敢按讚也不敢主動聯絡。",
        lights: { zhen: 1, shan: 1, shi: 0, yi: 0 },
        energy: -7, safety: -6, ledger: 0,
        os: "「看來他真的因為我借錢這件事討厭我了…」",
        note: "拒絕完自己心裡先築起高牆，白白損失了一段原本可以延續的友誼。"
      }
    ]
  }
);

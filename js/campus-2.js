/* =========================================
   情境題庫 Part 2：界線拒絕與勝益語（第 11–20 題）
   每步後台 6 張備選牌（1 best + 2 funny + 3 subtle）
   ========================================= */
window.AIYU_DATA = window.AIYU_DATA || { campus: [], work: [], family: [] };

window.AIYU_DATA.campus.push(
  {
    id: 11,
    pool: "boundary",
    category: "勝益界線",
    label: "週五晚上",
    title: "《電量 3% 的夜唱邀約》",
    sender: "班上熱血同學",
    text: "「欸！今晚去夜唱啦！大家都要去，一起來嗨啊！」（但你今天電量徹底見底，只想回宿舍關燈躺平）",
    cardsA: [
      {
        id: "11A1", role: "best",
        text: "「謝謝你們想到我！跟你們去一定很好玩，但我今天真的徹底斷電了。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「懂懂懂，這週大家都很累，謝謝你這麼坦白！」",
        note: "先肯定邀約的善意（慶悅語），再誠實說出自己沒電的狀態。"
      },
      {
        id: "11A2", role: "funny",
        text: "「我今天的電量剩 3%，進去包廂大概只能負責在沙發角落演一盆靜音盆栽喔。」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈哈盆栽也太有畫面，那你到底要不要來啦？」",
        note: "自嘲很好笑，但沒講清楚到底去不去，對方還是得追問一次。"
      },
      {
        id: "11A3", role: "funny",
        text: "「我今晚跟我的床墊已經簽了保密條約，爽約它會很難過。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈好喔，祝你跟床墊百年好合！（不過講得有點像開玩笑）」",
        note: "幽默婉拒滿討喜的，只是稍微少了肯定對方揪團善意的那一句。"
      },
      {
        id: "11A4", role: "subtle",
        text: "「不好意思喔，我今天家裡剛好有點事要處理，可能沒辦法跟大家去。」",
        lights: { zhen: 0, shan: 2, shi: 2, yi: 1 },
        energy: -5, safety: 4, ledger: 0,
        os: "「好喔沒關係，家裡有事就先忙吧！」",
        note: "看似萬無一失的禮貌藉口，但編理由久了自己心虛，還得小心別在限動穿幫。"
      },
      {
        id: "11A5", role: "subtle",
        text: "「好啊我先去露個臉坐一下好了…」（心裡打算撐一小時再偷偷溜回家）",
        lights: { zhen: 0, shan: 1, shi: 0, yi: 0 },
        energy: -13, safety: 1, ledger: 2,
        os: "「怎麼覺得你全程都在放空看手錶，其實累了可以直接說啊。」",
        note: "為了不掃興而勉強出席，自己累垮，對方也感覺得出你在硬撐。"
      },
      {
        id: "11A6", role: "subtle",
        text: "「最近KTV冷氣都超強而且半夜空氣不太好，我現在盡量不太熬夜唱了。」",
        lights: { zhen: 1, shan: 1, shi: 0, yi: 0 },
        energy: -3, safety: -6, ledger: 0,
        os: "「呃…好喔，那我們去熬夜的人好像很不養生一樣。」",
        note: "用客觀嫌棄場地來推託，雖然沒罵人，卻容易讓揪團的人覺得被潑冷水。"
      }
    ],
    cardsB: [
      {
        id: "11B1", role: "best",
        text: "「夜唱先 pass，下次如果是約早午餐或吃鍋再揪我！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「沒問題！下週早午餐第一個揪你！」",
        note: "拒絕一個邀約不等於拒絕這個人：守住界線同時保留下次連結。"
      },
      {
        id: "11B2", role: "funny",
        text: "「你們幫我把周杰倫的歌單先唱過一輪，我在宿舍棉被裡用心電感應幫你們合音。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈好喔，記得準時連線合音！」",
        note: "很可愛的搞笑收尾，氣氛愉快，但沒給出下次見面的具體台階。"
      },
      {
        id: "11B3", role: "funny",
        text: "「記得不要點太高音的歌，不然明天早八全班聲音會聽起來像鴨子合唱團。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 2, ledger: 0,
        os: "「哈哈管很寬喔你，自己在家好好睡啦！」",
        note: "嘴砲互動滿好笑的，但對守住界線與維繫下次邀約沒什麼實質幫助。"
      },
      {
        id: "11B4", role: "subtle",
        text: "「你們玩得開心喔！之後有機會再一起出來玩。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 1 },
        energy: 1, safety: 5, ledger: 0,
        os: "「好喔～（但『有機會』聽起來好像有點客套？）」",
        note: "很有禮貌也省電，只是『有機會』略顯模糊，提出具體替代行程會更真誠。"
      },
      {
        id: "11B5", role: "subtle",
        text: "「真的很抱歉掃大家興，不然我先轉兩百塊飲料錢贊助你們唱！」",
        lights: { zhen: 1, shan: 2, shi: 0, yi: 0 },
        energy: -11, safety: 2, ledger: 2,
        os: "「不用啦幹嘛這樣，搞得好像你不去就欠大家一樣…」",
        note: "用額外付出替拒絕『賠罪』，容易讓自己掉進委屈記帳的循環。"
      },
      {
        id: "11B6", role: "subtle",
        text: "傳完訊息後一直滑開聊天室確認已讀，反覆檢查剛才語氣會不會太冷淡。",
        lights: { zhen: 1, shan: 1, shi: 1, yi: 0 },
        energy: -10, safety: 0, ledger: 0,
        os: "「我早就出門去訂包廂了，完全沒多想啊！」",
        note: "外在對話已經圓滿結束，腦袋裡的自我監控背景程式還在偷偷漏電。"
      }
    ]
  },
  {
    id: 12,
    pool: "boundary",
    category: "勝益界線",
    label: "期末報告",
    title: "《組員第三次遲交段落》",
    sender: "期末報告群組",
    text: "明天早上十點就要交報告，同一位組員已經第三次過了約定時間還沒傳他的簡報段落，群組從下午安靜到現在。",
    cardsA: [
      {
        id: "12A1", role: "best",
        text: "「這兩次檔案比較晚傳過來，我這邊剩不到兩小時整合排版，壓力有點大。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「拍謝…你講得好清楚又沒罵人，我現在馬上趕出來！」",
        note: "勝益語示範：拿掉指責字眼，只講客觀事實與自己的難處。"
      },
      {
        id: "12A2", role: "funny",
        text: "「請問你的簡報目前是在太空漫遊，還是還在跟 Word 談判存檔條件？」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 1, ledger: 0,
        os: "「哈哈抱歉啦正在談判中，再給我一下下喔！（還是沒講幾點交）」",
        note: "用幽默掩飾催稿尷尬，雖然沒撕破臉，但對方可能也跟著打哈哈拖延。"
      },
      {
        id: "12A3", role: "funny",
        text: "「群組安靜到我都以為大家是不是已經集體修完這堂課畢業了。」",
        lights: { zhen: 1, shan: 1, shi: 1, yi: 0 },
        energy: 0, safety: -1, ledger: 0,
        os: "「（已讀 3，大家覺得有點好笑又有點刺，不知道誰該先回）」",
        note: "群組冷幽默雖然紓壓，但沒有點名具體進度與壓力，問題依然卡住。"
      },
      {
        id: "12A4", role: "subtle",
        text: "「哈囉～請問你那部分大概什麼時候會好呢？大家在等你整合喔！」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 1 },
        energy: -2, safety: 3, ledger: 0,
        os: "「喔喔快了快了，我等等弄完就傳！（結果又拖兩小時）」",
        note: "語氣很客氣沒衝突，但沒說清楚自己的時間底線，很容易再次被拖延。"
      },
      {
        id: "12A5", role: "subtle",
        text: "「其實前兩次也都有點晚交，如果每次都拖到最後一天，大家時間真的很難配合。」",
        lights: { zhen: 2, shan: 1, shi: 0, yi: 1 },
        energy: -6, safety: -7, ledger: 0,
        os: "「我又不是故意的，講得好像全組都因為我卡住一樣…」",
        note: "語氣不算兇，但帶著翻舊帳與『每次』的標籤，容易讓對方先開啟防衛。"
      },
      {
        id: "12A6", role: "subtle",
        text: "「沒關係啦你如果這兩天真的很忙，我先幫你把你那段大綱補完好了。」",
        lights: { zhen: 0, shan: 1, shi: 0, yi: 0 },
        energy: -15, safety: 2, ledger: 3,
        os: "「太感謝了！（心裡默默覺得下次拖延也有人救）」",
        note: "看似體貼救火，實則沒設停損點，既燃燒自己也縱容了失衡分工。"
      }
    ],
    cardsB: [
      {
        id: "12B1", role: "best",
        text: "「我們晚上八點前先傳半成品上來，如果真的來不及，明天就各自報告自己負責的段落。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「有明確截稿時間跟底線，好，我八點前一定交！」",
        note: "帶著智慧畫出明確時間點與備案，不撕破臉也不委屈自己。"
      },
      {
        id: "12B2", role: "funny",
        text: "「如果八點還沒看到檔案，我明天上台就只能把你那頁放一張大大的『敬請期待』囉。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 2, ledger: 0,
        os: "「哈哈不要放敬請期待啦，我趕一下！（語氣像開玩笑，不確定是不是認真的）」",
        note: "半開玩笑的威脅很好笑，但對方可能誤以為你在搞笑而不當一回事。"
      },
      {
        id: "12B3", role: "funny",
        text: "「需要我現在點播一首『時間都去哪兒了』幫你提神趕工嗎？」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 1, ledger: 0,
        os: "「哈哈先不用，我自己放動感舞曲趕一下！」",
        note: "輕鬆打圓場，但沒給出明確的截稿底線與補救方案。"
      },
      {
        id: "12B4", role: "subtle",
        text: "「如果今晚十一點前還不行，可以提前跟我講一聲嗎？我比較好安排睡覺時間。」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 2 },
        energy: -2, safety: 6, ledger: 0,
        os: "「好的沒問題，我會提早跟你說！」",
        note: "溫和且具體地提出需求，雖把時限放寬到較晚，但已守住基本溝通界線。"
      },
      {
        id: "12B5", role: "subtle",
        text: "想說大家都是同學不要把氣氛搞僵，決定先等他到午夜再看狀況。",
        lights: { zhen: 0, shan: 1, shi: 0, yi: 0 },
        energy: -11, safety: 1, ledger: 2,
        os: "「大家沒催了，那我洗完澡再慢慢做應該來得及吧。」",
        note: "為了維持表面和氣而放棄底線，只會讓自己整晚焦慮又熬夜。"
      },
      {
        id: "12B6", role: "subtle",
        text: "私下先傳訊跟另外兩位組員討論要不要直接幫他重做，免得明天開天窗。",
        lights: { zhen: 1, shan: 1, shi: 0, yi: 0 },
        energy: -9, safety: -7, ledger: 1,
        os: "「（繞過當事人私下處理，事後大家心裡都有疙瘩）」",
        note: "出發點是為了救報告，但沒跟本人把話說清楚，反而讓團隊信任破裂。"
      }
    ]
  },
  {
    id: 13,
    pool: "boundary",
    category: "勝益界線",
    label: "宿舍作息",
    title: "《凌晨兩點開語音打遊戲》",
    sender: "戴耳機激動報位的室友",
    text: "已經凌晨兩點，你明天有早八，室友還開著語音打遊戲，機械鍵盤聲跟笑聲不斷傳過來。",
    cardsA: [
      {
        id: "13A1", role: "best",
        text: "走過去輕拍桌子提醒：「不好意思打斷一下，我明天有早八，現在有點難入睡。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「啊對不起！戴著耳機完全沒發現自己講那麼大聲！」",
        note: "平靜陳述事實與自身需求，不貼標籤、不帶怒氣，對方最容易配合。"
      },
      {
        id: "13A2", role: "funny",
        text: "「聽你的報位感覺對面快推到高地了，但我明天早八的靈壓也快被推爆了喔。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈對不起啦！這波團戰超精彩，我小聲一點！」",
        note: "遊戲梗很有親和力，能笑著提醒，但沒明確說出希望他關麥的界線。"
      },
      {
        id: "13A3", role: "funny",
        text: "「你的機械鍵盤手感聽起來超清脆，害我躺在床上也忍不住跟著節奏打拍子。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 2, ledger: 0,
        os: "「哈哈青軸真的滿吵的吼？（但手還是繼續狂按）」",
        note: "委婉幽默的提醒，聽起來輕鬆，但對方可能以為你只是隨口虧他一下。"
      },
      {
        id: "13A4", role: "subtle",
        text: "傳 LINE 給他：「欸你這場打得滿嗨的喔哈哈，順便問一下你大概幾點會睡呀？」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 1 },
        energy: -3, safety: 4, ledger: 0,
        os: "「哈哈對啊，這場打完再排一場吧！（完全沒聽出你在暗示想睡）」",
        note: "為了不尷尬講得太委婉，結果對方根本沒收到『太吵了』的真實訊號。"
      },
      {
        id: "13A5", role: "subtle",
        text: "想說他打完這場應該就會睡，默默戴上耳機開白噪音忍耐到三點。",
        lights: { zhen: 0, shan: 1, shi: 0, yi: 0 },
        energy: -12, safety: 1, ledger: 2,
        os: "「（戴著耳機完全不知道吵到你，明天兩點繼續開麥）」",
        note: "看似體貼不掃興，實則壓抑基本睡眠需求，悄悄在心裡記下一筆怨氣帳。"
      },
      {
        id: "13A6", role: "subtle",
        text: "「已經兩點了耶，我們之前不是說好過十二點盡量不要開語音嗎？」",
        lights: { zhen: 2, shan: 1, shi: 1, yi: 0 },
        energy: -6, safety: -6, ledger: 0,
        os: "「拍謝啦我忘記看時間了，口氣不用這麼像舍監嘛…」",
        note: "搬出舊公約雖然站得住腳，但略帶追究語氣容易讓宿舍氣氛瞬間僵掉。"
      }
    ],
    cardsB: [
      {
        id: "13B1", role: "best",
        text: "「這場打完可以幫我關一下麥、音量調小一點嗎？謝啦！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「沒問題，剩五分鐘打完我就關麥！抱歉吵到你！」",
        note: "給出具體可執行的請求加上一點轉圜空間，既守住睡眠又留住情誼。"
      },
      {
        id: "13B2", role: "funny",
        text: "「祝你這場五連殺順便拿 MVP，但五分鐘後請把麥克風放進防潮箱謝謝。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈哈好啦我打完這把就收工！」",
        note: "幽默祝賀加提醒，氣氛不錯，但『防潮箱』講得像玩笑，力道稍弱。"
      },
      {
        id: "13B3", role: "funny",
        text: "「如果我明天早八睡過頭，點名時我就跟教授說我在幫室友守水晶塔。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 2, ledger: 0,
        os: "「哈哈教授會直接把我們兩個一起當掉吧！」",
        note: "好笑的大學生幹話，但沒講清楚希望他現在立刻調整音量。"
      },
      {
        id: "13B4", role: "subtle",
        text: "「如果還要繼續打，看要不要去交誼廳，不然我戴耳塞好像還是會聽到。」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 2 },
        energy: -1, safety: 4, ledger: 0,
        os: "「好吧，那我這場結束拿筆電出去好了。」",
        note: "界線很清楚也很合理，若能先給他收尾這場的台階，聽起來會更順耳。"
      },
      {
        id: "13B5", role: "subtle",
        text: "「沒關係啦你如果跟朋友約好了就先打完，我試試看拉棉被蓋頭睡就好。」",
        lights: { zhen: 0, shan: 1, shi: 0, yi: 0 },
        energy: -12, safety: 2, ledger: 2,
        os: "「喔好喔謝謝你體諒！（然後繼續嗨到三點半）」",
        note: "話說一半又退縮，既沒換來安靜，還讓自己越躺越委屈。"
      },
      {
        id: "13B6", role: "subtle",
        text: "順口補充：「對了，明天白天的垃圾也輪到你倒喔，先提醒一下免得忘記。」",
        lights: { zhen: 2, shan: 0, shi: 0, yi: 0 },
        energy: -6, safety: -9, ledger: 0,
        os: "「凌晨兩點突然把宿舍事務全部拿出來算帳，壓力好大…」",
        note: "一次把其他生活瑣事打包提出，容易把單純的小請求升級成不滿。"
      }
    ]
  },
  {
    id: 14,
    pool: "boundary",
    category: "勝益界線",
    label: "考前私訊",
    title: "《常翹課的同學又來借筆記》",
    sender: "不太熟的同班同學",
    text: "期中考前兩天，平常幾乎沒來上課的同學突然傳訊：「哈囉！聽說你筆記寫超好，可以拍整學期的借我看嗎？拜託了！」",
    cardsA: [
      {
        id: "14A1", role: "best",
        text: "「這份筆記我整理了滿久，整學期全拍出來我會比較為難。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「喔喔了解，確實整理很花時間，那我自己翻投影片好了。」",
        note: "不編理由也不酸對方，平實說出自己的努力與界線，就是成熟的勝益語。"
      },
      {
        id: "14A2", role: "funny",
        text: "「我的字跡屬於甲骨文進化版，怕借你看反而害你考前多修一門考古學喔。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈沒關係啦我考古能力很強！還是可以拍給我嗎？」",
        note: "自嘲很好笑，但沒明確拒絕，對方反而順著玩笑繼續要。"
      },
      {
        id: "14A3", role: "funny",
        text: "「這本筆記裡面充滿了我上課打瞌睡的抽象線條，公開出來會有損我的形象。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 2, ledger: 0,
        os: "「哈哈哈我不介意看塗鴉啦！拜託借我拍幾頁嘛！」",
        note: "幽默婉轉但界線太軟，對厚臉皮或急著抱佛腳的人來說擋不住。"
      },
      {
        id: "14A4", role: "subtle",
        text: "「拍謝喔，我這學期筆記寫得很亂而且很多簡寫，怕借你看反而誤導你耶。」",
        lights: { zhen: 0, shan: 2, shi: 2, yi: 1 },
        energy: -4, safety: 5, ledger: 0,
        os: "「沒關係啦我不會介意簡寫，你隨便拍幾張重點就好！」",
        note: "謙虛推託聽起來超有禮貌，但因為沒說不借，對方往往會繼續盧。"
      },
      {
        id: "14A5", role: "subtle",
        text: "「這學期進度其實滿多的，你考前兩天直接看我筆記可能也會消化不完喔。」",
        lights: { zhen: 2, shan: 1, shi: 0, yi: 0 },
        energy: -5, safety: -7, ledger: 0,
        os: "「聽起來好像在暗示我平常沒唸書現在來不及了…」",
        note: "看似為對方學習效果著想，實則暗帶評價，容易讓人覺得被酸。"
      },
      {
        id: "14A6", role: "subtle",
        text: "覺得同班一場不好意思拒絕，默默花半小時把四十頁筆記全部拍好傳給他。",
        lights: { zhen: 0, shan: 1, shi: 0, yi: 0 },
        energy: -14, safety: 4, ledger: 3,
        os: "「超感謝你人真好！那期末考前我再來找你借喔！」",
        note: "用討好換取『我人很好』的形象，卻讓自己掉進長期被當免費代工的迴圈。"
      }
    ],
    cardsB: [
      {
        id: "14B1", role: "best",
        text: "「不過我可以跟你說老師上週勾的重點章節，加油喔！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「這樣就超夠用了，謝謝你還跟我說重點！」",
        note: "守住核心界線的同時，給出一份自己給得起、也不記帳的小善意。"
      },
      {
        id: "14B2", role: "funny",
        text: "「但我們可以一起向期中考之神祈禱，希望老師明天出的全部都是選擇題！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈借你吉言！那我自己來抱佛腳了。」",
        note: "輕鬆搞笑的收尾，氣氛不尷尬，但對對方實際準備考試沒什麼幫助。"
      },
      {
        id: "14B3", role: "funny",
        text: "「我精神上支持你開啟 48 小時極限衝刺模式，記得買兩罐提神飲料！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 2, ledger: 0,
        os: "「謝啦，看來今晚要跟課本徹夜長談了哈哈。」",
        note: "幽默打氣省電無害，就是少了點實質的小幫忙。"
      },
      {
        id: "14B4", role: "subtle",
        text: "「不然這週剛教的那一章我可以先拍給你參考，其他的你可能要自己看簡報。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 1 },
        energy: -2, safety: 6, ledger: 0,
        os: "「好喔謝謝！有一章先看也很棒了。」",
        note: "折衷方案很溫和，只要確認這份給予是自己甘願、事後不記帳就很穩。"
      },
      {
        id: "14B5", role: "subtle",
        text: "傳完覺得心裡怪怪的，乾脆補一句：「開玩笑的啦，考完記得請我喝杯手搖就好！」",
        lights: { zhen: 1, shan: 1, shi: 1, yi: 0 },
        energy: -7, safety: 1, ledger: 2,
        os: "「喔好喔沒問題！（結果考完根本忘了，你心裡開始默默記帳）」",
        note: "把不情願的幫忙包裝成半開玩笑的交易，最容易變成收不到的壞帳。"
      },
      {
        id: "14B6", role: "subtle",
        text: "怕再聊下去又被追問，決定先開啟訊息預覽假裝沒看到，等考完再回。",
        lights: { zhen: 1, shan: 1, shi: 0, yi: 0 },
        energy: -6, safety: -7, ledger: 0,
        os: "「好吧被已讀不回了，之後在班上遇到好像有點尷尬…」",
        note: "逃避回應看似省了打字，但心裡其實一直掛著未讀訊息反而更累。"
      }
    ]
  },
  {
    id: 15,
    pool: "boundary",
    category: "勝益界線",
    label: "社團加壓",
    title: "《臨時被拜託多做一張海報》",
    sender: "社團活動長",
    text: "「不好意思臨時問你！原本美宣突然發燒，你之前做圖超好看，這禮拜五前可以麻煩你多幫我們趕一張宣傳海報嗎？」",
    cardsA: [
      {
        id: "15A1", role: "best",
        text: "「謝謝你信任我，不過我這週已經卡了兩份系上報告，時間真的排不出來。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「完全理解！系上報告本來就比較重要，謝謝你立刻告訴我！」",
        note: "先收下對方的肯定，再清楚說明客觀限制，乾脆俐落又不傷和氣。"
      },
      {
        id: "15A2", role: "funny",
        text: "「我這週的腦容量已經被兩份報告塞到 99%，再開繪圖軟體我本人可能會當機藍屏。」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈藍屏也太慘，那你到底是沒辦法還是還有 1% 空間？」",
        note: "幽默形象的比喻很討喜，但沒把『不行』說死，對方可能還會想再問問。"
      },
      {
        id: "15A3", role: "funny",
        text: "「如果海報只要黑底白字打上活動名稱加個微笑表情符號，我倒是可以三分鐘交件。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈哈這樣會被社長退件啦！好吧那我再問問別人！」",
        note: "用極簡搞笑化解尷尬，氣氛輕鬆，但沒正經說明自己的時間限制。"
      },
      {
        id: "15A4", role: "subtle",
        text: "「我這週報告其實滿多的耶…如果真的找不到人，我再看看能不能硬擠時間。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 1 },
        energy: -6, safety: 5, ledger: 1,
        os: "「真的嗎？那太好了！就拜託你當我們的最後防線喔！」",
        note: "語氣超體貼，但留了模糊的活口，最後十有八九還是得自己熬夜扛下來。"
      },
      {
        id: "15A5", role: "subtle",
        text: "「可是美宣組本來不是還有另外一位同學嗎？這應該先請組內互相支援比較合理吧？」",
        lights: { zhen: 2, shan: 1, shi: 0, yi: 0 },
        energy: -5, safety: -7, ledger: 0,
        os: "「我知道啦，就是那位也在趕專題我才來問你，口氣不用這麼像在檢討…」",
        note: "邏輯完全正確，但聽起來像在指責分工安排，容易讓正在救火的幹部緊繃。"
      },
      {
        id: "15A6", role: "subtle",
        text: "「好啦沒關係，畢竟同學突然發燒也沒辦法，我這兩晚熬一下幫你們趕出來！」",
        lights: { zhen: 0, shan: 2, shi: 0, yi: 0 },
        energy: -15, safety: 4, ledger: 3,
        os: "「哇你人真的太好了！下次臨時缺人也可以先找你嗎？」",
        note: "超出負荷硬接任務，不只燃盡電量，還會建立『你隨時都能救火』的預期。"
      }
    ],
    cardsB: [
      {
        id: "15B1", role: "best",
        text: "「我可以把上次做好的 Canva 模板連結傳給你，換個字跟底色應該半小時就能搞定！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「有模板簡直救命！我自己套字就好，完全不麻煩你！」",
        note: "守住時間底線，同時用零耗電的資源分享幫對方解危。"
      },
      {
        id: "15B2", role: "funny",
        text: "「我可以在群組幫你們精神喊話加按十個加油貼圖，保證士氣值拉滿！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 2, ledger: 0,
        os: "「哈哈謝謝你的精神贊助，我還是先去找救兵好了！」",
        note: "幽默氣氛組回應，不傷和氣，但對趕海報沒實質幫助。"
      },
      {
        id: "15B3", role: "funny",
        text: "「祝美宣同學早日退燒，也祝你的 Canva 存檔不會在最後一秒突然當掉！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「喂不要烏鴉嘴啦！不過謝謝祝福！」",
        note: "輕鬆有趣的祝福收尾，無害省電，但還可以更實用。"
      },
      {
        id: "15B4", role: "subtle",
        text: "「祝原本的美宣早日康復，希望你們順利找到人支援喔！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 1 },
        energy: 2, safety: 5, ledger: 0,
        os: "「謝謝你，我再趕快問問看其他幹部。」",
        note: "乾淨省電的溫和收尾，不記帳也不內疚，相當穩妥。"
      },
      {
        id: "15B5", role: "subtle",
        text: "「以後這種宣傳品還是提早兩週排個備案比較穩，才不會臨時有人生病就開天窗。」",
        lights: { zhen: 2, shan: 1, shi: 0, yi: 0 },
        energy: -5, safety: -8, ledger: 0,
        os: "「道理我都懂，但我現在正在救火，先別給我上專案管理課…」",
        note: "對方最焦急的時刻給制度檢討，雖出於好意卻容易讓人覺得雪上加霜。"
      },
      {
        id: "15B6", role: "subtle",
        text: "拒絕完覺得超不好意思，又補傳了三百字詳細列出自己這週每份報告的死線證明真的沒空。",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: -10, safety: 2, ledger: 1,
        os: "「其實不用解釋這麼詳細啦，你說沒空我就懂了。」",
        note: "過度解釋源於『怕被討厭』的自我監控，白白消耗大量電量。"
      }
    ]
  },
  {
    id: 16,
    pool: "boundary",
    category: "勝益界線",
    label: "金錢界線",
    title: "《朋友聚餐總是忘記轉帳》",
    sender: "一起吃飯的朋友（一週後）",
    text: "上週聚餐你先幫大家刷卡墊錢，其他人都轉帳了，只有一位平常不錯的朋友過了一週都沒動靜，好像完全忘了這件事。",
    cardsA: [
      {
        id: "16A1", role: "best",
        text: "「哈囉！順手提醒一下，上週聚餐的 340 元再麻煩你有空轉給我就好，帳號我放下面喔！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「天啊我真的忘光光！謝謝你直接附帳號，我現在馬上轉！」",
        note: "預設對方只是忙忘了，口氣輕鬆、資訊明確，最省電也不尷尬。"
      },
      {
        id: "16A2", role: "funny",
        text: "「我的錢包剛剛托夢給我，說它很想念上週一起吃熱炒的那 340 位小朋友。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈哈對不起啦我真的忘了！帳號再丟我一次！」",
        note: "很可愛的搞笑催帳，氣氛很輕鬆，但沒順手附帳號還是得多來回一次。"
      },
      {
        id: "16A3", role: "funny",
        text: "「上週那家熱炒店超好吃吼？好吃到我刷卡帳單現在都還在回味那 340 元。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 2, ledger: 0,
        os: "「哈哈對啊炒水蓮超讚！（停三秒）欸等一下我是不是還沒轉帳？！」",
        note: "幽默暗示滿有梗的，但繞了個小彎，萬一對方沒秒懂就會有點乾。"
      },
      {
        id: "16A4", role: "subtle",
        text: "「欸我剛剛在對帳，想確認一下上週聚餐那筆你有沒有轉過了？我怕是我漏看。」",
        lights: { zhen: 1, shan: 2, shi: 2, yi: 2 },
        energy: -1, safety: 6, ledger: 0,
        os: "「啊還沒！抱歉抱歉我忘了，馬上轉給你！」",
        note: "很溫和的給台階問法，雖然稍微繞了一點彎，但效果不錯、摩擦極低。"
      },
      {
        id: "16A5", role: "subtle",
        text: "「不好意思，上週聚餐只剩你還沒轉帳喔，我這幾天要繳房租可以麻煩先匯嗎？」",
        lights: { zhen: 2, shan: 1, shi: 1, yi: 1 },
        energy: -5, safety: -6, ledger: 0,
        os: "「抱歉啦我只是忙忘了，講『只剩你』聽起來好有壓力…」",
        note: "語氣客氣但點出『只剩你』，容易讓對方覺得丟臉而心生微芥蒂。"
      },
      {
        id: "16A6", role: "subtle",
        text: "怕開口要三百多塊顯得小氣，乾脆忍住不說，心想他哪天想起來就會還了。",
        lights: { zhen: 0, shan: 1, shi: 0, yi: 0 },
        energy: -12, safety: 0, ledger: 3,
        os: "「（完全忘光這件事，也不知道你每次看他喝手搖心裡都在扣分）」",
        note: "為了當大方好人不說清楚，結果心裡默默記帳，最傷友誼。"
      }
    ],
    cardsB: [
      {
        id: "16B1", role: "best",
        text: "收到轉帳後回一句「收到囉，謝啦！」，接著就自然翻頁不往心裡去。",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「好險沒影響感情，下次我自己設提醒！」",
        note: "把錢的事清楚了結、心裡不留餘波，就是日常版的『事過不留影』。"
      },
      {
        id: "16B2", role: "funny",
        text: "「收到囉！這筆錢我立刻封存起來，留著當下次吃火鍋的啟動資金。」",
        lights: { zhen: 1, shan: 2, shi: 2, yi: 0 },
        energy: 1, safety: 4, ledger: 0,
        os: "「哈哈好喔，下次見面我先帶現金！」",
        note: "輕鬆幽默的收尾，滿討喜的，單純好玩無負擔。"
      },
      {
        id: "16B3", role: "funny",
        text: "「叮咚！您的 340 元已安全抵達我的帳戶，感謝您搭乘本次代刷專車。」",
        lights: { zhen: 1, shan: 2, shi: 2, yi: 0 },
        energy: 1, safety: 4, ledger: 0,
        os: "「哈哈哈什麼客服語氣啦，抱歉拖了一週！」",
        note: "可愛的客服體讓人笑出來，能化解一點尷尬，就是比較搞怪。"
      },
      {
        id: "16B4", role: "subtle",
        text: "順便補一句：「沒關係啦下次見面給現金也可以，真的不急喔！」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 1 },
        energy: -2, safety: 5, ledger: 0,
        os: "「好喔那我下次帶現金！（結果下次見面又忘了帶零錢）」",
        note: "非常客氣，但把收款流程拉長，反而增加後續還要再提醒一次的麻煩。"
      },
      {
        id: "16B5", role: "subtle",
        text: "收到後笑著說：「你真的超容易忘記轉帳耶，以後出去吃飯要記得設鬧鐘喔！」",
        lights: { zhen: 2, shan: 1, shi: 0, yi: 0 },
        energy: -4, safety: -6, ledger: 0,
        os: "「哈哈抱歉啦…（錢都轉了還被補一槍有點尷尬）」",
        note: "語氣像開玩笑，但事情已解決還順嘴貼標籤，容易讓對方不自在。"
      },
      {
        id: "16B6", role: "subtle",
        text: "看他一直說抱歉，一時心軟改口：「沒事啦三百多而已，這頓算我請你好了！」",
        lights: { zhen: 0, shan: 2, shi: 0, yi: 0 },
        energy: -11, safety: 2, ledger: 2,
        os: "「欸真的嗎？可是這樣我好像欠你一頓耶…」",
        note: "心裡其實不想請客卻硬裝大方，既破財又留下一筆隱形帳。"
      }
    ]
  },
  {
    id: 17,
    pool: "boundary",
    category: "勝益界線",
    label: "訊息疲勞",
    title: "《已讀後真的沒力氣馬上回》",
    sender: "愛分享日常的朋友",
    text: "朋友剛傳了五則訊息加兩段語音分享今天發生的趣事，你手滑點開變已讀，但你現在剛考完試，大腦完全沒力氣好好回覆。",
    cardsA: [
      {
        id: "17A1", role: "best",
        text: "「剛考完試腦袋超當機，我晚點充好電再好好聽你的語音回你喔！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「好耶你先休息！完全不急，有空再聽就好！」",
        note: "十幾字說清楚狀態與期待，既給對方安全感，也替自己買到安心休息的時間。"
      },
      {
        id: "17A2", role: "funny",
        text: "「系統通知：您的好友目前進入休眠更新模式，預計三小時後重新開機收聽語音。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 1, safety: 4, ledger: 0,
        os: "「哈哈哈好喔，祝你更新順利不要卡在 99%！」",
        note: "幽默有趣的機器人公告，輕鬆省電，但若對方正在認真分享可能覺得略跳tone。"
      },
      {
        id: "17A3", role: "funny",
        text: "「我剛剛手滑按到已讀，但其實現在拿手機的是我剛考完試的自動駕駛軀殼。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈懂你！那等本人回來再聊！」",
        note: "好笑又有共鳴的社恐自嘲，就是沒講明大概什麼時候會再回。"
      },
      {
        id: "17A4", role: "subtle",
        text: "先回一個「收到！晚點看～」加上可愛貼圖，先把對話暫停。",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 1 },
        energy: 2, safety: 6, ledger: 0,
        os: "「好喔，等你有空再聊！」",
        note: "很省電又禮貌的做法，已經非常不錯；若補一句剛考完很累會更讓人放心。"
      },
      {
        id: "17A5", role: "subtle",
        text: "怕已讀不回顯得沒禮貌，硬撐著跳著聽完語音回了一句「哈哈真假，滿好笑的」。",
        lights: { zhen: 0, shan: 2, shi: 0, yi: 0 },
        energy: -8, safety: -6, ledger: 1,
        os: "「我講了三分鐘精彩劇情，只換來一句『滿好笑的』，好像沒認真聽…」",
        note: "沒電時硬回反而回出敷衍感，自己累、對方也感覺不到被看見。"
      },
      {
        id: "17A6", role: "subtle",
        text: "心想『現在沒靈感，等想到超棒的回覆再回』，結果一拖兩天不好意思開頭。",
        lights: { zhen: 1, shan: 1, shi: 0, yi: 0 },
        energy: -10, safety: -9, ledger: 0,
        os: "「已讀兩天都不回，我剛剛是不是分享太無聊了？」",
        note: "追求完美回覆導致拖延，最後變成雙方都在各自演小劇場。"
      }
    ],
    cardsB: [
      {
        id: "17B1", role: "best",
        text: "傳完就把手機開勿擾放心休息，等真的有電時再針對其中一個細節認真回。",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「你真的有認真聽完才回我耶，聊天起來好舒服！」",
        note: "有電時給真誠注意力，沒電時安心下線，這就是高共鳴社交節能。"
      },
      {
        id: "17B2", role: "funny",
        text: "先按這五則訊息全部愛心表情符號，心想「我用五顆愛心代表我的誠意，晚點再打字」。",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 1, safety: 3, ledger: 0,
        os: "「哈哈怎麼突然連按五顆愛心，你是當成 IG 在刷喔？」",
        note: "可愛又省力的表情轟炸，好笑歸好笑，但語音還沒聽完對方還是會納悶。"
      },
      {
        id: "17B3", role: "funny",
        text: "「如果你發現我到明天還沒回，請幫我報警說我被床單綁架了。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈好喔，祝你跟床單相處愉快！」",
        note: "搞笑預告休息，挺可愛的，但不如真誠約好晚點聽來得踏實。"
      },
      {
        id: "17B4", role: "subtle",
        text: "隔一小時其實還沒充飽電，但怕對方等太久，決定先勉強把訊息全部回完。",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 1 },
        energy: -6, safety: 4, ledger: 1,
        os: "「謝謝你這麼快回，不過你看起來好像很累耶。」",
        note: "很照顧對方感受，但稍微忘記允許自己真的充飽電再上線。"
      },
      {
        id: "17B5", role: "subtle",
        text: "邊休息邊擔心他會不會覺得我太冷淡，每隔十分鐘又點開聊天室確認他有沒有回。",
        lights: { zhen: 1, shan: 1, shi: 1, yi: 0 },
        energy: -10, safety: 0, ledger: 0,
        os: "「我早就去追劇了，根本沒在意你幾點回啊！」",
        note: "人已經下線了，心還在背景執勤監控，完全沒省到電。"
      },
      {
        id: "17B6", role: "subtle",
        text: "順口跟他建議：「下次超過三十秒的語音可以先打個大綱，我比較方便看啦！」",
        lights: { zhen: 2, shan: 1, shi: 0, yi: 0 },
        energy: -3, safety: -8, ledger: 0,
        os: "「呃…好喔，那我以後少傳語音給你好了。」",
        note: "語氣客氣但選在對方興致勃勃分享時設規矩，容易不小心澆熄熱情。"
      }
    ]
  },
  {
    id: 18,
    pool: "boundary",
    category: "勝益界線",
    label: "實話考題",
    title: "《朋友問新髮型好不好看》",
    sender: "剛剪完頭髮的朋友",
    text: "朋友剛從髮廊回來，瀏海剪得比平常短很多，有點呆板，他摸著頭髮滿懷期待問你：「老實說，這樣剪好看嗎？」",
    cardsA: [
      {
        id: "18A1", role: "best",
        text: "「第一眼看有點不習慣，比平常俏皮很多，不過露出眉毛看起來滿清爽的！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「哈哈我就知道有點呆，但你這樣說我突然覺得清爽也不錯！」",
        note: "真而不刺耳：誠實說出『還沒看習慣』，同時點出真實存在的優點。"
      },
      {
        id: "18A2", role: "funny",
        text: "「這個瀏海高度非常符合今年省電趨勢，夏天額頭散熱效率應該提升 30%！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 2, ledger: 0,
        os: "「哈哈哈你是在誇我很涼快，還是委婉說我剪太短啦！」",
        note: "超好笑的理工式讚美，氣氛變歡樂，但其實大家都聽得出在轉移焦點。"
      },
      {
        id: "18A3", role: "funny",
        text: "「哇！你現在看起來瞬間年輕五歲，去買電影票搞不好會被問要不要買兒童票！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 2, ledger: 0,
        os: "「哈哈哪有那麼誇張啦，所以我是變可愛還是變呆萌？」",
        note: "搞笑誇法滿可愛的，但避開了正面回答好不好看。"
      },
      {
        id: "18A4", role: "subtle",
        text: "「還不錯啊滿可愛的！過幾天長長一點應該會更自然喔。」",
        lights: { zhen: 1, shan: 2, shi: 2, yi: 1 },
        energy: -1, safety: 5, ledger: 0,
        os: "「『長長一點會更自然』…所以現在果然還是有點怪對吧哈哈。」",
        note: "很常見的圓場說法，善意滿滿，只是稍微漏了一點真實感。"
      },
      {
        id: "18A5", role: "subtle",
        text: "「你既然要聽老實話，我覺得這次剪得稍微短了點，之前那個長度比較修飾臉型。」",
        lights: { zhen: 2, shan: 1, shi: 0, yi: 0 },
        energy: -4, safety: -9, ledger: 0,
        os: "「可是頭髮都已經剪下去了，現在也黏不回去啊…」",
        note: "非常如實且語氣平和，但頭髮已成定局，此刻講出來毫無幫助。"
      },
      {
        id: "18A6", role: "subtle",
        text: "「超好看的！完全像換了一個人，這家設計師真的超厲害！」",
        lights: { zhen: 0, shan: 2, shi: 1, yi: 0 },
        energy: -6, safety: -4, ledger: 0,
        os: "「你誇得這麼浮誇，我反而更懷疑你是不是在安慰我…」",
        note: "過度吹捧既違背『真』，對方聽了反而更沒有安全感。"
      }
    ],
    cardsB: [
      {
        id: "18B1", role: "best",
        text: "「你明天如果覺得太直，吹風機稍微吹點彎度應該會更有層次！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「這招超實用！我明天出門前來吹一下！」",
        note: "給出當下馬上用得到的具體加分點子，真正做到『有益』。"
      },
      {
        id: "18B2", role: "funny",
        text: "「放心，根據我的觀察，頭髮每晚只要多吃兩口宵夜就會長得特別快喔。」",
        lights: { zhen: 0, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈那根本是騙我陪你吃宵夜的偽科學吧！」",
        note: "純粹搞笑的偽科學幹話，無害好笑，但沒什麼實際幫助。"
      },
      {
        id: "18B3", role: "funny",
        text: "「不然我們明天一起去剪一樣的長度，直接組一個眉上瀏海限定雙人團！」",
        lights: { zhen: 0, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈哈先不要，你真的去剪我會笑到停不下來！」",
        note: "講義氣的搞笑提案，能緩和氣氛，但當然不會真的執行。"
      },
      {
        id: "18B4", role: "subtle",
        text: "「你自己照鏡子覺得順眼最重要啦，看久了大家就習慣了！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 1 },
        energy: 2, safety: 6, ledger: 0,
        os: "「也是，我自己看得開心就好！」",
        note: "平實穩妥、不耗電的收尾，給了對方自在做自己的空間。"
      },
      {
        id: "18B5", role: "subtle",
        text: "「下次剪頭髮可以換我去的那間試試看，那位設計師比較會抓瀏海長度。」",
        lights: { zhen: 1, shan: 2, shi: 0, yi: 0 },
        energy: -4, safety: -7, ledger: 0,
        os: "「意思就是我今天這顆頭真的剪壞了對吧…」",
        note: "表面在熱心推薦店家，實際上等同再次認證對方今天剪失敗了。"
      },
      {
        id: "18B6", role: "subtle",
        text: "「這週如果出門覺得還不習慣，我剛好有幾頂棒球帽可以借你先搭著戴喔！」",
        lights: { zhen: 1, shan: 2, shi: 0, yi: 0 },
        energy: -6, safety: -7, ledger: 1,
        os: "「借我帽子遮？！原來慘到需要戴帽子出門嗎？！」",
        note: "熱心借物卻不小心暗示『現在不能見人』，反而加重對方的外貌焦慮。"
      }
    ]
  },
  {
    id: 19,
    pool: "boundary",
    category: "勝益界線",
    label: "宿舍日常",
    title: "《室友狂聊你沒興趣的坑》",
    sender: "剛入新坑的室友",
    text: "室友興奮地講了二十分鐘一部你完全沒看過的動漫劇情，越講越激動，但你其實聽不太懂，而且再不去洗澡宿舍就要沒熱水了。",
    cardsA: [
      {
        id: "19A1", role: "best",
        text: "「我雖然真的沒看過這部，不過你講到眼睛都亮起來，感覺真的很神！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「哈哈對啊，我這兩天真的超沉迷，謝謝你聽我講這麼久！」",
        note: "不必假裝對作品有興趣，只要誠實看見『對方很熱愛這件事』就夠了。"
      },
      {
        id: "19A2", role: "funny",
        text: "「你剛剛講的五個角色名字我已經全部混在一起了，但在我腦中他們現在打得超精彩！」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈哈好啦我講太快了，再從男主角開始重講一次喔！」",
        note: "誠實又好笑的吐槽，但小心反而觸發對方『從頭再講一遍』的機制！"
      },
      {
        id: "19A3", role: "funny",
        text: "「聽你解說的語速跟熱情，我覺得你可以直接開一個五分鐘看動漫頻道了。」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈那記得幫我按讚訂閱開啟小鈴鐺！對了第三集還有一個伏筆…」",
        note: "幽默捧場滿好笑的，但沒幫自己鋪出等下要去洗澡的台階。"
      },
      {
        id: "19A4", role: "subtle",
        text: "「聽起來劇情滿酷的耶！改天有空我也來找第一集看看。」",
        lights: { zhen: 0, shan: 2, shi: 2, yi: 1 },
        energy: -4, safety: 6, ledger: 1,
        os: "「太棒了！那我明天把連結傳給你，看完我們一起討論！」",
        note: "禮貌客套開了空頭支票，之後對方一直追問進度反而會讓你更耗電。"
      },
      {
        id: "19A5", role: "subtle",
        text: "邊滑手機邊點頭附和：「真的喔、好厲害喔、然後呢？」心裡默默祈禱他講完。",
        lights: { zhen: 0, shan: 1, shi: 0, yi: 0 },
        energy: -10, safety: -5, ledger: 1,
        os: "「你眼睛都黏在手機上，其實根本沒在聽吧…」",
        note: "嘴巴配合、內心煩躁，既消耗自己電量又讓對方感到敷衍。"
      },
      {
        id: "19A6", role: "subtle",
        text: "「不好意思，我平常真的比較少看這種題材，可能不太能體會那個燃點。」",
        lights: { zhen: 2, shan: 1, shi: 0, yi: 0 },
        energy: 0, safety: -8, ledger: 0,
        os: "「喔…好吧，打擾你了，那我自己看好了。」",
        note: "語氣客氣也很誠實，但沒承接對方的開心，容易一秒澆熄分享欲。"
      }
    ],
    cardsB: [
      {
        id: "19B1", role: "best",
        text: "「你講得超投入的，我先搶去洗澡不然等下沒熱水囉！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「快去快去！等等真的會排隊！」",
        note: "好好結束一段對話也是愛語：不欺騙、不冷場，乾脆自然地切換下一件事。"
      },
      {
        id: "19B2", role: "funny",
        text: "「等等！在進入下一個大伏筆之前，請讓我先去搶救我的熱水供應權！」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 1 },
        energy: 1, safety: 6, ledger: 0,
        os: "「哈哈快去搶熱水，洗完我再跟你講結局！」",
        note: "幽默有趣的喊停方式，氣氛很棒，就是小心洗完出來還有下半場。"
      },
      {
        id: "19B3", role: "funny",
        text: "「我先去洗澡順便讓大腦消化一下剛才的 800 字世界觀設定喔！」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 1 },
        energy: 1, safety: 5, ledger: 0,
        os: "「哈哈好啦我剛才真的講太細了，你先去洗！」",
        note: "輕鬆幽默的退場語，不傷和氣也能成功抽身。"
      },
      {
        id: "19B4", role: "subtle",
        text: "「等一下喔我去拿個衣服洗澡，你先慢慢看下一集！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 1 },
        energy: 2, safety: 6, ledger: 0,
        os: "「好喔，你先去洗吧！」",
        note: "自然俐落且省電，已經很好地收尾對話。"
      },
      {
        id: "19B5", role: "subtle",
        text: "覺得打斷他興頭不太好意思，決定先乖乖聽他講完這一段再去排浴室。",
        lights: { zhen: 0, shan: 1, shi: 0, yi: 0 },
        energy: -13, safety: 3, ledger: 2,
        os: "「聊得好開心喔！（完全不知道你等等只剩溫水可以洗）」",
        note: "為了不當掃興的人而犧牲自己需求，是最典型的討好耗電。"
      },
      {
        id: "19B6", role: "subtle",
        text: "趁他換氣時站起來拿毛巾直接走向浴室，留下一句「我先洗囉」。",
        lights: { zhen: 2, shan: 0, shi: 0, yi: 0 },
        energy: -1, safety: -8, ledger: 0,
        os: "「欸我還沒講到最精彩的地方耶，是我講太煩了嗎…」",
        note: "沒有一句承接就直接抽身，容易讓對方誤會自己被嫌煩。"
      }
    ]
  },
  {
    id: 20,
    pool: "boundary",
    category: "勝益界線",
    label: "聚會離場",
    title: "《聚餐吃到一半想先回家》",
    sender: "熱鬧的社團聚餐桌",
    text: "吃熱炒已經聊了兩個小時，大家正打算續攤去吃冰，但你覺得今天互動量已經飽和，很想現在就回宿舍休息。",
    cardsA: [
      {
        id: "20A1", role: "best",
        text: "「今天跟大家吃飯聊得很開心，我電量差不多用完了，續攤就先 pass 囉！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「哈哈辛苦啦，回家好好充電，下次再一起吃！」",
        note: "先肯定剛才相處的愉快，再大方說出離場原因，自在又不掃興。"
      },
      {
        id: "20A2", role: "funny",
        text: "「我的灰姑娘魔法十點準時失效，再不回宿舍我的拖鞋就要變回南瓜了！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈哈好喔灰姑娘路上小心！」",
        note: "可愛幽默的離場梗，大家都笑得很開心，就是稍微避開了說真實累了。"
      },
      {
        id: "20A3", role: "funny",
        text: "「我的社交額度今天刷爆了，再吃冰的話我大概會把芒果冰吃成安靜的芒果泥。」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈太有畫面感了，那你快回去睡覺吧！」",
        note: "很貼切的社恐自嘲，好笑又溫和，少了一點肯定剛才聚餐愉快的句子。"
      },
      {
        id: "20A4", role: "subtle",
        text: "「不好意思我明天早上有點事，今天先陪大家到這邊喔！」",
        lights: { zhen: 1, shan: 2, shi: 2, yi: 2 },
        energy: 1, safety: 6, ledger: 0,
        os: "「好喔沒關係，明天加油，路上小心！」",
        note: "非常安全通用的離場說法，雖稍微借用行程當緩衝，但省電又有禮。"
      },
      {
        id: "20A5", role: "subtle",
        text: "怕開口說先走會打斷大家興致，想說撐一下跟著去冰店坐半小時就好。",
        lights: { zhen: 0, shan: 1, shi: 0, yi: 0 },
        energy: -14, safety: 2, ledger: 2,
        os: "「你看起來快睡著了耶，其實累了可以直接先回去啦。」",
        note: "被『怕掃興』的念頭綁架，白白耗光剩餘電量。"
      },
      {
        id: "20A6", role: "subtle",
        text: "趁大家結帳混亂時先默默走出店門，過五分鐘再傳群組說「我先回家囉」。",
        lights: { zhen: 1, shan: 1, shi: 0, yi: 0 },
        energy: -3, safety: -8, ledger: 0,
        os: "「欸他怎麼突然消失了？剛剛是不是有誰講錯話讓他不開心？」",
        note: "想省去道別的尷尬而不告而別，反而容易讓現場留下猜疑。"
      }
    ],
    cardsB: [
      {
        id: "20B1", role: "best",
        text: "笑著跟大家揮揮手說晚安，走出店門後就不回頭重播剛剛講過的每句話。",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「跟你相處好沒壓力，想走就走超帥的！」",
        note: "把『雁過寒潭』用在離場：聚會結束，心也跟著乾脆下班。"
      },
      {
        id: "20B2", role: "funny",
        text: "「幫我多吃兩口煉乳，明天記得回報那家冰店的煉乳給得夠不夠大方！」",
        lights: { zhen: 1, shan: 2, shi: 2, yi: 0 },
        energy: 1, safety: 4, ledger: 0,
        os: "「哈哈沒問題，明天傳照片誘惑你！」",
        note: "輕鬆搞笑的收尾，讓離場毫無冷場感。"
      },
      {
        id: "20B3", role: "funny",
        text: "「我先撤退去夢裡跟大家開分會了，晚安！」",
        lights: { zhen: 1, shan: 2, shi: 2, yi: 0 },
        energy: 1, safety: 3, ledger: 0,
        os: "「哈哈晚安，祝好夢！」",
        note: "可愛無害的冷笑話道別，氣氛輕鬆。"
      },
      {
        id: "20B4", role: "subtle",
        text: "離場前主動把桌上餐費零錢先算好交給主辦人，再笑著跟大家道別。",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 2, safety: 8, ledger: 0,
        os: "「天啊超貼心，完全不用事後追帳！」",
        note: "順手把帳務清乾淨再走，體貼又不留下後續麻煩，是很棒的身施。"
      },
      {
        id: "20B5", role: "subtle",
        text: "一直跟主辦人道歉：「真的很不好意思先走，下次我請大家喝飲料賠罪！」",
        lights: { zhen: 1, shan: 2, shi: 0, yi: 0 },
        energy: -9, safety: 1, ledger: 2,
        os: "「真的不用道歉也不用請客啦，又不是強制參加的…」",
        note: "把正常的個人休息當成虧欠，徒增自己與他人的心理壓力。"
      },
      {
        id: "20B6", role: "subtle",
        text: "搭公車回家路上一直刷群組看大家有沒有發合照，擔心自己先走會不會被邊緣化。",
        lights: { zhen: 1, shan: 1, shi: 1, yi: 0 },
        energy: -11, safety: 0, ledger: 0,
        os: "「我們只是隨手拍張冰品照而已，完全沒在討論誰先走啦！」",
        note: "人已經回家了，鏡頭卻還緊緊對著『他們怎麼看我』，繼續漏電。"
      }
    ]
  }
);

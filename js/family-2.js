/* =========================================
   家庭版題庫 Part 2：家庭界線與勝益溝通（第 11–20 題）
   每步後台 6 張備選牌（1 best + 2 funny + 3 subtle）
   ========================================= */
window.AIYU_DATA = window.AIYU_DATA || { campus: [], work: [], family: [] };

window.AIYU_DATA.family.push(
  {
    id: 11,
    pool: "boundary",
    category: "勝益界線",
    label: "週末回家",
    title: "《太累不想這週末回老家吃飯》",
    sender: "週五晚上傳訊的媽媽",
    text: "「這禮拜六中午回來吃飯嗎？我明早順便去市場買你最愛吃的排骨湯！」（但你這週累到電量見底，真的很想在自己住處睡一天）",
    cardsA: [
      {
        id: "F11A1", role: "best",
        text: "「媽謝謝你想到幫我燉排骨湯！不過我這週工作真的累翻了，這週末想在租屋處好好補眠一天。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「唉唷工作這麼累喔！那你這週就在家好好睡，別奔波了！」",
        note: "先收下媽媽的心意（慶悅），再誠實說出疲累需要補眠，長輩通常最心疼也最能接受。"
      },
      {
        id: "F11A2", role: "funny",
        text: "「我現在的電池已經紅燈閃爍，如果明天坐車回家，可能會在飯桌上表演『邊咬排骨邊秒睡』喔！」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 1 },
        energy: 1, safety: 5, ledger: 0,
        os: "「哈哈哪有這麼誇張！那你明天到底要不要回來？」",
        note: "可愛的撒嬌自嘲讓媽媽笑出來，記得補上一句明確的改約時間。"
      },
      {
        id: "F11A3", role: "funny",
        text: "「媽你先把排骨湯的香氣拍照傳給我，我這週末先用眼睛遠端喝湯充電！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈用眼睛哪喝得到啦，你這週末不回來了喔？」",
        note: "幽默討喜，但沒直接說明原因與下次回家時間，長輩可能還是有點失落。"
      },
      {
        id: "F11A4", role: "subtle",
        text: "「媽不好意思，我這週六剛好公司有事要忙，可能沒辦法回家吃飯喔！」",
        lights: { zhen: 0, shan: 2, shi: 2, yi: 1 },
        energy: -4, safety: 5, ledger: 0,
        os: "「週六還要加班喔？好吧那你忙完記得吃飯…」",
        note: "常見的善意藉口，雖然馬上過關，但會讓爸媽多一層對你工作太操的擔心。"
      },
      {
        id: "F11A5", role: "subtle",
        text: "怕拒絕媽媽會讓她失望，硬撐著早起搭一小時車回家，結果整頓飯都在打哈欠。",
        lights: { zhen: 0, shan: 1, shi: 0, yi: 0 },
        energy: -14, safety: 2, ledger: 2,
        os: "「你看起來好累喔，其實累了可以直接說不用勉強回來嘛…」",
        note: "用委屈自己換取孝順形象，結果自己沒充到電、爸媽看了也心疼。"
      },
      {
        id: "F11A6", role: "subtle",
        text: "「每個禮拜都回家真的有點趕，這週我想先留點自己的時間休息一下。」",
        lights: { zhen: 2, shan: 1, shi: 0, yi: 0 },
        energy: 0, safety: -7, ledger: 0,
        os: "「喔…原來你覺得每個禮拜回家很麻煩喔，那我以後不常問了…」",
        note: "界線很清楚，但沒先承接媽媽燉湯的善意，長輩聽了容易覺得被嫌煩。"
      }
    ],
    cardsB: [
      {
        id: "F11B1", role: "best",
        text: "「這週先不買排骨別忙囉！下週六中午我一定回去，順便帶你愛吃的那家蛋黃酥！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「太好了！那排骨湯留著下週六煮，你這週末好好睡！」",
        note: "給出確切的『下一次約定』，讓長輩有期待感，就能安心守住本週休息。"
      },
      {
        id: "F11B2", role: "funny",
        text: "「我明天睡飽起來立刻打視訊給你，讓你確認一下你的小孩還活蹦亂跳！」",
        lights: { zhen: 1, shan: 2, shi: 2, yi: 0 },
        energy: 1, safety: 5, ledger: 0,
        os: "「哈哈好啦，記得睡醒要吃午飯喔！」",
        note: "可愛又讓爸媽安心的收尾，滿討喜的。"
      },
      {
        id: "F11B3", role: "funny",
        text: "「排骨湯麻煩幫我先保留 VIP 預約資格，下週我帶著兩個胃回去報到！」",
        lights: { zhen: 1, shan: 2, shi: 2, yi: 0 },
        energy: 1, safety: 5, ledger: 0,
        os: "「哈哈好喔，VIP 位子幫你留著！」",
        note: "幽默又給了下次期待，長輩會很開心。"
      },
      {
        id: "F11B4", role: "subtle",
        text: "「那週末你跟爸爸也好好休息，有空我再找時間回去看你們喔！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 1 },
        energy: 2, safety: 5, ledger: 0,
        os: "「好喔…（『有空再回去』不知道又要等多久了）」",
        note: "禮貌溫和，但如果能給出確切日期，長輩的心會踏實很多。"
      },
      {
        id: "F11B5", role: "subtle",
        text: "覺得沒回家很內疚，立刻網購兩千塊的禮盒寄回老家想彌補一下。",
        lights: { zhen: 0, shan: 2, shi: 0, yi: 0 },
        energy: -9, safety: 2, ledger: 2,
        os: "「買這麼貴幹嘛啦，我就只是想看看你而已…」",
        note: "偶爾請假休息不是虧欠，不必用花錢送禮來抵消內疚。"
      },
      {
        id: "F11B6", role: "subtle",
        text: "週末躺在租屋處卻一直內疚「我這樣是不是很不孝」，滑手機完全沒放鬆到。",
        lights: { zhen: 1, shan: 1, shi: 1, yi: 0 },
        energy: -11, safety: 0, ledger: 0,
        os: "「（其實爸媽早就自己開心出門去爬山喝咖啡了！）」",
        note: "好不容易爭取到休息時間，卻被腦內的罪惡感全數耗光。"
      }
    ]
  },
  {
    id: 12,
    pool: "boundary",
    category: "勝益界線",
    label: "家庭群組",
    title: "《長輩狂傳養生偏方與假新聞》",
    sender: "熱心分享的長輩（家庭群組）",
    text: "家庭群組裡，阿姨又轉傳了一篇「每天空腹喝三杯濃檸檬水可以根治高血壓，快轉發給家人！」的未查證偏方文章。",
    cardsA: [
      {
        id: "F12A1", role: "best",
        text: "「阿姨謝謝你這麼關心大家健康！我剛剛順手查了一下衛福部資料，空腹喝太濃檸檬水其實容易傷胃喔。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「啊真的喔？還好你提醒，那我自己也不要空腹喝！」",
        note: "先收下長輩『關心家人』的善意，再借專業資料給出不刺耳的實話。"
      },
      {
        id: "F12A2", role: "funny",
        text: "「每天空腹喝三杯濃檸檬水，高血壓還沒好，我的胃可能已經先宣布辭職抗議了！」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 1 },
        energy: 1, safety: 5, ledger: 0,
        os: "「哈哈哈胃會辭職喔？那好像真的太酸了！」",
        note: "用幽默誇張法點出傷胃風險，不傷長輩面子又滿有效。"
      },
      {
        id: "F12A3", role: "funny",
        text: "「如果檸檬水真的能治百病，那全台灣果農大概早就拿下諾貝爾醫學獎了耶！」",
        lights: { zhen: 1, shan: 1, shi: 0, yi: 0 },
        energy: 0, safety: -2, ledger: 0,
        os: "「哼，年輕人講話這麼酸，好心分享還被笑…」",
        note: "吐槽雖然好笑，但對愛面子的長輩來說容易聽起來像在嘲諷。"
      },
      {
        id: "F12A4", role: "subtle",
        text: "「阿姨這篇是網路假新聞啦，沒有醫學根據，以後不要再亂轉這種農場文章了！」",
        lights: { zhen: 2, shan: 0, shi: 0, yi: 1 },
        energy: -5, safety: -10, ledger: 0,
        os: "「好喔！以後我什麼都不傳了，免得被嫌煩！」",
        note: "事實全對卻在大群組直接打臉，長輩面子掛不住反而更抗拒聽真話。"
      },
      {
        id: "F12A5", role: "subtle",
        text: "怕起衝突，直接回一個「謝謝阿姨分享～」加上微笑貼圖，心想大家應該不會真的照喝。",
        lights: { zhen: 0, shan: 2, shi: 1, yi: 0 },
        energy: -2, safety: 4, ledger: 0,
        os: "「太好了大家喜歡，我明天多傳五篇養生秘方上來！（且真的有長輩照喝胃痛）」",
        note: "表面和平卻放任傷身偏方流傳，違背了愛語裡的『真』與『益』。"
      },
      {
        id: "F12A6", role: "subtle",
        text: "直接長篇大論貼出三篇醫學論文截圖分析檸檬酸的 pH 值與胃黏膜受損機制。",
        lights: { zhen: 2, shan: 2, shi: 0, yi: 0 },
        energy: -9, safety: -4, ledger: 0,
        os: "「字這麼多誰看得懂啦，群組氣氛突然變好嚴肅喔…」",
        note: "太用力科普反而把家庭群組變成辯論場，自己打字累、長輩也看不下去。"
      }
    ],
    cardsB: [
      {
        id: "F12B1", role: "best",
        text: "「飯後稀釋喝一點檸檬水補充維他命 C 倒是不錯，血壓還是乖乖吃醫生開的藥最安心！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「喔喔原來飯後稀釋喝比較好，記起來了謝謝你！」",
        note: "保留長輩的小確幸（飯後稀釋喝），同時溫柔守住正確醫療底線。"
      },
      {
        id: "F12B2", role: "funny",
        text: "「而且檸檬水要加一點點蜂蜜才好喝，純粹空腹灌三杯感覺像在參加綜藝節目懲罰遊戲！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈確實像懲罰遊戲，飯後再加點蜂蜜喝好了！」",
        note: "輕鬆有趣的收尾，讓家庭群組保持笑聲。"
      },
      {
        id: "F12B3", role: "funny",
        text: "傳一張可愛的早安喝水貼圖：「大家多喝溫開水最安全，祝各位今天順心！」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 0 },
        energy: 1, safety: 4, ledger: 0,
        os: "「（用長輩圖打敗長輩圖，滿高明的哈哈！）」",
        note: "可愛又接地氣的圓場方式。"
      },
      {
        id: "F12B4", role: "subtle",
        text: "私下把正確的衛教短文傳給爸媽看，在大群組就不繼續爭論這個話題。",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 2, safety: 8, ledger: 0,
        os: "「（保護了爸媽健康，也顧全了阿姨在群組裡的面子！）」",
        note: "非常有智慧的雙軌策略，省電又零衝突。"
      },
      {
        id: "F12B5", role: "subtle",
        text: "教訓完後怕阿姨生氣，又趕緊私訊道歉說「阿姨我不是針對你，不要生氣喔」。",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: -8, safety: 1, ledger: 1,
        os: "「其實我原本沒生氣，你這樣特地私訊我反而覺得怪怪的…」",
        note: "過度擔心長輩情緒而事後補救，反而多消耗一倍電量。"
      },
      {
        id: "F12B6", role: "subtle",
        text: "乾脆把家庭群組設成永遠靜音，從此連聚餐通知都常常漏看。",
        lights: { zhen: 1, shan: 0, shi: 0, yi: 0 },
        energy: -2, safety: -7, ledger: 0,
        os: "「（冷漠關機雖然清靜，卻也順便切斷了跟家人的重要連結）」",
        note: "沒電直接丟手機的模式，省了一時卻疏遠了平時的關心。"
      }
    ]
  },
  {
    id: 13,
    pool: "boundary",
    category: "勝益界線",
    label: "過年餐桌",
    title: "《年夜飯又被親戚催婚問薪水》",
    sender: "滿臉熱情的親戚阿姨",
    text: "年夜飯吃到一半，阿姨笑咪咪大聲問你：「你今年也快三十了吧？怎麼還沒帶對象回來？現在一個月薪水有沒有七八萬啊？」",
    cardsA: [
      {
        id: "F13A1", role: "best",
        text: "笑著輕鬆接球：「謝謝阿姨關心！感情這塊目前隨緣不急，工作還算夠用，能平安健康過年最開心！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「哈哈也是啦，平安健康最重要！」",
        note: "不交出隱私也不動氣，笑著把球輕輕接住再放回『過年祝福』，超省電！"
      },
      {
        id: "F13A2", role: "funny",
        text: "「阿姨，感情跟薪水這兩題目前屬於國家機密，不過我可以先透露今天這道佛跳牆超好吃！」",
        lights: { zhen: 1, shan: 2, shi: 2, yi: 1 },
        energy: 1, safety: 6, ledger: 0,
        os: "「哈哈哈什麼國家機密啦，你嘴越來越甜了，多吃一點！」",
        note: "幽默打太極加上順勢誇菜，既守住隱私又讓全桌哈哈大笑。"
      },
      {
        id: "F13A3", role: "funny",
        text: "「目前還在等財神爺跟月老開跨部門協調會，一有進度馬上發新聞稿通知阿姨！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 5, ledger: 0,
        os: "「哈哈哈好喔，那阿姨等你發新聞稿！」",
        note: "超討喜的過年神回覆，零衝突又搞笑。"
      },
      {
        id: "F13A4", role: "subtle",
        text: "「現在景氣不好工作很難找，薪水就一般般啦，連自己都快養不活了哪敢結婚。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: -4, safety: 1, ledger: 0,
        os: "「唉唷這樣怎麼行！那阿姨更要幫你介紹一個條件好的，或者教你考公職！」",
        note: "自貶哭窮看似低調，反而最容易觸發長輩熱心的『人生指導模式』。"
      },
      {
        id: "F13A5", role: "subtle",
        text: "「阿姨，現在年輕人其實不太喜歡被問薪水跟結婚這種私人問題喔。」",
        lights: { zhen: 2, shan: 1, shi: 0, yi: 0 },
        energy: -5, safety: -9, ledger: 0,
        os: "「喔…好啦好啦是我多嘴，過年關心一下也不行…」",
        note: "說的是大實話，但在大年夜飯桌上直球教育長輩，整桌氣氛會瞬間結冰。"
      },
      {
        id: "F13A6", role: "subtle",
        text: "怕沒禮貌，老實把真實薪資跟最近曖昧失敗的細節全都如實交代出來。",
        lights: { zhen: 2, shan: 1, shi: 0, yi: 0 },
        energy: -13, safety: 2, ledger: 1,
        os: "「（接下來整整一小時，全桌七個親戚輪流幫你分析薪資與感情）」",
        note: "沒有設立隱私界線而全盤托出，等於主動把麥克風交給全桌點評。"
      }
    ],
    cardsB: [
      {
        id: "F13B1", role: "best",
        text: "順手幫阿姨夾一塊她愛吃的菜，自然反問：「對了阿姨，聽說你最近去學插花／跳廣場舞，好玩嗎？」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「哇你怎麼知道！超好玩的我跟你講喔…（立刻忘記剛剛問薪水）」",
        note: "最高段的轉移鏡頭法：把聚光燈從自己身上優雅轉到長輩得意的事上！"
      },
      {
        id: "F13B2", role: "funny",
        text: "立刻舉起果汁杯：「來！這杯先敬阿姨青春永駐，祝大家新的一年荷包滿滿！」",
        lights: { zhen: 1, shan: 2, shi: 2, yi: 1 },
        energy: 1, safety: 6, ledger: 0,
        os: "「哈哈哈好啦乾杯！新年快樂！」",
        note: "用敬酒祝福強行切換場景，過年餐桌萬用省電神招。"
      },
      {
        id: "F13B3", role: "funny",
        text: "「阿姨你這道滷豬腳太厲害了，我現在嘴巴塞滿豬腳沒辦法回答深奧的人生問題喔！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 5, ledger: 0,
        os: "「哈哈慢慢吃別噎到，喜歡等下包一盒帶回去！」",
        note: "誇菜兼封口，好玩又討長輩喜歡。"
      },
      {
        id: "F13B4", role: "subtle",
        text: "微笑點個頭後繼續專心吃飯，不把問題接下去讓話題自然淡掉。",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 1 },
        energy: 2, safety: 5, ledger: 0,
        os: "「（還好旁邊表哥接著聊別的了，平安度過！）」",
        note: "低耗能冷處理，省電且安全，主動換話題會更有主導權。"
      },
      {
        id: "F13B5", role: "subtle",
        text: "反問回去：「那阿姨，表弟今年年終領多少呀？他什麼時候要買房？」",
        lights: { zhen: 2, shan: 0, shi: 0, yi: 0 },
        energy: -7, safety: -11, ledger: 0,
        os: "「（表弟在對面投來求救眼神，飯桌氣氛瞬間變火藥庫）」",
        note: "魔法對轟雖然一時爽快，卻波及無辜表弟也讓全家過年不愉快。"
      },
      {
        id: "F13B6", role: "subtle",
        text: "吃飽後越想越氣，整晚躲在房間裡覺得親戚超煩，連初二拜年都擺臭臉。",
        lights: { zhen: 1, shan: 0, shi: 0, yi: 0 },
        energy: -11, safety: -5, ledger: 1,
        os: "「（飯局早就散了，阿姨隔天根本忘記自己問過什麼）」",
        note: "把一場十秒鐘的閒聊帶進整個年假，最傷自己的好心情。"
      }
    ]
  },
  {
    id: 14,
    pool: "boundary",
    category: "勝益界線",
    label: "家事摩擦",
    title: "《伴侶衣服堆在沙發已經三天》",
    sender: "滑手機放鬆中的伴侶",
    text: "洗好晾乾的衣服已經堆在客廳沙發上整整三天，你每天看客廳亂糟糟的其實有點煩，今天想跟伴侶把這件事溝通好。",
    cardsA: [
      {
        id: "F14A1", role: "best",
        text: "「這堆衣服放在沙發上三天了，客廳看起來有點亂我心情會比較阿雜，我們一起處理一下好不好？」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「啊對不起我每次想著等等摺就忘了！現在馬上來收！」",
        note: "勝益語公式：客觀事實（放三天）＋自己的感受（阿雜），不貼懶惰標籤。"
      },
      {
        id: "F14A2", role: "funny",
        text: "「沙發上那座衣服山已經長到可以申請成為本社區最新自然景觀了，我們要幫它搬家嗎？」",
        lights: { zhen: 1, shan: 2, shi: 2, yi: 1 },
        energy: 1, safety: 6, ledger: 0,
        os: "「哈哈哈自然景觀也太好笑，好啦我等等就去鏟平它！」",
        note: "用幽默提醒代替唸人，氣氛零火藥味，記得補個具體時間點免得又忘。"
      },
      {
        id: "F14A3", role: "funny",
        text: "「我覺得沙發最近都在偷哭，因為它已經三天沒有感受到屁股的溫度，全是衣服在坐它！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈可憐的沙發，好啦我馬上把空間還給它！」",
        note: "可愛的居家冷幽默，能笑著開啟話題。"
      },
      {
        id: "F14A4", role: "subtle",
        text: "「你每次都把衣服堆在沙發上不收，講了好幾次都沒改，家裡是只有我在整理嗎？」",
        lights: { zhen: 2, shan: 0, shi: 0, yi: 0 },
        energy: -8, safety: -11, ledger: 1,
        os: "「我又不是故意不收，上週地板也是我拖的啊，幹嘛講得像我都在擺爛！」",
        note: "一用『每次』跟『只有我在做』，就會瞬間從收衣服變成算總帳大戰。"
      },
      {
        id: "F14A5", role: "subtle",
        text: "一句話都不說，邊重重嘆氣邊自己把全部衣服摺完，心裡盤算「看你什麼時候會發現」。",
        lights: { zhen: 0, shan: 0, shi: 0, yi: 0 },
        energy: -13, safety: -5, ledger: 3,
        os: "「（滑手機完全沒注意到你嘆氣，還以為你心情好主動幫忙收）」",
        note: "悶著做事又記仇，是家庭關係裡最耗電的隱形帳本。"
      },
      {
        id: "F14A6", role: "subtle",
        text: "「欸你衣服要不要找時間收一下呀，不然客人突然來看到不好看喔。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 1 },
        energy: -2, safety: 3, ledger: 0,
        os: "「喔好喔，反正這週也沒客人要來，我明天再收吧！」",
        note: "搬出『怕客人看』而非真實表達自己在意，結果對方繼續拖延。"
      }
    ],
    cardsB: [
      {
        id: "F14B1", role: "best",
        text: "「以後我們收衣服就放兩個籃子各自摺自己的，或者晚飯後一起花五分鐘邊聽歌邊摺完！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「分開籃子或邊聽歌一起摺超讚！五分鐘就搞定完全沒壓力！」",
        note: "用制度與輕鬆習慣解決重複摩擦，不靠一直催促消耗彼此感情。"
      },
      {
        id: "F14B2", role: "funny",
        text: "「我們現在來計時五分鐘極限摺衣賽，輸的人負責幫對方倒一杯冰開水！」",
        lights: { zhen: 1, shan: 2, shi: 2, yi: 1 },
        energy: 1, safety: 6, ledger: 0,
        os: "「哈哈來比啊！我摺 T 恤可是光速等級！」",
        note: "把煩人的家事遊戲化，輕鬆好笑又有效果。"
      },
      {
        id: "F14B3", role: "funny",
        text: "「如果你現在起來收完，我保證今晚絕對不搶電視遙控器的主導權！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「成交！遙控器今晚是我的了！」",
        note: "可愛的居家小交換，氣氛愉快。"
      },
      {
        id: "F14B4", role: "subtle",
        text: "「那你這週先幫我把沙發清出來，下次洗完衣服我提醒你一下喔！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 1 },
        energy: 1, safety: 6, ledger: 0,
        os: "「好喔謝啦，現在馬上收！」",
        note: "溫和且有共識，只是長期靠你當提醒鬧鐘還是會有一點心累。"
      },
      {
        id: "F14B5", role: "subtle",
        text: "「算了沒關係你上班也累，以後摺衣服都固定歸我，你負責洗碗就好！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 1 },
        energy: -4, safety: 4, ledger: 1,
        os: "「好啊這樣分工也不錯！（只要你心裡真的甘願、不記帳就沒問題）」",
        note: "重新分工其實可以，前提是雙方都同意且不是委屈吞忍。"
      },
      {
        id: "F14B6", role: "subtle",
        text: "收完後補一句：「希望下禮拜不要又讓我看到同一座衣服山喔！」",
        lights: { zhen: 2, shan: 1, shi: 0, yi: 0 },
        energy: -4, safety: -6, ledger: 0,
        os: "「都收好了還要再酸一句，心情又變差了…」",
        note: "事情解決了就停在美好的句點，多補一句警告反而破壞剛建立的好氣氛。"
      }
    ]
  },
  {
    id: 15,
    pool: "boundary",
    category: "勝益界線",
    label: "隱私空間",
    title: "《爸媽沒問就把你房間重收一遍》",
    sender: "熱心幫忙整理房間的爸媽",
    text: "週末回老家打開自己房門，發現桌上原本放好的筆記跟充電線全被媽媽「整理」到櫃子深處，完全找不到東西在哪裡。",
    cardsA: [
      {
        id: "F15A1", role: "best",
        text: "「媽謝謝你怕我房間亂幫忙整理！不過我桌上那些東西有自己的擺法，動過後我會找不到急用的資料。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「啊原來你那樣擺是有順序的喔？那我下次不動你書桌了！」",
        note: "先肯定長輩『幫你整理』的好意，再平靜說明具體困擾，避免一秒爆氣。"
      },
      {
        id: "F15A2", role: "funny",
        text: "「媽你的整理功力太強，把我的書桌變超乾淨，但也順便幫我開啟了『尋寶大冒險』模式耶！」",
        lights: { zhen: 1, shan: 2, shi: 2, yi: 1 },
        energy: 1, safety: 6, ledger: 0,
        os: "「哈哈什麼尋寶大冒險！你在找哪一條線我幫你拿啦！」",
        note: "用幽默包裝提醒，長輩完全不會生氣，氣氛輕鬆又能點出問題。"
      },
      {
        id: "F15A3", role: "funny",
        text: "「我的桌面原本叫做『混亂中的精準秩序』，現在變太整齊我大腦反而當機了！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈哪有什麼混亂中的秩序，明明就是亂！」",
        note: "好笑的辯解能逗樂媽媽，但還需要溫和講清楚以後請別動書桌。"
      },
      {
        id: "F15A4", role: "subtle",
        text: "「我之前就講過不要隨便動我房間東西了啊！現在重要文件都不知道被收到哪裡去！」",
        lights: { zhen: 2, shan: 0, shi: 0, yi: 0 },
        energy: -7, safety: -11, ledger: 0,
        os: "「好心幫你擦桌子整理還被你兇，以後你房間長灰塵我都不管了！」",
        note: "情緒一上來直接指責，長輩只會收到『我好心被雷親』，完全聽不進界線。"
      },
      {
        id: "F15A5", role: "subtle",
        text: "怕媽媽難過什麼都不敢說，默默自己翻了半小時抽屜才找到充電線，心裡憋了一肚子氣。",
        lights: { zhen: 0, shan: 1, shi: 0, yi: 0 },
        energy: -11, safety: 1, ledger: 2,
        os: "「（媽媽以為你很滿意，下個月繼續幫你把書桌大清空一次）」",
        note: "不說清楚界線只會讓同樣的事一再重演，越忍越委屈。"
      },
      {
        id: "F15A6", role: "subtle",
        text: "「媽你幫我把東西放哪了？我現在趕著要用，下次真的不用這麼辛苦幫我收啦！」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 1 },
        energy: -2, safety: 2, ledger: 0,
        os: "「在下面第二格抽屜啦…語氣好像有點急耶。」",
        note: "已經比生氣好很多，若語氣再放慢一點、先道謝會更順耳。"
      }
    ],
    cardsB: [
      {
        id: "F15B1", role: "best",
        text: "「以後書桌跟櫃子留給我回來自己整理就好，你掃地拖地就已經超辛苦，別再多費心收我桌子啦！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「好喔，那我以後省事了，書桌留給你！」",
        note: "用『體貼你別太辛苦』來溫柔劃出空間界線，長輩最容易欣然接受。"
      },
      {
        id: "F15B2", role: "funny",
        text: "「我等下在書桌邊緣貼一條想像中的『保護區封鎖線』，以後裡面歸我管、外面歸媽媽管！」",
        lights: { zhen: 1, shan: 2, shi: 2, yi: 0 },
        energy: 1, safety: 5, ledger: 0,
        os: "「哈哈好啦，保護區我絕對不越界！」",
        note: "幽默又清楚的界線劃分，親子互動零摩擦。"
      },
      {
        id: "F15B3", role: "funny",
        text: "「既然房間這麼乾淨，我決定今天先拍一張照留念，因為兩小時後它可能就會恢復原狀！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈你這孩子真是的，記得還是要保持整齊喔！」",
        note: "搞笑自嘲滿可愛的，但別忘了講清楚以後書桌自己收。"
      },
      {
        id: "F15B4", role: "subtle",
        text: "「我買一個收納盒放桌上，以後桌上東西如果覺得礙眼，全部幫我掃進那個盒子裡就好！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 2, safety: 8, ledger: 0,
        os: "「這方法好聰明！既整齊你又找得到！」",
        note: "超實用的折衷工具方案，兼顧整潔與隱私。"
      },
      {
        id: "F15B5", role: "subtle",
        text: "以後出門回租屋處時，默默把老家房間門鎖起來不讓媽媽進去。",
        lights: { zhen: 1, shan: 0, shi: 0, yi: 0 },
        energy: -4, safety: -9, ledger: 0,
        os: "「連在自己家都要鎖門防著我，心裡真的有點難過…」",
        note: "用冷處理鎖門代替好好溝通，最容易傷了家人的心。"
      },
      {
        id: "F15B6", role: "subtle",
        text: "跟她約定「那以後每個週末我都花一小時把整間家裡大掃除」，想換取不碰書桌。",
        lights: { zhen: 0, shan: 2, shi: 0, yi: 0 },
        energy: -11, safety: 2, ledger: 2,
        os: "「不用交換條件啦，書桌你不喜歡我動我就不會動了。」",
        note: "守住基本空間界線不需要拿額外勞務去交換，溫和說清楚就好。"
      }
    ]
  },
  {
    id: 16,
    pool: "boundary",
    category: "勝益界線",
    label: "手足請託",
    title: "《手足臨時拜託週末幫忙顧小孩》",
    sender: "週末想約會的姊姊／哥哥",
    text: "週五晚上手足傳訊：「欸明天我們夫妻想去看場電影吃個飯，下午可以麻煩你幫忙顧一下小孩四小時嗎？小孩超喜歡你！」（你這週累壞了只想在家放空）",
    cardsA: [
      {
        id: "F16A1", role: "best",
        text: "「聽起來你們真的好久沒兩人約會了！不過我這週加班太累，明天精神真的扛不住顧小孩四小時。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「了解啦！顧小孩真的很耗體力，你這週累了就好好休息！」",
        note: "先同理他們想約會的心情，再誠實說出自己體力不足，既安全又誠懇。"
      },
      {
        id: "F16A2", role: "funny",
        text: "「我明天現在這狀態去顧小孩，大概半小時後會變成小孩在顧我、幫我蓋被子喔！」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 1 },
        energy: 1, safety: 5, ledger: 0,
        os: "「哈哈好啦那畫面太危險了，你先自己睡飽比較重要！」",
        note: "幽默形象的婉拒，氣氛輕鬆不傷手足感情。"
      },
      {
        id: "F16A3", role: "funny",
        text: "「小孩的電量是核能等級，我明天只剩 5%，我們兩個放在一起會嚴重供電不平衡！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈哈真的，他最近活力超充沛，好吧那下次再約！」",
        note: "可愛的電量比喻，笑著婉拒挺討喜的。"
      },
      {
        id: "F16A4", role: "subtle",
        text: "「拍謝喔我明天下午剛好跟朋友有約出門，沒辦法在家幫你顧耶！」",
        lights: { zhen: 0, shan: 2, shi: 2, yi: 1 },
        energy: -4, safety: 5, ledger: 0,
        os: "「好喔沒關係，那你們玩得開心！」",
        note: "安全無摩擦的理由，但編造行程久了還是不如坦誠說累來得自在。"
      },
      {
        id: "F16A5", role: "subtle",
        text: "「你每次都禮拜五晚上才臨時問，我週末也是需要提早規劃休息時間的好嗎。」",
        lights: { zhen: 2, shan: 0, shi: 0, yi: 0 },
        energy: -6, safety: -9, ledger: 0,
        os: "「我就隨口問一下行不行，不行就說不行，幹嘛這麼兇…」",
        note: "累積的不滿一次爆發，容易讓原本一句簡單的詢問變成手足冷戰。"
      },
      {
        id: "F16A6", role: "subtle",
        text: "「好啦四小時應該還撐得住，你明天把小孩帶過來吧！」（內心其實超崩潰）",
        lights: { zhen: 0, shan: 1, shi: 0, yi: 0 },
        energy: -16, safety: 4, ledger: 3,
        os: "「太感謝你了！（結果明天累到懷疑人生，心裡怨氣滿滿）」",
        note: "體力透支還硬接顧小孩任務，不只自己累垮，對孩子也沒辦法有耐心。"
      }
    ],
    cardsB: [
      {
        id: "F16B1", role: "best",
        text: "「這週先 pass，如果下週日你們想去看電影，提早跟我講一聲我留時間幫你們顧！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「太棒了！那我們先訂下週日的電影票，謝啦！」",
        note: "溫柔守住本週界線，同時順勢建立『提早約好』的健康互動模式。"
      },
      {
        id: "F16B2", role: "funny",
        text: "「下週日我充飽電再來當特約保母，酬勞只要一杯無糖珍奶就好！」",
        lights: { zhen: 1, shan: 2, shi: 2, yi: 0 },
        energy: 1, safety: 6, ledger: 0,
        os: "「哈哈成交！兩杯珍奶都沒問題！」",
        note: "俏皮又具體地約好下次，氣氛超溫馨。"
      },
      {
        id: "F16B3", role: "funny",
        text: "「幫我跟小傢伙說，阿姨／叔叔這週末正在修煉睡覺大法，下週再陪他玩積木！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈好喔我幫你轉達！」",
        note: "可愛的收尾，讓手足跟孩子都覺得你還是很喜歡他們。"
      },
      {
        id: "F16B4", role: "subtle",
        text: "「以後如果要幫忙顧小孩，大概週三前先跟我說一聲，我比較好排體力跟時間喔！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 2, safety: 7, ledger: 0,
        os: "「好喔了解，下次會提早先問你！」",
        note: "平靜清楚地把合作規則講好，對雙方長遠都很有幫助。"
      },
      {
        id: "F16B5", role: "subtle",
        text: "拒絕完覺得好像太不講義氣，過十分鐘又改口「不然我幫你們顧兩小時好了」。",
        lights: { zhen: 0, shan: 2, shi: 0, yi: 0 },
        energy: -11, safety: 2, ledger: 2,
        os: "「看場電影加吃飯兩小時哪夠啦，算了還是不要勉強你了…」",
        note: "界線反覆動搖，不只自己心累，也打亂對方的安排。"
      },
      {
        id: "F16B6", role: "subtle",
        text: "「你們自己帶小孩出門看親子電影也不錯啊，幹嘛一定要兩個人單獨去？」",
        lights: { zhen: 1, shan: 0, shi: 0, yi: 0 },
        energy: -4, safety: -8, ledger: 0,
        os: "「帶小孩看電影跟夫妻約會完全是兩回事好嗎…」",
        note: "拒絕就好，不必反過來質疑對方為什麼想兩人世界。"
      }
    ]
  },
  {
    id: 17,
    pool: "boundary",
    category: "勝益界線",
    label: "餐桌熱情",
    title: "《長輩一直夾菜怕你吃不飽》",
    sender: "熱情狂夾菜的阿嬤／媽媽",
    text: "回家吃飯你已經吃得超飽了，阿嬤還是笑咪咪夾了三塊控肉進你碗裡說：「你太瘦了啦！多吃一點，這盤沒吃完好浪費！」",
    cardsA: [
      {
        id: "F17A1", role: "best",
        text: "笑著拍拍肚子：「阿嬤你今天的控肉超香超下飯，我剛剛已經吃兩碗飽到喉嚨了，真的吃不下囉！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「哈哈真的有吃飽就好！那這幾塊留起來晚上再熱！」",
        note: "先大大肯定長輩廚藝（慶悅語），再笑著清楚喊停，既暖心又護胃。"
      },
      {
        id: "F17A2", role: "funny",
        text: "「阿嬤，我的胃剛剛傳簡訊跟我抗議，說它的空間使用率已經達到 105% 了！」",
        lights: { zhen: 1, shan: 2, shi: 2, yi: 1 },
        energy: 1, safety: 6, ledger: 0,
        os: "「哈哈哪有胃會傳簡訊的啦！好啦不逼你吃了！」",
        note: "幽默撒嬌超受長輩歡迎，笑著就能擋下下一塊肉。"
      },
      {
        id: "F17A3", role: "funny",
        text: "「再吃下去我等下走出家門可能要用滾的，沒辦法用走的喔！」",
        lights: { zhen: 1, shan: 2, shi: 2, yi: 1 },
        energy: 1, safety: 5, ledger: 0,
        os: "「哈哈用滾的太誇張了，那先不要夾了！」",
        note: "可愛的誇張撒嬌，氣氛超級歡樂。"
      },
      {
        id: "F17A4", role: "subtle",
        text: "「阿嬤不要再夾了啦！我早就吃飽了，這樣一直夾我很有壓力耶！」",
        lights: { zhen: 2, shan: 1, shi: 0, yi: 0 },
        energy: -4, safety: -8, ledger: 0,
        os: "「唉唷我只是怕你吃不飽嘛，幹嘛這麼大聲…」",
        note: "直球拒絕沒先承接長輩疼愛的心意，長輩容易瞬間失落。"
      },
      {
        id: "F17A5", role: "subtle",
        text: "怕傷了阿嬤的心，忍著撐到快吐的感覺把三塊控肉全部硬吞下去。",
        lights: { zhen: 0, shan: 1, shi: 0, yi: 0 },
        energy: -12, safety: 4, ledger: 2,
        os: "「哇你全部吃光了！那我下次再多滷兩斤給你吃！」",
        note: "委屈自己的胃來討好長輩，結果下次只會被夾更多。"
      },
      {
        id: "F17A6", role: "subtle",
        text: "「現在醫生都說吃八分飽才健康，吃太油太飽對身體不好啦！」",
        lights: { zhen: 2, shan: 1, shi: 0, yi: 0 },
        energy: -4, safety: -7, ledger: 0,
        os: "「我滷了一整個上午的控肉，被你嫌太油不健康…」",
        note: "在餐桌上拿健康大道理擋菜，容易讓辛苦煮飯的長輩覺得被嫌棄。"
      }
    ],
    cardsB: [
      {
        id: "F17B1", role: "best",
        text: "「剩下的這幾塊幫我包一盒帶回宿舍／租屋處，明天中午熱來配飯一定超幸福！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「太好了！我馬上拿保鮮盒幫你裝滿滿，明天記得要熱來吃喔！」",
        note: "把吃不下的菜轉成『打包延續愛』，長輩超開心、你也不用當場硬撐！"
      },
      {
        id: "F17B2", role: "funny",
        text: "「剩下的肉麻煩幫我留到明天，讓我明天上班打開便當盒時可以炫耀阿嬤的神級手藝！」",
        lights: { zhen: 1, shan: 2, shi: 2, yi: 1 },
        energy: 1, safety: 6, ledger: 0,
        os: "「哈哈真會說話，那我多包兩顆滷蛋給你帶去炫耀！」",
        note: "嘴甜又好笑，讓長輩成就感爆棚。"
      },
      {
        id: "F17B3", role: "funny",
        text: "「我先去客廳幫大家切水果助消化，順便讓我的肚子喘口氣！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 1 },
        energy: 1, safety: 5, ledger: 0,
        os: "「好喔乖孩子，水果在冰箱第二層！」",
        note: "自然起身換場景加上小小身施，輕鬆結束被夾菜危機。"
      },
      {
        id: "F17B4", role: "subtle",
        text: "笑著把碗蓋在筷子下面說：「真的飽了謝謝阿嬤，今天每道菜都好好吃！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 1 },
        energy: 2, safety: 7, ledger: 0,
        os: "「吃飽就好，喝點湯慢慢坐！」",
        note: "溫和且明確的動作加上肯定，省電又得體。"
      },
      {
        id: "F17B5", role: "subtle",
        text: "趁阿嬤去廚房端湯時，偷偷把碗裡的控肉夾回公盤裡假裝吃完了。",
        lights: { zhen: 0, shan: 1, shi: 0, yi: 0 },
        energy: -5, safety: -3, ledger: 0,
        os: "「（萬一被看到或衛生考量，其實反而比直接笑著說飽了更尷尬）」",
        note: "偷藏食物看似省了口舌，其實既心虛又不太衛生。"
      },
      {
        id: "F17B6", role: "subtle",
        text: "「以後煮飯真的不要煮這麼多菜啦，每次都剩一堆很麻煩耶！」",
        lights: { zhen: 2, shan: 1, shi: 0, yi: 0 },
        energy: -4, safety: -7, ledger: 0,
        os: "「難得回來才多煮兩道，結果還被嫌麻煩…」",
        note: "長輩多煮菜是表達想念的方式，吃完就別在當下嫌菜太多了。"
      }
    ]
  },
  {
    id: 18,
    pool: "boundary",
    category: "勝益界線",
    label: "衣櫃實話",
    title: "《伴侶問這件新衣服會不會顯胖》",
    sender: "站在穿衣鏡前的伴侶",
    text: "出門前伴侶換上一件新買的淺色條紋上衣，剪裁確實有點顯寬，他轉過頭認真問你：「老實說，我穿這件會不會看起來很顯胖？」",
    cardsA: [
      {
        id: "F18A1", role: "best",
        text: "「這個顏色很襯你氣色，不過橫條紋的版型好像稍微放大肩膀，沒有你平常那件修身。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「喔對耶！我也覺得肩膀那邊有點寬，謝謝你講得這麼精準！」",
        note: "歸因於『版型設計』而非『對方的身材』，真誠、善意又不刺耳！"
      },
      {
        id: "F18A2", role: "funny",
        text: "「這件衣服的設計師一定是故意把肩膀做寬，想讓你看起來更有氣勢像企業總裁喔！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈意思就是看起來太寬了對吧！好啦我換一件！」",
        note: "幽默把鍋甩給設計師，笑著過關又不傷感情。"
      },
      {
        id: "F18A3", role: "funny",
        text: "「在回答這題之前，請問我先穿上防彈背心會不會比較安全？」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 2, ledger: 0,
        os: "「哈哈講得這麼誇張，那看來是真的顯胖囉！」",
        note: "經典伴侶生存梗滿好笑，但還沒給出具體穿搭建議。"
      },
      {
        id: "F18A4", role: "subtle",
        text: "「完全不會啊！你穿什麼都超好看超瘦的，直接這樣出門就對了！」",
        lights: { zhen: 0, shan: 2, shi: 1, yi: 0 },
        energy: -3, safety: 2, ledger: 0,
        os: "「（結果出門拍合照一看真的超顯寬，回家反而怪你沒講實話）」",
        note: "為了求生而說違心話，當下沒事、看到照片後反而失去信任。"
      },
      {
        id: "F18A5", role: "subtle",
        text: "「老實說有一點點顯胖耶，你最近是不是稍微圓了一點，穿深色比較遮肉啦！」",
        lights: { zhen: 2, shan: 0, shi: 0, yi: 0 },
        energy: -5, safety: -12, ledger: 0,
        os: "「我問的是衣服版型，你直接人身攻擊說我變圓了是怎樣…」",
        note: "從討論衣服滑到批評身材，直接引爆最高級別的家庭地雷。"
      },
      {
        id: "F18A6", role: "subtle",
        text: "「還好吧，我覺得滿普通的，你自己穿得舒服最重要啊！」",
        lights: { zhen: 1, shan: 1, shi: 0, yi: 0 },
        energy: -2, safety: -5, ledger: 0,
        os: "「『滿普通的』聽起來就是不好看又懶得幫我看…」",
        note: "看似中立不踩雷，實際上既沒幫到忙又顯得敷衍。"
      }
    ],
    cardsB: [
      {
        id: "F18B1", role: "best",
        text: "「如果你喜歡這件的顏色，外面搭一件挺一點的深色外套，或是換上次那件 V 領的，比例超好！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「加件外套真的瞬間變俐落耶！你眼光超好！」",
        note: "給出具體可立刻試穿的加分方案，真正做到『有益』。"
      },
      {
        id: "F18B2", role: "funny",
        text: "「不然我們等下合照時我負責站前面半步幫你擋鏡頭，保證你看起來像超模！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 5, ledger: 0,
        os: "「哈哈哈算你識相，犧牲自己臉變大換我顯瘦！」",
        note: "可愛又加分的求生幽默，伴侶聽了會超開心。"
      },
      {
        id: "F18B3", role: "funny",
        text: "「這件衣服我建議留著冬天裡面塞三件發熱衣穿，完全不會被人發現你偷穿衛生衣！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈好務實的用途喔，那我今天先換別件！」",
        note: "幽默幫衣服找到新出路，輕鬆好玩。"
      },
      {
        id: "F18B4", role: "subtle",
        text: "「衣櫃裡那件米白色的我覺得穿起來超適合你，要不要換那件試試？」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 2, safety: 8, ledger: 0,
        os: "「好喔我換那件看看！」",
        note: "直接給出具體好選項，省時省電又有品味。"
      },
      {
        id: "F18B5", role: "subtle",
        text: "「反正我們今天只是去附近吃個飯而已，沒人在看啦，不用換這麼久！」",
        lights: { zhen: 2, shan: 1, shi: 0, yi: 0 },
        energy: -3, safety: -7, ledger: 0,
        os: "「我只是想穿得漂漂亮亮跟你約會，被你講得好像浪費時間…」",
        note: "忽略了對方想在約會裡漂漂亮亮的心情，顯得有點掃興。"
      },
      {
        id: "F18B6", role: "subtle",
        text: "「這件買多少錢啊？如果還有吊牌要不要乾脆拿去退貨，免得花冤枉錢？」",
        lights: { zhen: 2, shan: 1, shi: 0, yi: 0 },
        energy: -4, safety: -6, ledger: 0,
        os: "「我興沖沖買的新衣服，還沒穿出門就被你勸退貨…」",
        note: "出門前突然討論花冤枉錢，容易直接澆熄整個約會的好心情。"
      }
    ]
  },
  {
    id: 19,
    pool: "boundary",
    category: "勝益界線",
    label: "長輩牽線",
    title: "《阿姨熱情要幫你介紹相親對象》",
    sender: "超級熱心的親戚阿姨",
    text: "阿姨滑著手機走過來熱情地說：「我朋友的兒子／女兒條件超好，個性乖巧工作又穩定，我把你 LINE 給他，你們聊看看嘛！」（你現在完全不想相親）",
    cardsA: [
      {
        id: "F19A1", role: "best",
        text: "「謝謝阿姨這麼疼我、一直幫我留意！不過我這陣子生活重心都在工作跟休息，暫時真的沒有認識新對象的打算。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「喔喔原來最近這麼忙喔！那阿姨先不幫你亂加 LINE，等你準備好再說！」",
        note: "先接住長輩『疼你』的善意，再明確表達現階段沒有意願，不留模糊地帶。"
      },
      {
        id: "F19A2", role: "funny",
        text: "「阿姨謝謝你！但我最近連跟自己聊天的時間都不太夠，怕加了對方 LINE 放著不回反而失禮喔！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 1 },
        energy: 1, safety: 6, ledger: 0,
        os: "「哈哈連跟自己聊天都沒時間喔？好啦那先別耽誤人家！」",
        note: "幽默又顧及對方感受的婉拒，長輩聽了笑出來也容易接受。"
      },
      {
        id: "F19A3", role: "funny",
        text: "「條件這麼好的人，我怕我現在這副只想躺平追劇的樣子會拉低人家的生活品質啦！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「唉唷不要妄自菲薄嘛！你也很優秀啊，認識一下又沒關係！」",
        note: "自謙搞笑雖然可愛，但容易引發長輩用力鼓勵你『不要沒自信，快加』！"
      },
      {
        id: "F19A4", role: "subtle",
        text: "「喔喔這樣呀…不然阿姨你先把他照片或資料傳給我，我回去有空再看看好了。」",
        lights: { zhen: 0, shan: 2, shi: 1, yi: 0 },
        energy: -7, safety: 4, ledger: 2,
        os: "「太好了！我現在就傳給你，下週再問你聊得怎麼樣喔！」",
        note: "為了敷衍長輩先收下資料，結果開啟了接下來一個月被追問進度的噩夢。"
      },
      {
        id: "F19A5", role: "subtle",
        text: "「阿姨我說過很多次了，我不喜歡相親這種方式，感情的事情我自己會處理啦。」",
        lights: { zhen: 2, shan: 1, shi: 0, yi: 0 },
        energy: -5, safety: -8, ledger: 0,
        os: "「好啦好啦是我雞婆，以後不管你的事了！」",
        note: "界線很硬但缺少善意緩衝，容易讓熱心的長輩覺得熱臉貼冷屁股。"
      },
      {
        id: "F19A6", role: "subtle",
        text: "怕阿姨沒面子，勉強答應加了 LINE，結果尷尬硬聊了兩週彼此都超痛苦。",
        lights: { zhen: 0, shan: 1, shi: 0, yi: 0 },
        energy: -15, safety: 1, ledger: 3,
        os: "「（不只你累，對方也覺得怎麼你回話這麼敷衍，浪費了雙方時間）」",
        note: "沒意願卻硬配合相親，其實是對自己和對方都不公平的耗電討好。"
      }
    ],
    cardsB: [
      {
        id: "F19B1", role: "best",
        text: "「不想耽誤人家好對象的時間，先別給 LINE 囉！阿姨你今天這件絲巾配得超好看，在哪裡買的？」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「真的嗎？這條我上週去逛街挑的，我跟你說喔…」",
        note: "用『不耽誤別人』守住 LINE 隱私，再順手用慶悅語漂亮轉移話題！"
      },
      {
        id: "F19B2", role: "funny",
        text: "「等哪天我真的想脫單了，一定第一個發 VIP 委託書給阿姨當首席媒人！」",
        lights: { zhen: 1, shan: 2, shi: 2, yi: 1 },
        energy: 1, safety: 6, ledger: 0,
        os: "「哈哈哈好喔，首席媒人位子留給我！」",
        note: "給足長輩面子又把主導權穩穩收在自己手上，超討喜。"
      },
      {
        id: "F19B3", role: "funny",
        text: "「阿姨先幫我吃塊水果消消熱心，這盤蓮霧超級甜！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈好啦吃水果！」",
        note: "可愛的轉移注意力，但別忘了確認她真的不會偷偷把你 LINE 給出去。"
      },
      {
        id: "F19B4", role: "subtle",
        text: "「謝謝阿姨的心意，等我之後真的有想認識新朋友的時候再麻煩你幫我介紹！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 1 },
        energy: 2, safety: 7, ledger: 0,
        os: "「好喔，隨時跟阿姨說！」",
        note: "溫和得體、不卑不亢的標準收尾。"
      },
      {
        id: "F19B5", role: "subtle",
        text: "「其實我最近已經有在聊天的對象了啦！」（隨口編一個不存在的人想擋掉）",
        lights: { zhen: 0, shan: 2, shi: 0, yi: 0 },
        energy: -8, safety: 2, ledger: 1,
        os: "「哇真的嗎？！快給阿姨看照片！做什麼工作的？哪裡人？」",
        note: "隨口編造對象反而立刻引爆十倍熱情的身家調查，搬石頭砸自己腳。"
      },
      {
        id: "F19B6", role: "subtle",
        text: "找藉口假裝去上廁所，接著整個下午都躲在別的房間不敢跟阿姨對眼。",
        lights: { zhen: 1, shan: 1, shi: 0, yi: 0 },
        energy: -9, safety: -3, ledger: 0,
        os: "「（沒說清楚『不要給 LINE』，阿姨可能轉頭就已經把你帳號傳出去了）」",
        note: "逃避當下十秒的明確拒絕，結果可能換來更大的後續麻煩。"
      }
    ]
  },
  {
    id: 20,
    pool: "boundary",
    category: "勝益界線",
    label: "旅遊分工",
    title: "《跟伴侶對旅遊行程完全相反》",
    sender: "正在規劃連假出遊的伴侶",
    text: "規劃三天連假小旅行，伴侶興致勃勃排了每天六個打卡景點從早衝到晚，但你只想睡到自然醒、在飯店放空慢遊。",
    cardsA: [
      {
        id: "F20A1", role: "best",
        text: "「謝謝你這麼用心查了這麼多景點！不過我這陣子比較累，一天衝六個點我體力真的吃不消。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「喔喔對耶，你最近上班滿累的，是我排太滿了！」",
        note: "先肯定對方查資料的辛勞（慶悅），再如實說明自己的體力限制（勝益）。"
      },
      {
        id: "F20A2", role: "funny",
        text: "「看這份行程表我已經先幫我的小腿買好痠痛貼布了，我們這是去度假還是去參加極限行軍？」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈有這麼誇張嗎？我就想說難得去一趟多逛幾個點嘛！」",
        note: "幽默吐槽滿可愛的，但補一句肯定他查行程的用心會更不傷人。"
      },
      {
        id: "F20A3", role: "funny",
        text: "「如果每天走六個景點，第二天下午你可能就需要租一台推車推著休眠中的我逛街喔！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈哈好有畫面感，那我稍微刪掉兩個點好了！」",
        note: "可愛又無攻擊性的自嘲，能笑著開啟調整討論。"
      },
      {
        id: "F20A4", role: "subtle",
        text: "「你排這麼滿根本像在趕進度表，出去玩就是要放鬆啊，這樣走下來比上班還累！」",
        lights: { zhen: 2, shan: 0, shi: 0, yi: 0 },
        energy: -6, safety: -9, ledger: 0,
        os: "「我花兩個晚上查資料排行程，被你嫌到一文不值，那下次你自己排！」",
        note: "完全否定對方的旅行風格與辛苦付出，最容易行前就先吵一架。"
      },
      {
        id: "F20A5", role: "subtle",
        text: "怕掃了伴侶的興致，嘴上說「你排的我都配合」，結果出發第二天累到全程擺臭臉。",
        lights: { zhen: 0, shan: 1, shi: 0, yi: 0 },
        energy: -15, safety: -4, ledger: 3,
        os: "「你出門前說都可以，現在走兩步就嘆氣臭臉，玩得超不開心…」",
        note: "行前討好說『都可以』，現場累到爆氣反而毀了整趟旅行。"
      },
      {
        id: "F20A6", role: "subtle",
        text: "「其實這些打卡景點網路上照騙滿多的，去了通常也都在排隊，不如待在飯店比較划算。」",
        lights: { zhen: 1, shan: 1, shi: 0, yi: 0 },
        energy: -4, safety: -7, ledger: 0,
        os: "「可是那幾個咖啡廳我期待好久了耶，怎麼講得像我很膚淺…」",
        note: "貶低對方期待的景點來替自己爭取躺平，容易讓對方受傷。"
      }
    ],
    cardsB: [
      {
        id: "F20B1", role: "best",
        text: "「我們每天挑兩個你最想去的點一起逛，下午留兩小時放空喝咖啡，或是有幾天早上我補眠、你先去附近逛再會合吃午餐！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「這提議超讚！既去得到我最想拍的點，你又能睡飽，雙贏！」",
        note: "創造『不必 24 小時綁在一起』的彈性共識，最成熟省電的旅行解法。"
      },
      {
        id: "F20B2", role: "funny",
        text: "「我們採用『上午充實文化人、下午廢物馬鈴薯』的混搭模式，兩邊的願望一次滿足！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 1 },
        energy: 2, safety: 7, ledger: 0,
        os: "「哈哈廢物馬鈴薯聽起來滿舒服的，好，就這樣排！」",
        note: "幽默又兼顧雙方需求，氣氛超棒！"
      },
      {
        id: "F20B3", role: "funny",
        text: "「如果你把景點減半，我保證每個景點幫你拍滿五十張腿長一米八的奇蹟美照！」",
        lights: { zhen: 1, shan: 2, shi: 2, yi: 1 },
        energy: 1, safety: 6, ledger: 0,
        os: "「成交！這條件太誘人了，我馬上刪掉三個景點！」",
        note: "超懂談判的可愛幽默，伴侶秒買單。"
      },
      {
        id: "F20B4", role: "subtle",
        text: "「不然我們第一天照你的充實版走，第二天照我的睡到自然醒版，一人決定一天！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 2, safety: 8, ledger: 0,
        os: "「一人一天很公平耶，那第二天就完全聽你的！」",
        note: "公平清楚的折衷方案，雙方都能被照顧到。"
      },
      {
        id: "F20B5", role: "subtle",
        text: "「那我們這次乾脆先照你排的走，下次連假你再陪我找一家飯店純躺平！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: -9, safety: 3, ledger: 2,
        os: "「好啊！（但這次你還是會累爆，而且下次還要對帳）」",
        note: "用『這次我忍、下次你還』的交換帳本，不如這趟就一起調成兩人都舒服。"
      },
      {
        id: "F20B6", role: "subtle",
        text: "「不然這三天你找喜歡跑景點的朋友去好了，我留在自己家放空最省事。」",
        lights: { zhen: 1, shan: 0, shi: 0, yi: 0 },
        energy: -5, safety: -10, ledger: 0,
        os: "「我明明是想跟你一起出去玩才排行程的，講這種話也太傷人了…」",
        note: "遇到分歧就丟出冷漠切割，最傷伴侶想共度時光的心意。"
      }
    ]
  }
);

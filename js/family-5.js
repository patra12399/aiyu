/* =========================================
   家庭版題庫 Part 5：進階界線、破冰與放手（第 41–50 題）
   每步後台 6 張備選牌（1 best + 2 funny + 3 subtle）
   ========================================= */
window.AIYU_DATA = window.AIYU_DATA || { campus: [], work: [], family: [] };

window.AIYU_DATA.family.push(
  {
    id: 41, pool: "boundary", category: "勝益界線", label: "家庭聚餐",
    title: "《家族旅遊你想跟伴侶分開住飯店》",
    sender: "正在訂家族旅遊民宿的親戚",
    text: "過年家族十幾個人要包棟民宿，親戚熱情說：「大家住一起打通舖才熱鬧啦！幹嘛多花錢住隔壁飯店？」但你跟伴侶晚上真的很需要獨立安靜空間。",
    cardsA: [
      { id: "F41A1", role: "best", text: "「謝謝姑姑／阿姨費心找包棟！白天我們一定全程跟大家玩在一起，不過我比較淺眠，晚上跟伴侶訂旁邊那間飯店睡比較不會吵到大家！」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「喔喔淺眠確實需要安靜，訂在旁邊也很方便集合，完全沒問題！」", note: "把分開住歸因於『自己淺眠怕互相打擾』，同時強調白天全程參與，長輩秒接受。" },
      { id: "F41A2", role: "funny", text: "「我睡覺時打呼聲聽說跟割草機差不多大聲，為了保護全家族的睡眠品質，我們決定自費去隔壁隔離！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈哪有那麼誇張啦，大家玩累了一樣照睡！」", note: "幽默自黑能逗笑大家，但長輩可能會笑著說『沒關係我們不怕吵』繼續留你。" },
      { id: "F41A3", role: "funny", text: "「我們去隔壁飯店當作家族旅遊的『安靜前哨站』，誰半夜想逃離麻將聲歡迎隨時來避難！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈哈好喔，那我半夜真的去敲門喔！」", note: "可愛輕鬆，但記得還是要把睡眠界線講穩。" },
      { id: "F41A4", role: "subtle", text: "「我們平常習慣有自己的獨立空間，十幾個人擠包棟洗澡要排隊又很吵，真的住不習慣。」", lights: { zhen: 2, shan: 0, shi: 0, yi: 0 }, energy: -5, safety: -9, ledger: 0, os: "「好心找包棟還被嫌吵又難排隊，真是難搞…」", note: "直接批評包棟太吵太擠，讓辛苦找住宿的親戚很受傷。" },
      { id: "F41A5", role: "subtle", text: "怕被說不合群，只好硬著頭皮答應住通舖，結果整晚聽打呼聲失眠到天亮，隔天心情超差。", lights: { zhen: 0, shan: 1, shi: 0, yi: 0 }, energy: -15, safety: 3, ledger: 3, os: "「（自己沒睡飽全程臭臉，反而破壞了家族旅遊氣氛）」", note: "沒守住基本睡眠底線，結果換來隔天全家看你黑眼圈。" },
      { id: "F41A6", role: "subtle", text: "「包棟房間好像不太夠耶，我們把房間讓給其他親戚，我們自己再看看要不要去！」", lights: { zhen: 1, shan: 1, shi: 0, yi: 0 }, energy: -4, safety: -5, ledger: 0, os: "「『再看看要不要去』…是不是根本不想參加家族旅遊啊？」", note: "講得太模糊像要放鳥，容易讓親戚覺得你不重視聚會。" }
    ],
    cardsB: [
      { id: "F41B1", role: "best", text: "「飯店就在走路三分鐘的地方，隔天早上我順路買附近有名的早餐帶去民宿跟大家一起吃！」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「走路三分鐘還順路帶早餐，超讚！大家玩得開心最重要！」", note: "守住夜間安靜空間，隔天用順路帶早餐自然融回熱鬧，滿分平衡！" },
      { id: "F41B2", role: "funny", text: "「等大家晚上在民宿聊到十點半，我們就準時變回灰姑娘散步三分鐘回飯店充電！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈好喔灰姑娘，明早準時集合！」", note: "幽默又溫和的界線預告，氣氛愉快。" },
      { id: "F41B3", role: "funny", text: "「飯店費用我們自己出，保證不消耗家族公費半分錢，請放心批准！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「哈哈不用這麼正式啦，住得舒服就好！」", note: "可愛搞笑，輕鬆無壓。" },
      { id: "F41B4", role: "subtle", text: "「白天行程我們全程配合，晚上就先各自回房休息囉！」", lights: { zhen: 2, shan: 2, shi: 1, yi: 1 }, energy: -1, safety: 4, ledger: 0, os: "「好喔沒問題！」", note: "清楚簡潔，很穩妥的收尾。" },
      { id: "F41B5", role: "subtle", text: "「為了補償沒住包棟，這次包棟的費用我們一樣照人頭全額分攤沒關係！」", lights: { zhen: 0, shan: 2, shi: 0, yi: 0 }, energy: -10, safety: 2, ledger: 2, os: "「不用兩邊都付錢啦，太破費了！」", note: "沒住卻硬要付全額買安心，花冤枉錢又容易事後心疼。" },
      { id: "F41B6", role: "subtle", text: "回飯店路上一直擔心「親戚會不會在民宿裡說我們很傲嬌、不合群」。", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: -10, safety: 0, ledger: 0, os: "「（大家在民宿打牌聊天根本沒空討論你，安心睡吧！）」", note: "爭取到了安靜房間卻自己開起腦內小劇場，太虧了。" }
    ]
  },
  {
    id: 42, pool: "boundary", category: "勝益界線", label: "伴侶手機",
    title: "《伴侶吃飯時一直滑手機不太專心》",
    sender: "邊吃晚餐邊盯著手機的伴侶",
    text: "難得週末晚上兩個人在家好好吃頓飯，伴侶從坐下來到現在已經低頭滑了十五分鐘手機，你跟他講話都只得到「嗯嗯、喔喔」。",
    cardsA: [
      { id: "F42A1", role: "best", text: "「難得週末兩個人一起吃飯，你一直看手機我有點覺得像自己在吃飯，我們把手機先放旁邊二十分鐘好好聊一下好不好？」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「啊對不起我滑新聞滑到忘我了！手機馬上蓋起來，專心陪你吃飯！」", note: "直接說出『渴望一起吃飯的感覺』而不是罵對方沉迷手機，溫柔又有效。" },
      { id: "F42A2", role: "funny", text: "「請問你手上那支手機現在需要我幫它多盛一碗白飯嗎？感覺今晚是你們兩位在約會喔！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈吃手機的醋喔？好啦我馬上把它放一邊！」", note: "俏皮吃醋幽默滿可愛的，但有時伴侶笑完兩分鐘又順手拿起來滑。" },
      { id: "F42A3", role: "funny", text: "「我宣布啟動餐桌無訊號結界，再滑三秒鐘你碗裡最後一塊炸杏鮑菇就會自動歸我所有！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈哈別搶我杏鮑菇，手機立刻放桌上！」", note: "搞笑可愛的提醒，氣氛很輕鬆。" },
      { id: "F42A4", role: "subtle", text: "「你每次吃飯都一直滑手機，根本沒在聽我講話，那我以後乾脆別跟你聊了！」", lights: { zhen: 2, shan: 0, shi: 0, yi: 0 }, energy: -8, safety: -11, ledger: 0, os: "「我剛只是在回一則公司訊息而已，幹嘛一開口就說『每次』還生氣…」", note: "氣話一出口，原本想要親密吃飯的願望瞬間變成餐桌冷戰。" },
      { id: "F42A5", role: "subtle", text: "覺得提醒了會掃興，乾脆也默默拿起手機滑，心裡卻覺得這頓飯吃得很寂寞。", lights: {"zhen":0,"shan":1,"shi":1,"yi":0}, energy: -9, safety: -7, ledger: 1, os: "「（兩個人各滑各的默默吃完一頓最冰冷的週末晚餐）」", note: "用賭氣冷漠代替表達需求，兩個人都沒得到想要的陪伴。" },
      { id: "F42A6", role: "subtle", text: "「一直邊吃飯邊看手機對胃消化很不好，而且很傷眼睛耶！」", lights: { zhen: 2, shan: 1, shi: 0, yi: 0 }, energy: -3, safety: -6, ledger: 0, os: "「好啦我知道傷眼睛，別像教官一樣唸我嘛…」", note: "不直接說『我想跟你聊天』，反而用健康說教包裝，最容易讓人反感。" }
    ],
    cardsB: [
      { id: "F42B1", role: "best", text: "「如果是工作急件你先花兩分鐘回完沒關係，回完我們再一起把手機翻面享受晚餐！」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「太體貼了！真的剛好有一則急訊，我花一分鐘回完立刻蓋手機！」", note: "兼顧對方的現實需求與自己的陪伴期待，體貼又有智慧。" },
      { id: "F42B2", role: "funny", text: "「來，我們把兩支手機疊在一起放餐桌角落，誰在吃完飯前先偷碰，誰就負責洗今天的碗！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈賭洗碗太大了吧，但我接受挑戰！」", note: "好玩又有效的餐桌小遊戲，氣氛瞬間熱鬧。" },
      { id: "F42B3", role: "funny", text: "「你放下手機的三十分鐘裡，我免費提供今日份精選搞笑見聞現場播報！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈好喔，那我洗耳恭聽！」", note: "可愛輕鬆，氣氛甜滋滋。" },
      { id: "F42B4", role: "subtle", text: "「那你先忙完手上的訊息，等你方便我們再聊今天的事喔！」", lights: { zhen: 2, shan: 2, shi: 1, yi: 1 }, energy: -2, safety: 4, ledger: 0, os: "「好喔等我兩分鐘！」", note: "禮貌給空間，很溫和。" },
      { id: "F42B5", role: "subtle", text: "趁他放下手機後，接著唸了十分鐘「你最近回家真的越來越常看手機了」。", lights: { zhen: 2, shan: 0, shi: 0, yi: 0 }, energy: -6, safety: -9, ledger: 1, os: "「我都已經把手機放下了還要繼續被唸十分鐘，早知道不放了…」", note: "對方配合之後立刻給獎勵微笑，別再繼續念舊帳。" },
      { id: "F42B6", role: "subtle", text: "吃完飯心裡還是悶悶的，暗自想著「他是不是已經對我沒新鮮感才一直看手機」。", lights: { zhen: 0, shan: 1, shi: 1, yi: 0 }, energy: -10, safety: -1, ledger: 1, os: "「（其實人家只是剛好滑到一則球賽新聞而已！）」", note: "把一次分心滑手機放大成感情危機，白白內耗。" }
    ]
  },
  {
    id: 43, pool: "boundary", category: "勝益界線", label: "長輩探訪",
    title: "《長輩常沒提前說就直接按門鈴來訪》",
    sender: "提著水果突然出現在門口的公婆／岳父母",
    text: "週末上午十點你跟伴侶剛起床、家裡還沒整理，住附近的爸媽／公婆又沒先打電話，直接拿著備用鑰匙或按門鈴帶水果過來了。",
    cardsA: [
      { id: "F43A1", role: "best", text: "先笑著熱情迎進門：「爸媽謝謝你們特地送水果來！不過我們週末有時睡比較晚，下次出門前先打通電話跟我們說一聲，我們好先泡好茶等你們！」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「喔喔對啦你們平日上班累週末想多睡，下次出門前我先打電話！」", note: "先收下送水果的善意，再用『好先泡茶等你們』包裝『請先通知』，超優雅！" },
      { id: "F43A2", role: "funny", text: "「爸媽你們這次突擊檢查差點拍到我們最真實的亂髮造型，下次出門前先發個通知讓我們把頭髮梳好嘛！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈一家人怕什麼亂髮啦，自然就好！」", note: "幽默可愛，但長輩可能笑著回『一家人沒關係』下次照樣突襲。" },
      { id: "F43A3", role: "funny", text: "「謝謝超速外送水果！下次出門前先響一聲暗號，不然我怕我們還在跟棉被難分難捨來不及開門喔！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈好啦下次先打給你們！」", note: "輕鬆撒嬌式提醒，氣氛歡樂。" },
      { id: "F43A4", role: "subtle", text: "「爸媽你們怎麼每次來都不先打電話？我們剛起床家裡這麼亂，這樣突然來真的很沒隱私耶！」", lights: { zhen: 2, shan: 0, shi: 0, yi: 0 }, energy: -7, safety: -11, ledger: 0, os: "「大老遠買水果拿來給你們吃還被嫌沒隱私，早知道不來了！」", note: "站在門口直接給臉色講隱私，長輩手裡還提著水果會瞬間超傷心。" },
      { id: "F43A5", role: "subtle", text: "怕長輩覺得失禮，硬撐著笑臉泡茶招呼一小時，心裡卻已經把焦慮累積到頂點。", lights: {"zhen":0,"shan":1,"shi":1,"yi":0}, energy: -14, safety: -6, ledger: 2, os: "「（不敢對長輩溫和立界線，反而把壓力全爆在伴侶身上）」", note: "把對長輩的不適轉嫁成夫妻吵架，問題完全沒解決。" },
      { id: "F43A6", role: "subtle", text: "笑著說「哎呀隨時來都歡迎，不要客氣！」（心裡其實焦慮到快崩潰）", lights: { zhen: 0, shan: 2, shi: 0, yi: 0 }, energy: -11, safety: 4, ledger: 2, os: "「太好了！（從此每週六早上九點半準時按門鈴）」", note: "為了當乖巧晚輩說『隨時歡迎』，親手把自己的週末隱私拱手讓人。" }
    ],
    cardsB: [
      { id: "F43B1", role: "best", text: "「而且先打一通電話也才不會害你們白跑一趟撲空！來先坐，我洗點剛剛你們帶來的水果一起吃！」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「說得也是，萬一你們出門我白跑一趟多累！下次一定先打電話！」", note: "站在『怕你們白跑撲空』的角度強化先聯絡的理由，長輩 100% 買單！" },
      { id: "F43B2", role: "funny", text: "「不然你們拿著水果站門口按門鈴，萬一我們剛好跑去吃早午餐，水果都要變熱帶果乾了！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈對耶，下次出門前先問你們在不在家！」", note: "幽默好笑又點出白跑的可能。" },
      { id: "F43B3", role: "funny", text: "「下次先打電話來的話，我保證把客廳整理到像樣品屋一樣迎接你們！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈不用樣品屋啦，有空先通知你們就是了！」", note: "輕鬆無害的小玩笑。" },
      { id: "F43B4", role: "subtle", text: "「謝謝水果！我們等等中午有約出門，大概可以陪你們坐半小時聊一下喔！」", lights: { zhen: 2, shan: 2, shi: 1, yi: 1 }, energy: -1, safety: 4, ledger: 0, os: "「好喔坐一下就走不耽誤你們！」", note: "優雅設定本次停留時長，但還需溫和提醒下次先打電話。" },
      { id: "F43B5", role: "subtle", text: "心想下週找個理由說門鎖壞了換新密碼，省得當面溝通太傷感情。", lights: {"zhen":0,"shan":1,"shi":0,"yi":1}, energy: -7, safety: -11, ledger: 0, os: "「（下次長輩按密碼進不去，當場演變成超級家庭信任危機）」", note: "不溝通直接換密碼，只會把小摩擦引爆成大裂痕。" },
      { id: "F43B6", role: "subtle", text: "留長輩下來吃中飯，自己手忙腳亂叫外送又緊張招呼一整天，累到晚上直接癱瘓。", lights: { zhen: 0, shan: 2, shi: 0, yi: 0 }, energy: -13, safety: 3, ledger: 2, os: "「（原本可以輕鬆吃個水果聊二十分鐘的，何必把自己逼成這樣）」", note: "過度硬撐接待，只會讓下次聽到門鈴聲更焦慮。" }
    ]
  },
  {
    id: 44, pool: "boundary", category: "勝益界線", label: "過節分工",
    title: "《除夕年菜總是你一個人忙整天》",
    sender: "在客廳看電視聊天等開飯的家人們",
    text: "每年除夕你都在廚房切菜煮飯忙整天，其他家人都在客廳看電視嗑瓜子，今年還沒到過年你想提早調整分工，不想再一個人累到生氣。",
    cardsA: [
      { id: "F44A1", role: "best", text: "在過年前兩週平靜在家庭群組說：「今年除夕我想跟大家一起在客廳看節目聊天，一個人煮十道菜我真的吃不消，今年我們一起分工或訂幾道外帶年菜好不好？」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「對耶每年都讓你一個人忙超辛苦！今年我們訂五道外帶、剩下大家一起幫忙洗菜！」", note: "提早兩週在和平時提出需求（而非除夕當天邊切菜邊爆氣），最省電也最有效！" },
      { id: "F44A2", role: "funny", text: "「本廚房主廚宣布今年除夕啟動減碳排政策，如果沒人報名當二廚洗菜，今年年夜飯就改吃豪華泡麵拼盤喔！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈哈不要吃泡麵啦，我報名洗菜跟切水果！」", note: "幽默預告氣氛輕鬆，但記得還是要把具體分工寫清楚。" },
      { id: "F44A3", role: "funny", text: "「今年過年誠徵兩位洗碗特派員跟一位外帶領餐大使，酬勞是除夕夜無限量供應我的燦爛微笑！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈我領取領餐大使職缺！」", note: "可愛輕鬆的招兵買馬，好玩無火藥味。" },
      { id: "F44A4", role: "subtle", text: "「每年除夕都只有我一個人在廚房忙得要死，你們都在客廳翹腳看電視，太不公平了！」", lights: { zhen: 2, shan: 0, shi: 0, yi: 0 }, energy: -8, safety: -10, ledger: 1, os: "「你以前都說不用幫忙我們才沒進廚房的啊，幹嘛突然翻舊帳罵全家…」", note: "用翻舊帳控訴開頭，家人容易先陷入自我辯護而忽略你的累。" },
      { id: "F44A5", role: "subtle", text: "想說過年和氣生財，笑著說「沒關係我來就好」，心裡卻默默期盼大家待會自動來洗碗。", lights: {"zhen":0,"shan":1,"shi":1,"yi":0}, energy: -16, safety: -5, ledger: 3, os: "「（除夕當天沒人走進廚房，你在廚房切菜切到眼淚掉下來）」", note: "期待家人自動讀心，是最容易讓過年變成怨氣大會的陷阱。" },
      { id: "F44A6", role: "subtle", text: "「我今年覺得煮年菜有點累，不然我們隨便吃吃就好，你們覺得呢？」", lights: { zhen: 1, shan: 2, shi: 1, yi: 1 }, energy: -3, safety: 2, ledger: 0, os: "「好啊隨便煮幾道就好！（結果最後還是只有你一個人在煮）」", note: "表達得太含糊，沒有明確提出『外帶』或『分工』，最後還是落回你頭上。" }
    ],
    cardsB: [
      { id: "F44B1", role: "best", text: "「我負責最拿手的兩道主菜，另外訂四道餐廳年菜，洗碗跟切水果就交給大家輪流接手，這樣每個人都能輕鬆過年！」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「分工超清楚又輕鬆！這才是大家一起過年的感覺！」", note: "具體切分責任＋善用外帶減負，人人有參與感、無人過勞。" },
      { id: "F44B2", role: "funny", text: "「訂外帶年菜的預算大家平均分攤，省下來的時間全體強制在客廳一起看過年特別節目大笑！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈全票通過！」", note: "輕鬆有趣，氣氛歡樂。" },
      { id: "F44B3", role: "funny", text: "「今年主廚準時六點半卸下圍裙，七點過後廚房自動拉下鐵門不接受加點喔！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈遵命主廚！」", note: "幽默設下下班時間，可愛無壓。" },
      { id: "F44B4", role: "subtle", text: "「那大家討論一下各自想認領哪一道菜或哪一項收拾工作吧！」", lights: { zhen: 2, shan: 2, shi: 1, yi: 1 }, energy: -2, safety: 3, ledger: 0, os: "「嗯…（如果沒給選項清單，大家有時會不知道怎麼認領）」", note: "方向對，直接列出三四個具體小任務會更容易推進。" },
      { id: "F44B5", role: "subtle", text: "「外帶年菜比較貴，我先全部刷卡付掉沒關係，大家人回來吃就好！」", lights: { zhen: 0, shan: 2, shi: 0, yi: 0 }, energy: -11, safety: 2, ledger: 3, os: "「（少了勞務過勞，卻變成你一個人扛全部餐費帳本）」", note: "省了體力卻又默默扛下金錢帳本，一樣會內耗。" },
      { id: "F44B6", role: "subtle", text: "「算了看你們切菜慢吞吞的我看了更急，還是全部給我切，你們去旁邊坐著就好！」", lights: { zhen: 2, shan: 0, shi: 0, yi: 0 }, energy: -12, safety: -7, ledger: 2, os: "「我們好不容易進來幫忙還被嫌慢趕出去…」", note: "放手讓家人分工時，也要放下『一定要照我的標準才完美』的執著。" }
    ]
  },
  {
    id: 45, pool: "presence", category: "無畏破冰", label: "親戚小孩",
    title: "《過年遇到害羞躲在父母背後的小姪子》",
    sender: "緊抓媽媽衣角偷看你的五歲小姪子",
    text: "過年親戚帶了五歲小姪子來家裡，他非常怕生緊緊躲在媽媽背後只露出一雙眼睛偷看你，媽媽正催著他「快叫阿姨／叔叔好啊！」。",
    cardsA: [
      { id: "F45A1", role: "best", text: "蹲低一點放柔眼神微笑揮揮小手：「沒關係不用急著叫人喔，先慢慢適應一下，想玩再來就好！」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「（小孩肩膀立刻放鬆，還偷偷對你回揮了一下小手，媽媽也鬆了口氣！）」", note: "給害羞孩子最高的無畏施：不逼他立刻叫人表現，反而讓他更快卸下心防。" },
      { id: "F45A2", role: "funny", text: "也跟著躲到沙發扶手後面露出一雙眼睛偷看他：「原來我們今天都在玩『只露眼睛大賽』喔！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈（小姪子噗哧笑出來，覺得你怪可愛的！）」", note: "超可愛的童趣互動，但記得順口幫媽媽緩頰不用逼他叫人。" },
      { id: "F45A3", role: "funny", text: "「別逼他叫人啦，我小時候過年看到不熟的大人也是直接切換成無尾熊模式抱緊媽媽大腿！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈真的喔？那我就放心讓他先抱一下！」", note: "自嘲化解大人尷尬，輕鬆討喜。" },
      { id: "F45A4", role: "subtle", text: "湊近彎腰大聲說：「怎麼這麼害羞不叫人呀？叫一聲阿姨／叔叔才有大紅包拿喔！」", lights: { zhen: 1, shan: 2, shi: 0, yi: 0 }, energy: -5, safety: -10, ledger: 0, os: "「（小孩嚇到更用力鑽進媽媽背後，完全不想出來了）」", note: "用紅包交換叫人加上突然逼近，會讓慢熱的孩子防空警報大作。" },
      { id: "F45A5", role: "subtle", text: "笑著伸手想去捏他臉頰：「哇長這麼大了真可愛，來給阿姨／叔叔抱一個！」", lights: { zhen: 1, shan: 2, shi: 0, yi: 0 }, energy: -5, safety: -10, ledger: 0, os: "「（突然被不熟的大人伸手碰臉，小孩差點嚇哭）」", note: "未經孩子同意就突然肢體接觸，對慢熱小孩來說壓迫感極大。" },
      { id: "F45A6", role: "subtle", text: "「這孩子平常是不是太少出門跟人接觸了？要多帶出去練練膽量才不會這麼怕生喔！」", lights: { zhen: 2, shan: 1, shi: 0, yi: 0 }, energy: -4, safety: -9, ledger: 0, os: "「（媽媽臉上瞬間掛不住，過年第一句就被指導教養）」", note: "當眾評價孩子害羞並指導父母，最傷親戚感情。" }
    ],
    cardsB: [
      { id: "F45B1", role: "best", text: "順手放一顆小橘子或積木在茶几邊邊，微笑轉回跟大人自然聊天，把空間留給孩子自己觀察。", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「（過十分鐘沒人盯著他，小姪子反而自己跑過來遞積木給你玩！）」", note: "把聚光燈移開就是最好的破冰，孩子在安全距離下自然會靠近你。" },
      { id: "F45B2", role: "funny", text: "「小橘子先放在這裡當作和平貢品，等下我們再看看是誰會先把它吃掉！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈小姪子偷偷盯著那顆橘子笑了！」", note: "可愛輕鬆，氣氛很暖。" },
      { id: "F45B3", role: "funny", text: "「紅包我先放媽媽這邊保管，不管有沒有叫人，這份新年祝福都 100% 歸你！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈真大方！」", note: "無條件給紅包不拿叫人當交換條件，很有三輪體空精神。" },
      { id: "F45B4", role: "subtle", text: "「沒關係小朋友剛進陌生環境本來就要暖機，我們大人先坐著喝茶！」", lights: { zhen: 2, shan: 2, shi: 1, yi: 1 }, energy: -1, safety: 4, ledger: 0, os: "「對呀他慢熱啦，謝謝你體諒！」", note: "溫和得體，幫媽媽跟孩子同時解圍。" },
      { id: "F45B5", role: "subtle", text: "為了逗他笑，在客廳表演了十分鐘鬼臉跟魔術，累得滿頭大汗小孩還是躲著。", lights: { zhen: 0, shan: 2, shi: 0, yi: 0 }, energy: -12, safety: -2, ledger: 1, os: "「（越用力表演，慢熱的孩子反而越不知道怎麼回應）」", note: "過度用力破冰不只耗盡自己電量，也讓孩子更緊張。" },
      { id: "F45B6", role: "subtle", text: "跟大人聊完天後忍不住低頭問：「他好像不太喜歡我耶，是不是我長得太嚴肅？」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: -7, safety: -1, ledger: 0, os: "「沒有啦他對不熟的人都這樣，不用這麼在意！」", note: "把五歲小孩的怕生當成對自己的評價，鏡頭又轉回自己身上了。" }
    ]
  },
  {
    id: 46, pool: "presence", category: "慶悅看見", label: "伴侶日常",
    title: "《伴侶默默把車子加滿油還洗得亮晶晶》",
    sender: "週末幫你處理好車子的伴侶",
    text: "週一早上準備開車上班，一坐進駕駛座發現油表滿滿的，連前幾天沾滿泥巴的車窗跟腳踏墊都被伴侶趁週末清得乾乾淨淨。",
    cardsA: [
      { id: "F46A1", role: "best", text: "立刻傳訊跟他說：「一上車看到油加滿、連腳踏墊跟車窗都亮晶晶的，禮拜一早上心情直接變超好，謝謝你！」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「哈哈你有注意到腳踏墊喔！週一開車順利喔！」", note: "慶悅語：具體點出三個他默默做完的細節，讓付出的人超有成就感。" },
      { id: "F46A2", role: "funny", text: "「剛剛坐進駕駛座我還以為我開錯別人的新車，車窗亮到我差點以為沒關玻璃！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈擦得有夠乾淨對吧！」", note: "幽默好笑的誇獎，伴侶看了會很開心。" },
      { id: "F46A3", role: "funny", text: "「請問我家昨晚是不是有隱藏版五星級洗車兼加油管家偷偷值班？」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈五星管家免收小費喔！」", note: "可愛甜滋滋的日常幽默。" },
      { id: "F46A4", role: "subtle", text: "傳個貼圖說：「謝啦，車子變乾淨了！」", lights: { zhen: 2, shan: 2, shi: 1, yi: 1 }, energy: -1, safety: 4, ledger: 0, os: "「不會啦～（有點簡短，不過有看到就好）」", note: "省電禮貌，多補一個具體細節會暖上好幾倍。" },
      { id: "F46A5", role: "subtle", text: "心想「太好了省得我自己去加油」，忙著開車就忘了提，晚上回家也沒說。", lights: { zhen: 1, shan: 1, shi: 0, yi: 0 }, energy: 0, safety: -4, ledger: 0, os: "「（洗了一小時車還以為你根本沒發現…有點小失落）」", note: "伴侶間最容易把默契當作理所當然，花十秒說出看見很值回票價。" },
      { id: "F46A6", role: "subtle", text: "傳訊問：「謝謝幫我加油洗車！對了你加的是 95 還是 98 啊？我平常都固定加 95 喔！」", lights: { zhen: 2, shan: 1, shi: 0, yi: 0 }, energy: -3, safety: -6, ledger: 0, os: "「我當然知道你加 95 啊，剛洗完車就先被抽考油號…」", note: "感謝完立刻補一句懷疑檢查，瞬間澆熄對方的好心情。" }
    ],
    cardsB: [
      { id: "F46B1", role: "best", text: "「下班路過那家你愛吃的滷味我順手買回來加菜，辛苦啦！」不把愛變成債務，自然流動。", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「哇有滷味！雙向奔赴的感覺最幸福了！」", note: "用自然順手的小驚喜回應善意，感情越處越輕盈。" },
      { id: "F46B2", role: "funny", text: "「我宣布今天開車絕不在車上吃會掉餅乾屑的零食，用最高規格守護你的洗車成果！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈哈拜託一定要說到做到喔！」", note: "幽默又貼心的承諾，氣氛超棒。" },
      { id: "F46B3", role: "funny", text: "「這週的週末出遊我負責當專屬副駕 DJ，你想聽什麼老歌我都點給你！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈成交！」", note: "可愛輕鬆的居家回饋。" },
      { id: "F46B4", role: "subtle", text: "「加油錢多少跟我講一聲，我晚上轉帳給你喔！」", lights: { zhen: 2, shan: 2, shi: 1, yi: 1 }, energy: -1, safety: 3, ledger: 0, os: "「沒事啦先算公費就好！（略微公事公辦了點）」", note: "公私分明沒錯，若先好好享受這份暖意會更甜。" },
      { id: "F46B5", role: "subtle", text: "「你對我這麼好，我週末一定幫你把你那台機車也從頭到尾打蠟擦乾淨還你！」", lights: { zhen: 0, shan: 2, shi: 0, yi: 0 }, energy: -9, safety: 1, ledger: 2, os: "「不用這樣一對一還清啦，我們又不是在開洗車交換所…」", note: "把伴侶間的溫暖當作必須立刻等值償還的帳單，反而變累。" },
      { id: "F46B6", role: "subtle", text: "開玩笑問：「突然幫我洗車加滿油，這麼殷勤是不是接下來有事要拜託我？」", lights: {"zhen":1,"shan":1,"shi":0,"yi":0}, energy: -5, safety: -9, ledger: 0, os: "「單純看車髒了順手幫你洗一下還要被懷疑有鬼，心好累…」", note: "預設懷疑的玩笑有時會讓真心付出的人瞬間心涼。" }
    ]
  },
  {
    id: 47, pool: "presence", category: "三輪放手", label: "手足比較",
    title: "《覺得爸媽似乎比較偏心另一個手足》",
    sender: "餐桌上爸媽順口誇獎手足的瞬間",
    text: "家庭聚餐時，爸媽一直在親戚面前誇獎另一個手足工作很穩、很孝順，卻幾乎沒提到你最近也很努力的事，你心裡突然有點酸酸的。",
    cardsA: [
      { id: "F47A1", role: "best", text: "先看見心裡那股酸酸的感覺，輕輕安撫自己：「爸媽只是順著親戚的話誇他，不代表我的努力沒有價值。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「（把自我價值從『爸媽當眾誇幾句』裡鬆開，整個人瞬間輕盈！）」", note: "無我的自由：不用靠父母每一次口頭排名，來證明自己夠不夠好。" },
      { id: "F47A2", role: "funny", text: "笑著順勢接話：「對啊我哥／我妹真的很強，所以家裡負責拿模範生獎狀的事就交給他，我負責當吉祥物！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈哪有，你也很棒啦！（氣氛輕鬆，但記得別真的委屈自己）」", note: "幽默自嘲化解尷尬，但心裡要記得真實肯定自己。" },
      { id: "F47A3", role: "funny", text: "在心裡默默算：「太好了，既然大家焦點都在他身上，我就趁機安靜多夾兩塊我最愛的糖醋杏鮑菇！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 1, safety: 2, ledger: 0, os: "「（沒被聚光燈照到其實滿省電又吃得飽的！）」", note: "可愛的社恐轉念，輕鬆無壓。" },
      { id: "F47A4", role: "subtle", text: "故意插話提高音量說：「欸其實我上個月也剛升職加薪，而且上週還帶爸媽去吃大餐喔！」", lights: { zhen: 2, shan: 1, shi: 0, yi: 0 }, energy: -7, safety: -4, ledger: 2, os: "「（刻意搶回聚光燈比功績，餐桌氣氛瞬間變得有點微妙）」", note: "急著在親戚面前展示功德帳本爭寵，反而讓自己更緊繃。" },
      { id: "F47A5", role: "subtle", text: "整頓飯瞬間安靜擺出微臭臉，心裡暗自決定以後過年紅包少包一點。", lights: { zhen: 1, shan: 0, shi: 0, yi: 0 }, energy: -11, safety: -7, ledger: 2, os: "「（爸媽其實只是隨口聊到，完全不知道你突然心情變差）」", note: "在心裡翻起從小到大的偏心帳本，最消耗自己的過節好心情。" },
      { id: "F47A6", role: "subtle", text: "冷冷補一句：「他哪有那麼孝順，上個月還忘記爸媽結婚紀念日呢！」", lights: { zhen: 2, shan: 0, shi: 0, yi: 0 }, energy: -7, safety: -11, ledger: 1, os: "「（當眾拆手足的台，整桌親戚瞬間鴉雀無聲超尷尬）」", note: "透過踩低手足來搶回關注，既傷手足情也讓自己顯得小氣。" }
    ],
    cardsB: [
      { id: "F47B1", role: "best", text: "自然微笑替手足開心，飯後找個輕鬆空檔主動跟爸媽分享自己最近的近況，不比較也不記帳。", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「哇你最近工作也做得這麼棒怎麼沒早說！爸媽聽了超開心！」", note: "隨喜讚嘆（慶悅）加上主動分享近況，既大氣又得到真正溫暖連結。" },
      { id: "F47B2", role: "funny", text: "舉起茶杯敬手足：「既然爸媽今天大力表揚你，等下這桌飯後水果就麻煩模範生負責切囉！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈沒問題，切水果交給我！」", note: "幽默互動讓手足感情更好，氣氛超歡樂。" },
      { id: "F47B3", role: "funny", text: "心想「沒被親戚追問工作細節反而賺到一頓安靜好飯，今天這局省電大勝利！」。", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 1, safety: 2, ledger: 0, os: "「（真的，不被當眾點名其實滿輕鬆的！）」", note: "樂觀搞笑的社恐視角。" },
      { id: "F47B4", role: "subtle", text: "聚餐結束後私下問爸媽：「你們是不是覺得我沒有他優秀？」", lights: { zhen: 2, shan: 1, shi: 1, yi: 1 }, energy: -5, safety: -2, ledger: 1, os: "「怎麼會！我們對你們兩個一樣驕傲啦，幹嘛突然這樣問…」", note: "真誠表達脆弱可以，但帶著考問口氣容易讓長輩手足無措。" },
      { id: "F47B5", role: "subtle", text: "下個月為了贏得爸媽誇獎，硬刷卡買了一套超貴的保養品送回家。", lights: { zhen: 0, shan: 1, shi: 0, yi: 0 }, energy: -12, safety: 1, ledger: 3, os: "「（用討好換取認同，只會越買越累、越算越不平衡）」", note: "陷入『用善意換認同』的討好模式，背離了四攝法的自在。" },
      { id: "F47B6", role: "subtle", text: "回家後整晚翻來覆去回想十年前爸媽偏心的三件舊事，越想越難過。", lights: { zhen: 1, shan: 0, shi: 0, yi: 0 }, energy: -13, safety: 0, ledger: 2, os: "「（把十年前的舊帳全搬到凌晨一點半重播，最傷自己的心）」", note: "念念相續地重播舊帳，是深夜最耗電的內耗程式。" }
    ]
  },
  {
    id: 48, pool: "presence", category: "無畏破冰", label: "長輩科技",
    title: "《教爸媽用手機新功能教三次還忘記》",
    sender: "拿著手機一臉不好意思的爸媽",
    text: "你已經教了兩次怎麼用手機傳照片跟掃行動支付，爸媽隔兩天又一臉不好意思拿著手機過來小聲問：「那個…掃條碼要按哪一個，我又忘記了…」",
    cardsA: [
      { id: "F48A1", role: "best", text: "放柔表情笑說：「沒關係啦，那個按鈕藏得本來就超小！來，我再陪你點一次，這次我們順便把常用功能移到第一頁！」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「呼…還好你沒嫌我煩！移到第一頁我就不會一直找不到了！」", note: "和顏悅色施＋無畏施：讓長輩問問題不用怕被翻白眼，同時簡化介面。" },
      { id: "F48A2", role: "funny", text: "「這個 App 每次更新就把按鈕搬家一次，根本在跟全台灣爸媽玩捉迷藏，我們一起把它抓出來！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈哈真的每次更新都長得不一樣，不是我記性差啦！」", note: "把鍋甩給 App 更新讓長輩瞬間沒壓力，氣氛輕鬆。" },
      { id: "F48A3", role: "funny", text: "「免緊張，今天這堂『一對一尊榮手機家教課』永久免費、無限次重修喔！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈謝謝老師讓我免費重修！」", note: "可愛幽默的鼓勵，讓長輩笑出來。" },
      { id: "F48A4", role: "subtle", text: "稍微嘆口氣說：「我前兩天不是才剛教過嗎？這顆綠色的按下去就是了，你要記一下啦！」", lights: { zhen: 2, shan: 0, shi: 0, yi: 0 }, energy: -6, safety: -11, ledger: 0, os: "「對不起啦我老了記性不好，以後不煩你了自己用現金就好…」", note: "那一聲嘆氣與『不是才教過』，會瞬間讓長輩不敢再向你求助。" },
      { id: "F48A5", role: "subtle", text: "直接把手機搶過來三秒鐘點完遞回去：「好了幫你按好了，不用學啦！」", lights: { zhen: 2, shan: 1, shi: 0, yi: 0 }, energy: -2, safety: -6, ledger: 0, os: "「可是我自己去超商結帳的時候你又不在旁邊啊…」", note: "嫌麻煩直接代按，省了十秒卻沒真的幫長輩學會，也傷了他的自尊。" },
      { id: "F48A6", role: "subtle", text: "「你不要一直靠我講，拿紙筆把五個步驟一個字一個字抄下來背啦！」", lights: { zhen: 2, shan: 1, shi: 0, yi: 1 }, energy: -5, safety: -7, ledger: 0, os: "「問個掃條碼好像回到小學被罰抄課文一樣…」", note: "語氣太像嚴厲老師，讓長輩學手機變得壓力山大。" }
    ],
    cardsB: [
      { id: "F48B1", role: "best", text: "順手幫他們把步驟截圖圈紅框存進手機相簿最上面：「以後忘記點開這兩張圖對照就秒懂，隨時要問我也都行！」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「存成紅框截圖太聰明了！以後我自己看圖就會按，不用一直麻煩你！」", note: "一次用心做好防呆圖解（法施），長輩超有成就感、你以後也超省電！" },
      { id: "F48B2", role: "funny", text: "「來，你現在用這個行動支付練習買一顆我的微笑，測試看看有沒有刷成功！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈刷成功了！」", note: "可愛輕鬆的練習方式，氣氛很溫馨。" },
      { id: "F48B3", role: "funny", text: "「其實我小時候學綁鞋帶你應該也教了我十次以上，現在換我還債剛好打平！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈你小時候綁鞋帶確實學超久的！」", note: "幽默又溫馨的反轉，長輩聽了心暖暖的。" },
      { id: "F48B4", role: "subtle", text: "「來我盯著你從頭到尾再操作兩遍，確認你真的記住了！」", lights: { zhen: 2, shan: 2, shi: 1, yi: 1 }, energy: -2, safety: 2, ledger: 0, os: "「好喔我按按看…（被盯著考試稍微有點緊張）」", note: "負責任的教法，語氣放輕鬆一點會更自在。" },
      { id: "F48B5", role: "subtle", text: "「算了行動支付太複雜了，你以後出門還是乖乖帶現金比較安全，免得按錯轉錯帳！」", lights: { zhen: 1, shan: 2, shi: 0, yi: 0 }, energy: -3, safety: -6, ledger: 0, os: "「看別人嗶一下很方便我也想學學看嘛，講得我好像一定會按錯一樣…」", note: "用擔心出錯剝奪長輩學習新事物的樂趣，容易打擊自信。" },
      { id: "F48B6", role: "subtle", text: "教完覺得心裡有點煩躁，一整晚滑手機都不太想再抬頭搭理他們。", lights: { zhen: 1, shan: 0, shi: 0, yi: 0 }, energy: -8, safety: -7, ledger: 0, os: "「（其實爸媽感覺得出來你不耐煩，心裡偷偷難過了好一陣子）」", note: "忍住沒罵人卻擺出冷淡態度，長輩一樣會受傷。" }
    ]
  },
  {
    id: 49, pool: "presence", category: "慶悅看見", label: "家庭節日",
    title: "《想對平常默默煮三餐的家人表達感謝》",
    sender: "剛端完最後一道熱湯坐下來的家人",
    text: "平常家裡幾乎都是媽媽／伴侶在張羅三餐，今天你突然意識到自己吃了這麼多年，好像很少認真對他好好說過一次謝謝。",
    cardsA: [
      { id: "F49A1", role: "best", text: "夾了一口菜認真說：「這道薑絲炒青菜脆度剛剛好，而且你每天下班還要想菜單、顧大家營養，真的超辛苦也很謝謝你！」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「哇突然講得這麼認真我都害羞了！聽到青菜脆度剛好超開心！」", note: "慶悅語：講出『青菜脆度＋每天想菜單』的具體細節，平凡晚餐瞬間閃閃發亮。" },
      { id: "F49A2", role: "funny", text: "「我宣布今天這桌菜正式獲得『家裡蹲美食指南』三顆星，主廚麻煩出來接受全桌鼓掌！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈哈好啦快趁熱吃，涼掉就掉星了！」", note: "歡樂幽默的讚美，氣氛很棒，搭配一句真誠道謝會更動人。" },
      { id: "F49A3", role: "funny", text: "「每天不用煩惱晚餐吃什麼，我大概因此多活了三年，感謝家裡的偉大餐飲總監！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈總監今天也想放假一天喔！」", note: "俏皮輕鬆，逗人開心。" },
      { id: "F49A4", role: "subtle", text: "「今天菜很好吃，謝謝你每天煮飯辛苦了！」", lights: { zhen: 2, shan: 2, shi: 1, yi: 1 }, energy: -1, safety: 4, ledger: 0, os: "「不會啦多吃一點！」", note: "簡短溫暖，若多點出具體哪道菜好吃會更有被看見的感覺。" },
      { id: "F49A5", role: "subtle", text: "「這道湯很好喝耶！如果下次鹽巴再少放一點點就完美無缺了！」", lights: { zhen: 2, shan: 1, shi: 0, yi: 0 }, energy: -3, safety: -7, ledger: 0, os: "「剛要開心就被嫌太鹹，好吧下次你自己煮…」", note: "想稱讚卻習慣性在結尾加一句『如果…就更好』，瞬間毀掉前面善意。" },
      { id: "F49A6", role: "subtle", text: "心裡覺得很感動，但怕突然講謝謝顯得太肉麻，決定默默多盛一碗飯用行動代表就好。", lights: { zhen: 1, shan: 1, shi: 0, yi: 0 }, energy: 0, safety: -2, ledger: 0, os: "「（吃光光固然開心，但偶爾親口聽見一句肯定會更有力量！）」", note: "別把愛語只藏在心裡，一句平實的看見就能讓家人開心整週。" }
    ],
    cardsB: [
      { id: "F49B1", role: "best", text: "「今天吃完碗盤跟擦桌子交給我收，你吃飽直接去客廳泡茶看劇休息！」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「不用洗碗簡直是世界上最動聽的情話！謝謝！」", note: "口頭慶悅語配上實際身施（接手洗碗），零廢話卻最有愛。" },
      { id: "F49B2", role: "funny", text: "「今天由我擔任洗碗槽守護神，保證連一顆飯粒都逃不出我的海綿掌心！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈那洗碗槽就交給守護神了！」", note: "幽默可愛又帶行動，氣氛輕鬆。" },
      { id: "F49B3", role: "funny", text: "「這週末我們放廚房公休一天，全家一起去外面吃頓不用洗碗的大餐！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「太棒了！公休一天我舉雙手贊成！」", note: "歡樂的週末約定，輕鬆討喜。" },
      { id: "F49B4", role: "subtle", text: "「這禮拜如果哪天你下班太累不想煮，隨時跟我說我們直接叫外送！」", lights: { zhen: 2, shan: 2, shi: 1, yi: 1 }, energy: -1, safety: 4, ledger: 0, os: "「好喔謝謝你！」", note: "溫和體貼，直接承接今晚洗碗會更有即刻幸福感。" },
      { id: "F49B5", role: "subtle", text: "「以後每天洗碗、買菜、擦流理台全部都我來，你只要負責坐著等吃就好！」", lights: { zhen: 0, shan: 2, shi: 0, yi: 0 }, energy: -13, safety: 2, ledger: 2, os: "「不用誇下海口每天全包啦，互相分擔走得久比較重要！」", note: "一時感動過度承諾，做不到反而容易產生落差與壓力。" },
      { id: "F49B6", role: "subtle", text: "洗完碗後故意走去客廳說：「看！我把流理台擦得比平常還亮吧，是不是很棒？」", lights: { zhen: 1, shan: 1, shi: 0, yi: 0 }, energy: -4, safety: -3, ledger: 2, os: "「哈哈好棒喔…（怎麼幫洗一次碗就要討這麼大一頓誇獎）」", note: "把感謝對方的付出變成展示自己的功德，記得三輪體空不留帳本。" }
    ]
  },
  {
    id: 50, pool: "presence", category: "三輪放手", label: "家庭默契",
    title: "《全家難得在家卻各自在客廳做自己的事》",
    sender: "週末下午各自放空的家人們",
    text: "週末下午難得全家都在客廳，爸爸看報紙、媽媽滑平板、伴侶看書、你喝咖啡，已經二十分鐘沒有人講話，陽光灑在地板上很安靜。",
    cardsA: [
      { id: "F50A1", role: "best", text: "心裡微微一笑，享受這份「各自安靜、彼此陪伴」的留白，不刻意打破這份舒服的寧靜。", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「（全家在同一個空間各自自在呼吸，這就是家裡最高級的無畏施！）」", note: "最高段的家庭節能：不用每分鐘都有話題，能自在共享沉默才是最深的親密。" },
      { id: "F50A2", role: "funny", text: "在心裡默默給這個畫面取名《現代家庭靜音圖書館特展》，並滿意地繼續啜一口咖啡。", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 1, safety: 3, ledger: 0, os: "「（還滿有藝術感的內心旁白哈哈！）」", note: "可愛幽默的獨白，完全不打擾大家。" },
      { id: "F50A3", role: "funny", text: "輕聲自言自語：「客廳目前分貝數比森林還低，連冷氣都顯得有點吵耶！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「哈哈對啊，週末安靜一下真舒服！」", note: "輕鬆俏皮，無傷大雅。" },
      { id: "F50A4", role: "subtle", text: "有點緊張覺得大家都不講話感情是不是變淡了，趕緊大聲提議：「欸我們要不要一起玩桌遊或聊天？」", lights: { zhen: 1, shan: 2, shi: 0, yi: 0 }, energy: -8, safety: -4, ledger: 0, os: "「（大家剛找到最舒服的放空姿勢，突然被抓起來玩團康有點累）」", note: "把舒服的安靜誤判為疏離，反而打斷了全家難得的充電時光。" },
      { id: "F50A5", role: "subtle", text: "忍不住唸了一句：「難得週末大家都在家，怎麼每個人都在各看各的都不聊天？」", lights: { zhen: 2, shan: 1, shi: 0, yi: 0 }, energy: -6, safety: -8, ledger: 0, os: "「上班上課累一週了，在家安靜放空一下也要被唸喔…」", note: "用責備打破寧靜，瞬間讓原本最放鬆的客廳變得充滿壓力。" },
      { id: "F50A6", role: "subtle", text: "覺得沒人理自己很無聊，悶悶地站起來走回房間把門關上。", lights: { zhen: 1, shan: 0, shi: 0, yi: 0 }, energy: -7, safety: -5, ledger: 0, os: "「他怎麼突然關門回房間，剛剛有發生什麼事嗎…」", note: "把全家各自的休息解讀成『沒人理我』，自己關掉了原本溫暖的同行。" }
    ],
    cardsB: [
      { id: "F50B1", role: "best", text: "去廚房切一盤水果放客廳茶几中央，微笑說一句「水果切好囉，想吃自己拿！」，再坐回沙發享受午後陽光。", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「謝謝！這種不吵不鬧又被默默照顧的感覺，真的是最幸福的家！」", note: "一盤水果的微布施＋不強迫互動的留白，完美詮釋四攝法的溫柔與自在。" },
      { id: "F50B2", role: "funny", text: "把切好的水果放在茶几正中央，像放補給箱一樣輕聲說：「本客廳下午茶空投已送達，自由領取！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈收到空投補給，謝啦！」", note: "可愛輕鬆的居家小幽默，氣氛溫馨。" },
      { id: "F50B3", role: "funny", text: "順手拍一張陽光灑在客廳地板的照片，心想「這張的安靜度完全可以拿去當手機解壓桌布」。", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 1, safety: 2, ledger: 0, os: "「（好好珍惜這份平靜的午後！）」", note: "無害的小確幸記錄。" },
      { id: "F50B4", role: "subtle", text: "安靜喝完自己的咖啡後，輕聲問大家「晚餐想在家吃還是叫外送？」，順其自然。", lights: { zhen: 2, shan: 2, shi: 1, yi: 1 }, energy: -1, safety: 4, ledger: 0, os: "「叫外送吧，今天大家都偷懶一下！」", note: "自然柔和，省電無壓。" },
      { id: "F50B5", role: "subtle", text: "切完水果還一一拿叉子叉好遞到每個人嘴邊，心裡暗想「我對家人真好」。", lights: { zhen: 1, shan: 2, shi: 0, yi: 0 }, energy: -6, safety: 0, ledger: 2, os: "「我自己拿就好啦，正在看書突然被餵食有點嚇到…」", note: "過度服務反而打斷別人的安靜節奏，放桌上自由拿最自在。" },
      { id: "F50B6", role: "subtle", text: "一邊喝咖啡一邊在心裡焦慮「下禮拜一上班還有一堆事沒做」，完全沒享受到當下。", lights: { zhen: 1, shan: 1, shi: 0, yi: 0 }, energy: -11, safety: 0, ledger: 0, os: "「（人明明在溫暖的客廳，心卻提前跑去週一辦公室加班了）」", note: "記得回到當下的呼吸與陽光，讓心真正休息。" }
    ]
  }
);

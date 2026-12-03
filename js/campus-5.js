/* =========================================
   大學生版題庫 Part 5：進階界線、破冰與放手（第 41–50 題）
   每步後台 6 張備選牌（1 best + 2 funny + 3 subtle）
   ========================================= */
window.AIYU_DATA = window.AIYU_DATA || { campus: [], work: [], family: [] };

window.AIYU_DATA.campus.push(
  {
    id: 41, pool: "boundary", category: "勝益界線", label: "室友衛生",
    title: "《室友外送垃圾堆在桌上三天招果蠅》",
    sender: "專心打報告的室友",
    text: "室友桌上的飲料杯跟外送便當盒已經放了三天，開始飄出味道還飛了兩隻果蠅過來，你不想忍到爆炸，決定開口提醒他。",
    cardsA: [
      { id: "41A1", role: "best", text: "「欸不好意思打斷一下，你桌上那幾個外送盒子好像開始有小果蠅在飛了，可以趁今天清一下嗎？」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「啊對不起我忙到完全沒注意到！現在馬上拿去丟！」", note: "只說客觀現象（有果蠅）與明確請求，不貼『你很髒』的標籤。" },
      { id: "41A2", role: "funny", text: "「你桌上那杯奶茶放了三天，我看旁邊那兩隻果蠅已經快要成立自治區獨立建國了喔！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈自治區也太噁，好啦我等等就丟！（結果忙一忙又忘了）」", note: "幽默提醒沒火藥味，但少了明確時間點對方可能笑完繼續放。" },
      { id: "41A3", role: "funny", text: "「請問你桌角那盒便當是在進行發酵科學實驗嗎？如果不是的話我有點怕它自己走路！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「哈哈好啦我知道我該丟垃圾了！」", note: "好笑的大學生吐槽，但還需要給出明確清理共識。" },
      { id: "41A4", role: "subtle", text: "「你這幾天報告是不是超忙？感覺你連垃圾都沒時間拿去丟了喔！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 1 }, energy: -2, safety: 3, ledger: 0, os: "「對啊真的忙死，謝謝你體諒！（完全沒聽出你在催他丟垃圾）」", note: "繞太大一圈暗示，結果對方只收到關心、垃圾依然留在桌上。" },
      { id: "41A5", role: "subtle", text: "「你每次外送吃完都不馬上丟，整個房間都臭死了，能不能顧一下宿舍衛生？」", lights: { zhen: 2, shan: 0, shi: 0, yi: 0 }, energy: -7, safety: -10, ledger: 0, os: "「忙到忘記而已幹嘛講『每次』跟『臭死了』，超難聽…」", note: "累積怒氣加上誇張指控，直接把小事變成宿舍冷戰。" },
      { id: "41A6", role: "subtle", text: "一句話不說默默幫他把桌上的垃圾全打包拿去丟，心裡越想越委屈。", lights: { zhen: 0, shan: 1, shi: 0, yi: 0 }, energy: -11, safety: 2, ledger: 2, os: "「（回來看到桌子變乾淨，以為你順手幫忙，下次繼續放三天）」", note: "沒溝通就替對方收爛攤子，只會讓自己默默長出怨氣帳本。" }
    ],
    cardsB: [
      { id: "41B1", role: "best", text: "「我等下晚上八點剛好也要下樓倒垃圾，你打包好可以放門口一起帶下去！」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「太感謝了！我現在立刻裝袋放門口！」", note: "給出明確時間點加上舉手之勞的順路協助，最容易促成行動。" },
      { id: "41B2", role: "funny", text: "「倒完垃圾後我們順便替那兩隻果蠅辦理退房手續，祝牠們旅途愉快！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈立刻幫牠們退房！」", note: "輕鬆搞笑的收尾，氣氛不尷尬。" },
      { id: "41B3", role: "funny", text: "「如果再放一天，我們可能要幫果蠅收宿舍水電平分費了喔！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「哈哈好啦馬上清！」", note: "無害冷幽默，輕鬆好玩。" },
      { id: "41B4", role: "subtle", text: "「以後外送盒子吃完當天先沖一下水，放著就比較不會長蟲喔！」", lights: { zhen: 2, shan: 2, shi: 1, yi: 1 }, energy: -2, safety: 2, ledger: 0, os: "「嗯嗯知道啦，下次會先沖水。」", note: "實用小常識，但在對方剛有點不好意思時順手指導略微像說教。" },
      { id: "41B5", role: "subtle", text: "「沒關係啦你忙報告的話，這週宿舍垃圾都先交給我統一倒就好！」", lights: { zhen: 0, shan: 2, shi: 0, yi: 0 }, energy: -11, safety: 3, ledger: 2, os: "「謝啦！（結果從此變成每週都是你在倒垃圾）」", note: "原本要設衛生界線，一時心軟反而變成全包雜務。" },
      { id: "41B6", role: "subtle", text: "轉頭把香氛噴霧對著房間狂噴五下，希望他聞到味道自己不好意思去清。", lights: { zhen: 0, shan: 1, shi: 0, yi: 0 }, energy: -6, safety: -6, ledger: 0, os: "「（聞到滿屋子香精混便當味，覺得你是不是在無聲生氣）」", note: "被動攻擊式暗示既不直白，還讓房間空氣更詭異。" }
    ]
  },
  {
    id: 42, pool: "boundary", category: "勝益界線", label: "社團推銷",
    title: "《不太熟的學長一直推銷營隊門票》",
    sender: "熱情賣票的系上學長",
    text: "「學弟／學妹！我們這週末辦的超大型講座還有最後三張早鳥票，才五百塊超值，一定要捧場支持一下學長喔！」（你對主題沒興趣且月底預算緊）",
    cardsA: [
      { id: "42A1", role: "best", text: "「謝謝學長分享，籌備活動辛苦了！不過我這週行程跟預算都比較緊，這次就先不參加囉。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「沒關係啦完全理解！謝謝你跟我說！」", note: "先肯定學長辦活動的辛苦，再誠實說預算與行程限制，禮貌又堅定。" },
      { id: "42A2", role: "funny", text: "「學長，我的錢包今天早上剛跟我提出分手，說它這週只剩兩百塊的零用錢額度！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈沒關係啦五百塊我可以先幫你墊，下個月發生活費再給！」", note: "哭窮搞笑氣氛輕鬆，但沒講『不參加』，反而讓對方順勢說要幫墊錢！" },
      { id: "42A3", role: "funny", text: "「如果這張票買了可以順便抵掉我這學期兩學分通識，我立刻刷卡！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「哈哈雖然不能抵學分，但真的收穫滿滿啦考慮一下嘛！」", note: "幽默打太極，沒把界線立穩對方就會繼續推銷。" },
      { id: "42A4", role: "subtle", text: "「喔喔聽起來不錯耶，學長你先把海報傳給我，我回去考慮一下再跟你說！」", lights: { zhen: 0, shan: 2, shi: 1, yi: 0 }, energy: -6, safety: 4, ledger: 1, os: "「好喔！那我明天晚上再敲你確認喔！」", note: "為了當下好脫身說『考慮一下』，結果換來連三天的追蹤訊息。" },
      { id: "42A5", role: "subtle", text: "「這種講座五百塊有點貴耶，而且這個主題上網看免費影片就有了吧？」", lights: { zhen: 2, shan: 0, shi: 0, yi: 0 }, energy: -5, safety: -10, ledger: 0, os: "「不想買就算了，幹嘛嫌我們辛苦籌備的活動沒價值…」", note: "拒絕時貶低對方的活動價值，非常傷感情。" },
      { id: "42A6", role: "subtle", text: "怕得罪系上學長不好意思，咬牙掏出五百塊買了票，當天根本沒去現場。", lights: { zhen: 0, shan: 1, shi: 0, yi: 0 }, energy: -14, safety: 4, ledger: 3, os: "「超感謝捧場！（下次辦活動第一個找你賣票）」", note: "花錢買面子換和平，既傷荷包又害自己以後不斷被推銷。" }
    ],
    cardsB: [
      { id: "42B1", role: "best", text: "「但我可以幫你轉發活動海報到我限動或幫你問問看身邊有興趣的朋友，祝活動大成功！」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「願意幫忙轉發就超感謝了！謝謝你！」", note: "不花一毛錢又幫到學長宣傳，雙贏的現代版零成本布施。" },
      { id: "42B2", role: "funny", text: "「我當天會在宿舍開冷氣遠端幫你們祈禱不要下雨、麥克風不要爆音！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈謝謝你的遠端祈福，麥克風不爆音超重要！」", note: "可愛幽默的祝福，氣氛好但沒實際幫到宣傳。" },
      { id: "42B3", role: "funny", text: "「學長加油，希望最後三張票在今晚八點前就被有緣人秒殺！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「哈哈借你吉言！」", note: "輕鬆祝福，省電無害。" },
      { id: "42B4", role: "subtle", text: "「下次如果辦免費的社課或分享會，我一定第一個報名支持！」", lights: { zhen: 2, shan: 2, shi: 1, yi: 1 }, energy: -1, safety: 4, ledger: 0, os: "「好喔，免費場再找你！（聽起來稍微有一點點挑免費的感覺）」", note: "語氣客氣，但強調『免費的才去』有時會顯得略微現實。" },
      { id: "42B5", role: "subtle", text: "「學長不然我贊助你一百塊買飲料慰勞工作人員，票就留給別人好不好？」", lights: { zhen: 1, shan: 2, shi: 0, yi: 0 }, energy: -9, safety: 1, ledger: 2, os: "「不用啦我們又不是在募款，不參加真的沒關係！」", note: "把單純拒絕變成破財賠罪，反而讓雙方都很尷尬。" },
      { id: "42B6", role: "subtle", text: "拒絕完後在校園遠遠看到那位學長就刻意繞路走，怕對到眼尷尬。", lights: { zhen: 1, shan: 1, shi: 0, yi: 0 }, energy: -8, safety: -3, ledger: 0, os: "「（學長隔天就把最後三張賣完了，根本沒放在心上）」", note: "外在事情早已過去，內心還在持續逃避消耗電量。" }
    ]
  },
  {
    id: 43, pool: "boundary", category: "勝益界線", label: "圖書館佔位",
    title: "《不太熟的朋友一直拜託幫忙早起佔圖書館》",
    sender: "習慣睡到中午的同學",
    text: "期末考週圖書館一位難求，某位朋友傳訊：「你明天不是早上八點就會去圖書館嗎？順便幫我佔一個旁邊有插座的位子，我中午十二點過去！」",
    cardsA: [
      { id: "43A1", role: "best", text: "「圖書館規定不能幫佔超過半小時而且館員會清桌子，從八點佔到十二點我真的沒辦法幫忙喔！」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「喔喔原來會清桌子！抱歉沒注意到規定，那我自己早點去！」", note: "客觀搬出圖書館規定與時間落差，理直氣和、完全不傷友誼。" },
      { id: "43A2", role: "funny", text: "「從八點佔到十二點總共四小時，如果我放一本書在那邊，館員大概會直接把我的書送去失物招領中心！」", lights: { zhen: 2, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈好啦被送去失物招領太慘了，那我十點過去可以嗎？」", note: "幽默好笑，但沒講明『不幫忙佔位』，對方可能繼續討價還價。" },
      { id: "43A3", role: "funny", text: "「明天八點如果我幫你佔插座王位，周圍十個想搶插座的同學眼神可能會直接把我雷射穿洞喔！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「哈哈哪有那麼誇張，拜託幫我撐一下嘛！」", note: "畫面感十足的冷幽默，笑完界線還是沒守穩。" },
      { id: "43A4", role: "subtle", text: "「我明天不一定八點起得來耶，看狀況如果剛好旁邊有空位我再跟你說喔！」", lights: { zhen: 0, shan: 2, shi: 1, yi: 1 }, energy: -5, safety: 4, ledger: 1, os: "「好喔那你起來馬上幫我佔，中午見！」", note: "太委婉留了模糊空間，結果對方直接當作你答應要幫忙看位子。" },
      { id: "43A5", role: "subtle", text: "「你也太晚去了吧，想坐有插座的位子本來就要自己早起排隊啊，這樣對其他人很不公平。」", lights: { zhen: 2, shan: 0, shi: 0, yi: 0 }, energy: -5, safety: -9, ledger: 0, os: "「問一下而已幹嘛直接道德說教，不佔就不佔嘛…」", note: "道理完全正確，但帶著道德制高點指責，容易一秒把朋友推開。" },
      { id: "43A6", role: "subtle", text: "不好意思拒絕，隔天早上提心吊膽幫他顧空位四小時，每次館員巡邏都超緊張。", lights: { zhen: 0, shan: 1, shi: 0, yi: 0 }, energy: -14, safety: 3, ledger: 3, os: "「（整整四小時根本沒靜下心讀書，還覺得自己像在做賊）」", note: "為了當好人違背規定又耗光專注力，是最划不來的討好。" }
    ],
    cardsB: [
      { id: "43B1", role: "best", text: "「不過你十二點出發前可以敲我一下，如果那時候剛好我附近有人離開，我立刻通知你來坐！」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「這樣很合理又不會違規，太謝謝你了！」", note: "守住不違規佔位的界線，同時給出零成本的即時情報協助。" },
      { id: "43B2", role: "funny", text: "「祝你明天中午踏進圖書館的那一秒，剛好有個剛考完的學長帥氣起身讓出插座神位！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈借你吉言，希望能遇到傳說中的神位！」", note: "可愛幽默的祝福，氣氛很輕鬆。" },
      { id: "43B3", role: "funny", text: "「記得先在家把行動電源充到 100%，這樣就算沒插座也能撐完一整天！」", lights: { zhen: 2, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「哈哈謝啦，現在馬上插行動電源！」", note: "實用又帶點冷幽默的提醒，無害省電。" },
      { id: "43B4", role: "subtle", text: "「三樓靠窗那排中午通常比較容易有空位，你可以直接去那邊找找看喔！」", lights: { zhen: 2, shan: 2, shi: 1, yi: 1 }, energy: -1, safety: 4, ledger: 0, os: "「好喔那我明天去三樓碰運氣！」", note: "簡單友善的建議，還算穩妥。" },
      { id: "43B5", role: "subtle", text: "「不然我們乾脆約十一點去學校外面咖啡廳一起讀，我幫你先訂位好了！」", lights: { zhen: 1, shan: 2, shi: 0, yi: 0 }, energy: -9, safety: 2, ledger: 2, os: "「欸你原本不是八點就要去圖書館讀嗎？不用為了我改行程啦…」", note: "為了安撫對方而犧牲自己原本的讀書計畫，本末倒置。" },
      { id: "43B6", role: "subtle", text: "怕他生氣，隔天自己乾脆也放棄去圖書館，改在宿舍讀書假裝自己也沒去。", lights: { zhen: 0, shan: 1, shi: 0, yi: 0 }, energy: -10, safety: 0, ledger: 1, os: "「（為了躲開一次拒絕，反而把自己的考前讀書節奏全打亂）」", note: "過度逃避衝突而自我設限，最消耗心力與時間。" }
    ]
  },
  {
    id: 44, pool: "boundary", category: "勝益界線", label: "合購分攤",
    title: "《同學想一起合購免運卻挑最晚取貨》",
    sender: "愛跟團網購的朋友",
    text: "你要網購生活用品，朋友說要湊免運一起買了八百塊的東西，貨到了你先刷卡代墊，提醒他拿貨卻已經拖了一週還放你床邊佔位子。",
    cardsA: [
      { id: "44A1", role: "best", text: "「哈囉！你那箱網購已經到一週了，放我床邊有點佔空間，這兩天方便約個時間來拿順便結一下 800 元嗎？」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「天啊抱歉拖這麼久！我明天中午下課馬上過去拿並轉帳！」", note: "清楚說出放一週佔空間的事實、約時間與金額，一次講明最省電。" },
      { id: "44A2", role: "funny", text: "「你那箱網購在我床邊住滿七天了，再不來接它回家，我就要幫它申請宿舍臨時戶籍囉！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈哈對不起啦！它住得還習慣嗎？我找時間去領！」", note: "幽默催領氣氛很鬆，但沒給明確期限對方可能又回『找時間』。" },
      { id: "44A3", role: "funny", text: "「這箱包裹已經成功進化成我房間的新床頭櫃，請問你還記得自己買了什麼嗎？」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「哈哈我還真的有點忘了我買什麼！過幾天去拿！」", note: "好笑歸好笑，沒順便提醒 800 元跟領取期限，問題還在拖。" },
      { id: "44A4", role: "subtle", text: "「哈囉～提醒你上次合購的包裹還在我這邊喔，你有空再來拿就好不急！」", lights: { zhen: 0, shan: 2, shi: 1, yi: 1 }, energy: -3, safety: 4, ledger: 1, os: "「太好了謝謝你幫我保管，那我下禮拜再去找你拿喔！」", note: "明明覺得佔空間又墊了錢卻硬說『不急』，結果又多放一週。" },
      { id: "44A5", role: "subtle", text: "「你買東西都叫我先刷卡還拖一週不來拿，我房間不是你的免費倉庫耶！」", lights: { zhen: 2, shan: 0, shi: 0, yi: 0 }, energy: -6, safety: -10, ledger: 0, os: "「抱歉啦最近忙忘記了，口氣有必要這麼嗆嗎…」", note: "忍太久一次說重話，容易為了八百塊把朋友搞僵。" },
      { id: "44A6", role: "subtle", text: "怕開口催很尷尬，想說算了反正再等幾天他總會想起來，每天看紙箱生悶氣。", lights: { zhen: 0, shan: 1, shi: 0, yi: 0 }, energy: -11, safety: 0, ledger: 2, os: "「（對方真的徹底忘光，完全不知道你每天踢到紙箱心裡在罵他）」", note: "不說清楚卻每天生悶氣，標準的隱形帳本內耗。" }
    ],
    cardsB: [
      { id: "44B1", role: "best", text: "「明天中午十二點到一點我在宿舍，或你也可以轉帳後我下課順手拿到系館交給你，看哪個方便！」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「下課在系館面交超方便！我現在先轉 800 給你！」", note: "給出兩個明確時段選項，直接把『改天』變成『明天』。" },
      { id: "44B2", role: "funny", text: "「領貨時順便附贈現場開箱反應給我看，當作這七天的倉儲管理費！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈沒問題，明天當你面開箱！」", note: "可愛輕鬆的互動，好玩無壓。" },
      { id: "44B3", role: "funny", text: "「如果你明天來領，我免費附贈一個幫你拆膠帶的尊榮服務喔！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「哈哈這服務滿貼心的喔！」", note: "搞笑小服務，緩和催促感。" },
      { id: "44B4", role: "subtle", text: "「以後我們湊免運可以先各自轉完帳再下單，比較不會忘記喔！」", lights: { zhen: 2, shan: 2, shi: 1, yi: 1 }, energy: -2, safety: 2, ledger: 0, os: "「好喔沒問題。（聽起來稍微有一點點防備感）」", note: "制度本身很好，等交完貨下次開團時再自然提出會更順耳。" },
      { id: "44B5", role: "subtle", text: "「不然你宿舍在哪棟？我晚上特地幫你扛過去送到樓下，免得你跑一趟！」", lights: { zhen: 0, shan: 2, shi: 0, yi: 0 }, energy: -11, safety: 3, ledger: 2, os: "「哇你人真好！（幫墊錢、幫保管又幫外送到府，你自己累到爆）」", note: "過度服務只會讓自己越來越像免費物流兼會計。" },
      { id: "44B6", role: "subtle", text: "交完貨心裡暗自決定：「這個人太拖拉了，以後網購就算多付六十塊運費也不找他湊！」", lights: { zhen: 1, shan: 0, shi: 0, yi: 0 }, energy: -6, safety: -2, ledger: 1, os: "「（其實下次先收錢、約好取貨時間就能輕鬆解決了）」", note: "把一次小拖延上升成徹底拒絕往來，其實不必那麼緊繃。" }
    ]
  },
  {
    id: 45, pool: "presence", category: "無畏破冰", label: "社團茶會",
    title: "《看到有人一個人站在點心桌旁發呆》",
    sender: "剛參加聯誼茶會的內向同學",
    text: "系學會辦的迎新茶會，大家都三五成群聊得很熱鬧，你注意到點心桌旁邊有位同學獨自拿著紙杯，眼神有點不知所措地盯著小餅乾。",
    cardsA: [
      { id: "45A1", role: "best", text: "自然走過去拿一杯紅茶，微笑順口說：「現場有點熱鬧，我在旁邊也躲來拿點心，這個檸檬塔滿好吃的！」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「呼…原來也有人跟我一樣在角落喘口氣，瞬間自在好多！」", note: "用『我也來躲一下』卸下對方的孤單羞恥感，零壓力破冰！" },
      { id: "45A2", role: "funny", text: "「請問你也是為了檢查這張點心桌的餅乾品質，才被派來這邊駐守的嗎？」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈對啦，我剛剛已經幫大家試吃三塊餅乾了！」", note: "俏皮幽默能逗笑對方，緩和尷尬氣氛。" },
      { id: "45A3", role: "funny", text: "「我覺得那邊聊天區的音量已經超過 85 分貝，點心桌這裡顯然是全場最宜居的安靜特區！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈哈真的！這裡清靜多了！」", note: "很有共鳴的冷幽默，讓兩個人一秒變角落戰友。" },
      { id: "45A4", role: "subtle", text: "熱情走過去拍他肩膀：「欸你怎麼一個人站在這裡？快跟我過去那邊跟大家一起玩團康啦！」", lights: { zhen: 2, shan: 2, shi: 0, yi: 0 }, energy: -7, safety: -9, ledger: 0, os: "「救命！我就是想在角落回血，拜託不要把我拉去中間玩團康…」", note: "好意怕他落單，卻強行破壞了他好不容易找到的充電角落。" },
      { id: "45A5", role: "subtle", text: "「哈囉你好！你大幾？哪一系？平常有參加什麼社團？你覺得今天茶會好玩嗎？」", lights: { zhen: 2, shan: 2, shi: 0, yi: 0 }, energy: -7, safety: -7, ledger: 0, os: "「一口氣四個問題，我嘴裡還含著餅乾來不及回答啊…」", note: "連環發問式的熱心破冰，對慢熱的人來說反而很耗電。" },
      { id: "45A6", role: "subtle", text: "怕過去搭話顯得刻意，站在三公尺外一直偷看他猶豫要不要過去。", lights: { zhen: 1, shan: 1, shi: 0, yi: 0 }, energy: -7, safety: -3, ledger: 0, os: "「那個人怎麼一直看我，我嘴角沾到餅乾屑了嗎…」", note: "在腦內預演太久沒行動，既消耗自己也讓對方疑惑。" }
    ],
    cardsB: [
      { id: "45B1", role: "best", text: "輕鬆聊個兩句後說：「我們就待在這裡慢慢吃點心看大家玩，想安靜滑手機也沒關係喔！」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「不用硬找話題又有人作伴，這茶會突然變超舒服！」", note: "允許彼此共享安靜角落，堪稱社恐界最高級的無畏施。" },
      { id: "45B2", role: "funny", text: "「來，我們一人負責評分一種點心，等等結束前選出今晚的『茶會點心霸主』！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈我先投巧克力餅乾一票！」", note: "可愛的小遊戲能破冰，但別忘了給彼此留白呼吸。" },
      { id: "45B3", role: "funny", text: "「如果等下主持人突然眼神掃過來找人上台，我們就同時假裝專心倒紅茶避開視線！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈哈超有默契的求生策略！」", note: "好笑的社恐戰友梗，輕鬆無壓。" },
      { id: "45B4", role: "subtle", text: "「你是自己來的嗎？要不等等我們一起坐旁邊那排聽學長姐分享！」", lights: { zhen: 2, shan: 2, shi: 1, yi: 1 }, energy: -2, safety: 4, ledger: 0, os: "「好喔謝謝！（稍微還需要適應一下）」", note: "親切的邀請，若先確認對方想不想移動會更貼心。" },
      { id: "45B5", role: "subtle", text: "覺得既然開啟對話就要負責到底，整場茶會死命找十個話題硬撐不讓空氣安靜。", lights: { zhen: 0, shan: 2, shi: 0, yi: 0 }, energy: -13, safety: 1, ledger: 2, os: "「（你講到口乾舌燥，其實兩個人安靜吃點心也很自在的）」", note: "把不冷場當成自己的責任，結果兩個內向人一起耗光電。" },
      { id: "45B6", role: "subtle", text: "聊完兩句就立刻說「喔我去拿杯水喔」然後跑回自己熟人圈再也沒回來。", lights: { zhen: 1, shan: 1, shi: 0, yi: 0 }, energy: -2, safety: -6, ledger: 0, os: "「他剛剛好像發現我很無聊所以趕快找藉口溜走了…」", note: "突然抽離沒好好收尾，容易讓敏感的對方產生被嫌棄的誤會。" }
    ]
  },
  {
    id: 46, pool: "presence", category: "慶悅看見", label: "實驗室搭檔",
    title: "《搭檔細心抓出數據計算的小錯誤》",
    sender: "平常很安靜的實驗課搭檔",
    text: "實驗課報告繳交前十分鐘，平常安靜的搭檔仔細核對了所有公式，突然小聲指出第三欄單位換算少乘了一個十，救了全組一半的分數。",
    cardsA: [
      { id: "46A1", role: "best", text: "「天啊還好你有從頭驗算單位！如果沒抓到這個乘十，我們整份數據都會偏掉，真的救了全組！」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「還好剛剛有鼓起勇氣講出來！被這樣感謝超開心的！」", note: "慶悅語：具體點出『驗算單位＋救了整份數據』，讓害羞搭檔更有信心發聲。" },
      { id: "46A2", role: "funny", text: "「你的眼睛是不是內建科學計算機雷射掃描功能？連少乘一個十都被你抓到！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈哪有雷射掃描啦，就剛好重算一遍！」", note: "幽默誇獎滿可愛的，但補上具體救了分數會更有份量。" },
      { id: "46A3", role: "funny", text: "「這個單位換算錯誤如果交出去，教授大概會以為我們發明了平行宇宙的新物理法則！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈哈平行宇宙也太誇張！」", note: "好笑的理工冷幽默，氣氛輕鬆。" },
      { id: "46A4", role: "subtle", text: "「喔對耶少乘了一個十，謝啦！我馬上改一改傳上去。」", lights: { zhen: 2, shan: 2, shi: 1, yi: 1 }, energy: -1, safety: 3, ledger: 0, os: "「嗯不會啦。（語氣好趕，好像只是順口說聲謝）」", note: "客氣但略顯倉促，多加一句肯定他的細心會讓搭檔暖很多。" },
      { id: "46A5", role: "subtle", text: "「哇你算數這麼細心，以後這學期所有實驗數據驗算就全部交給你把關囉！」", lights: { zhen: 1, shan: 2, shi: 0, yi: 0 }, energy: -3, safety: -6, ledger: 1, os: "「呃…我只是剛好檢查到，聽起來以後出錯都要算我頭上了…」", note: "把一次細心幫忙變成未來的固定義務，反而給對方壓力。" },
      { id: "46A6", role: "subtle", text: "「完了都是我剛剛太粗心算錯，我真的超雷差點害死大家，對不起…」", lights: { zhen: 2, shan: 1, shi: 0, yi: 0 }, energy: -8, safety: -4, ledger: 0, os: "「欸沒有啦別自責！害我現在反過來要一直安慰你…」", note: "把焦點從『感謝對方』轉回『狂罵自己』，又落入鏡頭對著我的內耗。" }
    ],
    cardsB: [
      { id: "46B1", role: "best", text: "「我馬上把第三欄跟圖表重跑更新上傳，改完再請你瞄一眼確認就收工！」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「分工超順手，這組合作起來好安心！」", note: "立刻承擔修正動作並尊重對方專業確認，省電又高效。" },
      { id: "46B2", role: "funny", text: "「改完交出去後我決定幫你的紅筆供起來拜三秒鐘，感謝它保住我們的 GPA！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈不用拜啦快點改完上傳！」", note: "搞笑輕鬆，氣氛滿歡樂的。" },
      { id: "46B3", role: "funny", text: "「剩八分鐘交件，現在正式啟動手速 200% 模式，請幫我倒數計時！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「哈哈別玩了快改啦要截止了！」", note: "可愛的緊張幽默，但快改完比較實際。" },
      { id: "46B4", role: "subtle", text: "「順便你也可以再幫我檢查一下第一頁跟第二頁有沒有別的錯字嗎？」", lights: { zhen: 2, shan: 1, shi: 1, yi: 1 }, energy: -2, safety: 1, ledger: 0, os: "「好喔我看看…（剛抓完錯馬上又多收到新任務）」", note: "雖然合理，但在交件前壓線加工作略顯急促。" },
      { id: "46B5", role: "subtle", text: "「為了感謝你救了分數，下課我一定要請你吃一頓大餐不然我良心不安！」", lights: { zhen: 1, shan: 2, shi: 0, yi: 0 }, energy: -9, safety: 1, ledger: 2, os: "「不用請大餐啦，同組本來就一起顧分數，這樣好拘束…」", note: "把正常的團隊互助硬變成沉重人情債，彼此都會不自在。" },
      { id: "46B6", role: "subtle", text: "交完報告後整天在想：「他剛剛抓到我算錯，會不會覺得我很不靠譜？」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: -10, safety: 0, ledger: 0, os: "「（其實我只覺得能一起把報告做對超有成就感，根本沒覺得你雷）」", note: "事後過度自我監控，把一場美好合作變成自我否定。" }
    ]
  },
  {
    id: 47, pool: "presence", category: "三輪放手", label: "借出文具",
    title: "《考前借同學立可帶對方考完忘了還》",
    sender: "考完試興奮衝出教室的同學",
    text: "考前隔壁同學沒帶立可帶跟你借，考完打鐘他跟朋友邊聊題目邊開心衝出教室，完全忘記把你那支立可帶還給你。",
    cardsA: [
      { id: "47A1", role: "best", text: "輕鬆傳一則簡短訊息：「哈囉考完辛苦啦！順便提醒一下那支立可帶還在你那邊，下週上課再還我就好喔！」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「天啊抱歉我一考完腦袋放空直接收進鉛筆盒了！下週一定帶還你！」", note: "預設對方只是忙忘了，語氣輕鬆自然，既拿回東西又零內耗。" },
      { id: "47A2", role: "funny", text: "「協尋啟事：我那支立可帶剛剛疑似跟著你一起私奔出教室了，請下週上課護送它回家！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈哈對不起啦我馬上把人質安全送回去！」", note: "超可愛的尋物幽默，但沒講清楚下週還就好，對方可能不好意思立刻跑回來。" },
      { id: "47A3", role: "funny", text: "「希望我那支立可帶剛剛有成功幫你塗掉所有錯誤選項，下週見面再請它歸隊喔！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈真的幫大忙了，下週一定讓它歸隊！」", note: "輕鬆俏皮的提醒，氣氛很棒。" },
      { id: "47A4", role: "subtle", text: "想說才幾十塊的小文具不好意思開口要，乾脆算了，但心裡覺得這人真粗心。", lights: { zhen: 0, shan: 1, shi: 0, yi: 0 }, energy: -8, safety: 0, ledger: 2, os: "「（對方根本沒發現自己收錯筆袋，無辜背上一個黑鍋）」", note: "不開口說清楚卻在心裡扣對方分數，最沒必要的小帳本。" },
      { id: "47A5", role: "subtle", text: "傳訊問：「你是不是忘記還我立可帶了？我明天別科考試還要用耶，現在可以拿回來嗎？」", lights: { zhen: 2, shan: 1, shi: 1, yi: 1 }, energy: -3, safety: -3, ledger: 0, os: "「啊對不起我現在已經搭上公車回家了，怎麼辦好緊張…」", note: "口氣稍急，容易讓剛考完試的同學瞬間很慌張。" },
      { id: "47A6", role: "subtle", text: "心裡嘀咕：「借東西還不主動還，以後考試誰跟我要文具我一律說沒有！」", lights: { zhen: 1, shan: 0, shi: 0, yi: 0 }, energy: -9, safety: -4, ledger: 2, os: "「（一次單純健忘就讓你關上善意的大門）」", note: "把小健忘放大成對人性失望，白白消耗自己心情。" }
    ],
    cardsB: [
      { id: "47B1", role: "best", text: "傳完就放下這件事，下週對方拿回來時笑著說聲「謝啦」，不反覆唸他健忘。", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「完全沒被唸好自在，謝謝你！」", note: "事情解決就乾淨翻頁，這就是日常版的『事過不留影』。" },
      { id: "47B2", role: "funny", text: "「不用專程跑一趟啦，記得幫它蓋好蓋子不要讓它感冒就好！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈蓋子已蓋緊，下週完好奉還！」", note: "幽默又貼心的收尾，輕鬆無壓。" },
      { id: "47B3", role: "funny", text: "「這週就先由你代為照顧它，免收寄宿費喔！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈感謝不收寄宿費！」", note: "可愛輕鬆的幽默收尾。" },
      { id: "47B4", role: "subtle", text: "「沒關係啦反正我鉛筆盒裡還有另一支備用的，你慢慢用真的沒差！」", lights: { zhen: 0, shan: 2, shi: 1, yi: 0 }, energy: -3, safety: 3, ledger: 1, os: "「喔那太好了謝啦！（結果最後真的忘記還你了）」", note: "太客氣說沒差，反而讓對方以為送他了，心裡又有點介意。" },
      { id: "47B5", role: "subtle", text: "下週還回來時開玩笑虧他：「你這健忘症以後出門會不會連自己都忘在教室啊？」", lights: { zhen: 2, shan: 1, shi: 0, yi: 0 }, energy: -3, safety: -6, ledger: 0, os: "「哈哈抱歉啦…（已經還了還被虧有點尷尬）」", note: "物歸原主就笑著收下，不必再補一句貼標籤的玩笑。" },
      { id: "47B6", role: "subtle", text: "傳完訊息後看他半小時沒回，開始擔心他會不會覺得我為了幾十塊斤斤計較。", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: -9, safety: 0, ledger: 0, os: "「（我只是考完去吃飯沒看手機而已啦！）」", note: "正常的提醒不用自己演小劇場，關掉自我監控最省電。" }
    ]
  },
  {
    id: 48, pool: "presence", category: "三輪放手", label: "邀約被拒",
    title: "《鼓起勇氣約朋友吃飯卻被婉拒》",
    sender: "平常還不錯的系上朋友",
    text: "你鼓起勇氣傳訊問朋友：「這週四晚上要不要一起去吃新開的拉麵？」對方回：「不好意思喔，我週四剛好已經跟室友約好了！」",
    cardsA: [
      { id: "48A1", role: "best", text: "看見心裡一閃而過的失落，穩住自己回：「沒關係呀！那祝你們週四吃得開心！」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「回得好大方好沒壓力！下週有空我主動約他去吃！」", note: "記住『拒絕一次邀約不等於拒絕你這個人』，溫和大方最自在。" },
      { id: "48A2", role: "funny", text: "「沒關係，看來這碗拉麵跟我們兩個的緣分還需要再熬一週的豚骨湯頭！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈再熬一週湯頭會更濃喔！下次再約！」", note: "可愛的拉麵幽默能緩和自己的小尷尬，氣氛很輕鬆。" },
      { id: "48A3", role: "funny", text: "「好喔！那我週四就自己先去當先遣部隊，幫你確認那家豆皮跟湯頭夠不夠濃！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈等你回報豆皮跟湯頭好不好喝！」", note: "幽默化解落單感，輕鬆自然。" },
      { id: "48A4", role: "subtle", text: "「喔喔好吧沒關係，那週五、週六或下週一你有哪一天有空嗎？」", lights: { zhen: 2, shan: 2, shi: 1, yi: 1 }, energy: -4, safety: 1, ledger: 0, os: "「呃…突然一口氣問三天，我現在還沒排好下週行程有點壓力…」", note: "急著立刻敲定下個日期，容易讓剛婉拒你的對方感到壓力。" },
      { id: "48A5", role: "subtle", text: "「抱歉是不是我約得太突然打擾到你了？沒關係不用覺得不好意思喔！」", lights: { zhen: 1, shan: 2, shi: 0, yi: 0 }, energy: -8, safety: -3, ledger: 0, os: "「沒有打擾啦，就是剛好有約而已，怎麼突然一直道歉…」", note: "把單純撞期腦補成自己做錯事，反而讓氣氛變沉重。" },
      { id: "48A6", role: "subtle", text: "只冷冷回一個「喔好」，心想「他是不是根本不想跟我吃飯，以後別主動約了」。", lights: { zhen: 1, shan: 0, shi: 0, yi: 0 }, energy: -10, safety: -8, ledger: 1, os: "「我真的只是剛好有約，怎麼回得這麼冷漠，是我惹他生氣了嗎…」", note: "玻璃心自動開啟冷漠防禦，反而讓原本的好朋友一頭霧水。" }
    ],
    cardsB: [
      { id: "48B1", role: "best", text: "「下週有空想吃拉麵的話再跟我說囉！」接著就開開心心安排自己週四的晚餐。", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「完全沒壓力，下週我一定要主動約他！」", note: "給出輕鬆的開放邀請後就放手，不把對方的行程拿來證明自己受不受歡迎。" },
      { id: "48B2", role: "funny", text: "「那我週四就跟我的筆電外加一碗外送乾麵度過浪漫的一人晚餐囉！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「哈哈聽起來也很爽耶，下次再一起去吃拉麵！」", note: "自嘲幽默，輕鬆收尾。" },
      { id: "48B3", role: "funny", text: "傳一張貓咪揮手微笑的貼圖：「下次見面再一起攻略拉麵！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「沒問題，下次見！」", note: "可愛簡潔，省電無壓。" },
      { id: "48B4", role: "subtle", text: "「好喔沒問題，那我先去忙報告囉！」（接著偷偷點進他週四限動看他跟誰吃飯）", lights: { zhen: 0, shan: 1, shi: 0, yi: 0 }, energy: -11, safety: 0, ledger: 1, os: "「（表面灑脫，心裡卻一直在查崗驗證對方有沒有說謊）」", note: "外在禮貌但內心還在『索回報』與懷疑，極度耗電。" },
      { id: "48B5", role: "subtle", text: "「沒事啦，如果週四你們聚餐提早結束想續攤喝飲料，我隨時都可以出來陪你喔！」", lights: { zhen: 1, shan: 2, shi: 0, yi: 0 }, energy: -8, safety: 1, ledger: 2, os: "「呃不用特地等我們結束啦，這樣我吃飯會很有壓力…」", note: "把自己放在隨傳隨到的候補位，既委屈自己也讓朋友不自在。" },
      { id: "48B6", role: "subtle", text: "整個晚上都在反覆檢討「我剛剛問的語氣是不是太生硬，所以他才找藉口推掉」。", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: -11, safety: 0, ledger: 0, os: "「（我真的只是週四早就跟室友約好慶生了啊！）」", note: "把一件單純的時間撞期升級成自我懷疑小劇場，白白沒電。" }
    ]
  },
  {
    id: 49, pool: "presence", category: "慶悅看見", label: "宿舍小暖舉",
    title: "《室友出門前順手幫你關掉忘了關的檯燈》",
    sender: "平常各自安靜生活的新室友",
    text: "你早八趕著出門忘了關桌上檯燈，下午回宿舍發現室友出門前悄悄幫你關好了，還在桌上留了張小便利貼提醒「窗戶快下雨幫你拉起來囉」。",
    cardsA: [
      { id: "49A1", role: "best", text: "傳訊謝謝他：「剛回宿舍看到你幫我關檯燈還拉上窗戶，不然我書桌一定全濕，真的超貼心！」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「哈哈順手而已啦！有幫到你沒淋濕太好了！」", note: "慶悅語：具體點出對方做的兩件小事，讓安靜的新室友倍感溫暖。" },
      { id: "49A2", role: "funny", text: "「感謝室友成功拯救了我的筆記本，免於在今天下午變成一張抽象水彩畫！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈抽象水彩畫也太有畫面，不會啦！」", note: "幽默感謝很討喜，氣氛輕鬆。" },
      { id: "49A3", role: "funny", text: "「你今天順手關燈關窗的表現，我決定封你為本寢室榮譽氣象兼節能部長！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈哈職稱好長喔，不客氣！」", note: "可愛幽默的封號，讓室友笑出來。" },
      { id: "49A4", role: "subtle", text: "「謝謝你喔室友，你人真好！」", lights: { zhen: 2, shan: 2, shi: 1, yi: 1 }, energy: -1, safety: 4, ledger: 0, os: "「不會啦～（簡短有禮，但點出窗戶沒濕會更暖）」", note: "禮貌省電，若多加一個具體細節共鳴度會更高。" },
      { id: "49A5", role: "subtle", text: "心裡覺得很感謝，但想說我們平常都不太聊天，特地傳訊好像太刻意就默默放過。", lights: { zhen: 1, shan: 1, shi: 0, yi: 0 }, energy: 0, safety: -3, ledger: 0, os: "「（不知道他有沒有看到紙條，算了反正沒淋濕就好）」", note: "把感謝憋在心裡，錯過了輕鬆建立好室友默契的絕佳機會。" },
      { id: "49A6", role: "subtle", text: "「謝謝你幫我關燈關窗！天啊我真的好粗心每次都忘記，一直給你添麻煩超不好意思！」", lights: { zhen: 2, shan: 2, shi: 1, yi: 0 }, energy: -6, safety: 1, ledger: 1, os: "「欸沒有添麻煩啦，就順手拉一下窗戶而已不用一直道歉…」", note: "用過度自責與道歉代替單純感謝，反而讓對方覺得有點壓力。" }
    ],
    cardsB: [
      { id: "49B1", role: "best", text: "隔天順路買水果或零食時多拿一份放他桌上：「昨天謝啦，剛好順手多買一包一起吃！」不記帳也不客套。", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「哇謝謝！跟你當室友真的好舒服零壓力！」", note: "輕盈自然的善意回流，既表達謝意又不會太隆重。" },
      { id: "49B2", role: "funny", text: "「為了報答救書桌之恩，這學期只要你忘記關電風扇我都免費提供一指神功幫忙關！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈好喔互相照應！」", note: "輕鬆俏皮，無害好玩。" },
      { id: "49B3", role: "funny", text: "「我等下在門後貼一張『出門記得關燈關窗』大字報，保證下次不會再考驗你的順手能力！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「哈哈其實順手而已不用貼大字報啦！」", note: "幽默自嘲，氣氛輕鬆。" },
      { id: "49B4", role: "subtle", text: "「真的太感謝了，晚上回來請你喝一杯最貴的手搖飲報答你！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: -7, safety: 2, ledger: 2, os: "「不用啦拉一下窗戶就要請最貴的手搖，太客氣反而有點距離感…」", note: "把舉手之勞變成隆重還人情，反而讓相處變拘束。" },
      { id: "49B5", role: "subtle", text: "「不過下次如果我桌面有開著筆電的話，記得不要幫我按到電源鍵喔！」", lights: { zhen: 2, shan: 1, shi: 0, yi: 0 }, energy: -3, safety: -6, ledger: 0, os: "「我只關了檯燈根本沒碰你筆電啊，聽起來好像在防著我…」", note: "剛收下善意就立刻加碼防範提醒，容易瞬間澆冷水。" },
      { id: "49B6", role: "subtle", text: "傳完訊息後一直想著「我欠新室友一個人情了，這週一定要趕快找機會幫他做一件事扯平」。", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: -8, safety: 0, ledger: 2, os: "「（把日常小溫暖當成債務要立刻還清，心裡會很累喔！）」", note: "連接受別人的善意都在記帳，記得鬆開『欠人情』的緊繃感。" }
    ]
  },
  {
    id: 50, pool: "presence", category: "無畏破冰", label: "期末最後一堂",
    title: "《學期結束想跟友善的組員道別》",
    sender: "合作很順的通識課組員們",
    text: "通識課最後一堂期末報告順利結束，這學期這組雖然平常不常聊天，但每個人都很準時交件、合作超順，大家正要收書包散場。",
    cardsA: [
      { id: "50A1", role: "best", text: "笑著跟大家說：「這學期跟大家一組真的超安心，每個人都超準時完全不用催，合作起來太舒服了！」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「我也覺得！這是我大學修過最輕鬆又靠譜的一組！」", note: "用具體事實（準時、不用催）送上真誠慶悅語，為這段善緣畫下最美句點。" },
      { id: "50A2", role: "funny", text: "「恭喜我們這組成功達成『全學期零吵架、零失蹤人口』的稀有通識課成就！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈這個成就真的超稀有，能遇到大家太幸運了！」", note: "幽默好笑的學期結語，大家聽了會笑，但再具體誇一下彼此會更暖。" },
      { id: "50A3", role: "funny", text: "「以後如果在校園走廊遠遠遇到，我們至少擁有可以自然揮手說嗨的合法資格了！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈不用再假裝看路邊的樹了！」", note: "超懂社恐梗的可愛道別，氣氛歡樂。" },
      { id: "50A4", role: "subtle", text: "「大家這學期辛苦囉，寒假／暑假快樂，掰掰！」", lights: { zhen: 2, shan: 2, shi: 1, yi: 1 }, energy: -1, safety: 4, ledger: 0, os: "「掰掰，假期快樂！（禮貌標準，就是稍微客套了一點）」", note: "安全省電的道別，多加一句稱讚合作很順會更有溫度。" },
      { id: "50A5", role: "subtle", text: "「我們要不要約一攤期末大聚餐吃吃到飽慶功，順便追蹤彼此 IG 聯絡感情！」", lights: { zhen: 1, shan: 2, shi: 0, yi: 0 }, energy: -8, safety: -3, ledger: 1, os: "「呃…大家其實都偏安靜派，突然約慶功吃到飽好像有點壓力…」", note: "過度想把好合作硬升級成高耗能聚餐，反而讓內向組員緊張。" },
      { id: "50A6", role: "subtle", text: "怕道別太尷尬，趁大家還在收東西時低頭直接快步走出教室。", lights: { zhen: 1, shan: 0, shi: 0, yi: 0 }, energy: -3, safety: -6, ledger: 0, os: "「欸他怎麼一聲不響就走了，我們這學期不是合作滿愉快的嗎…」", note: "連一句簡單的道謝都省掉，讓一段很好的合作少了溫暖收尾。" }
    ],
    cardsB: [
      { id: "50B1", role: "best", text: "「祝大家期末考都歐趴！以後修課有緣再同組囉，掰掰！」輕鬆離開不強求後續一定要常聯絡。", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「一定歐趴！以後有緣再同組，掰掰！」", note: "來時真誠合作，去時自在道別，把『無我的自由』實踐到最後一秒。" },
      { id: "50B2", role: "funny", text: "「祝福各位下學期搶課手速如神、每一堂都遇見跟我們一樣的天使組員！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈哈這句祝福太實用了，收下！」", note: "超接地氣的大學生幽默祝福。" },
      { id: "50B3", role: "funny", text: "「這個五人群組我決定先不退，留著當作『大學生涯美好回憶博物館』！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「哈哈好喔博物館保留！」", note: "可愛輕鬆的收尾。" },
      { id: "50B4", role: "subtle", text: "「大家回去記得順手確認一下系統有沒有顯示報告已繳交成功喔！」", lights: { zhen: 2, shan: 2, shi: 1, yi: 1 }, energy: -1, safety: 3, ledger: 0, os: "「好喔謝啦！（務實細心，但少了一點點道別的溫度）」", note: "盡責提醒，搭配一句祝福會更圓滿。" },
      { id: "50B5", role: "subtle", text: "堅持去買五杯飲料硬塞給每個組員：「一定要喝完才能走，感謝大家一學期！」", lights: { zhen: 0, shan: 2, shi: 0, yi: 0 }, energy: -10, safety: 1, ledger: 2, os: "「欸不用破費買飲料啦，大家都有認真做又不是只有你受惠…」", note: "用額外破財表達感謝，反而讓平等的合作關係變得拘束。" },
      { id: "50B6", role: "subtle", text: "離開後在心裡一直想：「我剛剛道別是不是笑得太僵？他們以後遇到我會不會假裝沒看到？」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: -10, safety: 0, ledger: 0, os: "「（大家走出教室都覺得這組超棒，完全沒人覺得你僵）」", note: "學期都圓滿結束了，記得關掉腦內的品管員讓心下班。" }
    ]
  }
);

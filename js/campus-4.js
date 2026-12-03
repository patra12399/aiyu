/* =========================================
   大學生版題庫 Part 4：進階校園情緒與界線（第 31–40 題）
   每步後台 6 張備選牌（1 best + 2 funny + 3 subtle）
   ========================================= */
window.AIYU_DATA = window.AIYU_DATA || { campus: [], work: [], family: [] };

window.AIYU_DATA.campus.push(
  {
    id: 31, pool: "empathy", category: "慰喻接住", label: "社團落選",
    title: "《競選社團幹部落選好失落》",
    sender: "剛開票完的同屆社員",
    text: "「我準備政見準備了一整個禮拜，結果投票還是差三票落選…覺得自己是不是其實沒那麼受歡迎。」",
    cardsA: [
      { id: "31A1", role: "best", text: "「準備了一整週卻只差三票，那種既可惜又悶的感覺真的超難受。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「對啊…就差三票而已，謝謝你懂我現在有多嘔。」", note: "接住只差一點點的遺憾，不急著分析票數或給雞湯。" },
      { id: "31A2", role: "funny", text: "「至少你省下了未來一年每週開幹部會到半夜的肝臟折舊費，從健康角度看其實是大贏家？」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「哈哈護肝是沒錯啦，但我現在還是很想當選啊！」", note: "幽默換角度看挺好笑，但笑完失落感還留在原地。" },
      { id: "31A3", role: "funny", text: "「要不要現在申請驗票，順便檢查票箱裡有沒有混進一張早餐店集點卡？」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「哈哈哪來的集點卡啦，別鬧了！」", note: "可愛的冷笑話能逗笑兩秒，對緩解自我懷疑幫助有限。" },
      { id: "31A4", role: "subtle", text: "「沒關係啦當幹部其實超累的，沒選上反而輕鬆，可以好好享受社團活動！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 1 }, energy: -2, safety: 2, ledger: 0, os: "「我知道當幹部很累，可是我就是很想為社團出點力才去選的啊…」", note: "看似幫對方看開，卻不小心否定了對方原本的熱情與投入。" },
      { id: "31A5", role: "subtle", text: "「會不會是剛才發表政見時聲音有點小？下次上台前多練幾次一定會更穩！」", lights: { zhen: 2, shan: 2, shi: 0, yi: 1 }, energy: -5, safety: -7, ledger: 0, os: "「剛開票完五分鐘就立刻檢討我聲音小，現在好想先回家…」", note: "事後檢討雖出於善意，但選在剛落選的當下說太刺耳。" },
      { id: "31A6", role: "subtle", text: "「哪有不受歡迎！大家都超喜歡你的，一定是對方人脈比較廣拉票拉很兇！」", lights: { zhen: 1, shan: 2, shi: 0, yi: 0 }, energy: -4, safety: -3, ledger: 0, os: "「別這樣講當選的人啦，這樣聽起來像我輸不起…」", note: "靠貶低對手來安慰朋友，反而容易讓對方尷尬。" }
    ],
    cardsB: [
      { id: "31B1", role: "best", text: "「你剛才提的新生體驗方案其實超有想法。先去買杯飲料喘口氣，想聊或想放空我都陪你。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「你有記得我提的新生方案喔！走吧，先去買杯紅茶！」", note: "用具體細節肯定他的準備（慶悅），再把節奏交回給對方。" },
      { id: "31B2", role: "funny", text: "「走，我們去買一杯大杯珍奶，由我單方面任命你為『本屆榮譽在野黨主席』！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈哈什麼榮譽在野黨啦，好啦去買珍奶！」", note: "俏皮搞笑能緩和氣氛，但缺乏對他實力本身的肯定。" },
      { id: "31B3", role: "funny", text: "「沒事，我們現在就去操場跑兩圈，把那三票的怨念全部變成汗水流掉！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 1, ledger: 0, os: "「我現在連走路都沒力氣了還跑操場喔哈哈！」", note: "熱血搞笑提案，好笑但不符合對方此刻想喘口氣的需求。" },
      { id: "31B4", role: "subtle", text: "「之後新幹部籌備活動時你也可以主動去幫忙啊，大家一樣會看見你的付出！」", lights: { zhen: 2, shan: 2, shi: 1, yi: 1 }, energy: -3, safety: 2, ledger: 0, os: "「嗯…道理懂，但剛落選還不想馬上想之後怎麼幫忙…」", note: "想法很正向，只是太早跳到下一步行動規劃。" },
      { id: "31B5", role: "subtle", text: "「那今晚宵夜我全包請客幫你補血，你想吃什麼儘管點！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: -10, safety: 2, ledger: 2, os: "「不用破費請客啦，只是落選而已搞得我好不好意思…」", note: "習慣用花錢請客安撫朋友，悄悄替自己開了人情帳本。" },
      { id: "31B6", role: "subtle", text: "「沒關係啦，反正大學社團只是一時的，把時間拿去拚 GPA 更實在！」", lights: { zhen: 2, shan: 1, shi: 0, yi: 0 }, energy: -3, safety: -6, ledger: 0, os: "「可是我真的很喜歡這個社團才想選的啊…」", note: "拿理性功利觀點淡化對方當下的在乎，聽起來略顯冷漠。" }
    ]
  },
  {
    id: 32, pool: "empathy", category: "慰喻接住", label: "選課崩潰",
    title: "《搶課全滅一堂通識都沒中》",
    sender: "盯著選課系統哀嚎的室友",
    text: "「選課結果出來了，我填了八個志願竟然全部槓龜，只剩早八硬課可以撿，這學期還沒開學就想休學了…」",
    cardsA: [
      { id: "32A1", role: "best", text: "「填滿八個志願竟然全滅，看到結果那瞬間真的會超崩潰。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「對啊！連涼課備胎都沒中，我臉都綠了…」", note: "直接說出全滅的崩潰感，先讓情緒有出口。" },
      { id: "32A2", role: "funny", text: "「八個志願精準避開全部中籤，這個反向歐氣其實比中大樂透還難耶！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「哈哈我才不想要這種反向歐氣啦！」", note: "幽默吐槽手氣滿好笑的，但沒接住他對新學期課表的焦慮。" },
      { id: "32A3", role: "funny", text: "「選課系統是不是偷偷感應到你想多練習早起，才貼心幫你保留早八名額？」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「拜託系統不要幫我決定人生作息啦哈哈！」", note: "可愛的大學生冷幽默，笑完課表還是空的。" },
      { id: "32A4", role: "subtle", text: "「你當初排志願序是不是把太熱門的課全放前面了？策略排好一點就不會全滅啦。」", lights: { zhen: 2, shan: 2, shi: 0, yi: 0 }, energy: -5, safety: -8, ledger: 0, os: "「現在都開獎完了，講策略也改不回來了啊…」", note: "事後諸葛的選課分析，在剛槓龜時聽起來像在補刀。" },
      { id: "32A5", role: "subtle", text: "「別擔心啦加退選還會有人退掉，到時候再去刷系統一定選得到課！」", lights: { zhen: 2, shan: 2, shi: 1, yi: 1 }, energy: -2, safety: 3, ledger: 0, os: "「希望真的撿得到啦，只是現在看到空白課表還是很慌…」", note: "語氣樂觀沒錯，但略快跳過了他此刻的崩潰心情。" },
      { id: "32A6", role: "subtle", text: "「我上次也是全滅，後來還跑去低聲下氣求教授簽加簽單排隊排兩小時才撿到！」", lights: { zhen: 2, shan: 1, shi: 0, yi: 0 }, energy: -5, safety: -5, ledger: 0, os: "「聽你講完排隊兩小時我更絕望了…」", note: "搶著分享自己更慘的經歷，反而加重了對方的恐慌。" }
    ],
    cardsB: [
      { id: "32B1", role: "best", text: "「先關掉選課網頁喘一下，等你緩過來想看加退選空缺或找教授加簽，我再陪你一起翻清單。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「好，我先去買杯冰的降降火，晚點我們一起看！」", note: "先幫對方從焦慮畫面抽離，再提供無壓力的後續陪伴。" },
      { id: "32B2", role: "funny", text: "「走，我們現在先去吃頓好料，順便幫加退選那天的網速先點一盞光明燈！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈網速光明燈聽起來滿需要的！」", note: "幽默搞笑能緩和緊張，但對實際加退選沒具體幫忙。" },
      { id: "32B3", role: "funny", text: "「不然這學期我們改修『自我探索與宿舍睡眠學』，保證零點名又滿分？」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「哈哈可惜教務處不承認這個學分啦！」", note: "純屬好笑的幹話，笑完還是要面對加退選。" },
      { id: "32B4", role: "subtle", text: "「趁現在趕快開 Excel 把還有餘額的課列出來比對時間吧，晚了連餘額都會被搶光！」", lights: { zhen: 2, shan: 2, shi: 1, yi: 1 }, energy: -4, safety: 1, ledger: 0, os: "「好啦知道要趕快看，但讓我先深呼吸三分鐘行不行…」", note: "立意務實但節奏太急，給對方添了一層時間催促感。" },
      { id: "32B5", role: "subtle", text: "「沒關係啦反正才大二，這學期通識少修一堂，大三大四再補回來就好！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: -2, safety: 0, ledger: 0, os: "「可是我就是想趁早修完通識才不用大四還在搶啊…」", note: "替對方決定以後再補，沒聽見他想照規劃走的心情。" },
      { id: "32B6", role: "subtle", text: "「別怕！加退選那天我定鬧鐘幫你雙開電腦一起搶，搶不到我把我的名額讓給你！」", lights: { zhen: 0, shan: 2, shi: 0, yi: 0 }, energy: -13, safety: 2, ledger: 2, os: "「欸不用把你自己選到的課讓給我啦，這樣我壓力超大！」", note: "過度犧牲自己課表來安撫對方，既不實際又製造沉重人情。" }
    ]
  },
  {
    id: 33, pool: "empathy", category: "慰喻接住", label: "社團表演",
    title: "《成發彈錯一個和弦懊惱整晚》",
    sender: "剛結束成果發表的吉他社朋友",
    text: "「剛剛上台彈到副歌時我手一滑彈錯一個大雜音，雖然後面有接回來，但我覺得整首歌都被我毀了…」",
    cardsA: [
      { id: "33A1", role: "best", text: "「練了這麼久偏偏在副歌滑掉一下，剛下台心裡一定超在意那個小失誤。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「對！練了一百次都沒錯，偏偏上台滑掉，超嘔的…」", note: "理解表演者對細節的在意，不急著說『沒人聽出來』敷衍過去。" },
      { id: "33A2", role: "funny", text: "「在爵士樂的世界裡，那個不叫彈錯，叫做『即興加入前衛不和諧音程』喔！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈最好大家聽得懂前衛爵士啦，不過被你逗笑了！」", note: "超好笑的音樂梗，能緩和一點緊繃，但自責還在心頭。" },
      { id: "33A3", role: "funny", text: "「你放心，現場音響的回音那麼大，大家還以為是冷氣壓縮機剛好一起合音！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「哈哈哪有冷氣壓縮機在副歌進來的啦！」", note: "輕鬆冷笑話，好玩但沒真正肯定他整場的表現。" },
      { id: "33A4", role: "subtle", text: "「完全沒聽出來啦！你彈得超完美，台下大家根本都在滑手機拍照沒注意！」", lights: { zhen: 0, shan: 2, shi: 0, yi: 0 }, energy: -3, safety: -4, ledger: 0, os: "「說『沒人注意』聽起來好像大家根本沒在聽我們表演…」", note: "否認事實加上『大家沒在聽』，反而不小心二度傷害表演者。" },
      { id: "33A5", role: "subtle", text: "「其實副歌那段轉和弦本來就比較刁鑽，下次彩排前手先多熱身一下就不會滑掉了。」", lights: { zhen: 2, shan: 2, shi: 0, yi: 0 }, energy: -4, safety: -7, ledger: 0, os: "「剛走下台還在喘氣，先不要開吉他檢討會啦…」", note: "剛結束表演就進入技術指導，完全不對時機。" },
      { id: "33A6", role: "subtle", text: "「別想太多啦，我們又不是專業樂手，社團成發本來就重在參與開心就好！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: -2, safety: -3, ledger: 0, os: "「可是我真的很認真練了三個月，不想只當『重在參與』啊…」", note: "用降標準來安慰，卻忽略了對方對這場演出的高度投入。" }
    ],
    cardsB: [
      { id: "33B1", role: "best", text: "「但你後面一秒穩住把整段尾奏收得超漂亮，我坐台下真的覺得很有感染力！先去喝口水慶功吧！」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「真的嗎？尾奏我有穩住！聽你這樣講終於安心了！」", note: "用真實觀察到的亮點（尾奏穩住）取代空泛誇獎，把聚光燈從失誤移回整體。" },
      { id: "33B2", role: "funny", text: "「走，先去吃宵夜，規定今晚每吃一塊炸杏鮑菇就忘掉 0.5 秒的雜音！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈那我只要吃兩塊就忘光了耶！」", note: "可愛的宵夜梗，歡樂但沒給到具體正向回饋。" },
      { id: "33B3", role: "funny", text: "「等下看錄影檔的時候，遇到那一秒我負責在旁邊大聲咳嗽幫你物理消音！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「哈哈哈這樣整支影片只會記得你在狂咳吧！」", note: "義氣滿滿的搞笑點子，純屬娛樂。" },
      { id: "33B4", role: "subtle", text: "「等下慶功宴別再一直重看剛剛的錄影檔囉，越看只會越鑽牛角尖！」", lights: { zhen: 2, shan: 2, shi: 1, yi: 1 }, energy: -2, safety: 2, ledger: 0, os: "「知道啦，但手還是很癢想確認剛剛到底有多明顯…」", note: "善意提醒，但聽起來略帶叮嚀管束感。" },
      { id: "33B5", role: "subtle", text: "「你今天站那麼久手超痠吧？吉他跟音箱都交給我幫你一路扛回宿舍！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: -11, safety: 2, ledger: 2, os: "「不用啦我自己背吉他就好，音箱那麼重害你扛我會很不好意思…」", note: "用過度體力代勞表達安慰，既耗自己電量又造成對方負擔。" },
      { id: "33B6", role: "subtle", text: "「沒事啦，我剛剛看隔壁團主唱也破音兩次，你比他穩多了！」", lights: { zhen: 1, shan: 0, shi: 0, yi: 0 }, energy: -3, safety: -5, ledger: 0, os: "「不要拿別團的失誤來比啦，這樣聽起來怪怪的…」", note: "靠踩別人來抬高朋友，違背愛語裡的『善』。" }
    ]
  },
  {
    id: 34, pool: "empathy", category: "慰喻接住", label: "家教受挫",
    title: "《打工當家教被家長嫌進度慢》",
    sender: "剛下課回宿舍的朋友",
    text: "「剛剛上完家教，學生媽媽私下問我怎麼教了一個月段考分數還沒明顯進步，我備課備超久的，覺得好挫折…」",
    cardsA: [
      { id: "34A1", role: "best", text: "「花了那麼多心力備課卻被質疑進度，當下聽到一定超委屈又很有壓力。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「對啊！學生底子本來就落後很多，一個月哪可能變魔術…」", note: "直接看見備課心血與被質疑的委屈，讓對方感到被站在同一邊。" },
      { id: "34A2", role: "funny", text: "「這位媽媽是不是把家教老師誤認成『一鍵升級外掛程式』，以為下載完一個月就會自動滿級？」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈哈如果真的有外掛我時薪就要收三倍了！」", note: "幽默吐槽能小幅度消氣，但還沒承接他對教學能力的自我懷疑。" },
      { id: "34A3", role: "funny", text: "「下次你帶一顆水晶球去上課，跟家長說這需要時間醞釀才能看見成效？」", lights: { zhen: 0, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「哈哈這樣家長會直接把我換掉吧！」", note: "搞笑幹話，笑完挫折還在。" },
      { id: "34A4", role: "subtle", text: "「家長花錢本來就會比較急著看成績啦，你換個角度想她也是擔心小孩而已。」", lights: { zhen: 2, shan: 2, shi: 1, yi: 0 }, energy: -2, safety: -3, ledger: 0, os: "「我知道家長急啊，可是你現在替家長說話我心裡更悶…」", note: "在朋友剛受挫時先替家長講道理，容易讓對方覺得孤單。" },
      { id: "34A5", role: "subtle", text: "「你要不要把每週教了什麼做成進度表給家長簽名？這樣她就看得出你有在推進度了。」", lights: { zhen: 2, shan: 2, shi: 0, yi: 1 }, energy: -4, safety: -4, ledger: 0, os: "「嗯這方法不錯，只是我剛騎車回來好累，先不想再做表格…」", note: "務實的職場建議，但在剛進門正沮喪時丟出新作業太早了。" },
      { id: "34A6", role: "subtle", text: "「那這個案子家長這麼難搞，乾脆月底就辭掉換一個比較好相處的學生啊！」", lights: { zhen: 1, shan: 1, shi: 0, yi: 0 }, energy: -3, safety: -5, ledger: 0, os: "「可是離學校近時薪又不錯，哪有說換就換那麼簡單…」", note: "動不動就建議辭掉，忽略了對方現實上的經濟考量。" }
    ],
    cardsB: [
      { id: "34B1", role: "best", text: "「一個月先把基礎補起來本來就不容易馬上反映在分數上。先洗個澡放鬆，明天如果想一起順一下怎麼跟家長溝通再跟我說。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「對嘛，基礎真的有變穩！好，我先去洗澡，明天再跟你討論！」", note: "肯定真實教學進度＋給出休息空間＋開放明日協助，三步驟到位。" },
      { id: "34B2", role: "funny", text: "「走，我們去買一杯無糖綠茶，把家長的焦慮先冰鎮在肚子外面！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「哈哈冰鎮焦慮嗎？好吧陪你走一趟超商！」", note: "輕鬆搞笑，但少了對他教學付出的實質肯定。" },
      { id: "34B3", role: "funny", text: "「我宣布今晚對你免收一切進度審查，你想發呆多久就發呆多久！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈感謝長官特赦！」", note: "可愛幽默，輕鬆無害。" },
      { id: "34B4", role: "subtle", text: "「沒關係啦家教本來就會遇到各式各樣的家長，就當作提早體驗出社會吧！」", lights: { zhen: 2, shan: 2, shi: 1, yi: 0 }, energy: -2, safety: -1, ledger: 0, os: "「嗯…這句聽起來怎麼有點像大人講的客套安慰。」", note: "看似豁達，實際上稍微略過了當下的無力感。" },
      { id: "34B5", role: "subtle", text: "「你明天晚上把講義拿來，我幫你把下個月的考題跟筆記全部重新編一份！」", lights: { zhen: 0, shan: 2, shi: 0, yi: 0 }, energy: -13, safety: 2, ledger: 2, os: "「不用啦那是我自己的家教工作，害你幫我備課我會超愧疚…」", note: "過度攬事幫對方打工備課，耗電又留人情帳。" },
      { id: "34B6", role: "subtle", text: "「那你下次上課記得直接跟學生說，不回家寫作業分數真的拉不起來喔！」", lights: { zhen: 2, shan: 1, shi: 0, yi: 0 }, energy: -3, safety: -5, ledger: 0, os: "「我知道啊，但講得太重怕學生更排斥上課…」", note: "沒了解學生實際狀況就先開藥方，容易不對症。" }
    ]
  },
  {
    id: 35, pool: "empathy", category: "慰喻接住", label: "租屋煩惱",
    title: "《剛搬進去的租屋處隔音超差》",
    sender: "剛搬完家累癱的朋友",
    text: "「好不容易簽了一年約搬進來，結果剛躺下就聽見隔壁看影片跟走路的聲音清清楚楚，覺得自己花錢買罪受…」",
    cardsA: [
      { id: "35A1", role: "best", text: "「才剛搬完家滿心期待想好好睡一覺，結果發現隔音這麼差，真的會超崩潰。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「對啊！紙箱都還沒拆完就聽到隔壁笑聲，心直接涼一半…」", note: "同理期待落空與剛簽一年約的無奈，一秒接住心情。" },
      { id: "35A2", role: "funny", text: "「往好處想，以後你不用買串流帳號，貼著牆壁就能免費同步收聽隔壁在追什麼劇？」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「哈哈我才不想免費同步追劇啦，我想睡覺！」", note: "超寫實的租屋冷幽默，能逗笑一下，但煩惱依舊存在。" },
      { id: "35A3", role: "funny", text: "「看來這間房子的牆壁是走極簡輕薄路線，主打一個鄰里零距離互動！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「哈哈這距離也太零距離了吧！」", note: "幽默吐槽房東隔間，好玩但沒幫到當下情緒。" },
      { id: "35A4", role: "subtle", text: "「你簽約前看房的時候沒有敲敲看牆壁嗎？木板隔間的聲音真的很容易透過去。」", lights: { zhen: 2, shan: 1, shi: 0, yi: 0 }, energy: -5, safety: -9, ledger: 0, os: "「現在都簽完一年約付完押金了，講看房技巧只是讓我更後悔…」", note: "事後檢討看房疏失，直接踩中『不適時』與『無益』。" },
      { id: "35A5", role: "subtle", text: "「學生套房大部分隔音都這樣啦，住個兩禮拜習慣那個背景音就沒事了！」", lights: { zhen: 2, shan: 2, shi: 1, yi: 0 }, energy: -2, safety: -3, ledger: 0, os: "「可是我淺眠很難習慣啊…」", note: "輕描淡寫說『習慣就好』，忽略了對方對睡眠品質的在意。" },
      { id: "35A6", role: "subtle", text: "「那你可以趕快問房東能不能提前解約啊，頂多扣一個月押金總比忍一年好。」", lights: { zhen: 2, shan: 2, shi: 0, yi: 0 }, energy: -4, safety: -6, ledger: 0, os: "「我才剛搬完家累得半死，想到扣押金又重搬我就頭痛…」", note: "立刻給出高成本的切割解法，反而讓疲憊的朋友更焦慮。" }
    ],
    cardsB: [
      { id: "35B1", role: "best", text: "「今天搬家已經夠累了，先別去想一年的事。我有一副很好戴的隔音耳塞可以先借你撐這幾天，明天再慢慢看怎麼調整！」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「天啊先借耳塞太救急了！今晚終於有機會睡著！」", note: "先降溫焦慮加上舉手之勞的小小財施，省電又切中痛點。" },
      { id: "35B2", role: "funny", text: "「明天我們去買十張超厚海報把整面牆貼滿，假裝那是極簡風手工吸音棉！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈海報哪吸得了音啦，但房間變好看好像也不錯！」", note: "可愛搞笑的改造提案，對隔音本身沒什麼幫助。" },
      { id: "35B3", role: "funny", text: "「如果隔壁半夜看鬼片，你就在這面牆回放一首佛經大悲咒，達成雙向文化交流？」", lights: { zhen: 0, shan: 1, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「哈哈哈不要製造鄰里糾紛啦！」", note: "純屬好笑嘴砲，現實中千萬別照做。" },
      { id: "35B4", role: "subtle", text: "「之後可以在書桌和床中間擺一個大書櫃靠在共用牆那側，好像會好一點點。」", lights: { zhen: 2, shan: 2, shi: 1, yi: 1 }, energy: -2, safety: 3, ledger: 0, os: "「嗯，等我有力氣搬家具再來試試看…」", note: "小技巧本身沒錯，但剛搬完家的當晚實在沒力氣再動家具。" },
      { id: "35B5", role: "subtle", text: "「那我今晚直接過去幫你把剩下十箱行李全部拆完歸位，順便陪你聽聽看有多吵！」", lights: { zhen: 1, shan: 2, shi: 0, yi: 0 }, energy: -12, safety: 2, ledger: 2, os: "「不用啦都這麼晚了，害你跑一趟我更不好意思…」", note: "過度熱心奔波，既耗光自己體力又讓對方欠下人情。" },
      { id: "35B6", role: "subtle", text: "「趁現在立刻去敲隔壁門跟他說小聲一點，第一天不立規矩後面就會越來越吵！」", lights: { zhen: 1, shan: 1, shi: 0, yi: 0 }, energy: -5, safety: -7, ledger: 0, os: "「我社恐才剛搬來第一天就去敲門嗆鄰居，我不敢啦…」", note: "給出讓社恐壓力爆表的衝突解法，反而加重焦慮。" }
    ]
  },
  {
    id: 36, pool: "empathy", category: "慰喻接住", label: "體能低潮",
    title: "《練校隊很久卻沒被排進先發》",
    sender: "剛練完球悶悶不樂的朋友",
    text: "「這學期每週練球三次都全勤，結果剛剛公布大專盃名單我還是板凳，開始懷疑自己是不是真的沒天分…」",
    cardsA: [
      { id: "36A1", role: "best", text: "「每週全勤這麼拼命練，看到名單不是先發，那種失落感一定超重。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「對啊，明明體能跟動作都有進步，看到名單還是瞬間心冷…」", note: "精準接住努力與結果落差帶來的沉重感。" },
      { id: "36A2", role: "funny", text: "「在動漫劇情裡，最強的秘密武器通常都是下半場最後五分鐘才從板凳站起來的耶！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈灌籃高手看太多了啦，但我還是想當先發嘛！」", note: "熱血動漫梗滿可愛的，能逗笑一下，但還沒接住他的真實遺憾。" },
      { id: "36A3", role: "funny", text: "「至少你在板凳區的位置離冰桶跟毛巾最近，補水速度是全隊第一名！」", lights: { zhen: 1, shan: 1, shi: 0, yi: 0 }, energy: 0, safety: 0, ledger: 0, os: "「喂！這個玩笑有點痛喔，我又不是來當飲水機管理員的！」", note: "拿板凳區開玩笑稍微踩到痛點，笑果有限。" },
      { id: "36A4", role: "subtle", text: "「教練排陣一定有戰術考量啦，板凳也是球隊很重要的一份子，不要太在意先發！」", lights: { zhen: 2, shan: 2, shi: 1, yi: 1 }, energy: -2, safety: 2, ledger: 0, os: "「道理我都懂，只是練了這麼久誰不想上場打先發啊…」", note: "客觀大道理沒錯，卻略快把他的不甘心壓了下去。" },
      { id: "36A5", role: "subtle", text: "「你要不要直接去問教練覺得你哪裡還不夠好？知道弱點才好針對加強！」", lights: { zhen: 2, shan: 2, shi: 0, yi: 1 }, energy: -4, safety: -5, ledger: 0, os: "「剛公布名單心還悶著，我現在還沒勇氣去被教練點出缺點…」", note: "積極務實但太早進入改善檢討，沒先留情緒緩衝。" },
      { id: "36A6", role: "subtle", text: "「其實先發體力消耗超大容易受傷，你不用硬撐全場反而比較安全啦！」", lights: { zhen: 1, shan: 2, shi: 0, yi: 0 }, energy: -2, safety: -5, ledger: 0, os: "「練球就是為了上場打啊，講得好像上場很倒楣一樣…」", note: "強行找好處反而讓對方覺得你不懂他對這項運動的熱愛。" }
    ],
    cardsB: [
      { id: "36B1", role: "best", text: "「你這學期每次早起晨練我都有看到，那份毅力真的很強。今晚先不聊戰術，想一起去吃大碗番茄紅燒拉麵還是先回宿舍休息？」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「謝謝你有看見我這學期有多拼！走啦，去吃大碗番茄紅燒拉麵！」", note: "用真實觀察肯定他的投入，再把今晚的節奏交給他決定。" },
      { id: "36B2", role: "funny", text: "「大專盃那天我負責買一塊超亮的加油板去場邊，不管你什麼時候上場我都第一個尖叫！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈哈千萬不要做太浮誇的燈牌啦，我會害羞！」", note: "很暖的搞笑應援，輕鬆有趣。" },
      { id: "36B3", role: "funny", text: "「走，我們去飲料店點一杯『先發等級』的大杯手搖，先在熱量上拿下第一名！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「哈哈喝完明天教練就要叫我多跑十圈了！」", note: "無害冷笑話，緩和氣氛可以。" },
      { id: "36B4", role: "subtle", text: "「別灰心，大二還有很多場比賽，繼續全勤下去明年一定輪到你先發！」", lights: { zhen: 2, shan: 2, shi: 1, yi: 1 }, energy: -1, safety: 3, ledger: 0, os: "「嗯，希望明年真的有機會吧…」", note: "標準鼓勵，溫和但稍微泛泛。" },
      { id: "36B5", role: "subtle", text: "「不然這週末我陪你去球場加練兩小時投籃跟折返跑，把狀態拉到最頂！」", lights: { zhen: 1, shan: 2, shi: 0, yi: 0 }, energy: -11, safety: 1, ledger: 2, os: "「我每週已經練三次夠累了，週末其實想喘口氣…」", note: "熱心過度排加練，既耗自己體力又讓對方沒得休息。" },
      { id: "36B6", role: "subtle", text: "「既然這麼累又沒先發，要不要考慮乾脆退隊多留點時間念書或打工？」", lights: { zhen: 1, shan: 1, shi: 0, yi: 0 }, energy: -3, safety: -7, ledger: 0, os: "「一次沒先發就叫我退隊，我還是很喜歡打球好嗎…」", note: "輕易勸退別人熱愛的事，容易讓人覺得不被支持。" }
    ]
  },
  {
    id: 37, pool: "empathy", category: "慰喻接住", label: "家庭煩心",
    title: "《朋友剛跟家裡吵完電話》",
    sender: "在宿舍陽台講完電話眼眶紅紅的朋友",
    text: "朋友掛掉電話走進來，聲音悶悶地說：「剛跟我媽講電話又吵起來了，她永遠覺得我選這個科系以後沒前途…」",
    cardsA: [
      { id: "37A1", role: "best", text: "「明明是自己很在乎的選擇，卻一直被最親的家人否定，心裡一定超無力。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「對…我不是想跟她頂嘴，只是每次講完都覺得好累。」", note: "說出被最親近的人否定的無力感，不評判他媽媽也不急著給建議。" },
      { id: "37A2", role: "funny", text: "「長輩心中的『有前途科系排行榜』大概從 1985 年之後就再也沒有更新過版本了喔？」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈確實還停在很久以前，但每次吵完還是很難受…」", note: "幽默吐槽世代落差能換來一聲輕笑，但傷心感還在。" },
      { id: "37A3", role: "funny", text: "「要不要明天印一張『本系畢業生快樂指數第一名』的偽造獎狀寄回家？」", lights: { zhen: 0, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「哈哈寄回去我媽應該會直接衝來宿舍找我吧！」", note: "荒謬可愛的點子，能緩和兩秒氣氛，但沒實質安撫。" },
      { id: "37A4", role: "subtle", text: "「媽媽也是擔心你以後找工作辛苦啦，天下父母心都是為了你好，別跟她氣太久。」", lights: { zhen: 2, shan: 2, shi: 0, yi: 0 }, energy: -3, safety: -7, ledger: 0, os: "「我知道她是擔心我，但每次聽完這句就覺得好像都是我不孝…」", note: "在朋友剛哭完時替他爸媽說話，會讓對方瞬間覺得情緒沒出口。" },
      { id: "37A5", role: "subtle", text: "「你可以找幾個你們系學長姐找到好工作的案例傳給她看啊，用數據說服她比較快！」", lights: { zhen: 2, shan: 2, shi: 0, yi: 1 }, energy: -4, safety: -5, ledger: 0, os: "「我現在眼睛都還紅著，先不想做系所出路簡報給媽媽看…」", note: "理性解題太早進場，略過了剛吵完架最脆弱的時刻。" },
      { id: "37A6", role: "subtle", text: "「反正學費跟人生是你自己的，你就別管她怎麼講，照自己想走的走就好！」", lights: { zhen: 1, shan: 1, shi: 0, yi: 0 }, energy: -3, safety: -5, ledger: 0, os: "「可是那是我媽啊，我還是希望她能理解我，不是完全不管她…」", note: "過度簡化家庭情感，忽略了孩子其實還是渴望被家人認同。" }
    ],
    cardsB: [
      { id: "37B1", role: "best", text: "先遞衛生紙跟溫水，安靜陪坐一下：「剛吵完一定很耗神，你想多講講或先戴耳機放空都可以。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「謝謝你的溫水，先讓我安靜坐五分鐘就好。」", note: "無聲的溫水微布施＋留白不逼問，是最有安全感的陪伴。" },
      { id: "37B2", role: "funny", text: "「來，先把手機開飛航模式十分鐘，宣布你的耳朵今晚正式進入保護區！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈保護區聽起來不錯，我先開靜音一下。」", note: "輕鬆搞笑的隔離法，無害可愛。" },
      { id: "37B3", role: "funny", text: "「我先去開一包洋芋片，根據研究，咀嚼酥脆的聲音可以有效覆蓋電話裡的說教回音！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈哪來的研究啦，不過我想吃兩片！」", note: "可愛的吃貨偽科學，稍微分散注意力。" },
      { id: "37B4", role: "subtle", text: "「等過幾天大家氣消了，再傳個訊息跟媽媽好好溝通一下你的規劃吧！」", lights: { zhen: 2, shan: 2, shi: 1, yi: 1 }, energy: -2, safety: 2, ledger: 0, os: "「嗯，等冷靜點再說吧…」", note: "溫和合理，但仍偏向給後續作業，少了一點當下的陪伴感。" },
      { id: "37B5", role: "subtle", text: "「不然明天我陪你一起整理你這學期的作品集，週末我跟你一起回家幫你說服阿姨！」", lights: { zhen: 0, shan: 2, shi: 0, yi: 0 }, energy: -13, safety: 1, ledger: 2, os: "「欸不用專程跟我回家啦，外人在場我媽只會更尷尬…」", note: "過度介入別人家庭事務，既耗電又可能讓場面更難收拾。" },
      { id: "37B6", role: "subtle", text: "「以後跟家裡講電話如果發現氣氛不對，就假裝訊號不好直接掛掉最省事！」", lights: { zhen: 0, shan: 1, shi: 0, yi: 0 }, energy: -2, safety: -4, ledger: 0, os: "「這樣掛掉她只會打十通回來更生氣吧…」", note: "逃避式餿主意，沒顧到真實家庭關係的後續。" }
    ]
  },
  {
    id: 38, pool: "boundary", category: "勝益界線", label: "社團借物",
    title: "《朋友想借剛買的貴價拍立得去畢旅》",
    sender: "平常不錯但有點粗心的朋友",
    text: "「欸聽說你剛買了一台新的復古拍立得！我下週跟高中朋友去畢旅，可以借我帶去拍五天嗎？我一定會小心！」（你很寶貝這台新相機不太想外借）",
    cardsA: [
      { id: "38A1", role: "best", text: "「這台我才剛買很寶貝，而且我自己的習慣是不外借高單價的 3C 產品，所以真的沒辦法借你喔！」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「喔喔了解！新買的東西確實會怕摔到，沒關係我再去租一台！」", note: "用『個人原則』代替質疑對方粗心，既真實又不傷朋友自尊。" },
      { id: "38A2", role: "funny", text: "「我這台拍立得有認主功能，只要離開我超過二十四小時，它拍出來的照片就會自動變黑白喔！」", lights: { zhen: 0, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈最好有認主功能啦！那你到底借不借嘛？」", note: "幽默胡謅滿好笑，但沒講明確拒絕，對方可能以為你在開玩笑繼續盧。" },
      { id: "38A3", role: "funny", text: "「這台機器目前還在跟我度蜜月期，我們暫時沒辦法接受五天的遠距離戀愛！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈好吧不拆散你們蜜月期了！（不過稍微有點像在敷衍）」", note: "可愛搞笑的婉拒，氣氛輕鬆，但講清楚原則會更乾脆。" },
      { id: "38A4", role: "subtle", text: "「拍謝喔我下週剛好也要帶它回家拍家族聚餐，時間剛好撞到了耶！」", lights: { zhen: 0, shan: 2, shi: 1, yi: 1 }, energy: -4, safety: 4, ledger: 0, os: "「好可惜！那下個月我去台南玩的時候再跟你借喔！」", note: "用檔期撞到當藉口看似和平，卻埋下了下次他又來借的伏筆。" },
      { id: "38A5", role: "subtle", text: "「可是你平常東西比較容易摔到或弄丟，這台很貴我真的不太放心借你帶出國。」", lights: { zhen: 2, shan: 0, shi: 0, yi: 0 }, energy: -5, safety: -10, ledger: 0, os: "「不借就不借，幹嘛直接說我很粗心愛弄壞東西…」", note: "實話太刺耳，把原則問題變成針對對方人格的批評。" },
      { id: "38A6", role: "subtle", text: "怕被說小氣只好硬著頭皮借出去，結果那五天每天都在焦慮相機有沒有被摔壞。", lights: { zhen: 0, shan: 1, shi: 0, yi: 0 }, energy: -15, safety: 3, ledger: 3, os: "「超感謝！（結果還回來的時候鏡頭邊角真的刮了一道，兩個人超尷尬）」", note: "勉強外借心愛物品，不只焦慮五天，真弄壞反而連朋友都做不成。" }
    ],
    cardsB: [
      { id: "38B1", role: "best", text: "「不過學校附近有一家租相機的店一天才一兩百，我可以貼連結給你參考，祝你們畢旅玩得超開心！」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「有租借店連結太方便了！完全不會尷尬，謝謝！」", note: "守住物品界線同時提供實用替代方案，乾脆大方又有善意。" },
      { id: "38B2", role: "funny", text: "「我可以先借你我手機裡最復古的濾鏡 App 名字，拍完再自己拿去超商印出來？」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「哈哈濾鏡我自己也有啦！不過謝謝！」", note: "輕鬆搞笑收尾，但對想拿實體拍立得的人幫助有限。" },
      { id: "38B3", role: "funny", text: "「祝你們畢旅拍出一百張奇蹟美照，記得不要逆光拍成黑炭剪影喔！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈沒問題，我們一定找順光拍！」", note: "可愛祝福，輕鬆無壓力。" },
      { id: "38B4", role: "subtle", text: "「拍立得底片其實滿貴的，用手機拍完回家再挑最喜歡的去洗照片比較省錢啦！」", lights: { zhen: 2, shan: 2, shi: 1, yi: 1 }, energy: -2, safety: 2, ledger: 0, os: "「嗯…但我就是想要現場印出來的儀式感嘛。」", note: "看似幫他省錢，但略微帶點替對方做消費決定的說教感。" },
      { id: "38B5", role: "subtle", text: "覺得拒絕很過意不去，自掏腰包買了一盒底片送他：「相機沒借成，這盒底片送你玩！」", lights: { zhen: 0, shan: 2, shi: 0, yi: 0 }, energy: -9, safety: 1, ledger: 2, os: "「我連相機都還沒借到，送我底片我壓力反而更大耶…」", note: "拒絕外借不是虧欠，不必破財送禮來賠罪。" },
      { id: "38B6", role: "subtle", text: "拒絕完後一直擔心他是不是生氣了，接下來兩天刻意多傳好幾則迷因去討好他。",
        lights: { zhen: 1, shan: 2, shi: 0, yi: 0 }, energy: -9, safety: 0, ledger: 1, os: "「（其實我早就訂好租借店了，完全沒生氣啊！）」", note: "過度監控對方有沒有不開心，白白消耗自己的電量。" }
    ]
  },
  {
    id: 39, pool: "boundary", category: "勝益界線", label: "共乘搭便車",
    title: "《住反方向的同學老是想順路搭便車》",
    sender: "每次下課就湊過來的同學",
    text: "你騎機車上學，某位住反方向、繞過去要多花十五分鐘的同學已經連續三次笑說：「欸順便載我回租屋處嘛，搭公車好熱！」",
    cardsA: [
      { id: "39A1", role: "best", text: "「不好意思，我租屋處在完全反方向，繞過去來回要多半小時，之後可能沒辦法順路載你喔！」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「喔喔原來在反方向差這麼遠！抱歉之前一直麻煩你！」", note: "客觀說出方向與實際多花的半小時，不酸不氣，對方立刻就能理解。" },
      { id: "39A2", role: "funny", text: "「我的機車導航只要往反方向騎就會自動發出抗議警報，今天它說只想直線衝回宿舍！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈導航哪會抗議啦，就最後一次嘛拜託！」", note: "搞笑推託滿可愛，但沒講清楚多花半小時，對方可能繼續盧。" },
      { id: "39A3", role: "funny", text: "「我的安全帽最近剛進入隔離保養期，這禮拜後座只開放給書包跟便當坐喔！」", lights: { zhen: 0, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「哈哈好喔，那下禮拜保養完再載我喔！」", note: "幽默找藉口，雖然笑了一下，卻沒真正立下長期界線。" },
      { id: "39A4", role: "subtle", text: "「拍謝我今天下課剛好要去另一頭買東西，可能沒辦法載你回去耶。」", lights: { zhen: 0, shan: 2, shi: 1, yi: 1 }, energy: -4, safety: 4, ledger: 0, os: "「好喔沒關係，那後天下課我再搭你的車！」", note: "只擋掉今天沒講清楚反方向，下次下課又得再編一次藉口。" },
      { id: "39A5", role: "subtle", text: "「你每次都叫我繞路載你，油錢跟時間都很花錢耶，你自己搭公車明明也才兩站。」", lights: { zhen: 2, shan: 0, shi: 0, yi: 0 }, energy: -6, safety: -10, ledger: 0, os: "「不載就不載，幹嘛講得好像我故意佔你油錢便宜一樣…」", note: "忍到第三次直接爆氣翻舊帳，場面瞬間變難看。" },
      { id: "39A6", role: "subtle", text: "不好意思拒絕只好又繞了半小時載他，邊騎車邊在心裡氣到快冒煙。", lights: { zhen: 0, shan: 1, shi: 0, yi: 0 }, energy: -14, safety: 3, ledger: 3, os: "「謝啦你人超好！（下次下課繼續第一個找你搭便車）」", note: "委屈自己當免費計程車，油錢、時間、好心情三輸。" }
    ],
    cardsB: [
      { id: "39B1", role: "best", text: "「但我可以順路把你載到校門口公車站牌，這樣你不用大太陽走那段路！」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「載到校門口站牌就超棒了！完全不繞路又省我走路，謝謝！」", note: "守住不繞路底線，同時給出零耗電的順路小善意。" },
      { id: "39B2", role: "funny", text: "「祝你今天走到公車站剛好秒上冷氣超強的紅線公車，一秒都不用等！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈借你吉言，那我先去衝公車囉！」", note: "幽默祝福收尾，輕鬆無壓。" },
      { id: "39B3", role: "funny", text: "「聽說多走路可以順便孵寶可夢的蛋，你這段路走完應該可以直接孵出稀有種！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「哈哈我又沒在玩，不過好啦我先走了！」", note: "冷幽默收尾，無害好笑。" },
      { id: "39B4", role: "subtle", text: "「那下次如果我們剛好有一起去同方向的餐廳吃飯，我再順路載你喔！」", lights: { zhen: 2, shan: 2, shi: 1, yi: 1 }, energy: -1, safety: 4, ledger: 0, os: "「好喔掰掰！」", note: "禮貌溫和，算穩妥的收尾。" },
      { id: "39B5", role: "subtle", text: "「其實你可以自己考個機車駕照買台二手車啊，大學沒車真的超不方便的。」", lights: { zhen: 2, shan: 1, shi: 0, yi: 0 }, energy: -3, safety: -6, ledger: 0, os: "「我也想買車啊，可是現在預算就不夠嘛…」", note: "拒絕就好，不必反過來給對方購車建議。" },
      { id: "39B6", role: "subtle", text: "之後每次快下課前五分鐘就先偷偷收拾書包，一打鐘立刻衝出教室躲避他。", lights: { zhen: 1, shan: 1, shi: 0, yi: 0 }, energy: -9, safety: -4, ledger: 0, os: "「他最近怎麼一打鐘就跑得像在百米衝刺…」", note: "不敢花十秒說清楚界線，結果每週都要演一場逃亡劇更累。" }
    ]
  },
  {
    id: 40, pool: "boundary", category: "勝益界線", label: "分組意見",
    title: "《組員提的報告題目明顯會大踩雷》",
    sender: "興奮提案的同組同學",
    text: "分組討論時，組員很興奮提了一個超龐大、需要訪談三十位企業主管的題目，但距離期末只剩三週，你一看就知道絕對做不完。",
    cardsA: [
      { id: "40A1", role: "best", text: "「這個主題角度真的很有趣！不過離期末只剩三週，要約齊三十位主管訪談，時間上我擔心我們會趕不完。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「喔對耶！我一興奮忘了只剩三週，三十位真的約不完！」", note: "先肯定創意亮點，再拿客觀的『三週時間』討論可行性，不否定人。" },
      { id: "40A2", role: "funny", text: "「這個規模聽起來超像碩士論文，如果我們三週能約齊三十位主管，教授應該要直接頒給我們公關系學位！」", lights: { zhen: 2, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈哈好像真的太浮誇了喔！那我們要改什麼好？」", note: "幽默點出規模太大滿好笑的，但記得認真肯定他的想法核心。" },
      { id: "40A3", role: "funny", text: "「請問我們這組有隱藏富二代認識三十位企業主管嗎？沒有的話我現在開始練路邊搭訕？」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「哈哈我也不認識啦，只是覺得寫出來很帥嘛！」", note: "好笑的吐槽能讓全組笑出來，但還沒幫忙把題目縮小落地。" },
      { id: "40A4", role: "subtle", text: "「這題目想法不錯啦，不然我們先試著聯絡看看，真的約不到人到時候再換題目？」", lights: { zhen: 0, shan: 2, shi: 0, yi: 0 }, energy: -9, safety: 4, ledger: 1, os: "「太好了！（結果浪費兩週只約到一個人，最後一週全組熬夜重寫）」", note: "為了不掃興而附和明顯做不完的方案，最後害全組一起爆肝。" },
      { id: "40A5", role: "subtle", text: "「這根本不可能做完吧，我們只是大學通識報告，不要提那種不切實際的題目啦！」", lights: { zhen: 2, shan: 0, shi: 0, yi: 1 }, energy: -5, safety: -10, ledger: 0, os: "「我只是熱心提個點子，有必要講得這麼難聽嗎…那以後我都不要提了。」", note: "實話太直接且貼上『不切實際』標籤，直接把組員的參與熱忱打死。" },
      { id: "40A6", role: "subtle", text: "「我覺得這題滿有難度的耶，其他組員大家覺得呢？」（把當壞人的工作丟給別人）", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: -3, safety: -2, ledger: 0, os: "「（全組互相看來看去沒人敢講實話，討論又陷入僵局）」", note: "不敢自己溫和說實話而推球，問題依然卡在原地。" }
    ],
    cardsB: [
      { id: "40B1", role: "best", text: "「如果保留你的核心方向，改成深度訪談兩位校內實習過的學長姐，加上網路問卷，三週內就能做得超扎實！」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「保留原本方向又能穩穩做完！這改法超讚，我馬上來擬訪綱！」", note: "保留對方創意核心＋縮小到可執行規模，最漂亮的勝益語示範！" },
      { id: "40B2", role: "funny", text: "「我們把三十位主管改成訪談三位校內早餐店老闆，順便解決大家明天早八要吃什麼？」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈早餐店老闆跟我們的課好像完全沒關係吧！」", note: "歪樓搞笑能炒熱氣氛，但對報告本身沒幫助。" },
      { id: "40B3", role: "funny", text: "「只要每個人每天開發兩位主管，二十一天就能訪完四十二位——前提是我們全都不要睡覺喔！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「哈哈還是睡覺比較重要啦！」", note: "用數學冷笑話點出不可行，有趣但還需要提出真正可行的方案。" },
      { id: "40B4", role: "subtle", text: "「不然我們改成純查文獻跟網路新聞資料就好了，完全不用訪談最省時間！」", lights: { zhen: 2, shan: 1, shi: 1, yi: 1 }, energy: -2, safety: 0, ledger: 0, os: "「喔…雖然省事，但原本想做一點真實訪談的想法整個被砍掉了。」", note: "只顧省事把對方點子全盤推翻，稍微少了點共創的溫度。" },
      { id: "40B5", role: "subtle", text: "「不然訪談名單我幫你想辦法問系上教授跟學長看看，真的湊不齊我再幫忙補資料！」", lights: { zhen: 1, shan: 2, shi: 0, yi: 0 }, energy: -13, safety: 2, ledger: 2, os: "「謝謝你！那找受訪者的重擔就靠你囉！」", note: "不修正壞方案反而自己跳下去扛最難的部分，純粹自找苦吃。" },
      { id: "40B6", role: "subtle", text: "「既然你這麼想做這題，那三十位受訪者就由你負責聯絡，我們負責整理逐字稿喔！」", lights: { zhen: 2, shan: 0, shi: 0, yi: 0 }, energy: -5, safety: -9, ledger: 0, os: "「你這根本是故意想看我約不到人出糗吧…」", note: "帶著賭氣的分工方式，只會把整組拖下水。" }
    ]
  }
);

/* =========================================
   情境題庫 Part 3：無畏破冰、慶悅語與三輪體空（第 21–30 題）
   每步後台 6 張備選牌（1 best + 2 funny + 3 subtle）
   ========================================= */
window.AIYU_DATA = window.AIYU_DATA || { campus: [], work: [], family: [] };

window.AIYU_DATA.campus.push(
  {
    id: 21,
    pool: "presence",
    category: "無畏破冰",
    label: "通識課現場",
    title: "《老師說自由分組》",
    sender: "剛湊成五人的陌生圓圈",
    text: "通識課剛自由分組完，五個不熟的同學拉椅子坐一起，空氣安靜了整整三十秒，每個人都在低頭滑手機。",
    cardsA: [
      {
        id: "21A1", role: "best",
        text: "眼神放柔和輕輕笑說：「我們這組好像都是安靜派的耶。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「呼…肩膀瞬間放鬆了，原來大家都在尷尬！」",
        note: "用和顏悅色施說出眼前真實狀態，一秒解除全場防衛警報。"
      },
      {
        id: "21A2", role: "funny",
        text: "「這三十秒的安靜品質好高，我覺得我們這組很適合組隊去參加發呆大賽。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「噗哧，好像有點好笑，但現在誰要接著講正事呢？」",
        note: "幽默破冰能換來幾聲輕笑，但還需要順勢把焦點帶回分組任務。"
      },
      {
        id: "21A3", role: "funny",
        text: "「請問大家剛剛滑手機有滑到什麼好笑的迷因嗎？我們可以先交換一下？」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 2, ledger: 0,
        os: "「哈哈其實我剛剛只是在瘋狂左右滑桌面假裝很忙…」",
        note: "戳破大家假裝滑手機的小幽默，好玩但對推進報告進度沒幫助。"
      },
      {
        id: "21A4", role: "subtle",
        text: "「哈囉大家好～不然我們先輪流自我介紹一下系級跟名字？」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 1 },
        energy: -4, safety: 3, ledger: 0,
        os: "「雖然有點緊張，但還好有人願意先開口破冰。」",
        note: "規矩穩妥的開場，雖對極度社恐的組員微有壓力，但仍有助推進。"
      },
      {
        id: "21A5", role: "subtle",
        text: "「嗨大家！要不要順便講一下興趣跟選這堂課的原因，互相認識一下嘛！」",
        lights: { zhen: 2, shan: 2, shi: 0, yi: 0 },
        energy: -8, safety: -8, ledger: 0,
        os: "「我只是來湊通識學分的，怎麼突然進入迎新團康模式…」",
        note: "出於熱心想炒熱氣氛，但過度提問會讓內向組員瞬間耗電。"
      },
      {
        id: "21A6", role: "subtle",
        text: "怕自己講話太突兀，繼續盯著講義等比較有領導力的組員先開口。",
        lights: { zhen: 1, shan: 1, shi: 0, yi: 0 },
        energy: -9, safety: -6, ledger: 0,
        os: "「大家都低頭不說話，這組氣氛越來越僵了…」",
        note: "看似沒說話很省電，其實內心同時開著『預演』與『監控』，越等越累。"
      }
    ],
    cardsB: [
      {
        id: "21B1", role: "best",
        text: "先打開 LINE 群組 QR Code 放桌上：「不然先掃這個，等等想到什麼用打字聊也可以。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「太讚了吧！不用硬聊又有進度，完全沒壓力！」",
        note: "用一個小動作（身施）給出確定性，同時允許大家用打字保留空間。"
      },
      {
        id: "21B2", role: "funny",
        text: "「不然我們用剪刀石頭布決定組名，贏的人可以獲得『今天不用先發言』免死金牌？」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈這個獎品也太誘人了吧，但這樣大家都想贏耶！」",
        note: "有趣的互動點子，能讓大家笑出來，但實際分工還沒著落。"
      },
      {
        id: "21B3", role: "funny",
        text: "「既然大家都很安靜，我們這組的隊名乾脆就叫『靜音模式』好了！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈哈『靜音模式』超貼切！好，那接下來呢？」",
        note: "超有梗的隊名提案，笑完還是需要有人開個群組把討論串起來。"
      },
      {
        id: "21B4", role: "subtle",
        text: "「我們先把今天老師要討論的三題寫在紙上，看各自想認領哪一題？」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 2, safety: 8, ledger: 0,
        os: "「直接進正題超省事，不用尬聊真好！」",
        note: "把焦點對準任務而非社交表現，也是非常高效率的省電破冰。"
      },
      {
        id: "21B5", role: "subtle",
        text: "看著旁邊看起來很穩重的同學笑說：「你字好漂亮喔，要不要當我們這組組長？」",
        lights: { zhen: 1, shan: 1, shi: 0, yi: 0 },
        energy: -4, safety: -9, ledger: 0,
        os: "「天啊我只是剛好在抄筆記，怎麼突然被點名推坑當組長…」",
        note: "用稱讚包裝推坑，對剛認識的陌生同學來說壓力非常大。"
      },
      {
        id: "21B6", role: "subtle",
        text: "怕冷場乾脆主動說：「沒關係，建群組、統整跟簡報都我來弄就好，大家輕鬆點！」",
        lights: { zhen: 0, shan: 2, shi: 0, yi: 0 },
        energy: -14, safety: 3, ledger: 2,
        os: "「哇遇到凱瑞組員了，那我這學期應該滿輕鬆的…」",
        note: "用全包工作來換取破冰，後續累到內傷又容易心生委屈。"
      }
    ]
  },
  {
    id: 22,
    pool: "presence",
    category: "慶悅看見",
    label: "社團尾聲",
    title: "《想稱讚內向學弟的簡報》",
    sender: "剛報告完的害羞學弟",
    text: "平常很安靜的學弟剛完成分享，雖然拿麥克風的手有點微抖，但把原本很亂的數據整理成一張超清楚的圖表，大家正準備散場。",
    cardsA: [
      {
        id: "22A1", role: "best",
        text: "「你剛剛第三頁那張圖表，把我原本看不懂的地方整理得一秒看懂。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「哇！那張圖我改了三個版本，原來真的有人注意到！」",
        note: "慶悅語精髓：不誇空泛人格，只講眼睛看見的具體細節，一句就夠。"
      },
      {
        id: "22A2", role: "funny",
        text: "「剛剛那張數據圖乾淨到我覺得可以直接印下來拿去當房間海報貼了。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈貼數據圖當海報也太怪了吧！不過謝謝學長！」",
        note: "誇張可愛的冷幽默，能讓他笑出來，但少了點真實的專業肯定感。"
      },
      {
        id: "22A3", role: "funny",
        text: "「你把這麼亂的數字整理得這麼順眼，是不是私底下有強迫症外掛？」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈沒有啦，就只是調到順眼而已！」",
        note: "半開玩笑的讚美挺親切，但對害羞學弟來說可能不確定是在誇還是虧。"
      },
      {
        id: "22A4", role: "subtle",
        text: "「學弟今天報告得很棒耶，內容滿扎實的，辛苦囉！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 1 },
        energy: 1, safety: 5, ledger: 0,
        os: "「謝謝學長！不過不確定他是真的覺得好，還是禮貌鼓勵一下。」",
        note: "溫暖有禮也省電，若再補上一個具體細節，共鳴度會立刻翻倍。"
      },
      {
        id: "22A5", role: "subtle",
        text: "「你剛才上台看起來好像有點緊張喔，其實不用那麼怕，多練幾次就會很穩了。」",
        lights: { zhen: 2, shan: 2, shi: 0, yi: 0 },
        energy: -4, safety: -9, ledger: 0,
        os: "「完了！原來大家都有看出來我在發抖…好尷尬…」",
        note: "雖然出於鼓勵也是事實，但把聚光燈打在對方的緊張上反而加重自責。"
      },
      {
        id: "22A6", role: "subtle",
        text: "「天啊你超強超優秀的！根本是我們全社團最會做簡報的天才吧！」",
        lights: { zhen: 0, shan: 2, shi: 1, yi: 0 },
        energy: -6, safety: -3, ledger: 0,
        os: "「呃…誇得太浮誇了，害我不知道怎麼接話…」",
        note: "過度吹捧既耗電又缺乏真實感，內向的人聽了往往更有壓力。"
      }
    ],
    cardsB: [
      {
        id: "22B1", role: "best",
        text: "講完微笑點個頭就去收拾東西道別，不糾結他有沒有回誇自己。",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「學長好自然又溫暖，完全不會逼我尬聊！」",
        note: "三輪體空最佳示範：給出真誠看見後乾脆放手，彼此都自在。"
      },
      {
        id: "22B2", role: "funny",
        text: "「下次我們社團如果出簡報教學講義，封面直接放你這張圖表好了！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈先不要啦，我會害羞到直接消失！」",
        note: "搞笑捧場很熱鬧，但對內向學弟來說稍微有一點點聚光燈壓力。"
      },
      {
        id: "22B3", role: "funny",
        text: "「好，那我先撤退去趕公車，免得公車司機不等我這張剛剛被你救贖的眼睛。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈學長掰掰，路上小心！」",
        note: "無厘頭但輕鬆的道別，好笑無害。"
      },
      {
        id: "22B4", role: "subtle",
        text: "「你那張圖是用哪個軟體畫的呀？排版看起來很乾淨！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 2, safety: 8, ledger: 0,
        os: "「是用 Canva 改的！我可以分享模板給你！」",
        note: "自然延伸具體細節，讓害羞的人有擅長的話題可以輕鬆接下去。"
      },
      {
        id: "22B5", role: "subtle",
        text: "熱心地拉住他分享十五分鐘自己以前克服上台恐懼的心路歷程與小技巧。",
        lights: { zhen: 2, shan: 2, shi: 0, yi: 0 },
        energy: -8, safety: -7, ledger: 0,
        os: "「學長謝謝你…但我快趕不上末班公車了，不知道怎麼打斷你…」",
        note: "散場時機不適合長篇大論，高共鳴往往只需要一句精準的話。"
      },
      {
        id: "22B6", role: "subtle",
        text: "回去後默默點開他 IG，納悶他怎麼沒發限動感謝今天大家的回饋。",
        lights: { zhen: 1, shan: 1, shi: 1, yi: 0 },
        energy: -10, safety: 0, ledger: 2,
        os: "「（我剛回宿舍洗完澡就睡了，完全不知道你在等回應）」",
        note: "善意裡偷偷夾帶回覆兌換券，事後索回報最消耗電量。"
      }
    ]
  },
  {
    id: 23,
    pool: "presence",
    category: "無畏破冰",
    label: "校園長廊",
    title: "《五十公尺外遇見半熟同學》",
    sender: "上學期同組過一次的同學",
    text: "走在校園長廊上，遠遠看到上學期同組過一次、但私下沒聊過天的同學迎面走來，兩人眼神剛好對上。",
    cardsA: [
      {
        id: "23A1", role: "best",
        text: "等走到近距離時，眼神放柔和、自然微笑點個頭說聲「嗨！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「太好了，剛好打個招呼又不用硬停下來聊，超舒服！」",
        note: "眼施與和顏悅色施的極致省電版：不迴避也不強迫閒聊。"
      },
      {
        id: "23A2", role: "funny",
        text: "突然對路邊一棵行道樹產生極大興趣，邊走邊認真端詳葉子紋路直到擦身而過。",
        lights: { zhen: 0, shan: 1, shi: 1, yi: 0 },
        energy: -2, safety: 0, ledger: 0,
        os: "「（他剛剛看那棵樹看得好專心喔，該不會樹上有松鼠？）」",
        note: "社恐經典名場面！畫面超好笑，但兩個人其實都默默錯過了一次輕鬆招呼。"
      },
      {
        id: "23A3", role: "funny",
        text: "在二十公尺外就微笑點頭，結果距離太遠不小心在靠近時又重複點頭了三次。",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 0 },
        energy: -3, safety: 2, ledger: 0,
        os: "「哈哈他也太有禮貌了吧，一直點頭好像招財貓！」",
        note: "超寫實的半熟人距離失算，可愛好笑，就是脖子跟心裡都有點忙。"
      },
      {
        id: "23A4", role: "subtle",
        text: "微微舉手示意一下，補一句「要去上課喔？」然後繼續往前走。",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 1 },
        energy: 1, safety: 6, ledger: 0,
        os: "「哈哈對啊，拜拜！（雖然現在下午五點半，但滿親切的啦）」",
        note: "台灣校園經典省電問候，自然無害，只要不硬拖長對話都很棒。"
      },
      {
        id: "23A5", role: "subtle",
        text: "自然低頭假裝確認一下手錶或手機時間，算準步數平靜擦身而過。",
        lights: { zhen: 0, shan: 1, shi: 0, yi: 0 },
        energy: -7, safety: -5, ledger: 0,
        os: "「他剛剛好像看到我又突然看手機…是我上學期報告做太差嗎？」",
        note: "看似低調省電，結果兩個人都在心裡演了一場尷尬小劇場。"
      },
      {
        id: "23A6", role: "subtle",
        text: "為了顯得大方，走近後主動停下來連問他這學期修什麼課、最近過得如何。",
        lights: { zhen: 1, shan: 2, shi: 0, yi: 0 },
        energy: -10, safety: -5, ledger: 0,
        os: "「呃…我其實趕著去買午餐，但不好意思打斷你…」",
        note: "為了避免冷淡而過度出力，反而讓雙方都得開啟社交表演模式。"
      }
    ],
    cardsB: [
      {
        id: "23B1", role: "best",
        text: "擦肩而過就乾脆往前走，不去反覆檢查剛才的微笑夠不夠自然。",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「輕鬆打完招呼各自趕路，這種距離感剛剛好！」",
        note: "關掉事後的自我監控程式，讓一次簡單招呼就停在當下。"
      },
      {
        id: "23B2", role: "funny",
        text: "在心裡替自己頒發一張「成功通過五十公尺走廊生存考驗」的電子獎狀。",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 0 },
        energy: 1, safety: 3, ledger: 0,
        os: "「（完全不知道你內心剛剛完成了一場史詩任務）」",
        note: "可愛的內心小慶祝，無害好笑，只要別再繼續自我打分就好。"
      },
      {
        id: "23B3", role: "funny",
        text: "默默加快腳步想說趕快離開現場，結果差點走到像在參加競走比賽。",
        lights: { zhen: 1, shan: 1, shi: 1, yi: 0 },
        energy: -3, safety: 0, ledger: 0,
        os: "「他今天走路好快喔，應該真的趕時間吧！」",
        note: "很真實的社恐逃離本能，好笑但沒必要那麼緊張。"
      },
      {
        id: "23B4", role: "subtle",
        text: "看他好像也停下腳步，順口聊兩句近況，覺得差不多就說「先去趕課囉，下次見！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 2, safety: 8, ledger: 0,
        os: "「聊起來比想像中自然耶，下次見！」",
        note: "順著眼前對方的狀態回應，不預設劇本也能掌握好結束節奏。"
      },
      {
        id: "23B5", role: "subtle",
        text: "走過去後心裡嘀咕：「他剛才點頭幅度好小，是不是其實不記得我是誰了？」",
        lights: { zhen: 1, shan: 1, shi: 1, yi: 0 },
        energy: -9, safety: 0, ledger: 0,
        os: "「我剛剛其實只是戴耳機放空，不是不記得你啦！」",
        note: "把一個平淡的點頭過度解讀成個人評價，是標準的內耗漏電。"
      },
      {
        id: "23B6", role: "subtle",
        text: "覺得只說一聲嗨太敷衍，晚上特地傳訊息跟他說「剛剛太趕沒聊到，改天約吃飯！」",
        lights: { zhen: 0, shan: 2, shi: 0, yi: 0 },
        energy: -9, safety: 1, ledger: 1,
        os: "「呃…其實沒那麼熟，現在要回『好啊』還是裝忙…」",
        note: "為了彌補想像中的尷尬而過度補償，反而讓彼此多了一場不必要的約定。"
      }
    ]
  },
  {
    id: 24,
    pool: "presence",
    category: "無畏破冰",
    label: "社團迎新",
    title: "《站在教室門口發呆的新生》",
    sender: "第一次來社團的大一新生",
    text: "一位新生獨自站在社課教室門口探頭張望，臉上寫著「我是不是走錯地方了」，手上緊抓著背包背帶。",
    cardsA: [
      {
        id: "24A1", role: "best",
        text: "起身微笑把旁邊椅子拉出來：「第一次來嗎？沒錯就是這裡，先坐這邊休息就好！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「太好了沒走錯！而且一進來就有位子坐，瞬間安心一半！」",
        note: "床座施加上無畏施：送給對方的不只是一張椅子，而是『這裡歡迎你』的安全感。"
      },
      {
        id: "24A2", role: "funny",
        text: "「恭喜你成功找到隱藏副本入口！這裡就是社課教室，而且今天沒有隨堂考喔！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈隱藏副本也太好笑，不過請問我可以坐哪裡呀？」",
        note: "幽默有趣的開場，氣氛頓時輕鬆，但還缺一個明確的座位指引。"
      },
      {
        id: "24A3", role: "funny",
        text: "「別懷疑，你沒有走錯，這裡不是傳銷現場，只是大家正在等免費點心而已！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈哈原本沒懷疑，你一講我反而笑出來了！」",
        note: "很接地氣的迎新幹話，好笑歸好笑，記得順手幫他留個位子。"
      },
      {
        id: "24A4", role: "subtle",
        text: "抬頭點個頭說：「哈囉～進來找空位坐就可以囉，等下七點開始。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 1 },
        energy: 2, safety: 6, ledger: 0,
        os: "「好喔謝謝！知道幾點開始比較不慌了。」",
        note: "省電又清楚的指引，雖然較精簡，但已能有效降低對方的不確定感。"
      },
      {
        id: "24A5", role: "subtle",
        text: "熱情迎上去連問：「嗨！你哪一系的？幾年級？怎麼會想來我們社團呀？」",
        lights: { zhen: 2, shan: 2, shi: 0, yi: 0 },
        energy: -7, safety: -9, ledger: 0,
        os: "「救命！我只是想來聽聽看，怎麼像在過海關入境審查…」",
        note: "出於熱情的連環身家調查，對剛進門還在緊張的新生來說算力消耗極大。"
      },
      {
        id: "24A6", role: "subtle",
        text: "怕自己搭話太突兀，繼續低頭看講義，心想社長等下應該會去接待他。",
        lights: { zhen: 1, shan: 1, shi: 0, yi: 0 },
        energy: -3, safety: -7, ledger: 0,
        os: "「沒人理我…我是不是真的走錯教室了，好想轉身回家…」",
        note: "把鏡頭留在『我搭話會不會怪』，錯過了舉手之勞就能給出的安心感。"
      }
    ],
    cardsB: [
      {
        id: "24B1", role: "best",
        text: "補一句「先滑手機放空也沒關係，今天不用自我介紹喔」，然後自在回到自己座位。",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「『不用自我介紹』這句根本天籟！我願意再來第二次！」",
        note: "解除新生最大的隱形恐懼，同時留白不黏膩，堪稱最高級無畏施。"
      },
      {
        id: "24B2", role: "funny",
        text: "「這排冷氣風口最舒服，而且萬一等下想打瞌睡，這角度講師剛好被盆栽擋住視線。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈哈學長好專業，竟然連死角都研究好了！」",
        note: "超親切的校園攻略式幽默，笑果滿分，但別教壞新生上課睡覺啦！"
      },
      {
        id: "24B3", role: "funny",
        text: "「先坐著回血，等下如果有人突然問你為什麼來，回答『路過吹冷氣』也是標準答案。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈太好了，那我不用現場編心靈成長感言了！」",
        note: "幽默卸下防備，還滿有溫度的，就是稍微搞怪了一點。"
      },
      {
        id: "24B4", role: "subtle",
        text: "順手遞一份今天的講義給他，笑說：「有問題都可以問旁邊的人喔！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 2, safety: 8, ledger: 0,
        os: "「有講義拿在手上就不會手足無措了，謝謝！」",
        note: "簡單俐落的身施，幫剛進門的人瞬間找到安全著陸點。"
      },
      {
        id: "24B5", role: "subtle",
        text: "熱心地帶他坐到前排，順便介紹一圈身邊六位學長姐讓他一次認識。",
        lights: { zhen: 2, shan: 2, shi: 0, yi: 0 },
        energy: -8, safety: -9, ledger: 0,
        os: "「我一次記不住六個人的名字，現在只想縮進椅子裡…」",
        note: "用外向者的熱情去照顧慢熱的新生，好心反而讓人想逃。"
      },
      {
        id: "24B6", role: "subtle",
        text: "整堂課不時轉頭關心他有沒有聽懂、會不會無聊，擔心剛才接待得不夠周到。",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: -9, safety: -2, ledger: 1,
        os: "「旁邊那個學長一直看我，讓我有點緊張是不是要一直點頭…」",
        note: "把別人的體驗全部扛成自己的責任，既監控自己也讓對方不自在。"
      }
    ]
  },
  {
    id: 25,
    pool: "presence",
    category: "無畏破冰",
    label: "群組死寂",
    title: "《報告群組已讀五人沒人說話》",
    sender: "五人報告 LINE 群組",
    text: "老師交代要開始討論期末主題，五個人進群組兩天了，訊息欄位一片空白，誰都不想當第一個發言的人。",
    cardsA: [
      {
        id: "25A1", role: "best",
        text: "「嗨大家！我先來打破沉默～我們這週五前要先定主題，大家有偏好的方向嗎？」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「感謝勇者開第一槍！而且主題講得好清楚，馬上來回！」",
        note: "大方幽默地承接沉默、只問一個聚焦問題，替全組卸下心理壓力。"
      },
      {
        id: "25A2", role: "funny",
        text: "「測試麥克風 1、2、3，請問這個群組目前還有活體生物在線上嗎？」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈有喔！（然後大家回完『在』又繼續等下一句）」",
        note: "幽默點名能瞬間刷出一排貼圖，但沒順手丟出具體討論題目。"
      },
      {
        id: "25A3", role: "funny",
        text: "先傳一張滾草球飛過去的沙漠動圖，配上文字：「這兩天群組風好大喔。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈哈這個動圖超貼切！（笑完還是不知道要討論什麼）」",
        note: "貼圖破冰可愛又低壓，但還需要接著拋出實質進度。"
      },
      {
        id: "25A4", role: "subtle",
        text: "「嗨大家～我們是不是要找個時間討論一下期末報告？」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 1 },
        energy: -2, safety: 4, ledger: 0,
        os: "「可以啊。」「都可以。」「+1。」（然後又陷入下一輪沉默）",
        note: "願意先開口很有勇氣，但開放式問法太寬，容易只換來一排『都可以』。"
      },
      {
        id: "25A5", role: "subtle",
        text: "「不好意思，這禮拜五就要交大綱了，我們是不是應該趕快開始討論了？」",
        lights: { zhen: 2, shan: 1, shi: 0, yi: 1 },
        energy: -5, safety: -6, ledger: 0,
        os: "「知道快截止了啦…但突然好有壓力不知道怎麼接話。」",
        note: "語氣不算兇但偏急促催討，容易讓原本就害羞的群組更緊繃。"
      },
      {
        id: "25A6", role: "subtle",
        text: "在草稿欄打了一大段企劃又怕太像在搶話，刪刪改改三次後決定明天再發。",
        lights: { zhen: 1, shan: 1, shi: 0, yi: 0 },
        energy: -10, safety: -5, ledger: 0,
        os: "「（群組繼續進入第三天死寂）」",
        note: "事前『預演』過度把力氣全花在腦內彩排，實際上進度還是零。"
      }
    ],
    cardsB: [
      {
        id: "25B1", role: "best",
        text: "順手開個投票貼上三個候選題目：「沒想法也可以直接按投票，晚上十點前選出來就好！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「開投票簡直神仙！動一根手指就能參與，一分鐘搞定！」",
        note: "降低他人的行動門檻就是現代版布施，自己省電、全組也輕鬆。"
      },
      {
        id: "25B2", role: "funny",
        text: "「如果十點前沒人反對，我們的主題就先暫定『論大學生為何都不愛在群組先發言』喔！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈哈這個題目感覺能拿 95 分欸，好啦我來提一個正經的！」",
        note: "超有梗的自嘲題目，笑果滿分，偶爾還真的能逼出大家回覆。"
      },
      {
        id: "25B3", role: "funny",
        text: "「第一位回覆的人可以獲得本組『免當上台講者』抽籤加權一次！（開玩笑的）」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 2, ledger: 0,
        os: "「哈哈白開心一秒，害我手指已經按到鍵盤上了！」",
        note: "搞笑激勵法，輕鬆好玩但對實際定出題目沒實質幫助。"
      },
      {
        id: "25B4", role: "subtle",
        text: "「大家這兩天哪個時段方便線上開麥十五分鐘，或是直接文字討論？」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 2, safety: 8, ledger: 0,
        os: "「能選文字討論太貼心了，我選文字！」",
        note: "提供低壓力選項，照顧到不擅長臨時開麥的組員。"
      },
      {
        id: "25B5", role: "subtle",
        text: "送出訊息後每五分鐘盯著『已讀』數字，擔心大家是不是覺得自己太愛管事。",
        lights: { zhen: 1, shan: 1, shi: 1, yi: 0 },
        energy: -10, safety: 0, ledger: 0,
        os: "「我剛剛只是在搭捷運先瞄一眼，下車就回你了啦！」",
        note: "把正常的閱讀空檔腦補成負評，正是『索回報』與『監控』聯手耗電。"
      },
      {
        id: "25B6", role: "subtle",
        text: "怕大家想題目太麻煩，乾脆自己把大綱跟分工表全排好：「我先寫好了，大家照做就行！」",
        lights: { zhen: 1, shan: 2, shi: 0, yi: 0 },
        energy: -13, safety: -2, ledger: 2,
        os: "「好像沒得選了…而且被單方面分派工作感覺有點怪。」",
        note: "一手包辦既累垮自己，又少了讓大家參與的空間，容易埋下怨氣。"
      }
    ]
  },
  {
    id: 26,
    pool: "presence",
    category: "無畏破冰",
    label: "聚餐節奏",
    title: "《話題太快插不上話的火鍋局》",
    sender: "熱鬧的大圓桌聚餐",
    text: "十個人一起吃火鍋，話題轉得像高鐵一樣快，你抓不到空檔插話，發現旁邊坐著另一位同樣安靜吃菜的同學。",
    cardsA: [
      {
        id: "26A1", role: "best",
        text: "放下「我一定要在大群體裡發言」的壓力，專心吃鍋，順手幫旁邊同學添杯茶。",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「哇謝謝你！在這桌旁邊坐著你覺得好自在。」",
        note: "把鏡頭轉向身邊同樣安靜的人，一個無聲小動作比硬搶麥克風更溫暖。"
      },
      {
        id: "26A2", role: "funny",
        text: "小聲跟旁邊同學說：「他們聊天的語速已經開到 2.0 倍速，我們這邊負責把高麗菜吃回本好了。」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 1 },
        energy: 1, safety: 5, ledger: 0,
        os: "「哈哈哈真的超快！來，這盤高麗菜交給我們兩個！」",
        note: "很可愛的戰友感冷幽默，瞬間拉近距離，又不會對大桌造成干擾。"
      },
      {
        id: "26A3", role: "funny",
        text: "假裝自己是美食評審，超認真把每顆貢丸跟芋頭煮到最完美熟度，完全不管對面在聊啥。",
        lights: { zhen: 2, shan: 1, shi: 1, yi: 0 },
        energy: 1, safety: 2, ledger: 0,
        os: "「哈哈他撈鍋的架勢好專業，好像專職火鍋管家喔！」",
        note: "自得其樂滿好笑也挺省電，就是少了一點跟身邊夥伴的小連結。"
      },
      {
        id: "26A4", role: "subtle",
        text: "小聲跟旁邊那位同學聊一句：「這家湯頭滿好喝的耶，你有夾到貢丸嗎？」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 3, safety: 9, ledger: 0,
        os: "「有欸超好吃！呼，終於有人可以一對一輕鬆聊天了。」",
        note: "把十人高耗能局自然轉成輕鬆的雙人小角落，非常聰明的節能策略。"
      },
      {
        id: "26A5", role: "subtle",
        text: "一直憋著一口氣等禮貌的講話空檔，錯過三次後開始覺得自己今天來得好沒存在感。",
        lights: { zhen: 1, shan: 1, shi: 0, yi: 0 },
        energy: -11, safety: -1, ledger: 0,
        os: "「（大家其實吃得很開心，完全沒覺得你安靜有什麼不對）」",
        note: "把『有沒有講到話』當成聚餐成績單，鏡頭一直對著自己當然越吃越累。"
      },
      {
        id: "26A6", role: "subtle",
        text: "好心想幫旁邊安靜的同學製造機會，大聲問他：「欸你怎麼都沒講話？你覺得呢？」",
        lights: { zhen: 1, shan: 2, shi: 0, yi: 0 },
        energy: -5, safety: -10, ledger: 0,
        os: "「救命！我安靜吃青菜吃得很開心，不要突然把全場焦點轉給我啊…」",
        note: "好意怕對方被邊緣化，卻不小心破壞了對方最舒服的留白空間。"
      }
    ],
    cardsB: [
      {
        id: "26B1", role: "best",
        text: "聽大家笑的時候自然跟著笑，不強求自己一定要講出一個超好笑的梗。",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「你聽人家講話的眼神很專注，跟你同桌其實很舒服耶！」",
        note: "安穩地當一個真誠傾聽者，本身就是極有價值的注意力布施。"
      },
      {
        id: "26B2", role: "funny",
        text: "在心裡默默替對面三位最會講話的同學計分，看今晚誰能拿下「全場麥克風持有時間王」。",
        lights: { zhen: 1, shan: 1, shi: 1, yi: 0 },
        energy: 0, safety: 1, ledger: 0,
        os: "「（你看起來在微笑點頭，其實內心在開運動轉播）」",
        note: "無害的內心小劇場滿好笑的，但別把觀察變成分心評分喔。"
      },
      {
        id: "26B3", role: "funny",
        text: "默默立下今晚只講『對啊』、『真的假的』跟『幫我拿個碗』三句台詞的極簡挑戰。",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 1, safety: 2, ledger: 0,
        os: "「（其實大家完全沒發現你在玩省話挑戰！）」",
        note: "好笑的省電遊戲，但還是可以自然多一點真誠眼神交流。"
      },
      {
        id: "26B4", role: "subtle",
        text: "等主桌話題剛好換檔時，簡短分享一句自己剛剛想到的點，講完就輕鬆收尾。",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 1 },
        energy: 1, safety: 6, ledger: 0,
        os: "「欸這點滿有趣的！」",
        note: "不搶話也不委屈憋著，順勢講一句就收，節奏掌握得剛剛好。"
      },
      {
        id: "26B5", role: "subtle",
        text: "覺得自己插不上話，乾脆專心低頭滑手機回訊息直到大家結帳。",
        lights: { zhen: 1, shan: 0, shi: 0, yi: 0 },
        energy: -3, safety: -8, ledger: 0,
        os: "「他一直低頭滑手機，是不是覺得這局很無聊啊…」",
        note: "徹底低頭抽離雖然不用應對，卻不小心釋出了『生人勿近』的訊號。"
      },
      {
        id: "26B6", role: "subtle",
        text: "回家後懊惱自己剛剛有一個故事從頭到尾沒講出來，在床上重播檢討。",
        lights: { zhen: 1, shan: 1, shi: 1, yi: 0 },
        energy: -12, safety: 0, ledger: 0,
        os: "「（大家吃完鍋早就各自回家睡死了，沒人記得誰少講一句）」",
        note: "聚餐早就散場了，心還停在餐廳加班檢討，是最經典的社交宿醉。"
      }
    ]
  },
  {
    id: 27,
    pool: "presence",
    category: "三輪放手",
    label: "雨天共傘",
    title: "《順路撐傘後沒收到感謝訊息》",
    sender: "下午同路回宿舍的同學",
    text: "下午突然下大雨，你順路跟沒帶傘的同學一起撐傘走回宿舍。晚上滑手機看到他 IG 有上線發限動，卻沒傳訊息跟你說謝謝。",
    cardsA: [
      {
        id: "27A1", role: "best",
        text: "心裡閃過一絲失落，看見它並告訴自己：「傘已經收起來了，剛剛送他回去就圓滿了。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「（下午分開時我有說過謝謝了，覺得你人超溫和！）」",
        note: "三輪體空最真實的練習：承認自己有一點期待，看見就好，不繼續記帳。"
      },
      {
        id: "27A2", role: "funny",
        text: "心想「也許他正在限動草稿裡寫八百字感謝文，只是還沒選好背景音樂」。",
        lights: { zhen: 0, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 2, ledger: 0,
        os: "「（其實我只是隨手發了一張宿舍貓咪照而已哈哈）」",
        note: "可愛的樂觀腦補滿好笑的，但別真的期待他會發出來喔！"
      },
      {
        id: "27A3", role: "funny",
        text: "對著牆角那把還在滴水的傘說：「辛苦你了傘兄，今天你我都是無名英雄。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 1, safety: 2, ledger: 0,
        os: "「（好中二但好像有稍微釋懷一點？）」",
        note: "幽默自娛能稍微淡化失落，若能進一步直接放下帳本會更輕盈。"
      },
      {
        id: "27A4", role: "subtle",
        text: "回想一下，他下午到宿舍門口其實有口頭說過謝謝了，沒特別傳訊也很正常。",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 3, safety: 8, ledger: 0,
        os: "「（對啊，我還以為我們這樣就算很自然的朋友了！）」",
        note: "回到客觀事實，不幫對方寫『應該要傳訊才算有禮貌』的隱形劇本。"
      },
      {
        id: "27A5", role: "subtle",
        text: "順手去按他那則限動愛心，心裡微微期待他看到通知會順便私訊再道謝一次。",
        lights: { zhen: 0, shan: 1, shi: 1, yi: 0 },
        energy: -8, safety: 0, ledger: 2,
        os: "「（喔他按愛心了！完全沒聯想到下午撐傘的事）」",
        note: "看似平常的按讚，背後卻藏著『索回報』的小期待，沒收到只會更內耗。"
      },
      {
        id: "27A6", role: "subtle",
        text: "心裡暗自盤算：「看來他比較不注重這類禮數，下次下雨還是各自走比較自在。」",
        lights: { zhen: 1, shan: 0, shi: 0, yi: 0 },
        energy: -9, safety: -5, ledger: 2,
        os: "「（下次見面突然覺得你冷冷的，完全摸不著頭緒）」",
        note: "表面理性下結論，實則是沒收到預期回報而把心門關起來。"
      }
    ],
    cardsB: [
      {
        id: "27B1", role: "best",
        text: "放下手機去做自己的事，下次見面一樣自然打招呼，不提也不記帳。",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「跟你相處完全沒有人情壓力，真的很舒服！」",
        note: "善意留下，帳本不留；給的時候心打開，給完之後手放開。"
      },
      {
        id: "27B2", role: "funny",
        text: "決定把這件事歸檔到『本日隱藏善行資料夾』，自己給自己蓋一個好棒棒印章。",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 1, safety: 2, ledger: 0,
        os: "「（自己肯定自己滿可愛的，記得不要存成功德帳本就好！）」",
        note: "俏皮的自我肯定，好笑歸好笑，三輪體空連功德印章也可以輕輕放掉。"
      },
      {
        id: "27B3", role: "funny",
        text: "默默看了一下天氣預報，心想「還好明天放晴，明天大家各自獨立行走」。",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 0 },
        energy: 1, safety: 2, ledger: 0,
        os: "「（明天大太陽，終於不用煩惱撐傘了！）」",
        note: "搞笑轉移話題，省電無害。"
      },
      {
        id: "27B4", role: "subtle",
        text: "心裡決定以後如果趕時間就先走，有餘裕再順路一起撐，照自己的電量決定。",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 3, safety: 7, ledger: 0,
        os: "「（很健康自在的界線！）」",
        note: "量力而為的布施才走得遠：給得起的時候給，沒電時也不勉強。"
      },
      {
        id: "27B5", role: "subtle",
        text: "傳訊關心他：「對了，下午淋到雨沒感冒吧？」心裡偷偷想確認他有沒有記得自己。",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: -8, safety: 3, ledger: 2,
        os: "「沒事沒事，謝啦！（如果你心裡還在等他多誇兩句，還是會失落）」",
        note: "外表是溫暖關心，內在如果夾帶回覆兌換券，收到簡短回覆依然會失落。"
      },
      {
        id: "27B6", role: "subtle",
        text: "開始反省自己：「我下午跟他撐傘時一直沒找話題，他會不會覺得那十分鐘超尷尬？」",
        lights: { zhen: 1, shan: 1, shi: 0, yi: 0 },
        energy: -10, safety: 0, ledger: 0,
        os: "「下雨天本來就很吵，安靜走路超正常的啊！」",
        note: "把毫無根據的猜測放大成自我否定，瞬間啟動高耗電小劇場。"
      }
    ]
  },
  {
    id: 28,
    pool: "presence",
    category: "三輪放手",
    label: "訊息小劇場",
    title: "《傳了三行關心只收到一個貼圖》",
    sender: "最近很忙的朋友（LINE）",
    text: "你記得朋友上週說最近很累，特地傳了三行溫暖的訊息關心他，隔了兩小時他只回「還好，謝謝」加一個「讚」的貼圖。",
    cardsA: [
      {
        id: "28A1", role: "best",
        text: "看見心裡那句「蛤，就這樣？」，輕輕提醒自己：「他今天可能也很累，我的關心已經送到了。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「其實收到你的訊息很感動，只是剛好在忙才回得比較短！」",
        note: "允許別人不用照自己的劇本回應，正是跳脫『索回報』的關鍵。"
      },
      {
        id: "28A2", role: "funny",
        text: "看著那顆比讚貼圖，心想「他一定是最近加入長輩圖推廣協會，正在練習極簡回覆」。",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 1, safety: 3, ledger: 0,
        os: "「（其實我只是趕著出門順手按到最常用貼圖第一顆啦哈哈）」",
        note: "幽默腦補幫自己降壓滿可愛的，能笑出來就不容易陷入玻璃心。"
      },
      {
        id: "28A3", role: "funny",
        text: "算了一下字數匯率：「三行換四個字加一顆大拇指，今天的社交匯率有點波動喔。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 2, ledger: 0,
        os: "「（笑死，但記得不要真的開始算匯率喔！）」",
        note: "自嘲很好笑，但小心笑著笑著又把心裡的帳本打開了。"
      },
      {
        id: "28A4", role: "subtle",
        text: "心想「他平常打字本來就偏簡短，有回謝謝代表人沒事就好」。",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 3, safety: 8, ledger: 0,
        os: "「（沒錯，我打字就是省話一哥風格！）」",
        note: "把簡短回覆看作對方的溝通習慣，而不是對自己的否定。"
      },
      {
        id: "28A5", role: "subtle",
        text: "再補傳一段訊息確認：「是不是我突然傳訊太打擾你了？如果不想聊沒關係喔！」",
        lights: { zhen: 1, shan: 2, shi: 0, yi: 0 },
        energy: -8, safety: -6, ledger: 1,
        os: "「欸沒有打擾啦！怎麼突然這麼緊張，我現在反而不知道怎麼安撫你…」",
        note: "語氣很體貼，但其實是在要對方安撫自己的不安，反而增加彼此壓力。"
      },
      {
        id: "28A6", role: "subtle",
        text: "開始回想上週見面是不是哪句話講得不太好，不然怎麼這次回得這麼簡短。",
        lights: { zhen: 0, shan: 1, shi: 0, yi: 0 },
        energy: -11, safety: 0, ledger: 1,
        os: "「（我真的只是在趕報告順手按貼圖而已啊…）」",
        note: "一個簡短貼圖只是簡短貼圖，不必把它升級成人格或友誼判決書。"
      }
    ],
    cardsB: [
      {
        id: "28B1", role: "best",
        text: "回一個輕鬆的微笑貼圖或乾脆不硬接，把這個小互動舒服地收尾。",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「不用硬延續對話的感覺真好，改天有空再約！」",
        note: "不需要每一場聊天都有華麗結尾，給完善意就放手最省電。"
      },
      {
        id: "28B2", role: "funny",
        text: "也回傳一顆比讚貼圖，完成這場極度精簡的「大拇指高峰會談」。",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 1 },
        energy: 2, safety: 5, ledger: 0,
        os: "「哈哈太有默契了，兩顆讚結束這回合！」",
        note: "幽默又超省電的對稱收尾，輕鬆無壓力。"
      },
      {
        id: "28B3", role: "funny",
        text: "傳一張貓咪點頭貼圖，心想「這就是現代成年人最優雅的句點」。",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 1 },
        energy: 2, safety: 5, ledger: 0,
        os: "「（貓咪點頭超可愛，舒服收尾！）」",
        note: "簡潔可愛，沒什麼多餘負擔。"
      },
      {
        id: "28B4", role: "subtle",
        text: "回一句「那就好！有需要隨時說喔」，然後直接關掉視窗去做自己的事。",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 1 },
        energy: 2, safety: 7, ledger: 0,
        os: "「謝啦，超暖的！」",
        note: "溫和且不給壓力的收尾，只要不盯著看他會不會已讀就很棒。"
      },
      {
        id: "28B5", role: "subtle",
        text: "怕冷場又硬找了一個新聞連結貼給他，想把對話再延續下去。",
        lights: { zhen: 1, shan: 2, shi: 0, yi: 0 },
        energy: -7, safety: -3, ledger: 1,
        os: "「我現在真的在忙…看來又要找時間回這個連結了…」",
        note: "忽略對方已釋出的簡短訊號，硬延續對話讓雙方都累。"
      },
      {
        id: "28B6", role: "subtle",
        text: "心裡悶悶地想：「早知道就不要主動傳這麼多行了，下次我也簡短回就好。」",
        lights: { zhen: 1, shan: 0, shi: 0, yi: 0 },
        energy: -10, safety: -3, ledger: 2,
        os: "「（其實我收到時心裡很暖，只是沒打很多字而已）」",
        note: "因為一次簡短回覆就收回原本真誠的善意，太可惜也太耗電。"
      }
    ]
  },
  {
    id: 29,
    pool: "presence",
    category: "慶悅看見",
    label: "報告前夕",
    title: "《安靜組員默默統一好所有排版》",
    sender: "雲端簡報編輯紀錄",
    text: "報告前一天晚上打開共編簡報，發現平常在群組很少講話的一位組員，悄悄把全組二十頁亂七八糟的字體、行距跟頁碼全都統一調好了。",
    cardsA: [
      {
        id: "29A1", role: "best",
        text: "在群組標記他：「剛剛打開簡報嚇一跳，你把二十頁字體跟頁碼都統一好了，整個質感升級超多！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「哇…原本以為這種小細節不會有人發現，被看見真的超開心！」",
        note: "精準說出具體細節（慶悅語），讓默默付出的人覺得自己不是透明的。"
      },
      {
        id: "29A2", role: "funny",
        text: "「請問我們簡報裡是不是住了一隻半夜會自動對齊字體的排版小精靈？」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈小精靈剛好睡不著就順手調了一下！」",
        note: "可愛幽默的誇法，氣氛溫馨，如果直接點名謝謝他會更有被看見的感覺。"
      },
      {
        id: "29A3", role: "funny",
        text: "「這份簡報原本長得像五個不同宇宙拼在一起，現在瞬間變蘋果發表會等級耶！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈哈哪有到發表會等級啦，不過謝謝！」",
        note: "誇張比喻很好笑，但稍微漏掉感謝他默默花時間調行距與頁碼的辛苦。"
      },
      {
        id: "29A4", role: "subtle",
        text: "私訊跟他說：「謝謝你幫忙整理簡報，辛苦了喔！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 1 },
        energy: 2, safety: 6, ledger: 0,
        os: "「不會啦，小事而已！」",
        note: "有禮貌也很貼心，若能點出『字體與頁碼』這個具體細節會更動人。"
      },
      {
        id: "29A5", role: "subtle",
        text: "「天啊你根本是神仙組員！以後我們這組簡報收尾都要靠你罩了！」",
        lights: { zhen: 1, shan: 2, shi: 0, yi: 0 },
        energy: -4, safety: -5, ledger: 1,
        os: "「呃…我只是剛好順手調一下，聽起來好像之後都要固定我收尾了…」",
        note: "看似熱情誇獎，卻不小心綁上了未來的勞務期待，會讓對方壓力倍增。"
      },
      {
        id: "29A6", role: "subtle",
        text: "心裡覺得很感激，但怕突然在群組誇人顯得太肉麻，決定默默按個愛心就好。",
        lights: { zhen: 1, shan: 1, shi: 0, yi: 0 },
        energy: 0, safety: -3, ledger: 0,
        os: "「（調了一個半小時，好像沒人注意到那些細節…算了整齊就好）」",
        note: "把真誠的感謝藏在心裡，錯過了用一句省電愛語建立善緣的好機會。"
      }
    ],
    cardsB: [
      {
        id: "29B1", role: "best",
        text: "「明天上台前的測試檔我來負責轉 PDF 備份，大家早點睡吧！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「這組互相照應的感覺真棒！」",
        note: "用具體的小行動承接善意，不流於客套，合作氛圍瞬間升溫。"
      },
      {
        id: "29B2", role: "funny",
        text: "「我明天負責用最深情的眼神盯著投影機，祈禱它不要在我們上台時突然藍屏。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈哈好喔，那我明天就靠你的眼神護法了！」",
        note: "幽默緩和報告前緊張感，好笑歸好笑，記得還是要備份檔案喔！"
      },
      {
        id: "29B3", role: "funny",
        text: "「明天拿高分的話，教授應該要單獨幫你的頁碼對齊功力加五分！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈如果真的有加分就太好了！」",
        note: "輕鬆有趣的誇獎延續，氣氛很棒。"
      },
      {
        id: "29B4", role: "subtle",
        text: "附上一個真誠的大拇指貼圖，說聲「感謝神隊友，明天見！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 1 },
        energy: 2, safety: 7, ledger: 0,
        os: "「明天見！」",
        note: "簡潔輕盈不囉唆，收尾得剛剛好。"
      },
      {
        id: "29B5", role: "subtle",
        text: "順口補一句：「對了，第七頁標題好像可以再放大一點點，你方不方便順便調一下？」",
        lights: { zhen: 2, shan: 1, shi: 0, yi: 0 },
        energy: -4, safety: -8, ledger: 0,
        os: "「我才剛花一個半小時調完，馬上又收到新工單…」",
        note: "在對方剛主動付出完的當下立刻加碼要求，容易瞬間澆熄善意。"
      },
      {
        id: "29B6", role: "subtle",
        text: "一直強調「這真的太麻煩你了，明天我一定請你喝星巴克才過意得去！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: -8, safety: 1, ledger: 2,
        os: "「真的不用破費啦，舉手之勞搞得這麼正式我反而很不好意思。」",
        note: "把正常的團隊互助硬變成沉重的人情債務，彼此都會變拘束。"
      }
    ]
  },
  {
    id: 30,
    pool: "presence",
    category: "無畏破冰",
    label: "並肩散步",
    title: "《買晚餐路上安靜了五分鐘》",
    sender: "一起下課走去吃飯的朋友",
    text: "剛上完三小時的課，你跟朋友並肩走去學校外面買晚餐，兩個人已經安靜走了五分鐘沒說話，夕陽剛好照在人行道上。",
    cardsA: [
      {
        id: "30A1", role: "best",
        text: "允許這段沉默自然存在，放鬆肩膀一起看著夕陽慢慢走。",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「上完三小時課腦袋超脹，能這樣安靜一起走真的好舒服！」",
        note: "留白的布施：不用每三秒填滿空氣，能自在共享沉默是最高段的節能。"
      },
      {
        id: "30A2", role: "funny",
        text: "突然轉頭問他：「我們剛剛連續五分鐘沒說話，算不算達成某種心電感應成就？」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈哈對啊，我剛剛用心電感應跟你說我想吃乾麵，你有收到嗎？」",
        note: "可愛又輕鬆的打破沉默方式，不過其實不打破也沒關係喔！"
      },
      {
        id: "30A3", role: "funny",
        text: "「你看今天的夕陽橘得好漂亮，長得超像我現在很想吃的蛋黃酥。」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈被你一講我也餓了，走快一點去吃飯！」",
        note: "超接地氣的吃貨聯想，笑果十足又沒壓力。"
      },
      {
        id: "30A4", role: "subtle",
        text: "輕輕問一句：「剛上完課好放空喔，你晚餐有想吃什麼嗎？」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 2, safety: 8, ledger: 0,
        os: "「真的超放空！走去吃巷口那家乾麵好了。」",
        note: "自然接回當下要做的事，不刻意、不尬聊，也很省電。"
      },
      {
        id: "30A5", role: "subtle",
        text: "心裡覺得安靜五分鐘好像有點乾，趕緊隨便找個剛剛看到的新聞話題聊起來。",
        lights: { zhen: 1, shan: 2, shi: 0, yi: 0 },
        energy: -8, safety: -3, ledger: 0,
        os: "「嗯嗯對啊…（其實我剛上完課好想放空，但還是禮貌接一下話）」",
        note: "把沉默誤判成冷場危機，硬擠話題反而讓兩個累了一下午的人更耗電。"
      },
      {
        id: "30A6", role: "subtle",
        text: "有點擔心地問他：「欸你看起來很安靜，是不是剛才上課太累或不開心？」",
        lights: { zhen: 1, shan: 2, shi: 0, yi: 0 },
        energy: -7, safety: -6, ledger: 0,
        os: "「沒有啦！我只是單純餓到放空，不要突然這麼緊張…」",
        note: "看似關心，實則帶著自我監控的不安，讓對方還得花力氣解釋沒事。"
      }
    ],
    cardsB: [
      {
        id: "30B1", role: "best",
        text: "走到店門口才笑著說：「能這樣安靜一起走路超放鬆的，走吧吃飯！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「我也覺得！跟你出來完全不用硬找話題！」",
        note: "一句真誠的看見，直接把『沉默』從尷尬認證為彼此的默契。"
      },
      {
        id: "30B2", role: "funny",
        text: "「我們剛剛省下來的講話電量，剛好全部拿來研究今天要不要加點一盤燙青菜。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 0 },
        energy: 1, safety: 5, ledger: 0,
        os: "「哈哈必須加點！再點一顆滷蛋！」",
        note: "很懂節能梗的可愛結尾，氣氛輕鬆愉快。"
      },
      {
        id: "30B3", role: "funny",
        text: "「恭喜我們兩位剛才成功解鎖『無聲同行五百公尺』稱號，點餐吧！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 1, safety: 4, ledger: 0,
        os: "「哈哈哈下次挑戰一公里不說話！」",
        note: "幽默好玩的小結尾，自在不尷尬。"
      },
      {
        id: "30B4", role: "subtle",
        text: "點完餐後自然聊起剛才課堂裡一個有趣的段落，有話就聊、沒話就專心吃。",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 3, safety: 8, ledger: 0,
        os: "「這頓飯吃得好輕鬆！」",
        note: "順其自然的對話節奏，不強求每一分鐘都要很精彩。"
      },
      {
        id: "30B5", role: "subtle",
        text: "全程默默在心裡檢討自己是不是太無聊不會帶氣氛，想說下次還是自己買回宿舍吃。",
        lights: { zhen: 1, shan: 0, shi: 0, yi: 0 },
        energy: -11, safety: -3, ledger: 0,
        os: "「（其實我覺得剛才並肩走滿開心的，下次還想再揪你耶）」",
        note: "因為腦袋裡的品管員太嚴格，差點親手關掉一段很舒服的友誼。"
      },
      {
        id: "30B6", role: "subtle",
        text: "為了彌補剛才沒找話題，進店後堅持要幫他加點小菜請客。",
        lights: { zhen: 0, shan: 2, shi: 0, yi: 0 },
        energy: -8, safety: 1, ledger: 2,
        os: "「欸不用特地請客啦，我們各付各的比較自在！」",
        note: "安靜並不是做錯事，不需要用破財請客來為沉默賠罪。"
      }
    ]
  }
);

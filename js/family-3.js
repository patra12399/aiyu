/* =========================================
   家庭版題庫 Part 3：餐桌破冰、慶悅看見與不留親情帳本（第 21–30 題）
   每步後台 6 張備選牌（1 best + 2 funny + 3 subtle）
   ========================================= */
window.AIYU_DATA = window.AIYU_DATA || { campus: [], work: [], family: [] };

window.AIYU_DATA.family.push(
  {
    id: 21,
    pool: "presence",
    category: "無畏破冰",
    label: "兩家聚餐",
    title: "《雙方親戚不熟飯桌空氣僵硬》",
    sender: "剛坐下來的兩家十人圓桌",
    text: "難得兩家親戚約在一起吃飯，長輩彼此還不太熟，第一道菜還沒上桌，大家客氣微笑卻沉默了快一分鐘。",
    cardsA: [
      {
        id: "F21A1", role: "best",
        text: "起身幫大家倒茶，笑著說：「這家餐廳的烏龍茶滿香的，大家先喝口熱茶，聽說今天的招牌雞湯超好喝！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「有熱茶拿在手上、又有菜色話題可以接，長輩們瞬間放鬆好多！」",
        note: "用倒茶（身施）加上零壓力的食物話題，自然解除滿桌拘束。"
      },
      {
        id: "F21A2", role: "funny",
        text: "「大家今天都穿得好正式喔，安靜到我都以為等一下會有司儀宣布開議！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈哈對啦不要這麼拘謹，輕鬆吃飯！」",
        note: "輕鬆自嘲能逗笑兩邊長輩，瞬間鬆開一點緊繃。"
      },
      {
        id: "F21A3", role: "funny",
        text: "「今天這桌唯一的任務就是把菜吃光，誰先客氣說不餓就罰多喝一碗湯喔！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈好喔，那我們就不客氣開動了！」",
        note: "可愛的餐桌規則破冰，長輩聽了滿開心的。"
      },
      {
        id: "F21A4", role: "subtle",
        text: "「大家難得見面，不然我們先請兩邊長輩各自自我介紹一下工作跟平常休閒好不好？」",
        lights: { zhen: 2, shan: 2, shi: 0, yi: 0 },
        energy: -7, safety: -7, ledger: 0,
        os: "「吃頓飯還要輪流自我介紹，感覺好像在開家長座談會…」",
        note: "過度正式的破冰流程反而讓不熟的長輩更緊張。"
      },
      {
        id: "F21A5", role: "subtle",
        text: "自己也跟著低頭一直盯著菜單研究，心想「等菜上來大家開始吃就自然會聊了」。",
        lights: { zhen: 1, shan: 1, shi: 0, yi: 0 },
        energy: -7, safety: -3, ledger: 0,
        os: "「（結果菜等了十分鐘才上，全桌乾坐著看杯子）」",
        note: "被動等待時其實越坐越焦慮，順手倒杯茶就能輕鬆化解。"
      },
      {
        id: "F21A6", role: "subtle",
        text: "趕快丟出一個新聞時事政治話題想讓長輩們熱烈討論起來。",
        lights: { zhen: 2, shan: 1, shi: 0, yi: 0 },
        energy: -6, safety: -10, ledger: 0,
        os: "「完蛋了兩邊長輩立場好像不一樣，氣氛從安靜瞬間變緊繃…」",
        note: "不熟的家庭聚餐聊政治，是史上風險最高的破冰地雷。"
      }
    ],
    cardsB: [
      {
        id: "F21B1", role: "best",
        text: "找兩邊長輩的共通點輕輕搭個橋：「對了，我媽跟阿姨平常都超愛去爬步道，你們一定很有話聊！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「喔你也喜歡去爬步道喔！哪一條風景最漂亮？」（立刻聊開，你徹底省電！）",
        note: "幫兩邊長輩接上共通點後就可以安心吃菜，超高明的省電搭橋術。"
      },
      {
        id: "F21B2", role: "funny",
        text: "「趁大家還沒開動，我先幫這桌菜拍張遺照，等等搶食大戰開始就來不及拍了！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈快拍快拍，拍完趕快吃！」",
        note: "輕鬆幽默的過場，氣氛活絡不冷場。"
      },
      {
        id: "F21B3", role: "funny",
        text: "「剛剛進來時我偷看隔壁桌那道魚超香，等一下魚一上桌我們全體起立致敬！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈哪有吃魚要起立的啦！」",
        note: "無害冷幽默，能讓飯桌多幾聲笑。"
      },
      {
        id: "F21B4", role: "subtle",
        text: "菜上桌後順手幫兩邊長輩先盛碗熱湯，接著就自然聽大家邊吃邊聊。",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 2, safety: 9, ledger: 0,
        os: "「這孩子真貼心又穩重！」",
        note: "話不多但行動到位，這就是最省電的身施。"
      },
      {
        id: "F21B5", role: "subtle",
        text: "覺得自己必須當全場主持人，整頓飯不斷找話題炒氣氛，飯都涼了沒吃兩口。",
        lights: { zhen: 0, shan: 2, shi: 0, yi: 0 },
        energy: -14, safety: 3, ledger: 2,
        os: "「你也快吃點菜啦，一直忙著幫我們接話都沒吃到飯…」",
        note: "把整桌氣氛全部扛成自己的 KPI，吃完只剩社交過勞。"
      },
      {
        id: "F21B6", role: "subtle",
        text: "聚餐結束回家後一直問伴侶：「剛剛我爸講那句話，你家人會不會覺得怪怪的？」",
        lights: { zhen: 1, shan: 1, shi: 1, yi: 0 },
        energy: -10, safety: -2, ledger: 0,
        os: "「根本沒人覺得怪啊，大家吃得超開心的，別自己嚇自己！」",
        note: "飯局都平安落幕了，腦袋還在事後放大鏡檢視，白白漏電。"
      }
    ]
  },
  {
    id: 22,
    pool: "presence",
    category: "慶悅看見",
    label: "默默付出",
    title: "《想稱讚不善表達的爸爸》",
    sender: "默默修好水龍頭的爸爸",
    text: "平常話很少的爸爸，趁週末默默把浴室漏水很久的水龍頭修好了，還把流理台擦乾、工具全都收得整整齊齊，正坐在客廳看電視。",
    cardsA: [
      {
        id: "F22A1", role: "best",
        text: "「爸，剛剛去浴室發現水龍頭完全不滴水了，連流理台都被你擦得超乾爽，真的很厲害耶！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「（嘴上說『小事啦』，但嘴角已經偷偷上揚到耳朵了！）」",
        note: "慶悅語：講出『不滴水＋擦乾爽』的具體細節，讓沉默的爸爸心裡超暖。"
      },
      {
        id: "F22A2", role: "funny",
        text: "「爸，浴室那個水龍頭原本半夜都在幫我打節拍，被你一修好我今晚終於不用聽免費滴水演奏會了！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 1 },
        energy: 1, safety: 6, ledger: 0,
        os: "「哈哈早就叫你跟我說了，現在安靜多了吧！」",
        note: "幽默又接地氣的感謝，不肉麻又能讓爸爸笑出來。"
      },
      {
        id: "F22A3", role: "funny",
        text: "「你修水龍頭的速度跟專業度，明天可以直接在門口掛一塊『水電急診室』招牌營業了！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 5, ledger: 0,
        os: "「哈哈掛什麼招牌啦，省一筆師傅錢而已！」",
        note: "俏皮誇獎很討喜，長輩聽了超有成就感。"
      },
      {
        id: "F22A4", role: "subtle",
        text: "「爸謝謝你修好水龍頭喔，辛苦了！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 1 },
        energy: 2, safety: 6, ledger: 0,
        os: "「嗯，不會啦。」",
        note: "簡短有禮，已經很不錯；若加上一個具體細節會讓爸爸更開心。"
      },
      {
        id: "F22A5", role: "subtle",
        text: "「哇爸你超棒超偉大的！你是全世界最萬能的超級老爸！」",
        lights: { zhen: 0, shan: 2, shi: 1, yi: 0 },
        energy: -4, safety: 1, ledger: 0,
        os: "「這孩子今天吃錯藥還是又想跟我要錢買什麼了…」",
        note: "對平常低調的台灣爸爸來說，過度浮誇反而顯得假假的。"
      },
      {
        id: "F22A6", role: "subtle",
        text: "心想「太好了不漏水了」，但覺得跟爸爸講感謝好肉麻，就走過去直接坐下看電視。",
        lights: { zhen: 1, shan: 1, shi: 0, yi: 0 },
        energy: 0, safety: -3, ledger: 0,
        os: "「（修了一個小時，也沒人發現…算了不漏水就好）」",
        note: "家人之間最常把感謝藏在心裡，其實平淡講一句事實就很有力量。"
      }
    ],
    cardsB: [
      {
        id: "F22B1", role: "best",
        text: "順手切一盤水果端到茶几上放著，不硬要他聊感性話題，陪他安靜看十分鐘新聞。",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「（心裡超滿足，這就是最舒服的父子／父女相處！）」",
        note: "用沉默爸爸最習慣的『安靜陪伴＋水果』回應善意，滿分默契。"
      },
      {
        id: "F22B2", role: "funny",
        text: "「為了感謝今天省下來的五百塊水電費，晚上飲料我請客，爸你要無糖綠還是烏龍？」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 1 },
        energy: 1, safety: 6, ledger: 0,
        os: "「哈哈無糖烏龍就好，不用買太貴的！」",
        note: "幽默又實際的小回饋，爸爸會超開心。"
      },
      {
        id: "F22B3", role: "funny",
        text: "「下次記得傳授我兩招換止水墊片的獨門武功，免得以後我搬出去只會對著水龍頭發呆！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 1 },
        energy: 1, safety: 6, ledger: 0,
        os: "「哈哈這個簡單啦，下次換的時候我教你！」",
        note: "滿足爸爸想被需要又愛教學的小心思，超暖。"
      },
      {
        id: "F22B4", role: "subtle",
        text: "「止水墊片是不是換新的了？難怪轉起來這麼緊實！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 2, safety: 8, ledger: 0,
        os: "「對啊！我去五金行找好久才找到剛好尺寸的！」",
        note: "一句內行的觀察直接打開爸爸的話匣子，共鳴感爆棚。"
      },
      {
        id: "F22B5", role: "subtle",
        text: "順口接著說：「對了爸，那陽台那個有點鬆掉的曬衣桿你明天也順便幫我鎖一下好不好？」",
        lights: { zhen: 2, shan: 1, shi: 0, yi: 0 },
        energy: -3, safety: -6, ledger: 0,
        os: "「我才剛坐下喝口茶，馬上又派新任務給我…」",
        note: "剛稱讚完立刻塞新工作，讓感謝聽起來像在開工單。"
      },
      {
        id: "F22B6", role: "subtle",
        text: "唸他：「這種水電小事花錢請師傅來修就好啦，你腰不好還蹲在浴室弄那麼久幹嘛！」",
        lights: { zhen: 2, shan: 2, shi: 0, yi: 0 },
        energy: -4, safety: -6, ledger: 0,
        os: "「好心幫家裡省錢修東西還被唸，早知道不修了…」",
        note: "心疼爸爸卻用責備口氣說出來，讓長輩的成就感瞬間歸零。"
      }
    ]
  },
  {
    id: 23,
    pool: "presence",
    category: "無畏破冰",
    label: "家庭群組",
    title: "《問中秋聚餐餐廳一片安靜》",
    sender: "八人家庭 LINE 群組",
    text: "距離中秋節剩兩週，媽媽在家庭群組問：「大家今年中秋想在家烤肉還是出去吃合菜？」已讀 7 人卻整整一天沒人回覆。",
    cardsA: [
      {
        id: "F23A1", role: "best",
        text: "「媽謝謝你先提醒！我個人偏向出去吃合菜，這樣你跟大家吃完都不用洗烤網跟收拾比較輕鬆！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「哇聽到不用洗烤網我就先加一百分！終於有人先講話了！」",
        note: "先看見主辦人的辛苦，並說出替大家減負的具體理由，瞬間打破僵局。"
      },
      {
        id: "F23A2", role: "funny",
        text: "「請問這個群組目前是在進行『誰先說話誰就負責生火』的沉默大挑戰嗎？」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈哈對啊我就是怕被叫去生火才不敢先回！」",
        note: "幽默戳破家庭群組沉默真相，瞬間笑出好幾個回覆。"
      },
      {
        id: "F23A3", role: "funny",
        text: "「我宣布：只要有冷氣吹、不用被煙燻到流眼淚，我去哪裡都舉雙手贊成！」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈我也是，秋天烤肉還是好熱，出去吹冷氣吃飯吧！」",
        note: "可愛又清楚表達偏好，大家很容易順勢跟進。"
      },
      {
        id: "F23A4", role: "subtle",
        text: "「我都可以喔，看爸媽跟大家想吃什麼我都配合！」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 0 },
        energy: -1, safety: 1, ledger: 0,
        os: "「（接下來又出現四個『都可以 +1』，媽媽還是不知道怎麼訂）」",
        note: "聽起來最乖最隨和，卻把決策跟找餐廳的壓力全留給媽媽。"
      },
      {
        id: "F23A5", role: "subtle",
        text: "「怎麼大家都已讀不回媽媽啊？再不訂位中秋節餐廳都要客滿了耶！」",
        lights: { zhen: 2, shan: 1, shi: 0, yi: 0 },
        energy: -5, safety: -7, ledger: 0,
        os: "「大家上班在忙還沒空回嘛，幹嘛在群組裡點名唸人…」",
        note: "想幫媽媽催進度，卻用責備語氣讓兄弟姊妹覺得不舒服。"
      },
      {
        id: "F23A6", role: "subtle",
        text: "心裡其實想出去吃，但怕喜歡烤肉的手足覺得掃興，乾脆繼續已讀等別人先表態。",
        lights: { zhen: 1, shan: 1, shi: 0, yi: 0 },
        energy: -6, safety: -3, ledger: 0,
        os: "「（結果拖到剩三天，熱門餐廳全都客滿了）」",
        note: "過度擔心意見不合而沉默，反而讓全家人最後沒得選。"
      }
    ],
    cardsB: [
      {
        id: "F23B1", role: "best",
        text: "「我先開一個投票放『在家烤肉』跟『兩家附近合菜』，大家明天中午以前按一下，確定後我來打電話訂位！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「太有效率了！按一下投票還有人幫忙訂位，超讚！」",
        note: "降低大家參與門檻加上明確承擔一個小步驟（訂位），省電又靠譜。"
      },
      {
        id: "F23B2", role: "funny",
        text: "「如果明天中午還沒有人投票，我就自動幫全體預約『在家一人吃兩顆柚子賞月』方案囉！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈哈不要啦我馬上投！」",
        note: "幽默設下幽默底線，超容易把潛水家人全逼出來。"
      },
      {
        id: "F23B3", role: "funny",
        text: "傳一張烤焦香腸的貼圖：「為了避免今年再次出現黑炭香腸，請各位踴躍投票！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈去年那根黑炭香腸誰烤的出來自首！」",
        note: "拿家庭共同回憶開玩笑，氣氛超溫馨。"
      },
      {
        id: "F23B4", role: "subtle",
        text: "「如果最後決定出去吃，我可以先找兩家好停車、長輩也愛吃的店貼上來給大家挑！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 2, safety: 8, ledger: 0,
        os: "「連停車都想到了真細心！」",
        note: "貼心周到又不會過度攬事，很棒的分工。"
      },
      {
        id: "F23B5", role: "subtle",
        text: "「沒關係啦，餐廳我找、訂位我打、這頓飯的錢也全部我來出就好，大家人到就行！」",
        lights: { zhen: 1, shan: 2, shi: 0, yi: 0 },
        energy: -14, safety: 3, ledger: 3,
        os: "「哇太破費了吧…（而且以後每次節日好像都變成你全包）」",
        note: "一時豪氣全包所有勞務與費用，長期下來很容易心生不平衡。"
      },
      {
        id: "F23B6", role: "subtle",
        text: "傳完提議後一直看誰還沒投票，心裡暗自記下「果然每次出力的都只有我」。",
        lights: { zhen: 1, shan: 0, shi: 0, yi: 0 },
        energy: -10, safety: -2, ledger: 2,
        os: "「（手足只是上班在開會還沒空滑手機而已…）」",
        note: "善意剛起頭就先打開了委屈帳本，讓過節還沒開始就先累了。"
      }
    ]
  },
  {
    id: 24,
    pool: "presence",
    category: "慶悅看見",
    label: "出門前發現",
    title: "《伴侶默默充好手機又備好傘》",
    sender: "已經先出門上班的伴侶",
    text: "早上起床趕著出門，發現伴侶昨晚睡前悄悄幫你把忘了插線的手機充到 100%，還在玄關門把掛了一把摺疊傘並留紙條「今天會下雨」。",
    cardsA: [
      {
        id: "F24A1", role: "best",
        text: "傳訊跟他說：「剛起床發現手機竟然是滿電，門把上還掛著傘，被你默默照顧到真的超暖！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「哈哈你有發現喔！出門記得帶傘不要淋濕了！」",
        note: "慶悅語：把發現的兩個具體小細節說出來，讓伴侶覺得貼心完全沒被當作理所當然。"
      },
      {
        id: "F24A2", role: "funny",
        text: "「請問家裡昨晚是不是有田螺姑娘偷偷進來幫我充手機跟掛雨傘？」",
        lights: { zhen: 1, shan: 2, shi: 2, yi: 1 },
        energy: 1, safety: 6, ledger: 0,
        os: "「哈哈田螺姑娘現在正在搭捷運上班喔，記得拿傘！」",
        note: "可愛又甜的居家幽默，伴侶看了會笑整天。"
      },
      {
        id: "F24A3", role: "funny",
        text: "「早上看到滿電 100% 加雨傘配對完成，覺得你根本是我的專屬生活管家 App 進階版！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 5, ledger: 0,
        os: "「哈哈進階版記得要按時續約喔！出門小心！」",
        note: "俏皮好笑，氣氛甜滋滋的。"
      },
      {
        id: "F24A4", role: "subtle",
        text: "傳一個「謝謝寶貝，你人真好！」加愛心貼圖。",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 1 },
        energy: 2, safety: 6, ledger: 0,
        os: "「不會啦，上班加油！」",
        note: "溫暖省電，若點出充電與掛傘的細節，感動度會更深一層。"
      },
      {
        id: "F24A5", role: "subtle",
        text: "心裡覺得很暖，但早上趕公車想說「反正晚上回家再說」，結果晚上聊別的就徹底忘了提。",
        lights: { zhen: 1, shan: 1, shi: 0, yi: 0 },
        energy: 0, safety: -3, ledger: 0,
        os: "「（還以為你根本沒發現我半夜幫你插充電線…）」",
        note: "感謝要趁新鮮說出來，花十秒傳一句就能讓對方開心一整天。"
      },
      {
        id: "F24A6", role: "subtle",
        text: "傳訊說：「謝謝幫我充電跟掛傘！不過這把傘有點重，我後來自己換帶小把的喔！」",
        lights: { zhen: 2, shan: 1, shi: 0, yi: 0 },
        energy: -2, safety: -5, ledger: 0,
        os: "「喔…好喔，那下次你自己挑傘好了…」",
        note: "剛道完謝立刻挑剔雨傘太重，不小心澆熄了對方貼心的小火花。"
      }
    ],
    cardsB: [
      {
        id: "F24B1", role: "best",
        text: "「今天上班加油！我晚上早點回去把衣服收進來，免得下雨噴濕！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「太棒了！互相照應的感覺真好！」",
        note: "用一個自然、做得到的小照應讓善意流動，不記帳也不客套。"
      },
      {
        id: "F24B2", role: "funny",
        text: "「為了報答滿電之恩，我宣布今晚洗碗時允許你指定背景音樂歌單！」",
        lights: { zhen: 1, shan: 2, shi: 2, yi: 0 },
        energy: 1, safety: 5, ledger: 0,
        os: "「哈哈好喔，我現在就來排歌單！」",
        note: "可愛又零成本的甜蜜回饋。"
      },
      {
        id: "F24B3", role: "funny",
        text: "「出門前看到你的貼心紙條，我今天的上班忍耐度瞬間從 30% 升到 80%！」",
        lights: { zhen: 1, shan: 2, shi: 2, yi: 1 },
        energy: 1, safety: 6, ledger: 0,
        os: "「哈哈這麼有用那我明天再寫一張！」",
        note: "甜度滿分的幽默回饋，伴侶超吃這套。"
      },
      {
        id: "F24B4", role: "subtle",
        text: "「你出門有沒有自己也帶傘呀？別只顧著幫我掛傘結果自己淋雨喔！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 2, safety: 8, ledger: 0,
        os: "「有帶啦！謝謝關心！」",
        note: "把關心雙向流動回去，簡單溫暖。"
      },
      {
        id: "F24B5", role: "subtle",
        text: "「你對我這麼好我都覺得欠你好多了，晚上我請你吃頓大餐補回來！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: -7, safety: 2, ledger: 2,
        os: "「一家人哪有什麼欠不欠的啦，不用這麼客氣！」",
        note: "伴侶間的日常照應不需要每次都『立刻還清』，自在接受也是三輪體空。"
      },
      {
        id: "F24B6", role: "subtle",
        text: "發完訊息後看他一小時沒已讀，心想「他是不是在忙，還是我剛剛沒誇夠多？」。",
        lights: { zhen: 1, shan: 1, shi: 1, yi: 0 },
        energy: -8, safety: 0, ledger: 0,
        os: "「（我剛好進早會沒帶手機啦！）」",
        note: "感謝送出去就圓滿了，不必盯著螢幕等對方的滿分回覆。"
      }
    ]
  },
  {
    id: 25,
    pool: "presence",
    category: "三輪放手",
    label: "家務心情",
    title: "《大掃除完家人只說「喔變亮了」》",
    sender: "剛回家的家人們",
    text: "週末你花了一整個下午把客廳地板拖得亮晶晶、沙發套也全洗過，家人回來只掃了一眼說「喔地板變亮了耶」，就各自去滑手機了。",
    cardsA: [
      {
        id: "F25A1", role: "best",
        text: "察覺心裡有點失落，輕輕提醒自己：「客廳變乾淨我自己待著也最舒服，不用等掌聲才算有價值。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「（其實家人踩在乾淨地板上心裡很舒服，只是嘴笨不太會誇獎）」",
        note: "三輪體空：看見自己想被誇獎的念頭，不責怪自己，也不把它變成家庭帳本。"
      },
      {
        id: "F25A2", role: "funny",
        text: "笑著大聲宣布：「各位旅客請注意，本客廳剛剛完成打蠟級清潔，現在起開放免門票參觀！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 1 },
        energy: 1, safety: 6, ledger: 0,
        os: "「哈哈哈哇連沙發套都洗了喔！真的超乾淨，辛苦啦！」",
        note: "用輕鬆搞笑的方式讓家人看見你的辛苦，零委屈還能換來全場掌聲！"
      },
      {
        id: "F25A3", role: "funny",
        text: "在心裡替自己頒發一張「本週居家閃亮大使」獎狀，決定倒杯冰飲料坐沙發享受乾淨客廳。",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 2, safety: 3, ledger: 0,
        os: "「（自己先享受乾淨客廳，超會照顧自己心情！）」",
        note: "可愛的自我獎勵，比悶著生氣開心一百倍。"
      },
      {
        id: "F25A4", role: "subtle",
        text: "直接笑著跟家人分享：「對啊！我還順便把沙發套全洗了，坐起來是不是很香？」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 2, safety: 8, ledger: 0,
        os: "「真的有洗衣精的香味耶！你弄一下午一定超累，謝謝你！」",
        note: "想被看見可以直接溫和地說出來，不必讓家人猜你的內心戲。"
      },
      {
        id: "F25A5", role: "subtle",
        text: "故意語帶嘆氣說：「我從兩點拖到五點腰都快斷了，結果大家回來連句辛苦了都沒有…」",
        lights: { zhen: 2, shan: 0, shi: 0, yi: 0 },
        energy: -8, safety: -9, ledger: 2,
        os: "「啊對不起謝謝你辛苦了…（被情緒勒索道謝，氣氛突然變超僵）」",
        note: "帶著委屈討來的稱讚，只會讓整個原本清爽的客廳瞬間充滿壓力。"
      },
      {
        id: "F25A6", role: "subtle",
        text: "心裡悶悶不樂：「反正我做得再累也沒人珍惜，以後我再也不主動大掃除了。」",
        lights: { zhen: 1, shan: 0, shi: 0, yi: 0 },
        energy: -11, safety: -4, ledger: 2,
        os: "「（家裡氣氛莫名降溫，家人完全不知道自己哪裡惹你生氣）」",
        note: "付出後沒收到預期回報就氣到關機，是最傷身也傷感情的內耗。"
      }
    ],
    cardsB: [
      {
        id: "F25B1", role: "best",
        text: "先開開心心在乾淨沙發上躺平追劇休息，下次大掃除前直接約家人一起分工合作。",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「下次一起掃更快！今天辛苦你了！」",
        note: "不記過去的舊帳，同時帶著智慧調整未來的家務分工。"
      },
      {
        id: "F25B2", role: "funny",
        text: "「既然我負責把客廳變這麼亮，那今晚的晚餐外送費我宣布由客廳受益人共同贊助！」",
        lights: { zhen: 1, shan: 2, shi: 2, yi: 1 },
        energy: 1, safety: 5, ledger: 0,
        os: "「哈哈完全合理！想吃什麼快點！」",
        note: "幽默又大方地提出獎勵，不委屈自己也不傷和氣。"
      },
      {
        id: "F25B3", role: "funny",
        text: "「提醒大家，這塊地板目前反光係數極高，請穿著乾淨室內拖鞋小心滑行！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 1, safety: 4, ledger: 0,
        os: "「哈哈遵命！馬上換拖鞋！」",
        note: "輕鬆有趣的居家互動，順便提醒大家維持整潔。"
      },
      {
        id: "F25B4", role: "subtle",
        text: "泡杯熱茶坐下來，享受自己整理的清爽空間，不去計較誰說了幾句謝謝。",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 3, safety: 8, ledger: 0,
        os: "「（心情平靜又自在！）」",
        note: "把焦點從『別人的掌聲』收回到『我喜歡乾淨的家』，最省電。"
      },
      {
        id: "F25B5", role: "subtle",
        text: "接下來整個晚上只要看到誰掉了一點餅乾屑，就立刻緊盯並嚴厲提醒「剛剛才拖過耶！」。",
        lights: { zhen: 2, shan: 0, shi: 0, yi: 0 },
        energy: -8, safety: -8, ledger: 2,
        os: "「弄這麼乾淨結果大家連坐著吃點心都戰戰兢兢，好像住博物館…」",
        note: "因為內心覺得委屈，反而把乾淨的家變成了讓人緊繃的警戒區。"
      },
      {
        id: "F25B6", role: "subtle",
        text: "一邊吃晚飯一邊不經意重複提三次「今天沙發套真的好難套回去喔」。",
        lights: { zhen: 1, shan: 1, shi: 0, yi: 0 },
        energy: -7, safety: -4, ledger: 2,
        os: "「（聽出你在暗示想被稱讚，但這樣迂迴反而有點壓力）」",
        note: "與其迂迴暗示，不如大方直接說或灑脫放下，都比反覆提醒輕鬆。"
      }
    ]
  },
  {
    id: 26,
    pool: "presence",
    category: "三輪放手",
    label: "長輩圖回應",
    title: "《傳長訊關心只收到早安荷花圖》",
    sender: "爸媽（LINE 對話）",
    text: "天冷了你特地寫了三行溫暖訊息叮嚀爸媽加衣服、問他們最近膝蓋好點沒，隔了一小時只收到一張閃亮亮的「早安・平安喜樂」荷花長輩圖。",
    cardsA: [
      {
        id: "F26A1", role: "best",
        text: "笑著讀懂長輩的語言：「對爸媽來說，挑一張最漂亮的荷花圖回傳，就是他們表達平安跟愛的方式！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「（我可是從相簿裡挑了半天才選到這張最喜氣的荷花圖回你呢！）」",
        note: "不要求家人用跟自己一樣的文字長度回應，這就是最溫柔的『不設劇本』。"
      },
      {
        id: "F26A2", role: "funny",
        text: "看著那張金光閃閃的荷花圖心想：「太好了，爸媽的早安圖庫存依然充足，代表身體非常健康！」",
        lights: { zhen: 1, shan: 2, shi: 2, yi: 1 },
        energy: 2, safety: 5, ledger: 0,
        os: "「（沒錯！只要每天還有長輩圖收，就是最好的平安報到！）」",
        note: "超可愛的現代親子解讀法，一秒笑出來完全不內耗。"
      },
      {
        id: "F26A3", role: "funny",
        text: "順手把這張荷花圖存起來，心想「字體配色這麼大膽，長輩界的平面設計美學果然無人能敵」。",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 1, safety: 3, ledger: 0,
        os: "「哈哈好喔，欣賞長輩美學也是一種修行！」",
        note: "幽默無害，輕鬆化解失落。"
      },
      {
        id: "F26A4", role: "subtle",
        text: "想說爸媽打字本來就比較慢、眼睛看小字吃力，回張貼圖代表有看到也有收下關心就好。",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 3, safety: 8, ledger: 0,
        os: "「（真的，手機鍵盤太小打字好累，傳張圖最快了！）」",
        note: "體諒長輩使用手機的實際限制，自然就不會覺得被敷衍。"
      },
      {
        id: "F26A5", role: "subtle",
        text: "有點失落再追問：「你們到底有沒有看我上面問的膝蓋狀況呀？怎麼只回早安圖？」",
        lights: { zhen: 2, shan: 1, shi: 0, yi: 0 },
        energy: -6, safety: -6, ledger: 1,
        os: "「有看啦有看啦，只是打字慢想說先回張圖，幹嘛這麼急…」",
        note: "帶著『你怎麼沒照我期待回覆』的責怪感，反而讓溫馨問候變質。"
      },
      {
        id: "F26A6", role: "subtle",
        text: "心想「寫這麼多行也沒回應，以後過節傳個貼圖就好不用寫那麼長了」。",
        lights: { zhen: 1, shan: 0, shi: 0, yi: 0 },
        energy: -8, safety: -4, ledger: 2,
        os: "「（其實爸媽把你那三行溫暖訊息反覆看了三次，心裡開心一整天！）」",
        note: "把長輩打字慢誤解為不在乎，差點白白收回原本很美的關心。"
      }
    ],
    cardsB: [
      {
        id: "F26B1", role: "best",
        text: "回傳一個可愛的大微笑貼圖，或晚上有空直接打三分鐘語音電話聽聽他們聲音。",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「接到你電話超開心的！聽聲音比打字清楚多了！」",
        note: "順應長輩最輕鬆的溝通管道，三分鐘電話勝過一百行文字。"
      },
      {
        id: "F26B2", role: "funny",
        text: "也從相簿挑一張字超大的「天冷加衣・萬事如意」自製長輩圖回敬他們！",
        lights: { zhen: 1, shan: 2, shi: 2, yi: 1 },
        energy: 2, safety: 6, ledger: 0,
        os: "「哈哈這張圖哪裡找的，字夠大我看得超清楚！」",
        note: "用長輩最愛的語言互動，歡樂又有愛。"
      },
      {
        id: "F26B3", role: "funny",
        text: "傳一則五秒語音：「報告爸媽，荷花已平安簽收，記得穿外套喔！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 1 },
        energy: 2, safety: 6, ledger: 0,
        os: "「哈哈好啦有穿外套了！」",
        note: "語音好懂又幽默，長輩聽了笑呵呵。"
      },
      {
        id: "F26B4", role: "subtle",
        text: "輕鬆回一句「平安喜樂！天冷記得穿暖喔」，接著就放心去忙自己的事。",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 3, safety: 8, ledger: 0,
        os: "「你也穿暖一點喔！」",
        note: "簡短輕盈不糾結，非常省電。"
      },
      {
        id: "F26B5", role: "subtle",
        text: "認真教導爸媽：「下次要回我問題時，可以用語音輸入法直接講字，不要只傳圖片啦！」",
        lights: { zhen: 2, shan: 2, shi: 0, yi: 0 },
        energy: -5, safety: -5, ledger: 0,
        os: "「語音輸入常常辨識成怪字很麻煩嘛…」",
        note: "溫馨問候突然變成手機操作課，稍微掃了一點興。"
      },
      {
        id: "F26B6", role: "subtle",
        text: "擔心他們是不是其實膝蓋很痛才不敢寫，整天焦慮狂刷手機等他們再回訊。",
        lights: { zhen: 1, shan: 2, shi: 0, yi: 0 },
        energy: -10, safety: 0, ledger: 0,
        os: "「（如果真的擔心，直接打兩分鐘電話問最省電，別在腦中亂猜！）」",
        note: "沒確認事實就在腦內預演壞狀況，最容易白白耗盡精神。"
      }
    ]
  },
  {
    id: 27,
    pool: "presence",
    category: "三輪放手",
    label: "過年送禮",
    title: "《挑很久的禮物被長輩說浪費錢》",
    sender: "嘴硬心軟的爸媽",
    text: "過年你挑了好久買了一台不錯的按摩枕送爸媽，結果他們拆開笑著唸了一句：「買這個幹嘛啦，家裡又不是缺東西，年輕人賺錢辛苦不要亂花錢！」",
    cardsA: [
      {
        id: "F27A1", role: "best",
        text: "讀懂長輩的潛台詞：「『不要亂花錢』其實是他們心疼我賺錢辛苦，不代表不喜歡這份心意。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「（沒錯！爸媽嘴上唸浪費錢，其實心裡甜滋滋的！）」",
        note: "看見華人長輩『嘴唸心疼』的表達方式，不把這句話當成否定。"
      },
      {
        id: "F27A2", role: "funny",
        text: "笑說：「放心啦，這台我有挑過特價的，而且按起來超舒服，不信你先試坐五分鐘再罵我！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 1 },
        energy: 1, safety: 7, ledger: 0,
        os: "「哈哈好啦我試按看看…欸這個力道還真不錯耶！」",
        note: "幽默又懂台灣長輩心理（講特價＋現場試用），一秒收服！"
      },
      {
        id: "F27A3", role: "funny",
        text: "「這不是亂花錢，這是我投資在兩位身上的健康基金，股息就是以後要繼續健健康康的！」",
        lights: { zhen: 1, shan: 2, shi: 2, yi: 1 },
        energy: 1, safety: 6, ledger: 0,
        os: "「哈哈哈很會講話喔！好啦收下了！」",
        note: "超甜的幽默回應，長輩聽了笑得合不攏嘴。"
      },
      {
        id: "F27A4", role: "subtle",
        text: "笑著說：「這台不算貴啦，看你們平常看電視肩頸常痠，想說剛好用得到！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 2, safety: 8, ledger: 0,
        os: "「你有注意到我們肩頸痠喔，真貼心！」",
        note: "平實說出送禮背後的細心觀察，溫暖又不給壓力。"
      },
      {
        id: "F27A5", role: "subtle",
        text: "有點受傷地回：「我挑了好幾個禮拜耶，每次買禮物給你們都只會唸浪費錢，真的很掃興…」",
        lights: { zhen: 2, shan: 1, shi: 0, yi: 0 },
        energy: -8, safety: -9, ledger: 2,
        os: "「唉唷我不是不喜歡啦，怎麼突然生氣了，我收下就是了…」",
        note: "期待對方照劇本大聲歡呼，沒收到就動氣，讓好好的送禮變尷尬。"
      },
      {
        id: "F27A6", role: "subtle",
        text: "硬強調：「這台超貴是日本名牌耶，網路上評價第一名，你們一定要每天用才划算！」",
        lights: { zhen: 2, shan: 1, shi: 0, yi: 0 },
        energy: -5, safety: -5, ledger: 2,
        os: "「買這麼貴喔？壓力好大，不用好像對不起你…」",
        note: "強調價錢並規定對方每天用，把一份心意變成了沉重功課。"
      }
    ],
    cardsB: [
      {
        id: "F27B1", role: "best",
        text: "順手幫他們插好插頭示範開關在哪裡，接著就灑脫放手，不每天追蹤「你們今天有沒有按」。",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「用起來好方便！謝謝你，沒壓力真好！」",
        note: "三輪體空：禮物送出去、教會怎麼開關就圓滿，把使用權徹底還給他們。"
      },
      {
        id: "F27B2", role: "funny",
        text: "「如果你們真的不用也沒關係，那我週末回家就自己霸佔這台當專屬按摩椅！」",
        lights: { zhen: 1, shan: 2, shi: 2, yi: 0 },
        energy: 1, safety: 5, ledger: 0,
        os: "「哈哈哪有送人還要自己霸佔的啦，我會用啦！」",
        note: "輕鬆解套長輩的客氣，好玩無壓力。"
      },
      {
        id: "F27B3", role: "funny",
        text: "「這顆紅色按鈕按下去就會變熱，按錯也不會飛去外太空，放心大膽按！」",
        lights: { zhen: 1, shan: 2, shi: 2, yi: 0 },
        energy: 1, safety: 5, ledger: 0,
        os: "「哈哈好啦這麼簡單我會按！」",
        note: "幽默降低長輩對電器按鈕的恐懼，很貼心。"
      },
      {
        id: "F27B4", role: "subtle",
        text: "「放在沙發這邊，晚上看八點檔順便靠著按十五分鐘很剛好喔！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 2, safety: 8, ledger: 0,
        os: "「看電視剛好用得到，放這裡真方便！」",
        note: "自然融入長輩日常習慣，實用度立刻大增。"
      },
      {
        id: "F27B5", role: "subtle",
        text: "接下來每次回家第一句就問：「上次送的按摩枕你們有沒有每天拿出來用啊？」",
        lights: { zhen: 2, shan: 1, shi: 0, yi: 0 },
        energy: -7, safety: -5, ledger: 2,
        os: "「（有啦有啦！其實放著有時忘記，每次被抽查好有壓力）」",
        note: "送完禮還定期查帳，讓禮物變成另一份功德債。"
      },
      {
        id: "F27B6", role: "subtle",
        text: "心裡暗自決定：「反正買東西都不討好，明年過年直接包現金什麼都不挑了。」",
        lights: { zhen: 1, shan: 1, shi: 0, yi: 0 },
        energy: -6, safety: -3, ledger: 1,
        os: "「（其實爸媽晚上偷偷拿出來按得超開心，還跟鄰居炫耀是你買的呢！）」",
        note: "沒聽懂長輩的嘴硬心軟，差點誤會了一場雙向的愛。"
      }
    ]
  },
  {
    id: 28,
    pool: "presence",
    category: "無畏破冰",
    label: "接送放學",
    title: "《跟青少年孩子並肩走回家很安靜》",
    sender: "剛下補習班的青少年孩子",
    text: "晚上九點半去接補習班下課，孩子背著沉重書包、戴著一邊耳機跟你並肩走回家，一路上只回「嗯」、「還好」，顯然不太想多聊。",
    cardsA: [
      {
        id: "F28A1", role: "best",
        text: "允許孩子安靜放空，不連環追問學校表現，放慢腳步陪他安靜走這段路。",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「上完三小時補習腦袋超炸，不用一直回答問題真的好放鬆…」",
        note: "留白的布施：青少年最珍貴的安全感，就是『在爸媽身邊不必一直被考核』。"
      },
      {
        id: "F28A2", role: "funny",
        text: "「我看你現在的眼神已經進入省電待機模式，那這段路我負責幫你看紅綠燈，你負責放空！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 1 },
        energy: 2, safety: 7, ledger: 0,
        os: "「哈哈謝謝，我真的累到快變機器人了。」",
        note: "幽默又懂青少年的語氣，既不逼話又讓人覺得被看見。"
      },
      {
        id: "F28A3", role: "funny",
        text: "「今天書包看起來重得像裝了兩塊磚頭，需要順路去便利商店買杯飲料壓壓驚嗎？」",
        lights: { zhen: 1, shan: 2, shi: 2, yi: 1 },
        energy: 1, safety: 6, ledger: 0,
        os: "「要！我想喝紅茶拿鐵！」",
        note: "可愛又接地氣的關懷，輕鬆打開一點點小互動。"
      },
      {
        id: "F28A4", role: "subtle",
        text: "輕輕問一句：「今天上課累壞了吧？回家想吃點宵夜嗎？」接著就尊重他安靜。",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 2, safety: 8, ledger: 0,
        os: "「有點累，回家吃個烤吐司就好，謝謝！」",
        note: "簡短關心生活起居不追問成績，溫度剛剛好。"
      },
      {
        id: "F28A5", role: "subtle",
        text: "「今天補習班小考考幾分？老師上課有沒有聽懂？怎麼一直不講話？」",
        lights: { zhen: 2, shan: 2, shi: 0, yi: 0 },
        energy: -6, safety: -10, ledger: 0,
        os: "「才剛走出補習班又要被抽考，好想把另一邊耳機也戴起來…」",
        note: "把關心全部變成成績問答，最容易把青少年越推越遠。"
      },
      {
        id: "F28A6", role: "subtle",
        text: "「跟爸媽走路怎麼還戴著耳機啊？整天滑手機聽音樂都不跟家人聊天！」",
        lights: { zhen: 2, shan: 1, shi: 0, yi: 0 },
        energy: -7, safety: -10, ledger: 0,
        os: "「我只是很累想聽首歌喘口氣，這樣也要被唸…」",
        note: "把孩子的自我充電誤讀成冷漠不孝，只會讓短短十分鐘回家路變成戰場。"
      }
    ],
    cardsB: [
      {
        id: "F28B1", role: "best",
        text: "回到家順手遞一杯溫水或熱牛奶放他桌上：「先去洗個熱水澡休息，想聊什麼隨時都在。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「（洗完澡吹完頭髮，反而自己走出房門跟你分享今天班上好笑的事！）」",
        note: "當家裡沒有防空警報時，孩子自然會在充完電後主動靠近你。"
      },
      {
        id: "F28B2", role: "funny",
        text: "「好，現在開放領取宵夜點單，本深夜食堂今晚只營業到十點半喔！」",
        lights: { zhen: 1, shan: 2, shi: 2, yi: 1 },
        energy: 1, safety: 6, ledger: 0,
        os: "「哈哈老闆我要一份蛋餅加起司！」",
        note: "可愛的深夜食堂梗，既不逼聊又充滿家的安全感。"
      },
      {
        id: "F28B3", role: "funny",
        text: "「你那邊耳機如果放到好聽的歌，改天有空也可以推薦一首給我更新一下歌單喔！」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 1 },
        energy: 1, safety: 5, ledger: 0,
        os: "「喔好啊，我最近在聽一個樂團還不錯…」",
        note: "帶著好奇而非批判靠近孩子的世界，輕鬆無壓。"
      },
      {
        id: "F28B4", role: "subtle",
        text: "「今天辛苦囉，回家早點洗洗睡，明天還要早起。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 1 },
        energy: 2, safety: 6, ledger: 0,
        os: "「嗯，晚安！」",
        note: "平實安穩、不囉唆的收尾，省電又自在。"
      },
      {
        id: "F28B5", role: "subtle",
        text: "回到家心裡有點失落，忍不住對伴侶嘆氣：「孩子長大了都不跟我們講話了…」",
        lights: { zhen: 1, shan: 1, shi: 1, yi: 0 },
        energy: -8, safety: -2, ledger: 1,
        os: "「（其實孩子只是上完晚課太累了，不是不愛爸媽！）」",
        note: "把孩子一時的疲累放大成『親子疏遠』，徒增自己的心理消耗。"
      },
      {
        id: "F28B6", role: "subtle",
        text: "進家門後立刻跟進他房間說：「我們坐下來談十分鐘，我覺得你最近好像有心事。」",
        lights: { zhen: 2, shan: 2, shi: 0, yi: 0 },
        energy: -7, safety: -8, ledger: 0,
        os: "「我真的只是累到想洗澡睡覺，被強制約談壓力好大…」",
        note: "出於愛卻選在孩子最疲憊的九點半強制深談，效果適得其反。"
      }
    ]
  },
  {
    id: 29,
    pool: "presence",
    category: "無畏破冰",
    label: "新成員來訪",
    title: "《剛進門的弟媳／妹婿在客廳很拘束》",
    sender: "第一次來家裡過年的新成員",
    text: "剛結婚的弟媳／妹婿第一次來家裡過年，穿著正式坐在客廳沙發邊緣，雙手放在膝蓋上顯得非常緊張，怕自己插不上話又怕幫不上忙。",
    cardsA: [
      {
        id: "F29A1", role: "best",
        text: "遞一杯溫茶笑著坐旁邊：「第一次來一定有點緊張，我們家平常都很隨興，你就當自己家輕鬆靠著沙發坐！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「呼…肩膀終於可以放下來了！有你這句話瞬間安心好多！」",
        note: "最高級的無畏施：送給新成員『在這裡不用緊繃表現』的放鬆空間。"
      },
      {
        id: "F29A2", role: "funny",
        text: "「別坐那麼筆直啦，你這樣坐害我們平常在沙發上攤成馬鈴薯的人很有罪惡感喔！」",
        lights: { zhen: 1, shan: 2, shi: 2, yi: 1 },
        energy: 1, safety: 6, ledger: 0,
        os: "「哈哈哈真的嗎？那我稍微放鬆一點坐好了！」",
        note: "用幽默自嘲幫新成員卸下壓力，一秒拉近距離。"
      },
      {
        id: "F29A3", role: "funny",
        text: "「先吃顆橘子壓壓驚，我們家沒有什麼神祕家規，唯一的規矩就是不能讓自己餓到！」",
        lights: { zhen: 1, shan: 2, shi: 2, yi: 1 },
        energy: 1, safety: 6, ledger: 0,
        os: "「哈哈這家規太棒了，謝謝！」",
        note: "可愛又溫暖的迎新破冰，長輩新人都喜歡。"
      },
      {
        id: "F29A4", role: "subtle",
        text: "熱情連問：「你在哪裡工作？平常休假喜歡做什麼？跟我們家弟弟／妹妹平常怎麼相處？」",
        lights: { zhen: 2, shan: 2, shi: 0, yi: 0 },
        energy: -7, safety: -8, ledger: 0,
        os: "「救命！怎麼像在過親家面試關卡，每一題都要想怎麼答才得體…」",
        note: "太熱情的連環提問會讓本來就緊張的新成員算力瞬間歸零。"
      },
      {
        id: "F29A5", role: "subtle",
        text: "怕給對方壓力，只遠遠微笑點頭說「歡迎喔」，就趕快躲回廚房忙不再過去講話。",
        lights: { zhen: 1, shan: 1, shi: 0, yi: 0 },
        energy: -2, safety: -6, ledger: 0,
        os: "「大家都在廚房忙，我一個人坐在客廳好尷尬，要不要進去幫忙又怕礙手礙腳…」",
        note: "留得太空反而讓新成員手足無措，一句溫和引導就能解救他。"
      },
      {
        id: "F29A6", role: "subtle",
        text: "笑說：「別客氣啦，進來廚房一起幫媽媽切菜比較快跟大家變熟喔！」",
        lights: { zhen: 1, shan: 2, shi: 0, yi: 0 },
        energy: -4, safety: -7, ledger: 0,
        os: "「可是我不太會切大菜，而且今天穿淺色衣服怕噴到油…」",
        note: "沒先問對方意願就把客人直接拉進廚房幹活，容易讓人更緊張。"
      }
    ],
    cardsB: [
      {
        id: "F29B1", role: "best",
        text: "「廚房那邊空間小我們弄就好，你安心在客廳看電視、滑手機或幫忙顧一下這盤橘子都行！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「太貼心了！幫我擋掉進廚房的壓力還說得這麼幽默！」",
        note: "直接幫新成員擋掉『該不該進廚房』的經典焦慮，超加分！"
      },
      {
        id: "F29B2", role: "funny",
        text: "「給你一個超重要的任務：幫我們測試客廳這台電視遙控器靈不靈敏，想看什麼台直接轉！」",
        lights: { zhen: 1, shan: 2, shi: 2, yi: 1 },
        energy: 1, safety: 6, ledger: 0,
        os: "「哈哈這個任務我可以勝任！」",
        note: "幽默給出一個零壓力的小角色，讓對方瞬間自在。"
      },
      {
        id: "F29B3", role: "funny",
        text: "「這是家裡的 Wi-Fi 密碼，我先交給你保管，想偷滑手機充電完全沒問題！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 1 },
        energy: 2, safety: 7, ledger: 0,
        os: "「給 Wi-Fi 密碼根本現代最高禮遇！太懂我了！」",
        note: "超實用的幽默體貼，堪稱現代版房舍施！"
      },
      {
        id: "F29B4", role: "subtle",
        text: "「洗手間在走廊盡頭左轉，茶壺裡有熱茶，有任何需要直接叫我就好！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 2, safety: 8, ledger: 0,
        os: "「講得好清楚，不用不好意思問廁所在哪太好了！」",
        note: "主動交代基本生活動線，細心又省電。"
      },
      {
        id: "F29B5", role: "subtle",
        text: "拉著他坐在一起翻出三本厚厚的家族老相簿，逐頁介紹二十幾位遠房親戚。",
        lights: { zhen: 2, shan: 2, shi: 0, yi: 0 },
        energy: -9, safety: -6, ledger: 0,
        os: "「已經介紹到第十五位叔公了，我臉盲快記不住了救命…」",
        note: "一次塞太多家族資訊，對第一次來訪的人來說負荷太重。"
      },
      {
        id: "F29B6", role: "subtle",
        text: "每隔十分鐘就跑出來問他：「會不會無聊？茶涼了嗎？真的不用客氣喔！」",
        lights: { zhen: 1, shan: 2, shi: 0, yi: 0 },
        energy: -9, safety: -3, ledger: 1,
        os: "「你不用一直跑出來招呼我啦，你越忙我越坐立難安…」",
        note: "過度殷勤反而讓對方覺得自己一直在添麻煩，自然就好。"
      }
    ]
  },
  {
    id: 30,
    pool: "presence",
    category: "三輪放手",
    label: "隔天清晨",
    title: "《和家人吵完架隔天在廚房遇到》",
    sender: "昨晚意見不合的家人",
    text: "昨晚跟家人為了小事各自講了重話，一覺醒來其實兩個人氣都消了，但隔天早上在廚房倒水遇到，空氣有點尷尬誰也不好意思先開口。",
    cardsA: [
      {
        id: "F30A1", role: "best",
        text: "放柔眼神自然先開口：「早安。昨晚我講話也有點太急，抱歉喔。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「呼…其實我昨晚也有點激動，謝謝你先開口！」",
        note: "放下『誰先低頭就輸了』的我執，短短十幾個字立刻讓家裡恢復溫暖。"
      },
      {
        id: "F30A2", role: "funny",
        text: "「早安！請問我們昨晚的冷戰合約現在可以申請提前無條件解約嗎？」",
        lights: { zhen: 1, shan: 2, shi: 2, yi: 1 },
        energy: 1, safety: 6, ledger: 0,
        os: "「哈哈好啦准許解約，昨晚我也有點太衝了！」",
        note: "可愛又給彼此台階的幽默破冰，一秒化解冷戰僵局。"
      },
      {
        id: "F30A3", role: "funny",
        text: "「我剛剛算了一下，繼續互不說話只會讓我們兩個人同時不知道冰箱牛奶是誰的，要不要先停火？」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 5, ledger: 0,
        os: "「哈哈好啦停火，牛奶是昨天新買的你可以喝！」",
        note: "生活化幽默能笑著結束冷戰，若順口表達一點歉意會更踏實。"
      },
      {
        id: "F30A4", role: "subtle",
        text: "假裝昨晚什麼都沒發生，自然問一句：「早啊，我剛煮好咖啡你要喝一杯嗎？」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 1 },
        energy: 2, safety: 7, ledger: 0,
        os: "「好喔謝謝！（台灣家庭超常用的遞台階方式，氣氛立刻暖起來）」",
        note: "用倒杯咖啡遞出和平訊號非常溫暖省電，若事後有空輕輕收尾昨晚的事更棒。"
      },
      {
        id: "F30A5", role: "subtle",
        text: "心裡覺得昨晚明明是對方先開始的，決定維持沉默繼續等他先來跟我道歉。",
        lights: { zhen: 1, shan: 0, shi: 0, yi: 0 },
        energy: -11, safety: -8, ledger: 2,
        os: "「（結果兩個人因為面子又僵持了整整三天，雙方都很難受）」",
        note: "緊抓著『誰對誰錯』的帳本不放，贏了面子卻輸掉好幾天的心情。"
      },
      {
        id: "F30A6", role: "subtle",
        text: "「早安。我昨晚想了一整晚，覺得還是要把昨天那件事的邏輯講清楚，其實你那時候…」",
        lights: { zhen: 2, shan: 1, shi: 0, yi: 0 },
        energy: -8, safety: -9, ledger: 1,
        os: "「一大早連早餐都還沒吃，又要從頭重開昨晚的辯論會嗎…」",
        note: "一大早還沒醒腦就急著翻回昨晚爭論對錯，很容易讓剛消的火又燒起來。"
      }
    ],
    cardsB: [
      {
        id: "F30B1", role: "best",
        text: "順手幫對方多烤一片吐司放盤子上：「先吃早餐吧，這件事過了就過了，別放著影響今天心情！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「謝謝你的吐司！今天能開開心心出門真好！」",
        note: "雁過寒潭：真誠和解後就不留殘影，用熱吐司開啟嶄新的一天。"
      },
      {
        id: "F30B2", role: "funny",
        text: "「來，這片烤得最均勻的吐司當作我的和平協議書，吃下去就正式生效喔！」",
        lights: { zhen: 1, shan: 2, shi: 2, yi: 1 },
        energy: 1, safety: 6, ledger: 0,
        os: "「哈哈好，那我立刻把協議書吃掉！」",
        note: "溫馨又好笑的居家儀式感，超療癒。"
      },
      {
        id: "F30B3", role: "funny",
        text: "「昨晚那場吵架我宣布列入歷史檔案封存，今天起全面切換回和平家庭模式！」",
        lights: { zhen: 1, shan: 2, shi: 2, yi: 0 },
        energy: 1, safety: 5, ledger: 0,
        os: "「哈哈好喔已切換！」",
        note: "輕鬆幽默的翻頁方式，氣氛立刻清爽。"
      },
      {
        id: "F30B4", role: "subtle",
        text: "「晚上有空我們再平靜把那件事的做法講好，早上先開開心心去上班吧！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 2, safety: 8, ledger: 0,
        os: "「好，晚上平靜聊一下就好，出門小心！」",
        note: "把『修補關係』與『解決問題』分開排程，成熟又有智慧。"
      },
      {
        id: "F30B5", role: "subtle",
        text: "補一句：「我先道歉了，不過以後你生氣的時候也不要講話那麼衝好不好？」",
        lights: { zhen: 2, shan: 1, shi: 0, yi: 0 },
        energy: -5, safety: -7, ledger: 1,
        os: "「聽起來你根本不是真心道歉，只是想趁機檢討我…」",
        note: "道歉後面緊接著『不過你也要…』，會讓前面那句善意瞬間失效。"
      },
      {
        id: "F30B6", role: "subtle",
        text: "雖然嘴上和好了，但接下來三天心裡還是反覆重播昨晚那句氣話，越想越悶。",
        lights: { zhen: 1, shan: 1, shi: 1, yi: 0 },
        energy: -11, safety: -1, ledger: 2,
        os: "「（外在早就和好了，只有你的心還停在昨晚的客廳）」",
        note: "記得『雁去潭不留影』，和解了就把心也一起帶回今天。"
      }
    ]
  }
);

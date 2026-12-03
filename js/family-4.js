/* =========================================
   家庭版題庫 Part 4：進階家庭情緒與界線（第 31–40 題）
   每步後台 6 張備選牌（1 best + 2 funny + 3 subtle）
   ========================================= */
window.AIYU_DATA = window.AIYU_DATA || { campus: [], work: [], family: [] };

window.AIYU_DATA.family.push(
  {
    id: 31, pool: "empathy", category: "慰喻接住", label: "長輩受騙",
    title: "《爸媽在網路上買到劣質商品好懊惱》",
    sender: "剛拆開一頁式廣告包裹的爸媽",
    text: "爸媽滑臉書買了一台號稱超強的「多功能掃地機」，拆開發現只是兩百塊的塑膠玩具，花了一千五百塊，正一臉懊惱自責說：「唉，我怎麼這麼傻被騙了…」",
    cardsA: [
      { id: "F31A1", role: "best", text: "「現在那些一頁式廣告影片都拍得超逼真，連年輕人都常踩雷，買到實物差這麼多真的會超氣又懊惱！」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「對嘛！影片裡吸得超乾淨哪知道寄來這麼輕，謝謝你沒笑我笨！」", note: "把問題歸因於『廣告手法太逼真』而非『長輩太傻』，立刻保住長輩自尊。" },
      { id: "F31A2", role: "funny", text: "「這台機器看起來超輕巧，應該不是用來掃地，是用來陪家裡貓咪追著跑的高級遙控玩具喔！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈花一千五買塑膠玩具真的好虧啦！」", note: "幽默自嘲能讓氣氛鬆一點，但沒先安撫長輩覺得自己很傻的自責。" },
      { id: "F31A3", role: "funny", text: "「恭喜我們家成功收藏到一件『現代網路廣告反面教材博物館』展品！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「哈哈這展品也太貴了吧，下次不敢亂點了！」", note: "搞笑調侃雖無惡意，但笑完長輩心裡還是悶悶的。" },
      { id: "F31A4", role: "subtle", text: "「我早就跟你們講過臉書一頁式廣告都是詐騙不要亂買，怎麼每次講都聽不進去！」", lights: { zhen: 2, shan: 0, shi: 0, yi: 0 }, energy: -7, safety: -11, ledger: 0, os: "「我已經夠懊惱了還被你罵『早跟你說過』，下次就算被騙大筆的也不敢告訴你！」", note: "『早就跟你說過』是家庭最傷感情的句型，會讓長輩以後有事不敢求助。" },
      { id: "F31A5", role: "subtle", text: "「才一千五而已啦沒關係，當作花錢買個教訓，以後網購前先問我一下就好！」", lights: { zhen: 2, shan: 2, shi: 1, yi: 1 }, energy: -2, safety: 2, ledger: 0, os: "「我知道才一千五，但就覺得自己很沒用連買東西都會被騙…」", note: "語氣不算重，但『花錢買教訓』仍略帶長輩被訓話的感覺。" },
      { id: "F31A6", role: "subtle", text: "「你當初下單的時候沒有先上網查一下評價嗎？貨到付款看到包裝那麼輕就應該直接拒收啊！」", lights: { zhen: 2, shan: 1, shi: 0, yi: 0 }, energy: -5, safety: -8, ledger: 0, os: "「我哪知道要查評價跟拒收，講得好像我故意要被騙一樣…」", note: "事後檢討操作步驟，對剛踩雷的長輩來說只是二次打擊。" }
    ],
    cardsB: [
      { id: "F31B1", role: "best", text: "「先別自責，我幫你查一下這家物流單有沒有七天退貨管道試著追看看；以後看到喜歡的新奇東西可以先截圖丟群組，我們一起幫你把關！」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「太好了！下次我先截圖丟群組讓大家一起看再買！」", note: "務實協助止損＋建立『一起把關』的安全網，讓長輩以後願意主動分享。" },
      { id: "F31B2", role: "funny", text: "「來，這台塑膠小飛碟先交給我保管，我拿去放書桌上當作提醒自己不要半夜衝動網購的吉祥物！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈拿去拿去，眼不見為淨！」", note: "可愛幽默的收尾，能幫長輩移開煩心物件。" },
      { id: "F31B3", role: "funny", text: "「我們現在立刻幫這台迷你機舉辦一場三秒鐘的退休典禮，感謝它幫我們上了一堂生動的防詐課！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「哈哈好啦退休吧！」", note: "輕鬆搞笑，但還沒幫忙確認能不能退貨止損。" },
      { id: "F31B4", role: "subtle", text: "「以後你要買什麼直接跟我講，我用我的帳號幫你買，你手機裡的網購廣告都不要再點了！」", lights: { zhen: 2, shan: 2, shi: 1, yi: 1 }, energy: -3, safety: 1, ledger: 1, os: "「好啦…（雖然是好意，但感覺好像被沒收了自主權）」", note: "出發點是保護，但直接禁止長輩自己點會讓他們覺得不被信任。" },
      { id: "F31B5", role: "subtle", text: "「沒關係啦，這筆一千五我轉給你補貼，下週我再自掏腰包買一台一萬多塊真正好用的掃地機器人送你！」", lights: { zhen: 0, shan: 2, shi: 0, yi: 0 }, energy: -12, safety: 2, ledger: 2, os: "「不用花這麼多錢啦，我買錯東西還要你破費我更過意不去…」", note: "用花大錢補貼掩蓋問題，既傷荷包又沒幫長輩建立防詐信心。" },
      { id: "F31B6", role: "subtle", text: "接著花半小時給爸媽上了一堂超嚴肅的網路詐騙案例簡報，規定他們背下五條口訣。", lights: { zhen: 2, shan: 2, shi: 0, yi: 0 }, energy: -8, safety: -6, ledger: 0, os: "「買錯一個小東西就要聽半小時講座，好有壓力喔…」", note: "太急著當場教育，把原本可以溫馨收尾的小插曲弄得氣氛沉重。" }
    ]
  },
  {
    id: 32, pool: "empathy", category: "慰喻接住", label: "懷孕育兒",
    title: "《剛生完小孩的家人覺得自己快失去自我》",
    sender: "在家顧嫩嬰好幾個月的家人／伴侶",
    text: "「每天都在餵奶、換尿布、哄睡，連好好洗個熱水澡的時間都沒有，看著鏡子覺得自己好像只剩『媽媽／爸爸』這個功能，完全不見了…」",
    cardsA: [
      { id: "F32A1", role: "best", text: "「24 小時繞著寶寶轉、連好好洗個澡都變成奢望，那種覺得自己被掏空的窒息感真的太累了。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「對…我真的很愛寶寶，但我也好想念以前可以好好當自己的感覺…」", note: "允許照顧者說出『好累、快不見了』的真實心情，不道德綁架。" },
      { id: "F32A2", role: "funny", text: "「嫩嬰根本是宇宙最強的高需求小老闆，每天不發薪水還要求 24 小時隨傳隨到！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈確實是史上最難搞小老闆，但我還是好想放個假喔…」", note: "幽默比喻能讓他笑一下，但深層的孤單與失落感仍需要被接住。" },
      { id: "F32A3", role: "funny", text: "「你現在的手臂肌力跟單手泡奶技巧，已經足以直接報名參加家政界奧運了耶！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「哈哈我不想拿奧運金牌，我只想好好睡滿六小時！」", note: "可愛誇獎，但沒對焦到對方想『找回自己』的渴望。" },
      { id: "F32A4", role: "subtle", text: "「當爸媽前面這一年本來就比較辛苦啦，看到寶寶可愛的笑容一切就都值得了！」", lights: { zhen: 1, shan: 2, shi: 0, yi: 0 }, energy: -3, safety: -8, ledger: 0, os: "「講得好像我只要覺得累、想找回自己，就是不夠愛小孩一樣…」", note: "看似溫馨的母愛／父愛金句，實則對筋疲力盡的照顧者造成情感消音。" },
      { id: "F32A5", role: "subtle", text: "「寶寶睡覺的時候你就跟著趕快一起睡啊，家事放著不要管就不會這麼累了！」", lights: { zhen: 2, shan: 2, shi: 0, yi: 0 }, energy: -4, safety: -7, ledger: 0, os: "「寶寶常常睡二十分鐘就醒，哪有那麼容易說睡就睡啊…」", note: "標準的局外人輕鬆解法，聽起來像在質疑對方不會分配時間。" },
      { id: "F32A6", role: "subtle", text: "「再忍耐一下啦，等小孩上幼稚園之後你就有大把自己的時間可以去逛街了！」", lights: { zhen: 2, shan: 2, shi: 1, yi: 0 }, energy: -2, safety: -4, ledger: 0, os: "「上幼稚園還有三年耶，我現在就快撐不住了…」", note: "畫太遠的大餅，對當下已經透支的人來說毫無緩解作用。" }
    ],
    cardsB: [
      { id: "F32B1", role: "best", text: "「這週六下午三個小時寶寶完全交給我顧，你手機開靜音，自己去咖啡廳看書、剪頭髮或純粹發呆，完全不用管我們！」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「天啊三個小時完全屬於自己的放風時間！我真的快感動哭了！」", note: "直接給出具體、無條件的『獨處放風時段』，勝過一千句辛苦了。" },
      { id: "F32B2", role: "funny", text: "「我等下幫你把浴室門口貼一張『SPA 貴賓室使用中，閒雜人等與嫩嬰止步』的牌子！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈聽起來不錯，那你確定你扛得住哭聲嗎？」", note: "有趣又可愛的點子，補上確切的換手時間會更踏實。" },
      { id: "F32B3", role: "funny", text: "「走，我們現在先點兩杯最邪惡的手搖飲外送，讓糖分先幫我們找回一點點人類尊嚴！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈好，我要微糖去冰加珍珠！」", note: "療癒小搞笑，能緩和當下心情，但長遠還是需要實際換手。" },
      { id: "F32B4", role: "subtle", text: "「你真的超棒的，有需要我搭把手的時候隨時跟我說一聲喔！」", lights: { zhen: 2, shan: 2, shi: 1, yi: 1 }, energy: -2, safety: 2, ledger: 0, os: "「每次都說隨時說，可是小孩是我們兩個的，還要我開口請你幫忙嗎…」", note: "把自己放在『被動協助者』角色，會讓主要照顧者覺得更加孤單。" },
      { id: "F32B5", role: "subtle", text: "「要不要趁機多看一點育兒書或上媽媽教室？跟其他家長交流一下心情會好很多！」", lights: { zhen: 2, shan: 2, shi: 0, yi: 0 }, energy: -4, safety: -6, ledger: 0, os: "「我已經滿腦子都是育兒了，我現在最不想看的就是育兒書啊…」", note: "對方想暫時脫離育兒角色，卻又塞給他育兒功課，完全反方向。" },
      { id: "F32B6", role: "subtle", text: "「不然這週我把工作全請假在家陪你一起盯小孩，這樣你就不會孤單了！」", lights: { zhen: 0, shan: 2, shi: 0, yi: 0 }, energy: -13, safety: 1, ledger: 2, os: "「不用整週請假啦，我只是需要每週有幾小時能安心喘口氣而已…」", note: "過度極端的做法難以持續，穩定規律的換手放風才走得長久。" }
    ]
  },
  {
    id: 33, pool: "empathy", category: "慰喻接住", label: "毛孩生病",
    title: "《家人因為家裡老狗生病很焦慮》",
    sender: "剛帶老狗看完獸醫回家的家人",
    text: "「剛剛獸醫說毛毛腎指數又變高了，要開始吃處方飼料跟定期回診，看牠越來越沒精神我真的好害怕…」",
    cardsA: [
      { id: "F33A1", role: "best", text: "「毛毛陪了我們十幾年，看到牠指數變高、沒精神，心裡一定又心疼又慌。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「對…我一想到牠年紀大了就忍不住想哭，謝謝你懂。」", note: "接住面對毛孩老化的心疼與恐懼，不急著理性分析壽命。" },
      { id: "F33A2", role: "funny", text: "「毛毛平常挑食得像美食評論家，等等牠發現換處方飼料，眼神大概會超震驚喔！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「哈哈牠一定會把碗推開瞪我啦…但我還是好擔心牠不吃。」", note: "溫柔的毛孩小幽默能稍微軟化氣氛，但焦慮感還在。" },
      { id: "F33A3", role: "funny", text: "「毛毛那麼貪吃，為了偷看我們晚餐吃什麼，牠一定會努力配合醫生乖乖吃藥的！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈希望牠為了偷看我們吃飯能更有精神！」", note: "可愛暖心的玩笑，能稍微沖淡一點害怕。" },
      { id: "F33A4", role: "subtle", text: "「狗狗十幾歲本來就差不多會開始退化啦，生老病死很自然，不要太難過！」", lights: { zhen: 2, shan: 1, shi: 0, yi: 0 }, energy: -3, safety: -8, ledger: 0, os: "「我當然知道生老病死很自然，但牠還沒走你就講這種話我好難受…」", note: "道理完全沒錯，但在剛看完診最害怕的當下說太冷酷。" },
      { id: "F33A5", role: "subtle", text: "「之前就說過不要一直偷餵牠吃人類的零食跟重口味食物，腎臟才會負擔這麼重啊！」", lights: { zhen: 2, shan: 0, shi: 0, yi: 0 }, energy: -6, safety: -11, ledger: 0, os: "「我已經夠自責難過了，你現在還怪我害牠生病…」", note: "在家人最脆弱時翻舊帳追責，殺傷力極強。" },
      { id: "F33A6", role: "subtle", text: "「這家獸醫看診費是不是很貴啊？處方飼料一包要多少錢，要不要多比價兩家醫院？」", lights: { zhen: 2, shan: 1, shi: 0, yi: 0 }, energy: -4, safety: -7, ledger: 0, os: "「牠生病我快嚇死了，你第一句竟然是在算醫藥費貴不貴…」", note: "焦點立刻滑向金錢比價，忽略了家人此刻滿滿的心疼。" }
    ],
    cardsB: [
      { id: "F33B1", role: "best", text: "「還好有提早檢查出來可以開始控制。以後餵藥跟定期回診我跟你一起輪流記時間，我們一起陪毛毛舒舒服服的！」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「有你一起分擔餵藥跟回診，我心裡踏實多了！」", note: "把『一個人害怕』變成『全家人一起照顧』，最有安全感的陪伴。" },
      { id: "F33B2", role: "funny", text: "「我現在就去練習怎麼把藥丸完美藏在飼料裡，保證讓毛毛以為在吃隱藏版大餐！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈毛毛超精明，祝你成功騙過牠！」", note: "輕鬆可愛的參與感，能稍微減輕焦慮。" },
      { id: "F33B3", role: "funny", text: "「從今天起毛毛正式升格為本家最高貴賓，沙發正中間的黃金寶座永久保留給牠！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈牠原本就已經霸佔沙發正中間了啦！」", note: "溫馨幽默，讓家裡氣氛不那麼沉重。" },
      { id: "F33B4", role: "subtle", text: "「那你記得照醫生寫的把餵藥時間貼在冰箱上，千萬不要漏吃喔！」", lights: { zhen: 2, shan: 2, shi: 1, yi: 1 }, energy: -2, safety: 1, ledger: 0, os: "「好啦我會記…（聽起來全部的照顧責任還是在我一個人身上）」", note: "只動口叮嚀沒一起分擔，容易讓對方覺得孤立無援。" },
      { id: "F33B5", role: "subtle", text: "「我上網查了一堆偏方保健品，晚上全部下單買回來給毛毛試試看！」", lights: { zhen: 0, shan: 2, shi: 0, yi: 0 }, energy: -9, safety: -4, ledger: 1, os: "「醫生剛剛才交代不要亂吃不明保健品以免傷腎耶！」", note: "焦慮驅動的亂買偏方，好心反而可能害了毛孩。" },
      { id: "F33B6", role: "subtle", text: "「你不要一直盯著牠看啦，你越緊張毛毛會感應到，牠反而更不舒服！」", lights: { zhen: 1, shan: 1, shi: 0, yi: 0 }, energy: -4, safety: -7, ledger: 0, os: "「所以我連擔心牠都有錯嗎…」", note: "叫正在擔心的人『不准緊張』，只會疊加雙層焦慮。" }
    ]
  },
  {
    id: 34, pool: "empathy", category: "慰喻接住", label: "財務焦慮",
    title: "《伴侶因為投資虧損一整晚悶悶不樂》",
    sender: "盯著股票 App 嘆氣的伴侶",
    text: "「這波回檔我之前買的那檔跌了快兩成，帳面虧了好幾萬，覺得自己超蠢怎麼沒早點賣…」",
    cardsA: [
      { id: "F34A1", role: "best", text: "「辛苦存的錢帳面突然縮水好幾萬，看著數字掉下來一定超心痛又懊惱。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「對啊…雖然還沒賣，但看到那個綠字真的心在滴血。」", note: "先接住虧錢的心痛與懊惱，不補刀『早叫你別買』。" },
      { id: "F34A2", role: "funny", text: "「沒關係，根據股市都市傳說，只要把手機螢幕倒過來看，那條線就瞬間變成一路狂飆了喔！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈哈倒過來看也太阿Q了啦，不過有稍微笑出來！」", note: "經典股民冷幽默能逗笑一下，但心痛感還需要溫柔承接。" },
      { id: "F34A3", role: "funny", text: "「聽說只要不點開 App 就不會發生量子觀測效應，我們今晚先把那顆圖示藏起來？」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈薛丁格的股票嗎？好像滿有道理的！」", note: "好玩又無害的物理冷笑話。" },
      { id: "F34A4", role: "subtle", text: "「我上次不是就提醒你不要單押這檔，分批買大盤比較穩嗎？現在跌這麼多怎麼辦？」", lights: { zhen: 2, shan: 0, shi: 0, yi: 0 }, energy: -6, safety: -11, ledger: 0, os: "「我已經覺得自己很蠢了，你還要當事後股神補刀…」", note: "『早跟你說過』在投資虧損時是最容易引發大吵的引信。" },
      { id: "F34A5", role: "subtle", text: "「跌兩成而已沒賣就不算賠啦，放著領股息當存股，遲早會漲回來的！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: -2, safety: 2, ledger: 0, os: "「萬一它漲不回來怎麼辦…我現在還是好焦慮。」", note: "看似豁達安慰，但稍微忽略了對方此刻想消化懊惱的心情。" },
      { id: "F34A6", role: "subtle", text: "「那你趕快研究一下要不要明天開盤直接停損啊，拖越久萬一跌更多更慘！」", lights: { zhen: 2, shan: 2, shi: 0, yi: 0 }, energy: -5, safety: -7, ledger: 0, os: "「你越催我明天停損我心跳越快，今晚完全不用睡了…」", note: "在晚上已經焦慮時催促做買賣決策，只會讓對方整晚失眠。" }
    ],
    cardsB: [
      { id: "F34B1", role: "best", text: "「還好這筆不是動到我們生活急用金。今晚先把看盤軟體關掉休息，明天頭腦清醒點再一起看看要續抱還是調整。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「對耶沒影響到生活費！好，先把手機放旁邊，明天冷靜再看！」", note: "穩住現實安全感（沒動到生活費）＋延後到清醒時再決策，超級定心。" },
      { id: "F34B2", role: "funny", text: "「為了配合今天股市的綠色主題，晚餐我決定幫你多夾兩口綠色花椰菜補補運氣！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈拜託不要再給我看到綠色了，換紅色番茄炒蛋好不好！」", note: "可愛的餐桌顏色梗，能讓伴侶笑出來。" },
      { id: "F34B3", role: "funny", text: "「走，我們去逛夜市花一百塊吃一碗豆花，體驗一下穩賺不賠的快樂投資！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈這筆豆花投資報酬率確實 100%！」", note: "幽默療癒，但別忘了給點財務安全感。" },
      { id: "F34B4", role: "subtle", text: "「以後要買單一股票前，我們先一起討論一下金額上限比較安全喔！」", lights: { zhen: 2, shan: 2, shi: 1, yi: 1 }, energy: -2, safety: 2, ledger: 0, os: "「嗯好啦…（剛賠錢就被立家規有點悶）」", note: "好規則，但等明天氣消再平靜討論會順耳許多。" },
      { id: "F34B5", role: "subtle", text: "「沒關係啦虧掉的錢我這個月幫你從我戶頭補一半進去，不要難過了！」", lights: { zhen: 0, shan: 2, shi: 0, yi: 0 }, energy: -11, safety: 1, ledger: 2, os: "「不用拿你的私房錢補我投資虧損啦，這樣我更有罪惡感…」", note: "過度承擔對方投資風險，反而讓財務界線變模糊。" },
      { id: "F34B6", role: "subtle", text: "「你看吧，我就說股票風險太高，以後乖乖把錢全部放銀行定存最保險！」", lights: { zhen: 1, shan: 1, shi: 0, yi: 0 }, energy: -4, safety: -7, ledger: 0, os: "「好了不要再唸了，我知道錯了行不行…」", note: "趁機說教與全盤否定，只會讓伴侶下次賠錢時選擇隱瞞。" }
    ]
  },
  {
    id: 35, pool: "empathy", category: "慰喻接住", label: "退休失落",
    title: "《剛退休的爸媽覺得每天無所事事》",
    sender: "退休一個月坐在客廳發呆的爸爸／媽媽",
    text: "「以前上班忙得要死一直想退休，結果真的退下來一個月，每天吃完早餐就不知道要幹嘛，覺得自己好像突然沒什麼用了…」",
    cardsA: [
      { id: "F35A1", role: "best", text: "「忙了三四十年突然整個生活節奏空下來，一時不知道怎麼安放時間，覺得空虛真的很正常。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「對啊！以前鬧鐘一響就有事做，現在突然閒下來心慌慌的。」", note: "看見長輩『從被需要到突然閒下來』的巨大轉換期失落，非常暖心。" },
      { id: "F35A2", role: "funny", text: "「你只是剛結束一場長達三十年的馬拉松，現在身體還在懷疑『真的不用再跑了嗎』！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈好像真的還沒適應不用跑喔！」", note: "形象可愛的比喻，能逗長輩笑，再多給一點陪伴感更好。" },
      { id: "F35A3", role: "funny", text: "「要不要先把每天下午三點睡午覺設成重要行程，讓行事曆看起來很充實？」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「哈哈我又不是貓，哪能每天光靠睡午覺度日啦！」", note: "俏皮幽默，但對長輩想找生活重心幫助不大。" },
      { id: "F35A4", role: "subtle", text: "「大家羨慕死你退休這麼清閒了好不好！有時間睡到自然醒、看電視多爽啊，怎麼還嫌無聊？」", lights: { zhen: 1, shan: 2, shi: 0, yi: 0 }, energy: -3, safety: -6, ledger: 0, os: "「你們年輕人覺得清閒很爽，可是一個人在家整天發呆真的很孤單…」", note: "用上班族的羨慕去否定退休者的空虛感，容易讓長輩把心事吞回去。" },
      { id: "F35A5", role: "subtle", text: "「你可以去報名社區大學學畫畫、學英文、去當志工啊，明明就有一堆事可以做！」", lights: { zhen: 2, shan: 2, shi: 0, yi: 1 }, energy: -4, safety: -5, ledger: 0, os: "「剛退休哪知道自己喜歡哪一種，一直塞課程好像在派作業…」", note: "太快丟出一堆行程清單，容易讓剛退下來的長輩覺得有壓力。" },
      { id: "F35A6", role: "subtle", text: "「那剛好你可以每天幫我們買菜煮晚飯、收包裹，這樣你每天就超忙超有事做了！」", lights: { zhen: 1, shan: 1, shi: 0, yi: 0 }, energy: -3, safety: -5, ledger: 1, os: "「我辛苦上班幾十年，退休不是為了當免費家管耶…」", note: "把長輩的空閒直接拿來填補家務，忽略了他需要屬於自己的生活樂趣。" }
    ],
    cardsB: [
      { id: "F35B1", role: "best", text: "「剛退休本來就需要幾個月慢慢抓新節奏，不用急著把每天塞滿。這週末我陪你去社區附近散步，順便看看有沒有你覺得有興趣的小活動？」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「有你週末陪我一起走走看看真好，心裡踏實多了！」", note: "允許長輩慢慢過渡＋提供具體的週末一起探索，零壓力又有陪伴。" },
      { id: "F35B2", role: "funny", text: "「趁現在有空，不如先開一個『尋找全區最好吃古早味早餐店』的長期研究計畫！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈這計畫滿有趣的，找到好吃的周末帶你去！」", note: "可愛有趣的小提議，氣氛很暖。" },
      { id: "F35B3", role: "funny", text: "「你先安心享受這個月當『全職沙發董事長』的蜜月期，下個月再決定要幹嘛！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈什麼沙發董事長啦！」", note: "幽默減壓，輕鬆好玩。" },
      { id: "F35B4", role: "subtle", text: "「我晚點上網幫你查幾張社區大學的課表傳給你，你有空慢慢挑一堂試試看！」", lights: { zhen: 2, shan: 2, shi: 1, yi: 1 }, energy: -2, safety: 3, ledger: 0, os: "「好喔謝謝你…（如果有人陪我去逛一次會比較不緊張）」", note: "熱心找資料不錯，但陪長輩踏出第一步會更有安全感。" },
      { id: "F35B5", role: "subtle", text: "「那我以後每天下班都排兩小時專程回家陪你聊天散步，保證你不無聊！」", lights: { zhen: 0, shan: 2, shi: 0, yi: 0 }, energy: -14, safety: 2, ledger: 2, os: "「你上班那麼累不用每天特地跑兩小時啦，這樣我反而心疼…」", note: "超出負荷的過度承諾，很難長久維持且容易彼此有壓力。" },
      { id: "F35B6", role: "subtle", text: "「多去公園跟其他退休阿伯阿姨聊天啊，待在家裡看電視真的很容易退化喔！」", lights: { zhen: 2, shan: 1, shi: 0, yi: 0 }, energy: -4, safety: -7, ledger: 0, os: "「才退休一個月就被說會退化，聽了心情更差了…」", note: "用恐嚇『會退化』來催長輩出門，只會加重他們對變老的焦慮。" }
    ]
  },
  {
    id: 36, pool: "empathy", category: "慰喻接住", label: "家庭意外",
    title: "《手足剛搬出去住覺得孤單又想家》",
    sender: "剛到外縣市工作租屋的弟妹",
    text: "「剛下班回到空蕩蕩的租屋處，連買個晚餐都要一個人吃，以前在家覺得很吵，現在真的自己住卻突然好想家…」",
    cardsA: [
      { id: "F36A1", role: "best", text: "「剛到陌生城市自己一個人住，下班回到安靜房間那種孤單感真的特別強烈。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「對…一開門沒有人聲的時候，突然超想念家裡的飯菜味。」", note: "精準說出外地獨居初期的安靜孤單，讓手足瞬間覺得被擁抱。" },
      { id: "F36A2", role: "funny", text: "「現在終於體會到以前爸媽在客廳把電視開超大聲，其實是一種免費的立體環繞防孤單系統了吧？」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈真的！我現在連爸媽看新聞的聲音都好想念喔！」", note: "幽默又帶點溫暖回憶，能笑一下，但想家的情緒還需要安撫。" },
      { id: "F36A3", role: "funny", text: "「你可以對著電風扇講話聽回音，假裝房間裡住了三位外星室友陪你吃晚餐？」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「哈哈這樣聽起來好像更淒涼了吧！」", note: "搞笑幹話，好玩但沒減輕孤單感。" },
      { id: "F36A4", role: "subtle", text: "「自己住多自由啊！不用被爸媽唸晚睡也不用搶浴室，過兩個禮拜你就會愛上獨居了！」", lights: { zhen: 2, shan: 2, shi: 1, yi: 0 }, energy: -2, safety: -3, ledger: 0, os: "「知道很自由啦，但此刻我就是很想家嘛…」", note: "急著強調獨居的好處，略過了當下想家的真實情感。" },
      { id: "F36A5", role: "subtle", text: "「誰叫你當初堅持要跑到外縣市工作，留在原本的城市住家裡不就沒這問題了？」", lights: { zhen: 2, shan: 0, shi: 0, yi: 0 }, energy: -5, safety: -10, ledger: 0, os: "「我只是想家講一句，有必要翻舊帳笑我當初的決定嗎…」", note: "事後諸葛的檢討，直接把脆弱的手足推遠。" },
      { id: "F36A6", role: "subtle", text: "「你可以去參加外面的運動社團或約新同事吃飯啊，多交點朋友就不會孤單了！」", lights: { zhen: 2, shan: 2, shi: 0, yi: 1 }, energy: -4, safety: -4, ledger: 0, os: "「才剛搬來第一週連路線都還沒熟，哪有那麼快交到能約吃飯的朋友…」", note: "標準解題模式，沒顧到剛搬來的適應期負荷。" }
    ],
    cardsB: [
      { id: "F36B1", role: "best", text: "「今晚吃飯要不要開著視訊跟我邊吃邊聊十分鐘？下個月連假一到就快回來吃大餐！」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「太好了！我現在把便當端出來，馬上接視訊！」", note: "用短短十分鐘的同步吃飯直接解救今晚的孤單，溫暖又不耗電。" },
      { id: "F36B2", role: "funny", text: "「我等下拍一張家裡客廳亂糟糟的沙發現場照傳給你，保證三秒治好你的思鄉病！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈我現在連亂糟糟的沙發都覺得很親切！」", note: "可愛的手足互虧，笑果不錯。" },
      { id: "F36B3", role: "funny", text: "「要不要我錄一段媽媽唸『怎麼還不去洗澡』的十秒語音檔，讓你每天晚上定時播放？」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈哈先不要，聽完我可能真的會哭出來！」", note: "超有畫面感的幽默，能逗笑手足。" },
      { id: "F36B4", role: "subtle", text: "「剛搬去新地方都是這樣啦，早點洗洗睡，明天上班忙起來就不會想那麼多了！」", lights: { zhen: 2, shan: 2, shi: 1, yi: 0 }, energy: -2, safety: -2, ledger: 0, os: "「嗯好喔晚安…（掛完還是覺得房間好安靜）」", note: "平淡收尾，沒給到當下的陪伴感。" },
      { id: "F36B5", role: "subtle", text: "「你忍著！我這週末直接請假坐高鐵下去找你住兩天陪你！」", lights: { zhen: 0, shan: 2, shi: 0, yi: 0 }, energy: -13, safety: 2, ledger: 2, os: "「欸高鐵票來回很貴而且你週末不是也要休息嗎，不用特地衝下來啦…」", note: "過度大動作奔波，既耗荷包體力也讓對方過意不去。" },
      { id: "F36B6", role: "subtle", text: "「千萬別跟爸媽講你想家喔，免得他們聽了整晚睡不著覺！」", lights: { zhen: 2, shan: 2, shi: 0, yi: 0 }, energy: -3, safety: -4, ledger: 0, os: "「知道啦…（聽起來連表達想家都要偷偷摸摸的）」", note: "無意間讓對方覺得連正常的想家情緒都需要藏起來。" }
    ]
  },
  {
    id: 37, pool: "empathy", category: "慰喻接住", label: "孩子受挫",
    title: "《孩子參加比賽沒得名躲在房間哭》",
    sender: "剛比完才藝／體育比賽的孩子",
    text: "孩子練習了好幾個月的比賽沒進前五名，回到家抱著棉被小聲哭著說：「我練那麼久還是輸給別人，我根本沒天分，下次不想比了…」",
    cardsA: [
      { id: "F37A1", role: "best", text: "「練了這幾個月那麼認真卻沒拿到名次，心裡一定又失望又委屈，想哭就先哭出來沒關係。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「（撲過來抱住你大哭一場，終於覺得沒得名也不會被失望看待）」", note: "允許孩子為盡力後的失落流淚，不急著灌輸『不要放棄』。" },
      { id: "F37A2", role: "funny", text: "「我覺得今天的評審老師大概忘記戴老花眼鏡出門了，不然怎麼沒看見你表現這麼亮眼？」", lights: { zhen: 0, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「哈哈才不是評審忘記戴眼鏡啦…我真的有地方沒做好。」", note: "想逗笑孩子但怪評審不太真實，孩子心裡其實分得出來。" },
      { id: "F37A3", role: "funny", text: "「沒拿到獎盃沒關係，媽媽／爸爸晚上頒一座『最強堅持獎』外加兩顆荷包蛋給你！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈謝謝，但我還是想要比賽那個亮晶晶的獎盃…」", note: "溫暖可愛的玩笑，能稍微軟化氣氛，但核心失望還沒被接住。" },
      { id: "F37A4", role: "subtle", text: "「不要哭了啦！比賽本來就有輸有贏，最重要的是過程不是名次，要學會面對失敗！」", lights: { zhen: 2, shan: 2, shi: 0, yi: 0 }, energy: -4, safety: -8, ledger: 0, os: "「我知道比賽有輸有贏，可是我現在就是好難過，連哭都不行嗎…」", note: "正確的人生大道理，但在孩子剛哭出來時急著說教，反而像禁止他難過。" },
      { id: "F37A5", role: "subtle", text: "「沒進前五名是因為你剛剛中間那段稍微緊張了點，沒關係我們明天開始加強練那段！」", lights: { zhen: 2, shan: 2, shi: 0, yi: 0 }, energy: -5, safety: -9, ledger: 0, os: "「我才剛哭完三分鐘又要開始排明天加強練習，真的不想練了…」", note: "跳過安慰立刻檢討失誤並排練，最容易澆熄孩子原本的熱愛。" },
      { id: "F37A6", role: "subtle", text: "「你不要氣餒嘛！我覺得你表現得比第一名還要好很多，你在我心裡永遠第一名！」", lights: { zhen: 0, shan: 2, shi: 1, yi: 0 }, energy: -2, safety: 1, ledger: 0, os: "「（其實孩子知道第一名真的厲害，過度誇張反而沒那麼真實）」", note: "不符事實的盲目誇獎，不如具體肯定他自己的進步更有力量。" }
    ],
    cardsB: [
      { id: "F37B1", role: "best", text: "「你這幾個月就算很累還是準時練習，這份認真比獎盃還珍貴。今天先不想下次比不比，先洗把臉，晚上去吃你最愛的義大利麵！」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「真的嗎？你沒有對我失望喔？好，我想吃奶油野菇麵！」", note: "具體看見過程的努力（慶悅）＋暫緩下次決定，讓孩子安心重拾信心。" },
      { id: "F37B2", role: "funny", text: "「走，我們去買兩支冰淇淋，把今天的眼淚跟緊張全部冰凍起來！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈好喔，我要巧克力口味！」", note: "輕鬆可愛的轉移注意力，但少了具體肯定他這幾個月的認真。" },
      { id: "F37B3", role: "funny", text: "「這禮拜宣布為『徹底放假週』，連練習簿都放假七天不准出來見人！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「耶！太好了！」", note: "有趣又減壓，孩子會開心。" },
      { id: "F37B4", role: "subtle", text: "「別灰心，等明天心情好一點，我們一起看比賽影片找找可以進步的地方好嗎？」", lights: { zhen: 2, shan: 2, shi: 1, yi: 1 }, energy: -2, safety: 2, ledger: 0, os: "「好吧…（剛哭完還不太想看比賽影片）」", note: "語氣溫和，但略早提到看影片檢討。" },
      { id: "F37B5", role: "subtle", text: "「沒關係不要哭，為了安慰你，週末爸爸／媽媽買那台你想要很久的新遊戲機送你！」", lights: { zhen: 0, shan: 2, shi: 0, yi: 0 }, energy: -9, safety: 2, ledger: 2, os: "「（用貴重禮物掩蓋挫折感，反而讓孩子沒機會學會消化失落）」", note: "用物質補償代替情緒陪伴，容易偏離原本的溫柔支持。" },
      { id: "F37B6", role: "subtle", text: "「既然這麼累又沒得名，那下學期我們就不要再花錢去上這堂才藝課好了。」", lights: { zhen: 1, shan: 0, shi: 0, yi: 0 }, energy: -4, safety: -9, ledger: 0, os: "「我只是難過隨口說說，我其實還是很喜歡學這個啊…」", note: "把孩子沮喪時的氣話當真，反而讓孩子感到被放棄。" }
    ]
  },
  {
    id: 38, pool: "boundary", category: "勝益界線", label: "長輩育兒",
    title: "《長輩偷餵小孩吃太多糖果餅乾》",
    sender: "疼孫心切的阿公／阿嬤",
    text: "剛吃完晚飯前，你看到阿公／阿嬤又笑咪咪塞了三顆糖果給小孩吃，之前提醒過快吃飯別吃甜的，小孩現在完全不想吃正餐了。",
    cardsA: [
      { id: "F38A1", role: "best", text: "笑著溫和開口：「媽／爸謝謝你這麼疼孫子！不過剛吃太多糖他現在正餐吃不下，我們把糖果改約在飯後當小獎勵好不好？」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「喔喔對啦飯前吃甜的真的會吃不下飯，那等他吃完飯我再給他一顆！」", note: "先肯定長輩疼孫的心意，再把規則改為『飯後給一顆』，保住長輩在孫子面前的好人角色！" },
      { id: "F38A2", role: "funny", text: "「阿公／阿嬤，你再繼續偷塞糖果，這隻小怪獸晚上電力充太滿，十一點還會在家裡跑馬拉松喔！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈哪會跑馬拉松，他精力本來就這麼好啦！」", note: "幽默提醒滿可愛，但沒明確約定飯後再給，下次可能還是照塞。" },
      { id: "F38A3", role: "funny", text: "「看來阿嬤這裡藏著全台灣存貨最齊全的秘密糖果銀行，連我都想排隊領一顆了！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈來來來，你也吃一顆！」", note: "氣氛超歡樂，但小孩飯前吃糖的問題完全沒解決。" },
      { id: "F38A4", role: "subtle", text: "「我之前不是講過很多次飯前不要給他吃糖嗎？這樣蛀牙又挑食，都是你們一直偷餵！」", lights: { zhen: 2, shan: 0, shi: 0, yi: 0 }, energy: -8, safety: -11, ledger: 0, os: "「吃兩顆糖而已講得好像我害孫子生病一樣，好啦以後我都不要管了！」", note: "當著小孩的面直接指責長輩，最容易引爆兩代育兒大戰。" },
      { id: "F38A5", role: "subtle", text: "怕當場講長輩會不高興，先笑著說「沒關係啦」，心裡卻對這餐飯越吃越悶。", lights: {"zhen":0,"shan":1,"shi":1,"yi":0}, energy: -13, safety: -8, ledger: 2, os: "「（不敢跟長輩溝通界線，最後把怨氣全出在無辜孩子身上）」", note: "壓抑對長輩的不滿卻轉嫁給孩子，全家都難受。" },
      { id: "F38A6", role: "subtle", text: "「醫生說小孩吃精緻糖會過動跟影響身高發育，網路上很多文章都這樣寫，你們要相信科學！」", lights: { zhen: 2, shan: 1, shi: 0, yi: 0 }, energy: -5, safety: -8, ledger: 0, os: "「你們以前小時候也是這樣吃糖長大的，哪有什麼問題…」", note: "拿權威說教硬壓長輩經驗，只會激起長輩的反彈心。" }
    ],
    cardsB: [
      { id: "F38B1", role: "best", text: "「我們家把飯後切好的甜水果或一顆小餅乾專門交給阿公／阿嬤發，小孩一定每天乖乖吃完飯找你領！」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「太棒了！那我每天負責切水果等他吃完飯來找我領！」", note: "把長輩變成『健康飯後獎勵官』，滿足疼孫心意又守住飲食原則，高明至極！" },
      { id: "F38B2", role: "funny", text: "「今天這三顆糖我們先當作特例，下次請阿公／阿嬤改發健康小葡萄當秘密武器喔！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈好喔，明天我去買無籽葡萄！」", note: "輕鬆幽默，氣氛不錯。" },
      { id: "F38B3", role: "funny", text: "「小寶貝你看，阿公／阿嬤的糖果要配三口青菜才能解鎖超能力喔！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈三口青菜換超能力，好！」", note: "可愛哄小孩招數，暫時解圍，但還沒跟長輩講好長期共識。" },
      { id: "F38B4", role: "subtle", text: "「以後家裡的糖果罐我統一收在高櫃子上，要吃的時候我們再一起拿喔！」", lights: { zhen: 2, shan: 2, shi: 1, yi: 1 }, energy: -2, safety: 2, ledger: 0, os: "「好喔收起來比較不會一直看到…（稍微有一點點被管制的感覺）」", note: "物理管控有效，但語氣若加上飯後獎勵角色會更讓長輩開心。" },
      { id: "F38B5", role: "subtle", text: "事後私下叫伴侶去跟長輩扮黑臉講重話，自己躲在房間不想面對。", lights: { zhen: 1, shan: 1, shi: 0, yi: 0 }, energy: -6, safety: -4, ledger: 1, os: "「（轉手傳話常常越傳越硬，反而更容易產生婆媳／翁婿誤會）」", note: "其實現場一句溫和笑語就能化解，不必搞成傳話大戰。" },
      { id: "F38B6", role: "subtle", text: "為了讓長輩開心，決定以後週末帶孩子回去就完全放飛不限制糖果，回家再自己焦慮牙齒。", lights: { zhen: 0, shan: 1, shi: 0, yi: 0 }, energy: -9, safety: 3, ledger: 2, os: "「（每次回婆家／娘家都像在憋氣忍耐，久了越來越不想帶小孩回去）」", note: "完全放棄界線換取表面和平，只會累積內耗。" }
    ]
  },
  {
    id: 39, pool: "boundary", category: "勝益界線", label: "教養分歧",
    title: "《伴侶管教小孩的方式跟你完全不同》",
    sender: "剛嚴厲唸完小孩的伴侶（晚上小孩睡後）",
    text: "晚餐時孩子打翻湯，伴侶當場很大聲兇小孩，你覺得太嚴厲了但當下沒反駁。晚上孩子睡著後，你想跟伴侶平靜溝通這件事。",
    cardsA: [
      { id: "F39A1", role: "best", text: "「我知道你剛剛是因為怕燙到才那麼急、講話變大聲，不過孩子嚇到一直在抖，我看了也有點心疼。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「其實我剛兇完也很後悔，當下真的只是嚇到怕他燙傷…」", note: "先看見伴侶急躁背後的保護心意，再說出自己的心疼，對方防備瞬間卸下。" },
      { id: "F39A2", role: "funny", text: "「剛才飯桌上你的獅吼功音量大概破紀錄了，連桌上的湯匙都嚇到跟著震動喔！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「哈哈好啦我知道我剛才太大聲了…（但還是有點被虧的感覺）」", note: "幽默切入能降低火藥味，但少了先同理他怕小孩燙到的擔心。" },
      { id: "F39A3", role: "funny", text: "「我們家今天一個演嚴厲教官、一個演慈祥路人，差點可以報名最佳反差雙人組！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「哈哈別開玩笑了啦，我剛才真的有點太兇…」", note: "輕鬆調侃能破冰，但還需要認真聊後續共識。" },
      { id: "F39A4", role: "subtle", text: "「你剛才打翻一碗湯而已幹嘛兇小孩那麼大聲？這樣對孩子心理影響很不好耶！」", lights: { zhen: 2, shan: 0, shi: 0, yi: 0 }, energy: -7, safety: -10, ledger: 0, os: "「我當時是怕熱湯燙到他才急啊！每次都好像我當壞人、你當好人！」", note: "一開口就指責伴侶傷小孩心理，會瞬間點燃伴侶的委屈與防衛。" },
      { id: "F39A5", role: "subtle", text: "「我看育兒專家書上都說不可以對小孩吼叫，要用正向教養跟溫和語氣引導！」", lights: { zhen: 2, shan: 1, shi: 0, yi: 0 }, energy: -5, safety: -8, ledger: 0, os: "「書上講得都很簡單啦，熱湯倒下來那一秒誰能像專家一樣微笑講道理…」", note: "拿專家理論當棍子打伴侶，容易顯得居高臨下。" },
      { id: "F39A6", role: "subtle", text: "怕講開又起爭執，先假裝沒事去洗澡，但心裡那道疙瘩放著沒說、連帶語氣也冷了半拍。", lights: {"zhen":0,"shan":1,"shi":1,"yi":0}, energy: -11, safety: -7, ledger: 2, os: "「（伴侶完全不知道你在冷戰什麼，家裡氣氛低氣壓兩天）」", note: "逃避溝通變成冷戰，既沒幫到孩子也傷了夫妻感情。" }
    ],
    cardsB: [
      { id: "F39B1", role: "best", text: "「以後遇到熱湯打翻這種緊急狀況，我們先確認沒燙傷、把場面穩下來，等你氣順了再一起跟孩子說怎麼端碗，好不好？」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「好，有這個默契我下次就不會因為太急又吼出來了，明天我也去抱抱孩子。」", note: "不翻舊帳，直接建立下次緊急狀況的『隊友默契』，最有效又溫暖。" },
      { id: "F39B2", role: "funny", text: "「下次誰在飯桌上快變身噴火龍的時候，另一個人就輕輕敲兩下杯子當作『冷靜倒數提醒鈴』！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈敲杯子當提醒鈴滿可愛的，成交！」", note: "可愛的夫妻默契暗號，輕鬆化解緊繃。" },
      { id: "F39B3", role: "funny", text: "「不然我們把家裡湯碗全部換成重得像啞鈴的防滑碗，從物理上終結打翻危機！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈這主意滿務實的喔！」", note: "幽默好笑，輕鬆舒緩氣氛。" },
      { id: "F39B4", role: "subtle", text: "「以後小孩犯錯的時候，我們兩個誰情緒比較穩就由誰來講，另外一個先去倒杯水！」", lights: { zhen: 2, shan: 2, shi: 1, yi: 1 }, energy: -1, safety: 4, ledger: 0, os: "「好喔這樣比較不會兩個人一起急！」", note: "務實不錯的換手原則。" },
      { id: "F39B5", role: "subtle", text: "「以後餐桌上幫小孩盛湯跟管教的事都交給我來就好，你專心吃飯別管了！」", lights: { zhen: 1, shan: 1, shi: 0, yi: 0 }, energy: -10, safety: -5, ledger: 2, os: "「你這樣講好像覺得我不配教小孩一樣…」", note: "把伴侶排除在教養外，不只自己過勞，也讓伴侶感到被否定。" },
      { id: "F39B6", role: "subtle", text: "「明天早上記得一定要去跟小孩正式道歉，不然他心裡會有陰影喔！」", lights: { zhen: 2, shan: 1, shi: 0, yi: 0 }, energy: -4, safety: -6, ledger: 0, os: "「我知道要跟孩子抱一下，不用用命令的口氣規定我…」", note: "用指揮口氣要求伴侶道歉，容易讓原本快講開的氣氛又硬掉。" }
    ]
  },
  {
    id: 40, pool: "boundary", category: "勝益界線", label: "家庭金錢",
    title: "《手足想借大筆錢投資卻沒詳細計畫》",
    sender: "興奮打電話來的哥哥／弟弟",
    text: "「欸我朋友揪了一個超賺的開店投資，差三十萬就湊齊，我們一家人你先借我周轉一下，年底賺錢一定連本帶利還你！」（這筆是你的緊急預備金）",
    cardsA: [
      { id: "F40A1", role: "best", text: "「聽起來你對這個機會滿有衝勁的，不過這三十萬是我留著當生活緊急預備金的，我自己的原則是不動用這筆錢做借貸投資。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「喔喔了解，緊急預備金確實不能亂動，沒關係我再想想別的辦法。」", note: "不潑對方冷水，直接清楚亮出『緊急預備金不可動』的客觀紅線。" },
      { id: "F40A2", role: "funny", text: "「我的存款帳戶如果聽到要一次提領三十萬，它大概會立刻啟動防禦機制把自己鎖起來喔！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「哈哈別開玩笑了，那二十萬行不行？一家人幫一下嘛！」", note: "用玩笑婉拒不夠堅定，遇到急著籌錢的家人反而會被繼續殺價。" },
      { id: "F40A3", role: "funny", text: "「等我哪天發票中頭獎，別說三十萬，我直接幫你把整條街的店面都盤下來！」", lights: { zhen: 0, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「哈哈我現在是真的急著湊資金啦，不要畫大餅…」", note: "幽默歸幽默，重大金錢界線還是平靜堅定說清楚最穩。" },
      { id: "F40A4", role: "subtle", text: "「這種朋友揪的開店投資十個有九個賠錢啦，你不要那麼天真被騙了還拉家人下水！」", lights: { zhen: 2, shan: 0, shi: 0, yi: 0 }, energy: -7, safety: -11, ledger: 0, os: "「不借就不借，幹嘛罵我天真會被騙，瞧不起我嗎？」", note: "直接否定對方眼光與人格，會讓單純拒絕演變成手足決裂。" },
      { id: "F40A5", role: "subtle", text: "「三十萬我真的沒辦法，不然我先借你十萬塊試試水溫好了，不要跟爸媽說喔！」", lights: { zhen: 0, shan: 1, shi: 0, yi: 0 }, energy: -15, safety: 3, ledger: 3, os: "「太好了先拿十萬！（結果年底店收掉，這十萬成為家裡永遠的禁忌）」", note: "心軟打折借錢，往往既救不了對方的資金缺口，也賠掉自己十萬與手足情。" },
      { id: "F40A6", role: "subtle", text: "「我最近剛好要繳稅跟保險費手頭也很緊，等下個月看看手邊有沒有多出來的再說！」", lights: { zhen: 0, shan: 2, shi: 1, yi: 0 }, energy: -6, safety: 3, ledger: 1, os: "「好喔那我下個月一號再打給你問喔！」", note: "用暫時手頭緊當藉口，只是把拒絕壓力往後延一個月。" }
    ],
    cardsB: [
      { id: "F40B1", role: "best", text: "「錢的部分我真的沒辦法幫忙，不過如果你想找人一起看懂他們的合約跟損益估計表，我可以幫你一起核對細節！」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「願意幫我看合約已經超夠義氣了！我等等把企劃書傳給你！」", note: "守住金錢紅線，同時用『幫忙看合約』表達家人的真正關心（法施）。" },
      { id: "F40B2", role: "funny", text: "「錢沒辦法入股，但等你店開起來我一定第一個去排隊捧場並幫你打卡五星好評！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈好啦謝謝你的精神入股！」", note: "輕鬆幽默的收尾，維持住手足和氣。" },
      { id: "F40B3", role: "funny", text: "「祝你創業順利，記得以後發達了別忘記你還有一個只會給你加油的窮兄弟／姊妹！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「哈哈哪有窮，謝啦！」", note: "無害自嘲，緩和氣氛。" },
      { id: "F40B4", role: "subtle", text: "「資金不夠的話建議還是照正規去問銀行青年創業貸款比較安全喔！」", lights: { zhen: 2, shan: 2, shi: 1, yi: 1 }, energy: -1, safety: 3, ledger: 0, os: "「嗯好吧我再研究看看銀行方案。」", note: "客觀中立的建議，安全但稍微少了點家人間的溫度。" },
      { id: "F40B5", role: "subtle", text: "掛完電話立刻偷偷打給爸媽告狀說「他又要跟朋友亂投資了，你們快管管他！」。", lights: { zhen: 2, shan: 0, shi: 0, yi: 0 }, energy: -7, safety: -9, ledger: 1, os: "「（手足知道你跑去告狀後，徹底爆發家庭內戰）」", note: "繞過成年手足直接向爸媽告狀，最容易破壞手足間的信任。" },
      { id: "F40B6", role: "subtle", text: "拒絕完一整週都超內疚，覺得自己是不是太冷血不顧手足情面。", lights: { zhen: 1, shan: 2, shi: 0, yi: 0 }, energy: -11, safety: 0, ledger: 1, os: "「（守住緊急預備金是對自己與家庭負責，不是冷血！）」", note: "把健康的財務界線誤認成冷漠，白白自我折磨。" }
    ]
  }
);

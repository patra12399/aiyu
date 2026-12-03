/* =========================================
   《愛語檢查器：拆除對話地雷》社會人版題庫 Part 6 (#51 - #60)
   主題：面對難搞、故意搗亂或充滿惡意的職場情境（愛語有界線，而非全然討好）
   ========================================= */
(function () {
  window.AIYU_DATA = window.AIYU_DATA || { campus: [], work: [], family: [] };

  const scenarios = [
    {
      id: 51,
      pool: "boundary",
      label: "職場會議・惡意甩鍋",
      category: "堅定界線｜勝益語",
      title: "《會議上當眾把延誤的鍋甩給你》",
      sender: "愛推責的跨部門同事（部門週會）",
      text: "在十人部門週會上，明明是對方上週五拖到下班前才交出錯誤資料，他卻當著主管的面一臉無辜說：「這個案子會延誤，主要是因為他這邊一直沒把最終版本給出來，我也沒辦法啊。」",
      cardsA: [
        { id: "W51A1", role: "best", text: "保持平靜語氣看著大家說：「我補充一下時間線：我週三就寄出初版，週五下午五點半才收到修正後的原始數據，當時信件裡也有同步副本給主管。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 9, ledger: 0, os: "「慘了，他語氣這麼冷靜還直接拿出信件時間線，完全甩不過去…」", note: "不情緒化回罵，用可驗證的時間線與書面紀錄平靜還原事實，是最穩的勝益語。" },
        { id: "W51A2", role: "funny", text: "「哇，原來這口黑鍋今天自動導航到我座位上了！請問有附贈鍋蓋嗎？」", lights: { zhen: 1, shan: 1, shi: 0, yi: 0 }, energy: 1, safety: 0, ledger: 0, os: "「我在講公事你開什麼玩笑啊？」", note: "幽默吐槽雖解氣，但在正式會議裡沒講清楚事實時間線，主管還是霧煞煞。" },
        { id: "W51A3", role: "funny", text: "「我週五下午五點半收到資料時，以為是時間膠囊要留到下週打開呢！」", lights: { zhen: 1, shan: 0, shi: 0, yi: 0 }, energy: 1, safety: -1, ledger: 0, os: "「講話不用這麼酸吧！」", note: "酸言幽默容易讓主管覺得你在意氣用事，失了專業高度。" },
        { id: "W51A4", role: "subtle", text: "「不好意思這次進度確實有點趕，可能是我週末沒進來加班才慢了，我這兩天會盡快補齊！」", lights: { zhen: 0, shan: 1, shi: 1, yi: 0 }, energy: -10, safety: 3, ledger: 2, os: "「太棒了！他自己把鍋背下來了，下次繼續推給他！」", note: "為了職場和諧而把不屬於自己的黑鍋吞下，不僅傷職涯更會讓對方食髓知味。" },
        { id: "W51A5", role: "subtle", text: "拍桌反擊：「你睜眼說瞎話不會臉紅嗎？明明是你自己拖延又做錯資料，還敢在主管面前造謠！」", lights: { zhen: 2, shan: 0, shi: 0, yi: 0 }, energy: -8, safety: -10, ledger: 0, os: "「主管你看他態度多差，平常就是這麼難配合！」", note: "當場爆氣拍桌會瞬間把『誰延誤』變成『你情緒失控』，正中對方下懷。" },
        { id: "W51A6", role: "subtle", text: "全程低頭不反駁，心想『主管應該心裡有數』，散會後越想越委屈氣到吃不下飯。", lights: { zhen: 0, shan: 1, shi: 1, yi: 0 }, energy: -9, safety: -2, ledger: 2, os: "「果然不敢在會議上講話，這波安全過關！」", note: "職場上沉默常被解讀為默認，不澄清事實並不是修養，而是放任不公。" }
      ],
      cardsB: [
        { id: "W51B1", role: "best", text: "「目前資料我已處理完八成，明天中午前可定稿；為了避免後續再延誤，建議之後各階段交接都提前兩天在群組確認，大家覺得可行嗎？」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 5, safety: 9, ledger: 0, os: "「既守住自己又提出制度解方，連主管都在點頭，我以後不敢再亂甩鍋給他了。」", note: "澄清完立刻轉向『改善流程』，展現專業格局與不可侵犯的界線。" },
        { id: "W51B2", role: "funny", text: "「建議以後我們交接資料比照外送平台，超時未送達自動發送提醒音效！」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: 1, safety: 2, ledger: 0, os: "「哈哈好啦下次會早點給。」", note: "笑一笑帶過，但沒建立真正的書面確認機制。" },
        { id: "W51B3", role: "funny", text: "「我等一下把信件時間線做成精美資訊圖表，當成今天會議的彩蛋！」", lights: { zhen: 1, shan: 0, shi: 0, yi: 0 }, energy: 1, safety: -1, ledger: 0, os: "「有必要這麼記仇嗎？」", note: "帶刺的玩笑反而顯得不夠大器。" },
        { id: "W51B4", role: "subtle", text: "「沒關係啦大家都是為了專案好，誰晚給都不重要，我今晚加班趕出來就是了。」", lights: { zhen: 0, shan: 1, shi: 1, yi: 0 }, energy: -8, safety: 4, ledger: 2, os: "「果然很好說話，以後有趕件都找他收尾！」", note: "用犧牲自己加班來換取表面和平，是職場最耗電的討好模式。" },
        { id: "W51B5", role: "subtle", text: "「我建議主管直接把他的績效紀錄調出來，免得以後每次出包都怪到我們頭上。」", lights: { zhen: 1, shan: 0, shi: 0, yi: 1 }, energy: -6, safety: -9, ledger: 1, os: "「公報私仇喔？太狠了吧！」", note: "乘勝追擊想致人於死地，反而容易讓主管與其他同事感到壓力。" },
        { id: "W51B6", role: "subtle", text: "「那這次我就先吸收，不過下次請你真的不要再週五五點半才寄了喔。」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: -5, safety: 2, ledger: 2, os: "「好喔下次盡量（心想：反正這次又沒事）。」", note: "口頭提醒沒有制度配套，下一次還是會重演。" }
      ]
    },
    {
      id: 52,
      pool: "boundary",
      label: "職場溝通・惡意冷嘲熱諷",
      category: "堅定界線｜勝益語",
      title: "《下班準時走被資深同事酸言酸語》",
      sender: "愛道德綁架的資深前輩（辦公室）",
      text: "你已經把今天所有進度做完並交接清楚，晚上六點十分準時收拾包包準備下班，旁邊資深前輩故意大聲對全區笑說：「哇，現在年輕人真好命喔，大家都在忙只有你每天準時閃人，一點團隊精神都沒有～」",
      cardsA: [
        { id: "W52A1", role: "best", text: "停下腳步微笑直視對方說：「我今天的排程與交接都已經完成了；準時完成工作下班，不代表沒有團隊精神。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 8, ledger: 0, os: "「咦，他沒有心虛低頭，口氣還這麼平穩大方，反倒顯得我很刻薄…」", note: "不落入自證陷阱也不冷言反酸，直接肯定自己的工作完成度與合理界線。" },
        { id: "W52A2", role: "funny", text: "「謝謝前輩誇獎！我平常都在練習『高效省電不浪費公司冷氣』的環保精神！」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: 1, safety: 2, ledger: 0, os: "「少在那邊貧嘴啦，年輕人就是沒責任感。」", note: "幽默反擊很機智，但沒正面穩住『我已合法完成份內工作』的界線。" },
        { id: "W52A3", role: "funny", text: "「沒辦法，我的打卡鐘一到六點就會發出神秘的召喚聲，我抵抗不了！」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: 1, safety: 2, ledger: 0, os: "「哼，講得好像很驕傲一樣！」", note: "打哈哈雖輕鬆，但對方可能更覺得你不把前輩放在眼裡。" },
        { id: "W52A4", role: "subtle", text: "慌張把包包放回桌上：「沒有啦前輩！我其實也沒什麼事，請問你那邊還有什麼我可以幫忙的嗎？」", lights: { zhen: 0, shan: 1, shi: 1, yi: 0 }, energy: -10, safety: 4, ledger: 2, os: "「這才像話嘛！那這疊資料你幫我整理完再走！」", note: "一被酸就放下包包主動討好加班，從此你就成了對方的免費救火隊。" },
        { id: "W52A5", role: "subtle", text: "「那是你自己上班都在聊天滑手機效率差才要加班，干我什麼事啊？」", lights: { zhen: 1, shan: 0, shi: 0, yi: 0 }, energy: -7, safety: -10, ledger: 0, os: "「你這新人講話怎麼這麼沒大沒小！」", note: "當眾揭對方短處雖解氣，卻會在辦公室徹底樹敵。" },
        { id: "W52A6", role: "subtle", text: "裝作沒聽到低頭快步衝進電梯，從此每天故意多坐半小時滑手機裝忙才敢走。", lights: { zhen: 0, shan: 1, shi: 1, yi: 0 }, energy: -8, safety: 1, ledger: 2, os: "「哈哈還是怕被講話嘛，看他現在都乖乖留到六點半！」", note: "用『演加班』來迎合惡意評價，每天白白消耗自己的下班時間。" }
      ],
      cardsB: [
        { id: "W52B1", role: "best", text: "「如果專案有需要我支援的急件，上班時間都可以隨時提出來排進度；那我就先下班囉，大家辛苦了。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 5, safety: 8, ledger: 0, os: "「禮數做到滿、界線踩得死，根本挑不出毛病。」", note: "展現『上班時間樂意協作、下班時間堅定休息』的專業風度，優雅離場。" },
        { id: "W52B2", role: "funny", text: "「我先去外面幫大家探路看今天夕陽美不美，明天早會再跟大家報告！」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: 1, safety: 2, ledger: 0, os: "「切，真會扯！」", note: "輕鬆帶過，但少了把『上班時間可協作』講明的專業緩衝。" },
        { id: "W52B3", role: "funny", text: "「前輩加油，記得去買份鹽酥杏鮑菇犒賞自己，我先回家幫你遠端加油！」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「誰要你的遠端加油啦！」", note: "幽默可愛，但無法阻止下次繼續被酸。" },
        { id: "W52B4", role: "subtle", text: "「今天是因為家裡剛好有事才先走啦，明天我一定留晚一點陪大家！」", lights: { zhen: 0, shan: 1, shi: 1, yi: 0 }, energy: -7, safety: 3, ledger: 2, os: "「喔～那明天可別又找藉口喔！」", note: "編藉口道歉等於默認準時下班是錯的，反而把明天也賠進去了。" },
        { id: "W52B5", role: "subtle", text: "「勞基法規定就是八小時，公司也沒鼓勵無效加班，請你尊重每個人的下班權。」", lights: { zhen: 2, shan: 0, shi: 1, yi: 1 }, energy: -4, safety: -7, ledger: 0, os: "「搬法條壓我喔？以後有事別來問我！」", note: "搬法條雖然正確，但語氣過於硬邦邦，容易讓日常協作結冰。" },
        { id: "W52B6", role: "subtle", text: "「不好意思先走了喔，明天早上我買咖啡請大家喝！」", lights: { zhen: 0, shan: 1, shi: 1, yi: 0 }, energy: -6, safety: 3, ledger: 2, os: "「哈哈酸兩句就有免費咖啡喝，真划算！」", note: "用花錢討好換取準時下班的許可，只會讓自己越來越委屈。" }
      ]
    },
    {
      id: 53,
      pool: "boundary",
      label: "職場界線・無理客戶施壓",
      category: "堅定界線｜勝益語",
      title: "《客戶無視合約狂逼免費加碼功能》",
      sender: "愛壓榨的窗口（專案會議）",
      text: "專案已經進入結案前夕，客戶窗口突然丟來五個不在合約內的新需求，還態度強硬地說：「這幾個小功能順手做一下而已，你們公司連這點服務都沒有嗎？不幫我加的話，結案驗收我可簽不下去喔！」",
      cardsA: [
        { id: "W53A1", role: "best", text: "「理解您希望專案更完善，不過這五項屬於原合約規格外的新增需求，需要額外投入開發與測試工時，無法直接免費併入本次驗收。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 8, ledger: 0, os: "「對方口氣很客氣但立場超硬，看來這招口頭施壓沒辦法白嫖了…」", note: "先同理對方目標，再用合約與工時事實畫出清晰紅線，不卑不亢。" },
        { id: "W53A2", role: "funny", text: "「這五個『順手小功能』加起來，我們工程師的頭髮可能也會順手少一半喔！」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: 1, safety: 2, ledger: 0, os: "「哈哈工程師很強的啦，拜託擠一下時間嘛！」", note: "幽默化解張力，但對方會順著玩笑繼續逼你免費做。" },
        { id: "W53A3", role: "funny", text: "「如果順手就能變出來，我可能要考慮轉行去當魔術師了！」", lights: { zhen: 1, shan: 1, shi: 0, yi: 0 }, energy: 0, safety: 0, ledger: 0, os: "「別開玩笑了，我現在很認真在談驗收！」", note: "面對強勢施壓的客戶，開玩笑反而容易被嫌不夠專業。" },
        { id: "W53A4", role: "subtle", text: "「別生氣別生氣！為了讓您滿意，我回去求工程師熬夜幫您把這五個都免費趕出來！」", lights: { zhen: 0, shan: 1, shi: 0, yi: 0 }, energy: -10, safety: 4, ledger: 2, os: "「太棒了！果然只要威脅不簽驗收什麼都拿得到！」", note: "用犧牲團隊與公司原則來討好惡意施壓，只會引來無止境的追加凹單。" },
        { id: "W53A5", role: "subtle", text: "「合約白紙黑字寫得清清楚楚，您這樣拿驗收威脅我們白做工，未免太不講商業信用了吧！」", lights: { zhen: 2, shan: 0, shi: 0, yi: 0 }, energy: -7, safety: -10, ledger: 0, os: "「你敢質疑我們公司信用？我要立刻找你們老闆投訴！」", note: "直接指責客戶沒信用會瞬間引爆全面決裂，反而拖垮驗收進度。" },
        { id: "W53A6", role: "subtle", text: "「這五個真的有點多啦…不然我私下先免費送您兩個，其他三個您就高抬貴手放過我們？」", lights: { zhen: 0, shan: 1, shi: 1, yi: 0 }, energy: -7, safety: 3, ledger: 2, os: "「喔喔一壓就送兩個，那我再堅持一下說不定五個全拿！」", note: "無條件讓步只會暴露底線鬆動，讓強硬對方更加碼施壓。" }
      ],
      cardsB: [
        { id: "W53B1", role: "best", text: "「我們先依原合約項目完成本週驗收讓系統準時上線；這五項新需求我明天為您整理二期報價與時程，確認後立刻排入開發。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 5, safety: 9, ledger: 0, os: "「既沒耽誤上線又把二期流程給得很專業，好吧，先驗收原案。」", note: "把『本期驗收』與『二期報價』乾淨切割，讓對方有台階下又能守住公司利益。" },
        { id: "W53B2", role: "funny", text: "「不然我們先去喝杯咖啡冷靜一下，等一下再來幫這五個新功能取個響亮的二期企劃名！」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: 1, safety: 2, ledger: 0, os: "「我行程很趕沒空喝咖啡，到底做不做？」", note: "想靠輕鬆氣氛拖延，但沒把驗收與報價切乾淨。" },
        { id: "W53B3", role: "funny", text: "「我把這五個願望寫進許願池裡，只要二期預算一通過立刻幫您實現！」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: 1, safety: 2, ledger: 0, os: "「哈哈嘴很甜，但我要的是免費喔！」", note: "有趣的比喻，但在談判桌上仍需要明確的執行時間點。" },
        { id: "W53B4", role: "subtle", text: "「我回去跟主管報告看看能不能特例幫您吸收，您先別急著卡驗收拜託了！」", lights: { zhen: 0, shan: 1, shi: 1, yi: 0 }, energy: -6, safety: 2, ledger: 2, os: "「好啊你去問，沒吸收我就不簽！」", note: "給出模糊的『特例吸收』期待，等於自己把談判籌碼雙手奉上。" },
        { id: "W53B5", role: "subtle", text: "「如果不照合約驗收，我們法務部門就會直接寄發存證信函處理。」", lights: { zhen: 1, shan: 0, shi: 0, yi: 1 }, energy: -6, safety: -10, ledger: 0, os: "「好啊要告來告，以後別想再接我們案子！」", note: "還沒提出二期解方就先亮法務底牌，過早把商業合作推向破裂。" },
        { id: "W53B6", role: "subtle", text: "「好吧如果這五個對您真的這麼急，那驗收延後兩週我們先硬做，只求這次合作圓滿。」", lights: { zhen: 0, shan: 1, shi: 0, yi: 0 }, energy: -9, safety: 3, ledger: 2, os: "「這才對嘛，合作就是要配合！」", note: "無底線退讓看似圓滿，實則是把團隊推入過勞與虧損的深淵。" }
      ]
    },
    {
      id: 54,
      pool: "boundary",
      label: "職場相處・惡意搶功",
      category: "堅定界線｜勝益語",
      title: "《同事把你熬夜做的提案說成自己的》",
      sender: "愛搶功的同事（專案簡報中）",
      text: "跨部門提案會上，你熬了兩個晚上整理的數據分析與企劃架構，被負責上台報告的同事講成：「這個是我最近想出來的全新方案，花了我超多心血整理出來的！」完全沒提你的名字。",
      cardsA: [
        { id: "W54A1", role: "best", text: "等他告一段落，微笑自然接話：「謝謝你剛剛完整呈現我們這份方案！我補充一下我這兩天在模型分析裡發現的兩個關鍵細節…」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 9, ledger: 0, os: "「糟了，他講得這麼自然又懂所有底層數據，全場瞬間知道企劃是他做的了…」", note: "不當眾撕破臉，用『順勢專業補充』讓全場與主管秒懂真正的主創者是誰。" },
        { id: "W54A2", role: "funny", text: "「哇，原來我這兩天熬夜整理的這套架構，在你的語氣裡聽起來又更厲害了耶！」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: 1, safety: 1, ledger: 0, os: "「哈哈對啦我們一起討論的嘛（冷汗）！」", note: "帶點幽默的暗酸雖點出真相，但場面會瞬間有點尷尬。" },
        { id: "W54A3", role: "funny", text: "「這份簡報長得跟我電腦裡昨晚三點存檔的那份好像雙胞胎喔！」", lights: { zhen: 1, shan: 0, shi: 0, yi: 0 }, energy: 1, safety: -2, ledger: 0, os: "「你幹嘛當眾拆我台啊！」", note: "好笑解氣，但在跨部門會議上講太酸容易顯得失禮。" },
        { id: "W54A4", role: "subtle", text: "心想『都是為了公司好，不要計較名字』，全程微笑鼓掌，散會後自己默默氣到胃痛。", lights: { zhen: 0, shan: 1, shi: 1, yi: 0 }, energy: -9, safety: 2, ledger: 2, os: "「太好騙了，主管剛剛一直稱讚我，下次簡報再叫他做！」", note: "把『被搶功卻忍氣吞聲』當成無私，其實是在縱容惡意、消耗自己。" },
        { id: "W54A5", role: "subtle", text: "直接打斷他大喊：「等一下！這份東西全部都是我做的，你一頁都沒寫憑什麼說是你的！」", lights: { zhen: 2, shan: 0, shi: 0, yi: 0 }, energy: -7, safety: -10, ledger: 0, os: "「幹嘛在這麼多人面前發飆，主管都皺眉了…」", note: "情緒失控打斷報告，容易讓在場其他部門覺得你們內鬨難看。" },
        { id: "W54A6", role: "subtle", text: "會上完全不講話，會後私下跑去跟其他同事抱怨他愛搶功。", lights: { zhen: 1, shan: 0, shi: 0, yi: 0 }, energy: -7, safety: -4, ledger: 2, os: "「背後說我壞話喔？反正主管已經記得功勞是我的了！」", note: "不在正軌上確立貢獻卻私下抱怨，既拿不回功勞還容易落人口實。" }
      ],
      cardsB: [
        { id: "W54B1", role: "best", text: "會後發送會議紀錄給全體與主管，清楚寫出各段落負責與數據產出者；並私下平靜告訴對方：「下次共同提案請如實標註分工，這樣合作才能長久。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 5, safety: 8, ledger: 0, os: "「他有手腕又有底線，以後真的不能再隨便收割他的成果了。」", note: "用書面紀錄留痕＋私下溫和但明確畫底線，公私分明、保護自己又不失風度。" },
        { id: "W54B2", role: "funny", text: "「下次我的簡報每一頁右下角都加印一個會閃爍的個人浮水印好了！」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: 1, safety: 2, ledger: 0, os: "「哈哈別這麼誇張啦，下次一定記得提你！」", note: "開玩笑提醒雖輕鬆，但少了書面留痕與正式談清楚的力道。" },
        { id: "W54B3", role: "funny", text: "「既然你剛剛承擔了全部榮耀，那等一下這份提案的除錯重擔也請一併笑納囉！」", lights: { zhen: 1, shan: 1, shi: 0, yi: 0 }, energy: 1, safety: 1, ledger: 0, os: "「別這樣嘛，數據我又不熟！」", note: "幽默反將一軍很爽，但還沒把下次合作的規則講死。" },
        { id: "W54B4", role: "subtle", text: "「沒關係啦你剛剛講得很順，下次記得稍微提一下我就好，我不會介意的～」", lights: { zhen: 0, shan: 1, shi: 1, yi: 0 }, energy: -6, safety: 4, ledger: 2, os: "「他都說不介意了，下次繼續！」", note: "口是心非說不介意，只會讓搶功者毫無心理負擔地再犯。" },
        { id: "W54B5", role: "subtle", text: "「我剛剛已經把檔案修改紀錄全部寄給主管了，你自己好自為之。」", lights: { zhen: 2, shan: 0, shi: 0, yi: 1 }, energy: -5, safety: -9, ledger: 1, os: "「居然背後打小報告，那我們就走著瞧！」", note: "帶有威脅感的反擊容易引發長期辦公室冷戰。" },
        { id: "W54B6", role: "subtle", text: "決定以後故意把交給他的資料都留一手不做完整，讓他上台自己出糗。", lights: { zhen: 0, shan: 0, shi: 0, yi: 1 }, energy: -7, safety: -8, ledger: 2, os: "「奇怪這份報告怎麼漏東漏西，是不是他故意搞鬼？」", note: "靠破壞專案來報復，最後受傷的往往是自己的專業信譽。" }
      ]
    },
    {
      id: 55,
      pool: "boundary",
      label: "職場權力・情緒羞辱",
      category: "堅定界線｜勝益語",
      title: "《主管情緒失控當眾人身攻擊》",
      sender: "情緒化的主管（開放辦公區）",
      text: "因為客戶臨時改規格，主管氣急敗壞衝到你座位前大罵：「你腦袋到底裝什麼啊？這麼簡單的事都做不好，公司花錢請你來當擺設的嗎？」全辦公室都安靜看著你們。",
      cardsA: [
        { id: "W55A1", role: "best", text: "深吸一口氣、語速放慢平靜地說：「主管，客戶臨時改規格的部分我可以立刻處理，但請不要用人身攻擊的字眼跟我溝通。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 8, ledger: 0, os: "「糟糕，我剛剛太衝動罵太難聽了，他語氣這麼穩反而讓我冷靜下來…」", note: "對事積極配合、對人身羞辱明確畫界線，是職場最高段的不卑不亢。" },
        { id: "W55A2", role: "funny", text: "「主管，我腦袋裡現在裝的是客戶剛剛臨時改的第三版需求，空間有點快爆掉了！」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: 1, safety: 1, ledger: 0, os: "「都什麼時候了你還有心情開玩笑！」", note: "在主管盛怒當下搞笑，極可能被當作嬉皮笑臉而更火大。" },
        { id: "W55A3", role: "funny", text: "「當擺設的話我還挺省電的，不過現在我們先來救客戶這份規格比較要緊！」", lights: { zhen: 1, shan: 1, shi: 0, yi: 0 }, energy: 0, safety: 0, ledger: 0, os: "「少跟我頂嘴，快點改！」", note: "自嘲雖展現幽默，但沒辦法讓對方停止言語羞辱。" },
        { id: "W55A4", role: "subtle", text: "低頭狂點頭道歉：「對不起主管都是我太笨做不好，我現在立刻重做，真的很抱歉！」", lights: { zhen: 0, shan: 1, shi: 1, yi: 0 }, energy: -10, safety: 2, ledger: 2, os: "「哼，罵一罵果然動作就變快了！」", note: "全盤吞下人身攻擊還跟著貶低自己，會讓主管養成把你當出氣筒的習慣。" },
        { id: "W55A5", role: "subtle", text: "站起來大吼：「你憑什麼罵我？自己沒幫團隊擋客戶還只會欺負下屬，你才不配當主管！」", lights: { zhen: 1, shan: 0, shi: 0, yi: 0 }, energy: -9, safety: -10, ledger: 0, os: "「敢在全辦公室頂撞主管，你明天不用來了！」", note: "公開對罵雖出一口惡氣，卻會讓自己承擔極大的職場風險與情緒重傷。" },
        { id: "W55A6", role: "subtle", text: "僵在座位上眼淚直流一句話都說不出來，整天都在發抖無法工作。", lights: { zhen: 1, shan: 1, shi: 0, yi: 0 }, energy: -9, safety: -3, ledger: 1, os: "「罵兩句就哭，抗壓性也太低了吧…」", note: "承受羞辱卻無法表達界線，不只自己嚴重內傷，也無法止住對方的不當言行。" }
      ],
      cardsB: [
        { id: "W55B1", role: "best", text: "「關於修改細節，我們進旁邊小會議室對齊規格跟優先順序吧，這樣處理起來最快。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 5, safety: 9, ledger: 0, os: "「他把現場拉進會議室既顧了我面子又專注解決問題，我剛才真的太失態了。」", note: "把衝突移出眾目睽睽的開放區並拉回解題，既守尊嚴又展現極高成熟度。" },
        { id: "W55B2", role: "funny", text: "「主管先去茶水間喝杯冰水降溫，三分鐘後我們再來重開這個副本！」", lights: { zhen: 1, shan: 1, shi: 0, yi: 0 }, energy: 1, safety: 0, ledger: 0, os: "「你是在指揮我做事嗎？」", note: "輕鬆用語對盛怒的主管容易顯得不夠莊重。" },
        { id: "W55B3", role: "funny", text: "「等這波急件安全下莊，我建議我們組集體去買份炸杏鮑菇收驚！」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「先改完再說啦！」", note: "想靠美食緩頰，但沒真正把溝通界線穩住。" },
        { id: "W55B4", role: "subtle", text: "「主管我知道你壓力大才講重話，沒關係的，我今晚熬夜也會幫你扛下來！」", lights: { zhen: 0, shan: 1, shi: 1, yi: 0 }, energy: -9, safety: 3, ledger: 2, os: "「還是你最懂事，那下禮拜的急件也交給你！」", note: "主動替施暴者合理化言語暴力，是極度耗電的過度共情。" },
        { id: "W55B5", role: "subtle", text: "「我剛剛全程有錄音，等一下我就直接去人資部門申訴你職場霸凌。」", lights: { zhen: 1, shan: 0, shi: 0, yi: 1 }, energy: -6, safety: -10, ledger: 0, os: "「好啊你去告，大家撕破臉！」", note: "若真的涉及長期霸凌應冷靜蒐證循正軌處理，當場拿錄音威脅只會引爆失控。" },
        { id: "W55B6", role: "subtle", text: "「好，我現在改。」說完一整週對主管完全冷臉、公事也只回一個『嗯』字。", lights: { zhen: 1, shan: 0, shi: 1, yi: 0 }, energy: -7, safety: -7, ledger: 2, os: "「這傢伙脾氣還真硬，一直在跟我冷戰！」", note: "事後消極冷戰無法讓對方學會尊重，反而讓自己每天上班更煎熬。" }
      ]
    },
    {
      id: 56,
      pool: "boundary",
      label: "職場社交・惡意探隱私",
      category: "堅定界線｜勝益語",
      title: "《刻意追問薪資與私人感情還到處放送》",
      sender: "愛探隱私的同事（茶水間）",
      text: "全公司都知道某位同事超愛打聽隱私再轉頭八卦。他在茶水間堵住你笑嘻嘻問：「欸聽說你剛買房喔？你薪水是不是比我們高很多啊？而且你怎麼都還沒結婚，是不是之前受過傷？」",
      cardsA: [
        { id: "W56A1", role: "best", text: "微笑但語氣明確地說：「薪資跟私人生活我習慣保留給自己，這些就不在公司聊囉。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 8, ledger: 0, os: "「完全不接球還講得這麼乾脆，看來在他這邊挖不到料了…」", note: "不敷衍、不編故事、不生氣，溫和而徹底地關上隱私大門。" },
        { id: "W56A2", role: "funny", text: "「我的薪資跟感情狀態目前都列為國家機密，解密要等到西元 2099 年喔！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 1, safety: 3, ledger: 0, os: "「哈哈別這麼神秘嘛，偷偷講一個數字又不會怎樣！」", note: "搞笑回擋氣氛不錯，但臉皮厚的八卦王還是會繼續追問。" },
        { id: "W56A3", role: "funny", text: "「如果我回答你，明天茶水間頭條新聞的版稅要分我一半嗎？」", lights: { zhen: 1, shan: 1, shi: 0, yi: 0 }, energy: 1, safety: 0, ledger: 0, os: "「哎唷我又不是大嘴巴，幹嘛這樣講我！」", note: "酸味幽默會讓對方反過來裝委屈。" },
        { id: "W56A4", role: "subtle", text: "怕氣氛尷尬，只好老實交代：「沒有啦我是家人幫忙出一點頭期款，前任也是和平分手的啦…」", lights: { zhen: 2, shan: 1, shi: 0, yi: 0 }, energy: -9, safety: 3, ledger: 2, os: "「喔喔原來是靠家裡買房又剛分手！下午立刻跟大家說！」", note: "為了怕得罪人而交出隱私，下午全公司就會流傳走樣的版本。" },
        { id: "W56A5", role: "subtle", text: "「你每天上班都不做事，專門在茶水間打聽別人隱私當八卦記者喔？」", lights: { zhen: 1, shan: 0, shi: 0, yi: 0 }, energy: -6, safety: -10, ledger: 0, os: "「關心你一下而已反應這麼大，心裡有鬼喔！」", note: "正面嗆回去只會給對方新的八卦題材——『他今天超兇』。" },
        { id: "W56A6", role: "subtle", text: "「哈哈沒有啦我薪水很少的，買的也是很偏遠的小套房而已啦…」", lights: { zhen: 0, shan: 1, shi: 1, yi: 0 }, energy: -5, safety: 2, ledger: 1, os: "「真的嗎？哪一區？一坪多少啊？」", note: "順著問題回答只會引出下面十個更深入的追問。" }
      ],
      cardsB: [
        { id: "W56B1", role: "best", text: "「對了，下午的簡報會議我們部門的檔案剛更新好囉，我先回座位處理信件了，待會見！」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 5, safety: 8, ledger: 0, os: "「話鋒轉得這麼自然又直接離開，完全沒辦法繼續問！」", note: "畫完界線立刻轉向公事並優雅退場，零內耗、零破綻。" },
        { id: "W56B2", role: "funny", text: "「我杯子裝滿水了，先啟動茶水間瞬移術回座位囉！」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: 1, safety: 2, ledger: 0, os: "「哈哈下次再聊喔！」", note: "幽默撤退很可愛，但對方下次可能還是會再來探一次。" },
        { id: "W56B3", role: "funny", text: "「比起我的私生活，這台咖啡機今天豆子換新口味了比較值得討論吧！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 1, safety: 3, ledger: 0, os: "「對欸我還沒喝，不過你剛剛說那個買房…」", note: "轉移話題若沒配合結束對話，對方很容易又繞回原題。" },
        { id: "W56B4", role: "subtle", text: "「不好意思我這個人比較孤僻不愛聊私事，你別生氣喔！」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: -5, safety: 2, ledger: 1, os: "「沒關係啦，那改天我們熟一點你再跟我講！」", note: "保護隱私不需要自我貶低說『我比較孤僻』或求對方別生氣。" },
        { id: "W56B5", role: "subtle", text: "「公司員工手冊規定薪資保密，你這樣到處問已經違反規定了喔。」", lights: { zhen: 2, shan: 0, shi: 1, yi: 1 }, energy: -3, safety: -7, ledger: 0, os: "「隨口聊個天而已，有必要拿規定壓人嗎？」", note: "過於嚴肅搬出規定，容易讓場面僵硬。" },
        { id: "W56B6", role: "subtle", text: "「那你先跟我說你薪水多少、你跟主管是不是不合，我再考慮告訴你！」", lights: { zhen: 0, shan: 0, shi: 0, yi: 1 }, energy: -5, safety: -6, ledger: 1, os: "「哇他也在探我八卦！」", note: "反過來打聽對方隱私，只會把自己拖進同一場八卦泥淖。" }
      ]
    },
    {
      id: 57,
      pool: "boundary",
      label: "職場協作・故意不配合",
      category: "堅定界線｜勝益語",
      title: "《對方刻意擺爛卡關還說「不干我的事」》",
      sender: "難搞的窗口同事（群組回覆）",
      text: "跨部門流程需要對方提供一欄例行數據才能結案，你禮貌詢問兩次，對方卻在群組直接冷回：「我最近很忙，那個報表又不是我的 KPI，你們急的話自己想辦法生出來啊！」",
      cardsA: [
        { id: "W57A1", role: "best", text: "「理解你最近業務量大，不過這欄原始數據權限只在貴部門系統裡，沒有這份資料整份專案無法如期結案。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 8, ledger: 0, os: "「他沒跟我吵態度，直接把系統權限跟結案風險攤在群組裡，好像推不掉了…」", note: "不與對方的冷漠互嗆，客觀指出系統權限與專案卡關的真實因果。" },
        { id: "W57A2", role: "funny", text: "「如果我會憑空生出貴部門的系統數據，我應該可以直接去報考資訊魔法學院了！」", lights: { zhen: 1, shan: 1, shi: 0, yi: 0 }, energy: 1, safety: 0, ledger: 0, os: "「別開玩笑了，我現在真的沒空弄！」", note: "搞笑吐嘈沒辦法推動卡關的流程，還可能讓對方更煩躁。" },
        { id: "W57A3", role: "funny", text: "「太好了，那我先用擲骰子決定這欄的數字，出事我們一起去跟老闆解釋！」", lights: { zhen: 1, shan: 0, shi: 0, yi: 0 }, energy: 1, safety: -1, ledger: 0, os: "「你在威脅我嗎？真沒水準！」", note: "在公事群組開這種玩笑容易被截圖做文章。" },
        { id: "W57A4", role: "subtle", text: "「對不起一直打擾你！不然你把帳密借我，我下班自己幫你登入慢慢撈資料，不麻煩你！」", lights: { zhen: 0, shan: 1, shi: 0, yi: 0 }, energy: -9, safety: 2, ledger: 2, os: "「哇他連我的工作都搶著做，真好用！」", note: "為了討好而主動扛下對方職責甚至觸碰資安紅線，是極危險的無界線。" },
        { id: "W57A5", role: "subtle", text: "「大家領同一間公司的薪水，你這種本位主義這麼重、故意卡別人進度，態度也太差了吧！」", lights: { zhen: 1, shan: 0, shi: 0, yi: 0 }, energy: -7, safety: -10, ledger: 0, os: "「你在公開群組罵我態度差？那我更不幫了！」", note: "公開指責對方心態只會讓群組變成戰場，數據一樣拿不到。" },
        { id: "W57A6", role: "subtle", text: "「好吧沒關係，那等你什麼時候有空再給我，我這邊先慢慢等…」", lights: { zhen: 0, shan: 1, shi: 1, yi: 0 }, energy: -7, safety: 3, ledger: 2, os: "「太好了，那就先放到下個月吧！」", note: "無期限退讓只會讓專案真的開天窗，最後背鍋的還是你自己。" }
      ],
      cardsB: [
        { id: "W57B1", role: "best", text: "「如果週四中午前排不出來，麻煩告知預計可提供的時間；若人力吃緊，我們一起請雙方主管協調優先順序，確保結案時程。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 5, safety: 8, ledger: 0, os: "「要拉雙方主管協調排程了…算了這五分鐘就能匯出，我明天中午前給他吧。」", note: "不打小報告、不威脅，光明正大透過管理機制協調資源，既保護專案又守住界線。" },
        { id: "W57B2", role: "funny", text: "「我先在日曆上幫這欄數據點一盞光明燈，期待它本週四前順利降臨！」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: 1, safety: 2, ledger: 0, os: "「哈哈有空會給啦！」", note: "幽默可愛，但無法給予對方真正的時程壓力。" },
        { id: "W57B3", role: "funny", text: "「只要週四前匯出，我就在群組送你三張最高級的讚美貼圖！」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「誰稀罕貼圖啊…」", note: "搞笑激勵對刻意擺爛的窗口毫無約束力。" },
        { id: "W57B4", role: "subtle", text: "「拜託啦幫個忙，明天我請你喝星巴克，就幫我撈這一次就好！」", lights: { zhen: 0, shan: 1, shi: 1, yi: 0 }, energy: -7, safety: 4, ledger: 2, os: "「以後每次擺爛一下就有咖啡喝，真不錯！」", note: "拿私費討好來換取對方履行份內職責，只會養成惡性循環。" },
        { id: "W57B5", role: "subtle", text: "「那我就直接在群組標記老闆，請老闆自己來問你為什麼不配合！」", lights: { zhen: 1, shan: 0, shi: 0, yi: 1 }, energy: -6, safety: -10, ledger: 0, os: "「動不動就告狀，以後別想我幫你任何忙！」", note: "語帶敵意地威脅告狀容易結仇；改用『請雙方主管協調優先順序』才高明。" },
        { id: "W57B6", role: "subtle", text: "乾脆自己拿上季舊數據硬猜一個數字填進去交差，想說不要麻煩對方。", lights: { zhen: 0, shan: 0, shi: 1, yi: 0 }, energy: -8, safety: -5, ledger: 2, os: "「太好了沒再來煩我，反正出錯是他填的！」", note: "為了逃避衝突而造假交差，最後承擔全責的會是自己。" }
      ]
    },
    {
      id: 58,
      pool: "boundary",
      label: "職場社交・情緒勒索團購",
      category: "堅定界線｜勝益語",
      title: "《同事強迫推銷副業商品不買就冷暴力》",
      sender: "做副業的同事（午休時間）",
      text: "某位同事最近兼差賣高價保健食品，已經推銷你三次，你都委婉說不需要。今天他又把商品直接塞到你桌上說：「才兩千塊而已，平常交情這麼好連一盒都不捧場，也太不夠意思了吧？」",
      cardsA: [
        { id: "W58A1", role: "best", text: "雙手把商品平穩放回他手邊說：「我平常真的沒有吃這類保健品的習慣，交情跟消費是兩回事，這盒我不能收。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 8, ledger: 0, os: "「他把『交情跟消費是兩回事』講得這麼坦白，我好像真的不好再硬塞了…」", note: "把友誼與商業消費明確解綁，不買單也不陪演愧疚戲碼。" },
        { id: "W58A2", role: "funny", text: "「我最近唯一的保健秘訣就是多喝溫開水跟看緊荷包，這兩項目前免費效果還不錯！」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: 1, safety: 2, ledger: 0, os: "「哈哈不一樣啦，我們這個成分超厲害，買一盒試試嘛！」", note: "幽默拒絕沒把門關死，對方順勢就會展開十分鐘成分介紹。" },
        { id: "W58A3", role: "funny", text: "「我的錢包剛剛看到兩千塊這三個字，已經自動進入休克狀態了！」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: 1, safety: 2, ledger: 0, os: "「沒關係我可以讓你分期下個月發薪再給！」", note: "開玩笑說沒錢，對方立刻會丟出分期或小包裝繼續推銷。" },
        { id: "W58A4", role: "subtle", text: "「好啦好啦別說不夠意思，那我就捧場買一盒，不過真的只有這一次喔！」", lights: { zhen: 0, shan: 1, shi: 1, yi: 0 }, energy: -9, safety: 4, ledger: 2, os: "「耶！果然盧到第四次就會買！下個月出新品再找他！」", note: "為了怕氣氛僵而花錢消災，只會讓對方把你列入『好盧的常客名單』。" },
        { id: "W58A5", role: "subtle", text: "「你每天在辦公室強迫推銷直銷商品煩不煩啊？再塞給我我就去跟公司檢舉你！」", lights: { zhen: 1, shan: 0, shi: 0, yi: 0 }, energy: -7, safety: -10, ledger: 0, os: "「不買就不買，講得這麼難聽幹嘛！」", note: "瞬間爆氣開罵雖然趕跑了人，卻也讓辦公室氛圍變得劍拔弩張。" },
        { id: "W58A6", role: "subtle", text: "「不好意思我最近房租跟保險剛繳完真的超吃緊，不然我一定支持你…」", lights: { zhen: 0, shan: 1, shi: 1, yi: 0 }, energy: -5, safety: 2, ledger: 1, os: "「沒關係！那等下個月發薪日我再拿過來給你！」", note: "用『暫時手頭緊』當藉口，等於預約了下個月繼續被推銷。" }
      ],
      cardsB: [
        { id: "W58B1", role: "best", text: "「祝你副業發展順利，不過以後這類商品就不用再幫我留了；我們平常一樣好好相處就好，先去休息囉。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 5, safety: 8, ledger: 0, os: "「態度既祝福又把未來推銷完全封死，我還是別再煩他了。」", note: "送上真誠祝福＋永久關上推銷之門，既不傷關係又永絕後患。" },
        { id: "W58B2", role: "funny", text: "「我改用免費的口頭祝福幫你集氣，祝你今天業績直接破表！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 1, safety: 3, ledger: 0, os: "「哈哈謝謝啦，那下週有試吃包再給你！」", note: "幽默祝福很溫暖，但沒說清楚『以後不用再推銷』。" },
        { id: "W58B3", role: "funny", text: "「我先去睡個午覺養生，等我夢到需要保健品的時候再打電話訂購！」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: 1, safety: 2, ledger: 0, os: "「哈哈那你睡吧！」", note: "搞笑收尾，但界線還不夠明確。" },
        { id: "W58B4", role: "subtle", text: "「那我幫你把宣傳圖轉發到我的家族群組看看有沒有人想買，這樣算有幫到忙吧？」", lights: { zhen: 0, shan: 1, shi: 0, yi: 0 }, energy: -7, safety: 3, ledger: 2, os: "「太棒了！記得幫我多誇幾句！」", note: "自己不想買卻幫推銷到親友群組，等於把壓力轉嫁給家人。" },
        { id: "W58B5", role: "subtle", text: "「其實靠情緒勒索朋友賣東西最容易失去信任，你這樣做副業不會長久的。」", lights: { zhen: 2, shan: 0, shi: 0, yi: 0 }, energy: -5, safety: -9, ledger: 0, os: "「輪不到你來教我怎麼做生意吧！」", note: "拒絕完還附贈一頓說教，只會讓對方記恨。" },
        { id: "W58B6", role: "subtle", text: "「真的不好意思讓你白跑一趟，我請你喝杯飲料補償一下好不好？」", lights: { zhen: 0, shan: 1, shi: 0, yi: 0 }, energy: -6, safety: 3, ledger: 2, os: "「好啊那我要大杯燕麥拿鐵！」", note: "拒絕強迫推銷完全沒做錯，不需要反過來花錢補償對方。" }
      ]
    },
    {
      id: 59,
      pool: "boundary",
      label: "職場底線・假借指導刁難",
      category: "堅定界線｜勝益語",
      title: "《刻意反覆退件卻講不出具體標準》",
      sender: "刻意刁難的審核窗口（通訊軟體）",
      text: "你已經依照前兩次修改意見把企劃改到第三版，審核窗口卻看三分鐘又直接退件：「嗯，還是覺得感覺不對，不夠大氣、沒有亮點，你再回去重想一版吧。」完全不給任何具體方向。",
      cardsA: [
        { id: "W59A1", role: "best", text: "「我已依前兩次回饋調整完第三版；為了讓第四版能一次到位、不浪費雙方時間，請具體指出哪幾個段落需要調整以及期望的評量標準。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 8, ledger: 0, os: "「咦，以前講一句『感覺不對』就能把人打發回去重做，這次他反過來跟我要具體標準…」", note: "把模糊的刁難轉化為具體可執行的標準要求，溫和卻極具專業威懾力。" },
        { id: "W59A2", role: "funny", text: "「收到！請問『大氣跟亮點』的具體定義，是字體加大兩號再加上金蔥邊框嗎？」", lights: { zhen: 1, shan: 1, shi: 0, yi: 0 }, energy: 1, safety: -1, ledger: 0, os: "「你在跟我裝傻嗎？專業一點好不好！」", note: "幽默反酸雖然超寫實，但容易被難搞窗口抓到把柄嫌你態度不佳。" },
        { id: "W59A3", role: "funny", text: "「我正準備去買一顆水晶球來感應『感覺對了』的頻率，買到前先暫停一下！」", lights: { zhen: 1, shan: 1, shi: 0, yi: 0 }, energy: 1, safety: 0, ledger: 0, os: "「別講幹話，快點重寫！」", note: "好笑歸好笑，無法迫使對方交出具體審核條件。" },
        { id: "W59A4", role: "subtle", text: "「不好意思讓你不滿意了！我今晚加班再幫你多生出三種不同風格的版本讓你挑好不好？」", lights: { zhen: 0, shan: 1, shi: 0, yi: 0 }, energy: -10, safety: 3, ledger: 2, os: "「好啊那你明天早上交三版過來我看看（心想：反正看心情再退）。」", note: "沒有標準就盲目熬夜做三版討好，只會讓自己陷入無底洞內耗。" },
        { id: "W59A5", role: "subtle", text: "「你每次都只講感覺不對根本是在故意找碴吧？有本事你自己來寫啊！」", lights: { zhen: 2, shan: 0, shi: 0, yi: 0 }, energy: -8, safety: -10, ledger: 0, os: "「好啊，我現在就回報主管說你拒絕修改還態度惡劣！」", note: "情緒爆發正中對方下懷，反讓對方站到『你拒絕配合』的制高點。" },
        { id: "W59A6", role: "subtle", text: "默默嘆口氣回「好，我再想想」，結果對著螢幕發呆兩小時完全不知道該改哪裡。", lights: { zhen: 0, shan: 1, shi: 1, yi: 0 }, energy: -8, safety: 1, ledger: 2, os: "「哼，慢慢猜吧！」", note: "不敢要求對方說清楚標準，換來的是無意義的焦慮空轉。" }
      ],
      cardsB: [
        { id: "W59B1", role: "best", text: "「我們約十分鐘線上會議對焦並記下書面清單，或請您提供一份參考範例；確認好標準後我再啟動修改，避免重複返工。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 5, safety: 9, ledger: 0, os: "「要開十分鐘對焦還會留書面清單…好吧我把真的要改的兩點直接列給他。」", note: "以『確認標準才啟動修改』設下明確工作界線，徹底終結無限退件地獄。" },
        { id: "W59B2", role: "funny", text: "「我先泡杯濃茶等您的修改靈感降落，降落完我立刻起飛修改！」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: 1, safety: 2, ledger: 0, os: "「是你自己要找靈感不是我吧！」", note: "幽默輕鬆，但沒成功把球丟回對方手上。" },
        { id: "W59B3", role: "funny", text: "「這份企劃已經進化到第三型態了，再改下去可能要取名叫『終極覺醒版』囉！」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: 1, safety: 2, ledger: 0, os: "「哈哈名字隨便你取，記得改好就好！」", note: "開玩笑雖能緩氣氛，卻沒拿到實質的修改依據。" },
        { id: "W59B4", role: "subtle", text: "「那我先照我猜的方向微調一下，如果還是不行你再跟我說沒關係喔！」", lights: { zhen: 0, shan: 1, shi: 1, yi: 0 }, energy: -7, safety: 3, ledger: 2, os: "「好喔你先改改看！」", note: "主動邀請對方繼續退件，保證迎來第五版、第六版。" },
        { id: "W59B5", role: "subtle", text: "「我把前三個版本跟你的退件紀錄全部轉寄給兩邊主管評評理！」", lights: { zhen: 1, shan: 0, shi: 0, yi: 1 }, energy: -6, safety: -9, ledger: 1, os: "「動不動就告狀，以後你的案子我更嚴格審！」", note: "跳過對焦直接上告，容易讓後續所有合作都陷入惡意報復。" },
        { id: "W59B6", role: "subtle", text: "「是不是我哪裡做不好讓你不開心？你直接說我都改，別生氣啦！」", lights: { zhen: 0, shan: 1, shi: 0, yi: 0 }, energy: -8, safety: 1, ledger: 2, os: "「沒生氣啊，就是覺得你還不夠用心。」", note: "把公事對焦變成卑微討好，只會讓對方更習慣居高臨下。" }
      ]
    },
    {
      id: 60,
      pool: "boundary",
      label: "職場底線・離譜無薪要求",
      category: "堅定界線｜勝益語",
      title: "《週日深夜群組點名要你立刻處理非急件》",
      sender: "愛測試底線的主管（週日 23:00）",
      text: "週日晚上十一點，主管在群組標記你：「那個下週三才要用的部門內部簡報，你現在開電腦把封面跟配色重新設計三個版本傳上來，我看完才睡得著！」",
      cardsA: [
        { id: "W60A1", role: "best", text: "隔天上班時間（或簡短一次回覆）：「收到您的想法。這份簡報排程是下週三使用，目前非上班時間，我明天早上九點進公司後第一時間為您處理。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 8, ledger: 0, os: "「確實下週三才用，他回覆這麼穩重有條理，我也沒立場硬逼他半夜開工…」", note: "確認收到但不半夜開工，用明確的上班時間承諾溫和而堅定地守住休假權。" },
        { id: "W60A2", role: "funny", text: "「主管，我的電腦週末有門禁，超過晚上十點開機它會自動播放搖籃曲！」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: 1, safety: 2, ledger: 0, os: "「別開玩笑了，快點弄一下很快啦！」", note: "搞笑推託沒立住底線，強勢主管還是會繼續催你立刻做。" },
        { id: "W60A3", role: "funny", text: "「建議主管先喝杯溫洋甘菊茶幫助入睡，封面明天早上配早餐看最清楚喔！」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: 1, safety: 1, ledger: 0, os: "「我現在就想看啦，你到底有沒有在看群組？」", note: "幽默關心很可愛，但少了明確交代『明天幾點交件』的專業承諾。" },
        { id: "W60A4", role: "subtle", text: "立刻爬下床開電腦做到凌晨一點半傳上群組：「主管不好意思讓您久等，三版都做好囉！」", lights: { zhen: 0, shan: 1, shi: 0, yi: 0 }, energy: -10, safety: 4, ledger: 2, os: "「太棒了！果然半夜點名隨傳隨到，以後週末都找他！」", note: "一次半夜秒配合，等於幫自己簽了全年無休的 24 小時待命賣身契。" },
        { id: "W60A5", role: "subtle", text: "「現在是禮拜天晚上十一點耶！你睡不著關我屁事，公司是有發 24 小時待命津貼嗎？」", lights: { zhen: 2, shan: 0, shi: 0, yi: 0 }, energy: -7, safety: -10, ledger: 0, os: "「在公開群組這樣頂撞我，明天進公司給我等著！」", note: "雖然理直氣壯，但失控飆罵會讓自己隔天進公司面對更大的風暴。" },
        { id: "W60A6", role: "subtle", text: "假裝沒看到不敢已讀，卻焦慮到在床上翻滾到凌晨兩點完全睡不著。", lights: { zhen: 0, shan: 1, shi: 1, yi: 0 }, energy: -8, safety: -1, ledger: 1, os: "「怎麼都沒回？明天進來問問看！」", note: "人沒開電腦但心已經加班到天亮，不如乾淨俐落回完就安心去睡。" }
      ],
      cardsB: [
        { id: "W60B1", role: "best", text: "回覆完「明天上午十點前提供三版供您挑選，晚安」後，直接關閉工作通知安心就寢。", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 5, safety: 9, ledger: 0, os: "「明天十點前交其實也完全來得及，好吧那我也先睡了。」", note: "給出確切交付時間＋關掉通知讓心下班，展現高度自律與界線。" },
        { id: "W60B2", role: "funny", text: "「我先把這三個版本的構想存進今晚的夢境雲端，明天早上一到公司立刻下載！」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: 1, safety: 2, ledger: 0, os: "「哈哈好啦記得明天一早做！」", note: "輕鬆搞笑，但若遇到嚴肅主管可能覺得不夠正式。" },
        { id: "W60B3", role: "funny", text: "「祝主管好夢，如果夢到喜歡的配色明天一早歡迎跟我分享！」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: 1, safety: 2, ledger: 0, os: "「好啦明天再說！」", note: "趣味收尾，但缺少具體的交付時間點。" },
        { id: "W60B4", role: "subtle", text: "「真的非常抱歉我今晚剛好不在電腦旁邊，下次週末我一定隨時把筆電帶在身邊！」", lights: { zhen: 0, shan: 1, shi: 0, yi: 0 }, energy: -8, safety: 3, ledger: 2, os: "「好喔，記得以後週末筆電要帶著！」", note: "這一次躲過了，卻親手把未來每個週末的自由都交了出去。" },
        { id: "W60B5", role: "subtle", text: "「如果您真的急著今晚要，麻煩先幫我走線上加班申請單核准我再上線。」", lights: { zhen: 2, shan: 1, shi: 1, yi: 1 }, energy: -4, safety: -4, ledger: 0, os: "「切，計較這一點加班費！」", note: "雖然合法合理，但非急件根本不需要討論半夜加班，直接約明早處理更省電。" },
        { id: "W60B6", role: "subtle", text: "「那我先用手機簡單排一版草圖傳給您看，您先將就一下好不好？」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: -7, safety: 3, ledger: 2, os: "「手機也能排喔？那再幫我改兩個字體！」", note: "退一步用手機改，結果往往是一來一回聊到半夜一點。" }
      ]
    }
  ];

  window.AIYU_DATA.work.push(...scenarios);
})();

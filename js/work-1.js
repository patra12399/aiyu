/* =========================================
   社會人版題庫 Part 1：職場情緒與慰喻接住（第 1–10 題）
   每步後台 6 張備選牌（1 best + 2 funny + 3 subtle）
   ========================================= */
window.AIYU_DATA = window.AIYU_DATA || { campus: [], work: [], family: [] };

window.AIYU_DATA.work.push(
  {
    id: 1,
    pool: "empathy",
    category: "慰喻接住",
    label: "茶水間突襲",
    title: "《今天提案又被客戶打槍》",
    sender: "剛開完會的同部門同事",
    text: "同事拿著馬克杯嘆了口氣說：「改了三版的簡報，客戶看五分鐘就說方向不對，這週根本白加班了。」",
    cardsA: [
      {
        id: "W1A1", role: "best",
        text: "「連改三版還被五分鐘打槍，換作是我真的也會超洩氣。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「對嘛！我真的熬了兩個晚上，聽你這樣說心裡舒服多了。」",
        note: "直接點出努力與落差帶來的洩氣感，不急著分析對錯，一秒接住情緒。"
      },
      {
        id: "W1A2", role: "funny",
        text: "「客戶該不會以為簡報只要按個 Ctrl+Z，就能自動長出第四版吧？」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈哈如果真的有那個快捷鍵我早就準時下班了！」",
        note: "精準吐槽甲方生態滿好笑的，緩和了兩秒氣氛，但挫折感還在原地。"
      },
      {
        id: "W1A3", role: "funny",
        text: "「至少客戶只花五分鐘就告訴你，沒有浪費你一小時才說不對，效率真高？」",
        lights: { zhen: 1, shan: 1, shi: 0, yi: 0 },
        energy: 0, safety: 0, ledger: 0,
        os: "「哈哈這算什麼地獄樂觀啦，我現在笑不太出來喔！」",
        note: "黑色幽默雖然有梗，但在剛被打槍的當下講出來稍微有點刺。"
      },
      {
        id: "W1A4", role: "subtle",
        text: "「客戶具體是哪一塊不滿意呀？是不是一開始窗口的需求就沒對齊好？」",
        lights: { zhen: 2, shan: 2, shi: 0, yi: 1 },
        energy: -5, safety: -6, ledger: 0,
        os: "「我才剛走出會議室想倒杯水，先不要拉我開專案檢討會…」",
        note: "看似專業熱心想抓病灶，卻忽略對方現在最需要的是喘口氣。"
      },
      {
        id: "W1A5", role: "subtle",
        text: "「沒事啦，這個客戶本來就出了名的難搞，大家都被退過好幾次，別往心裡去！」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 1 },
        energy: -2, safety: 3, ledger: 0,
        os: "「知道大家都會被退，只是加班改三版的是我，還是滿嘔的…」",
        note: "常見的暖心寬慰，但稍微急著用『大家都這樣』把他的委屈淡化掉。"
      },
      {
        id: "W1A6", role: "subtle",
        text: "「懂你，我上個月那個案子更慘，客戶前前後後讓我改了七版最後還說要用第一版。」",
        lights: { zhen: 2, shan: 1, shi: 0, yi: 0 },
        energy: -5, safety: -6, ledger: 0,
        os: "「喔…那你真的比較慘，看來我只改三版好像沒資格抱怨了。」",
        note: "想用自身經歷同病相憐，卻不小心把聚光燈搶回自己身上。"
      }
    ],
    cardsB: [
      {
        id: "W1B1", role: "best",
        text: "「先喝杯熱的喘口氣吧，等下如果想找人對一下修改方向再叫我。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「太感謝了！我先放空十分鐘，晚點再請你幫我瞄兩眼。」",
        note: "給出空間與不強迫的支持，既省電又讓同事感到安心。"
      },
      {
        id: "W1B2", role: "funny",
        text: "「走，去樓下買杯珍奶壓壓驚，畢竟珍珠可以幫你把怒氣一起嚼碎。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈這理由好有說服力，走啦！」",
        note: "幽默有趣的轉換心情，輕鬆好笑，但稍微少了對後續工作的支持感。"
      },
      {
        id: "W1B3", role: "funny",
        text: "「建議把這三版檔案命名為『客戶的猶豫一到三號』，留作年底職場紀錄片素材。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 2, ledger: 0,
        os: "「哈哈萬一不小心寄出去就真的直接離職了啦！」",
        note: "職場冷幽默能逗笑兩秒，對實際心情平復幫助有限。"
      },
      {
        id: "W1B4", role: "subtle",
        text: "「趁剛開完會印象還在，要不要先把客戶剛才講的三點記下來，免得等等忘記？」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 2 },
        energy: -3, safety: 1, ledger: 0,
        os: "「有道理啦，只是我現在真的連打開筆電的力氣都沒有…」",
        note: "建議務實有效率，但稍嫌急促，先給一點情緒緩衝會更好。"
      },
      {
        id: "W1B5", role: "subtle",
        text: "「反正領一樣的薪水，客戶想改就改嘛，不要把自己搞這麼累啦！」",
        lights: { zhen: 1, shan: 1, shi: 0, yi: 0 },
        energy: -3, safety: -6, ledger: 0,
        os: "「可是改不完加班的也是我啊，哪有那麼容易佛系…」",
        note: "看似豁達開導，實際上忽略了對方還在承擔加班壓力的現實。"
      },
      {
        id: "W1B6", role: "subtle",
        text: "「你這週太操了啦，不然第四版排版的部分我今晚留下來幫你一起做！」",
        lights: { zhen: 0, shan: 2, shi: 0, yi: 0 },
        energy: -14, safety: 2, ledger: 2,
        os: "「不用啦你自己的案子也很忙，害你加班我會超不好意思…」",
        note: "一時義氣過度攬事，不只透支自己下班時間，也讓同事背上人情帳。"
      }
    ]
  },
  {
    id: 2,
    pool: "empathy",
    category: "慰喻接住",
    label: "下班私訊",
    title: "《今天心情不好買了手搖飲》",
    sender: "下班後的職場好友",
    text: "「我今天上班心情超差，剛下班跑去買了一杯全糖珍奶。」",
    cardsA: [
      {
        id: "W2A1", role: "best",
        text: "「平常都喝微糖竟然點到全糖，今天在公司一定遇到很消耗人的事。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「哇你竟然記得我平常喝微糖！今天真的氣到需要全糖續命！」",
        note: "結合具體觀察與情緒翻譯，一秒讓對方覺得『你真的有在看我』。"
      },
      {
        id: "W2A2", role: "funny",
        text: "「全糖珍奶是職場急救箱的最高規格處方箋耶，這杯下去血糖跟勇氣一起拉滿！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈確實是急救箱沒錯，但你沒問我發生什麼事喔！」",
        note: "有趣的上班族梗能讓人笑一下，但別忘了接回他為什麼心情不好。"
      },
      {
        id: "W2A3", role: "funny",
        text: "「等一下，買哪一家？如果是巷口那家，記得珍珠要趁軟趕快吸不然會變彈力球。」",
        lights: { zhen: 2, shan: 2, shi: 0, yi: 0 },
        energy: 0, safety: 1, ledger: 0,
        os: "「哈哈彈力球很貼切啦，不過我現在其實比較想抱怨主管…」",
        note: "跟麵包測驗一樣被誘餌名詞帶偏，好笑卻漏接了心情訊號。"
      },
      {
        id: "W2A4", role: "subtle",
        text: "「那這杯全糖珍奶喝下去，心情有稍微平復一點了嗎？」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 1 },
        energy: -2, safety: 4, ledger: 0,
        os: "「有好一點啦，但其實心裡還是悶悶的不知道怎麼開口講細節。」",
        note: "溫和且不逼問，但焦點偏結果確認，少了開啟傾訴空間的一步。"
      },
      {
        id: "W2A5", role: "subtle",
        text: "「怎麼了？是那個很難溝通的窗口又發作，還是主管突然加工作給你？」",
        lights: { zhen: 2, shan: 2, shi: 0, yi: 1 },
        energy: -5, safety: -5, ledger: 0,
        os: "「其實都不是，但我現在好累，不想一條一條解釋前因後果…」",
        note: "熱心猜測案情，反而讓剛下班沒電的人覺得需要交報告。"
      },
      {
        id: "W2A6", role: "subtle",
        text: "「辛苦了啦！禮拜三本來就是上班族最容易厭世的日子，撐過明天就快週末了！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: -2, safety: -3, ledger: 0,
        os: "「不是星期三的問題，是今天真的發生讓我很委屈的事…」",
        note: "用通用職場共鳴帶過，聽起來親切卻沒有真正對焦眼前這個人。"
      }
    ],
    cardsB: [
      {
        id: "W2B1", role: "best",
        text: "「你先慢慢喝，想打電話吐苦水或只想安靜放空都可以，我晚上都在。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「好安心喔，那我走到家先語音跟你碎念五分鐘！」",
        note: "不急著問細節也不給建議，把最舒服的互動方式交給對方決定。"
      },
      {
        id: "W2B2", role: "funny",
        text: "「好，那今天這杯的熱量我宣布全部記在你主管帳上，你本人零負擔。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈哈如果熱量真的可以轉嫁就太神了！」",
        note: "超討喜的冷幽默，能逗笑一下，但沒確認對方接下來需不需要聊聊。"
      },
      {
        id: "W2B3", role: "funny",
        text: "「要不要順便幫珍奶拍張遺照發限動，配文寫『本日唯一情緒支柱』？」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 2, ledger: 0,
        os: "「哈哈我怕被公司同事看到還要解釋為什麼心情不好啦！」",
        note: "幽默歸幽默，但沒顧到上班族不太方便公開抱怨的處境。"
      },
      {
        id: "W2B4", role: "subtle",
        text: "「不過晚上喝全糖加茶鹼怕你等等睡不著，喝一半剩下的冰冰箱明天再喝如何？」",
        lights: { zhen: 2, shan: 2, shi: 0, yi: 0 },
        energy: -5, safety: -7, ledger: 0,
        os: "「謝謝你的健康管理，但我今晚就想把這杯喝完不行嗎…」",
        note: "出於關心睡眠卻變成生活指導，破壞了對方慰勞自己的小儀式。"
      },
      {
        id: "W2B5", role: "subtle",
        text: "「喝完早點洗個熱水澡休息喔，把公司的鳥事留在外面，明天又是新的一天！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 1 },
        energy: -2, safety: 1, ledger: 0,
        os: "「嗯好喔，晚安。（聽起來好像在禮貌結束對話）」",
        note: "很標準的溫暖收尾，但略快把傾訴的門關了起來。"
      },
      {
        id: "W2B6", role: "subtle",
        text: "「你在捷運站嗎？我現在剛好沒事，我立刻騎車去接你順便請你吃宵夜！」",
        lights: { zhen: 1, shan: 2, shi: 0, yi: 1 },
        energy: -12, safety: 2, ledger: 2,
        os: "「欸不用特地跑一趟啦，這樣我好不好意思，我只是想抱怨一句…」",
        note: "大動作奔波看似講義氣，實則容易給對方人情壓力也消耗自己。"
      }
    ]
  },
  {
    id: 3,
    pool: "empathy",
    category: "慰喻接住",
    label: "午休便當",
    title: "《同事抱怨功勞被搶走》",
    sender: "氣到吃不下飯的同事",
    text: "「剛才週會我整理的數據分析，結果組長報告時完全沒提我的名字，大主管還一直誇組長很細心，真的超悶。」",
    cardsA: [
      {
        id: "W3A1", role: "best",
        text: "「辛苦整理這麼久卻完全沒被提到，心裡覺得很委屈真的很正常。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「對啊！我不是要搶風頭，只是至少提一句是我整理的嘛…」",
        note: "穩穩接住不被看見的委屈，既不煽風點火也不潑冷水。"
      },
      {
        id: "W3A2", role: "funny",
        text: "「看來我們組長剛剛在會議室裡不小心開啟了『團隊成果自動歸戶』外掛。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈確實像外掛，但講完我還是覺得好不甘心喔！」",
        note: "幽默吐槽能小幅度解氣，但沒真正安撫到失落感。"
      },
      {
        id: "W3A3", role: "funny",
        text: "「下次把你的名字做成淡淡的浮水印鋪滿整張簡報背景，看他怎麼跳過！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈哈浮水印也太狠了吧，大主管會以為投影機壞掉！」",
        note: "搞笑反擊點子很紓壓，但現實中當然不能真的這麼做。"
      },
      {
        id: "W3A4", role: "subtle",
        text: "「組長可能剛剛報告太趕忘了提吧，其實大主管應該也知道資料都是你做的啦。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: -2, safety: -3, ledger: 0,
        os: "「大主管平常那麼忙哪會知道誰做的…你怎麼在幫組長說話？」",
        note: "想幫對方往好處想，但急著替組長圓場容易讓人覺得不被理解。"
      },
      {
        id: "W3A5", role: "subtle",
        text: "「以後這種數據寄信給組長時，記得順手副本給大主管，這樣才不會吃悶虧。」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 1 },
        energy: -4, safety: 1, ledger: 0,
        os: "「知道啦，但現在便當都還沒吃兩口，先別教我職場宮鬥術…」",
        note: "很實用的職場自保術，但跳過情緒直接教學，聽起來略帶檢討感。"
      },
      {
        id: "W3A6", role: "subtle",
        text: "「職場就是這樣啦，主管本來就常拿下面的人的成果去報，習慣了就不會那麼氣。」",
        lights: { zhen: 2, shan: 1, shi: 0, yi: 0 },
        energy: -3, safety: -7, ledger: 0,
        os: "「所以我就活該要默默吞下去嗎…」",
        note: "看透世事的語氣看似成熟，卻像在告訴對方『你的委屈沒什麼大不了』。"
      }
    ],
    cardsB: [
      {
        id: "W3B1", role: "best",
        text: "「你那份交叉分析其實整理得超清楚，先好好吃飯，晚點想討論怎麼留紀錄再一起想。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「有你看見我的努力好多了！好，先吃便當，下午再來想辦法。」",
        note: "用慶悅語肯定他被忽略的專業，同時不急著在午休解題。"
      },
      {
        id: "W3B2", role: "funny",
        text: "「先把便當裡那塊排骨當成今天的不爽啃掉，吃完下午再決定要不要開始擺爛十分鐘。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈好，這塊排骨今天責任重大！」",
        note: "輕鬆有趣的勸吃法，能緩和氣氛，但少了對他專業付出的肯定。"
      },
      {
        id: "W3B3", role: "funny",
        text: "「來，我以隔壁座位的身分正式頒發『本月最細心數據幕後推手』獎給你。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈謝謝隔壁頒獎人，可惜沒有獎金！」",
        note: "可愛的同事情誼搞笑，暖心但不算真正討論到後續。"
      },
      {
        id: "W3B4", role: "subtle",
        text: "「下午茶我請你喝杯拿鐵消消氣，別為了這種事影響下午工作心情！」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 1 },
        energy: -5, safety: 4, ledger: 1,
        os: "「謝啦不用破費，你這樣我不好意思。」",
        note: "體貼大方，但習慣用請客安撫別人容易讓自己默默累積人情帳。"
      },
      {
        id: "W3B5", role: "subtle",
        text: "「不然下午開會時我故意在大主管面前問你那份表格的細節，幫你把功勞搶回來！」",
        lights: { zhen: 1, shan: 2, shi: 0, yi: 0 },
        energy: -9, safety: -3, ledger: 1,
        os: "「等一下千萬不要！這樣組長會記恨我，局面會變超尷尬…」",
        note: "衝動替朋友出頭看似講義氣，實則可能把對方推向更棘手的職場衝突。"
      },
      {
        id: "W3B6", role: "subtle",
        text: "「說真的，這間公司文化好像本來就不太重視基層，你也可以順便更新履歷看看外面。」",
        lights: { zhen: 1, shan: 1, shi: 0, yi: 0 },
        energy: -4, safety: -6, ledger: 0,
        os: "「我只是今天被搶功很不爽，還沒打算立刻辭職找工作啦…」",
        note: "動不動就勸離職，容易讓對方覺得小事被無限放大。"
      }
    ]
  },
  {
    id: 4,
    pool: "empathy",
    category: "慰喻接住",
    label: "新人求救",
    title: "《菜鳥把報表寄錯外部信箱》",
    sender: "入職一個月的新人（私訊）",
    text: "「前輩救命！我剛剛手滑把內部草稿寄給外部廠商了，雖然已經按收回但不知道來不來得及，我完蛋了…」",
    cardsA: [
      {
        id: "W4A1", role: "best",
        text: "「先深呼吸別慌，剛寄錯信那瞬間真的會整個人心跳加速。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「呼…謝謝前輩沒有先罵我，我手真的還在抖！」",
        note: "先穩住新人的驚慌（無畏施），大腦降溫後才能有效處理危機。"
      },
      {
        id: "W4A2", role: "funny",
        text: "「恭喜你提前解鎖職場成人禮：『手滑寄錯信』成就，每個前輩當年都解鎖過喔！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈前輩我現在真的笑不出來，那封信到底有沒有收回成功啦！」",
        note: "幽默能稍微稀釋恐懼，但危機當下還是先給冷靜與指引更重要。"
      },
      {
        id: "W4A3", role: "funny",
        text: "「沒事，說不定廠商的信箱剛好爆滿把這封退件了，我們先相信宇宙的奇蹟！」",
        lights: { zhen: 0, shan: 2, shi: 0, yi: 0 },
        energy: 0, safety: 0, ledger: 0,
        os: "「前輩不要開玩笑啦，我真的快嚇死了…」",
        note: "太輕鬆的玩笑在緊急出包時會讓新人更無助。"
      },
      {
        id: "W4A4", role: "subtle",
        text: "「你寄出前怎麼沒有先核對收件人？草稿檔名也應該標清楚比較不會誤寄喔。」",
        lights: { zhen: 2, shan: 1, shi: 0, yi: 0 },
        energy: -5, safety: -10, ledger: 0,
        os: "「我知道我粗心了…但我現在更想知道要怎麼補救啊…」",
        note: "說的是標準作業流程，但在對方最恐慌時先檢討，只會讓新人完全當機。"
      },
      {
        id: "W4A5", role: "subtle",
        text: "「別擔心啦小事而已！廠商每天收幾百封信根本不會仔細看，沒事的！」",
        lights: { zhen: 0, shan: 2, shi: 1, yi: 0 },
        energy: -2, safety: 2, ledger: 0,
        os: "「萬一裡面有機密價格被看到了怎麼辦？這樣真的沒事嗎…」",
        note: "盲目樂觀安撫雖然好意，但忽略了實際需要確認的風險。"
      },
      {
        id: "W4A6", role: "subtle",
        text: "「天啊那份草稿裡面有沒有含報價？如果有含底價的話主管可能會很生氣喔！」",
        lights: { zhen: 2, shan: 1, shi: 0, yi: 0 },
        energy: -7, safety: -10, ledger: 0,
        os: "「完了我現在更想直接遞辭呈了…」",
        note: "把最壞後果直接脫口而出，瞬間拉滿新人的恐慌指數。"
      }
    ],
    cardsB: [
      {
        id: "W4B1", role: "best",
        text: "「先把那封寄出的內容截圖給我看，我們一起確認有沒有敏感資訊，再決定怎麼跟主管和廠商補寄說明。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「有具體步驟好安心！我馬上截圖傳給你！」",
        note: "危機當下給出清楚、可執行的第一步，既務實又讓人有依靠。"
      },
      {
        id: "W4B2", role: "funny",
        text: "「我建議你現在順手去設定『延遲寄信 30 秒』功能，那是上班族這輩子最偉大的發明。」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 2, ledger: 0,
        os: "「好我等等馬上去設！但現在這封已經寄出去的怎麼辦啦！」",
        note: "超實用的幽默小知識，但遠水救不了近火，眼前的信還沒處理。"
      },
      {
        id: "W4B3", role: "funny",
        text: "「要不要現在立刻再寄一封空白信，假裝公司信箱系統今天在集體抽風？」",
        lights: { zhen: 0, shan: 1, shi: 0, yi: 0 },
        energy: 0, safety: 0, ledger: 0,
        os: "「哈哈前輩你認真嗎？這樣廠商會覺得我們公司更怪吧！」",
        note: "搞笑餿主意能稍微破冰，但緊急狀況下千萬別照做。"
      },
      {
        id: "W4B4", role: "subtle",
        text: "「你趕快自己寫一封正式道歉信給廠商並副本給主管，越快處理越好喔！」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 1 },
        energy: -2, safety: 2, ledger: 0,
        os: "「可是我不知道怎麼寫才不會越描越黑…」",
        note: "方向正確也很俐落，但對入職一個月的新人來說，若能先陪他看一眼草稿會更穩。"
      },
      {
        id: "W4B5", role: "subtle",
        text: "「你先去裝水冷靜一下，這件事我直接幫你打電話給廠商跟主管扛下來！」",
        lights: { zhen: 1, shan: 2, shi: 0, yi: 0 },
        energy: -14, safety: 2, ledger: 2,
        os: "「前輩對不起害你幫我背鍋，我真的超愧疚…」",
        note: "過度幫新人扛責既消耗自己信用，也讓新人沒機會學會怎麼優雅善後。"
      },
      {
        id: "W4B6", role: "subtle",
        text: "「先不要跟主管講好了，等看看廠商會不會回信，如果沒回就當沒發生過！」",
        lights: { zhen: 0, shan: 1, shi: 0, yi: 0 },
        energy: -6, safety: -4, ledger: 0,
        os: "「這樣萬一廠商直接問主管，我不是死更慘嗎…」",
        note: "看似想幫新人省事躲過責罵，實則埋下更大的信任風險。"
      }
    ]
  },
  {
    id: 5,
    pool: "empathy",
    category: "慰喻接住",
    label: "轉職低谷",
    title: "《面試三關後收到無聲卡》",
    sender: "正在轉職的朋友（晚上私訊）",
    text: "「那間面試到第三關的公司過兩週都沒消沒息，看來是涼了…突然覺得自己工作幾年好像也沒什麼不可替代性。」",
    cardsA: [
      {
        id: "W5A1", role: "best",
        text: "「準備到第三關還被無聲卡，那種懸著又落空的感覺真的超折磨人。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「對…如果直接發感謝函還好，一直等不到消息真的超內耗。」",
        note: "精準說出『投入很多卻無聲落空』的消耗感，讓對方覺得被真正聽見。"
      },
      {
        id: "W5A2", role: "funny",
        text: "「那些面試到三關還搞消失的公司，人資部門是不是都兼職在玩躲貓貓？」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈哈真的，連一封系統信都不發也太神秘了吧！」",
        note: "幽默吐槽能逗他笑一下，但還沒接住他對自我價值的動搖。"
      },
      {
        id: "W5A3", role: "funny",
        text: "「沒事，能過到第三關代表你至少成功賺到了三次免費的職涯口說練習機會！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 1, ledger: 0,
        os: "「哈哈我又不是去考多益口說，請假去面試很累欸！」",
        note: "硬找阿Q式亮點滿好笑的，但對剛落榜的人來說幫助不大。"
      },
      {
        id: "W5A4", role: "subtle",
        text: "「你條件這麼好怎麼可能沒競爭力！他們沒錄取你真的是他們的損失啦！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 1 },
        energy: -2, safety: 4, ledger: 0,
        os: "「謝謝你誇我啦…但我還是忍不住會想是不是哪題答不好。」",
        note: "很暖的義氣安慰，但略顯空泛，稍微跳過了他此刻的真實自我懷疑。"
      },
      {
        id: "W5A5", role: "subtle",
        text: "「你要不要寫信去問一下人資進度？或是我們一起復盤一下第三關主管問了什麼？」",
        lights: { zhen: 2, shan: 2, shi: 0, yi: 1 },
        energy: -5, safety: -5, ledger: 0,
        os: "「我現在真的還沒力氣再回想一次第三關面試的每個問題…」",
        note: "非常積極務實，但在剛覺得『涼了』的晚上立刻復盤，時機早了點。"
      },
      {
        id: "W5A6", role: "subtle",
        text: "「今年景氣本來就比較差，很多公司開缺都只是在探水溫，不是你的問題啦。」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 1 },
        energy: -2, safety: 2, ledger: 0,
        os: "「知道大環境不好，只是聽完還是覺得好無力喔…」",
        note: "理性分析大環境沒錯，但少了一點對他這兩週煎熬心情的同理。"
      }
    ],
    cardsB: [
      {
        id: "W5B1", role: "best",
        text: "「能一路面到第三關其實已經證明你實力很夠了。這幾天先讓自己休息一下，想找人聊或模擬面試再叫我。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「欸對耶，前面兩關我也都是憑實力過的！謝謝你提醒我！」",
        note: "用客觀事實（慶悅語）穩住對方信心，再給出無壓力的休息與支持。"
      },
      {
        id: "W5B2", role: "funny",
        text: "「不然這週末我們去吃頓燒肉，順便把那家公司的名字從你的腦內清單移進資源回收桶。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈約吃燒肉我舉雙手贊成！」",
        note: "有趣又療癒的揪團，能轉換心情，但沒直接安撫到他的職場自信。"
      },
      {
        id: "W5B3", role: "funny",
        text: "「我覺得你應該寄一張『等待時間超時帳單』給他們人資，按小時收費。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈哈如果可以收費我這兩週就賺翻了！」",
        note: "幽默出氣幹話，笑完心情輕鬆一點，但後續陪伴稍淺。"
      },
      {
        id: "W5B4", role: "subtle",
        text: "「趁現在手感還在，週末趕快再多投五間同產業的，多拿幾個面試機會比較不焦慮！」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 1 },
        energy: -4, safety: 1, ledger: 0,
        os: "「我知道要多投，但我這兩週真的面試到有點心累了…」",
        note: "很有行動力的建議，但沒先確認對方現在需要休息還是衝刺。"
      },
      {
        id: "W5B5", role: "subtle",
        text: "「其實你現在這份工作也算穩定啦，真的有必要這麼急著換環境嗎？」",
        lights: { zhen: 1, shan: 1, shi: 0, yi: 0 },
        energy: -4, safety: -7, ledger: 0,
        os: "「我就是現在這份待不下去了才想轉職啊…」",
        note: "看似務實勸留，反而讓正在挫折中的朋友覺得決定被質疑。"
      },
      {
        id: "W5B6", role: "subtle",
        text: "「別擔心，我明天立刻幫你問遍我認識的所有人脈，一定幫你找到更好的缺！」",
        lights: { zhen: 1, shan: 2, shi: 0, yi: 0 },
        energy: -12, safety: 2, ledger: 2,
        os: "「不用這麼大費周章啦，動用你的私人人脈我會很有壓力…」",
        note: "熱心過度大包大攬，不只透支自己人情，也讓對方揹上無形壓力。"
      }
    ]
  },
  {
    id: 6,
    pool: "empathy",
    category: "慰喻接住",
    label: "週一症候群",
    title: "《連開四場會覺得腦袋燒乾》",
    sender: "隔壁座位的同事",
    text: "週一下午三點，同事剛從會議室走出來直接趴在桌上說：「從早上九點連開四場會，信箱還有五十封未讀，覺得自己快當機了。」",
    cardsA: [
      {
        id: "W6A1", role: "best",
        text: "「從九點連開四場真的超硬，難怪你整個人都快沒電了。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「真的，連上廁所都要用衝的，講出來有人懂好多了。」",
        note: "簡短精準地反映他的疲勞度，不廢話就能帶來高共鳴。"
      },
      {
        id: "W6A2", role: "funny",
        text: "「你今天不是上班族，是本公司專屬的『會議室巡迴駐唱歌手』吧？」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈而且每場還要不同曲目，我的喉嚨都快啞了！」",
        note: "幽默比喻讓同事笑出來，能稍微減壓，但沒接住後續的待辦焦慮。"
      },
      {
        id: "W6A3", role: "funny",
        text: "「五十封未讀信聽起來很嚇人，但其中應該有三十封只是系統通知跟廣告，心理上先打四折！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈希望真的有三十封是系統通知，但我怕全是急件！」",
        note: "樂觀搞笑算法滿有趣的，稍微鬆弛氣氛，但還沒給到實際喘息感。"
      },
      {
        id: "W6A4", role: "subtle",
        text: "「辛苦了！加油再撐兩個半小時就下班囉！」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 1 },
        energy: -1, safety: 3, ledger: 0,
        os: "「兩個半小時對現在的我來說好像還有兩年那麼久…」",
        note: "很常見的鼓勵，但對已經過載的人來說『再撐一下』略顯單薄。"
      },
      {
        id: "W6A5", role: "subtle",
        text: "「其實有些不太相關的會你可以禮貌婉拒啦，不然整天被會議綁架都沒時間做事。」",
        lights: { zhen: 2, shan: 2, shi: 0, yi: 0 },
        energy: -5, safety: -6, ledger: 0,
        os: "「主管直接發邀請的哪有那麼容易說不參加啦…」",
        note: "看似教他時間管理，實則忽略了他不能隨便拒會的職場現實。"
      },
      {
        id: "W6A6", role: "subtle",
        text: "「我上週五也是連開五場會，開到最後一場連自己在講什麼都不知道，超慘。」",
        lights: { zhen: 2, shan: 1, shi: 0, yi: 0 },
        energy: -5, safety: -5, ledger: 0,
        os: "「哈哈辛苦了，那我們兩個都滿慘的…」",
        note: "不小心把話題拉回自己的加班紀錄，稍微搶走了傾訴空間。"
      }
    ],
    cardsB: [
      {
        id: "W6B1", role: "best",
        text: "順手遞一顆糖果放桌上：「先趴五分鐘回血再看信，有什麼急件需要我順手幫忙確認再說。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「這顆糖跟這句話根本救命！我趴五分鐘立刻復活！」",
        note: "一顆糖的微布施加上明確的『順手』界線，溫暖又完全不內耗。"
      },
      {
        id: "W6B2", role: "funny",
        text: "「要不要我幫你在電腦螢幕上貼一張『本人正在重開機，請勿拍打』的便利貼？」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈哈幫我寫大字一點，最好貼在主管走過來看得到的那一面！」",
        note: "超有畫面感的搞笑點子，氣氛輕鬆，但沒真的解決信箱焦慮。"
      },
      {
        id: "W6B3", role: "funny",
        text: "「我決定用眼神幫你發送三秒鐘的無線充電訊號，電量現在應該回到 12% 了。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 2, ledger: 0,
        os: "「哈哈謝謝你的精神快充，雖然還是好想睡喔！」",
        note: "可愛的同事幹話，輕鬆無害。"
      },
      {
        id: "W6B4", role: "subtle",
        text: "「要不要先泡杯黑咖啡提神，把最急的三封信先回完比較安心？」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 2 },
        energy: -2, safety: 4, ledger: 0,
        os: "「嗯，好像也只能這樣了，我去倒杯咖啡吧。」",
        note: "務實又溫和的建議，稍微偏解題導向，但接受度還不錯。"
      },
      {
        id: "W6B5", role: "subtle",
        text: "「那我先安靜做事不吵你囉，你慢慢消化信箱！」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 1 },
        energy: 1, safety: 2, ledger: 0,
        os: "「好喔謝啦。」",
        note: "尊重空間很省電，但稍微少了一點點溫度與承接。"
      },
      {
        id: "W6B6", role: "subtle",
        text: "「你看起來快撐不住了，把信箱裡整理報表的部分全轉寄給我，我下班前幫你弄完！」",
        lights: { zhen: 0, shan: 2, shi: 0, yi: 0 },
        energy: -14, safety: 2, ledger: 2,
        os: "「不用啦你自己的事也做不完，這樣我欠你太大了…」",
        note: "一時心軟把別人的工作全攬過來，自己加班還留下人情壓力。"
      }
    ]
  },
  {
    id: 7,
    pool: "empathy",
    category: "慰喻接住",
    label: "群組尷尬",
    title: "《被前輩在大群組當眾糾正》",
    sender: "私訊你的同梯同事",
    text: "「剛才我在五十人的部門大群組打錯一個數字，前輩直接 @我 說『這種基本錯誤以後請先檢查再發』，我覺得超丟臉…」",
    cardsA: [
      {
        id: "W7A1", role: "best",
        text: "「在五十人大群組被直接點名，當下那種臉發燙的感覺真的超難受。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「對！其實我承認自己打錯了，但在大群組被這樣講真的好社死…」",
        note: "看見『公開被點名』的尷尬核心，讓對方覺得不必替自己的難堪辯護。"
      },
      {
        id: "W7A2", role: "funny",
        text: "「放心，五十人群組裡面至少有四十個人把這個群組設成靜音，根本沒點開看！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈哈好像很有道理耶，那我稍微沒那麼想鑽地洞了！」",
        note: "幽默版的聚光燈效應，能有效逗笑降壓，但仍少了對委屈本身的同理。"
      },
      {
        id: "W7A3", role: "funny",
        text: "「那個前輩的鍵盤上是不是少裝了『私訊提醒』這顆按鍵啊？」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「真的！私訊講一聲我馬上就改了嘛…」",
        note: "輕鬆吐槽能站在同一邊，但聊太久容易變成純抱怨前輩。"
      },
      {
        id: "W7A4", role: "subtle",
        text: "「前輩講話本來就比較直，他只是對事不對人，其實沒有針對你的意思啦。」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 0 },
        energy: -2, safety: -3, ledger: 0,
        os: "「我知道他沒針對我啊，但當下在大群被 @ 還是很丟臉嘛…」",
        note: "幫前輩解釋個性出自善意，卻容易讓剛受傷的人覺得委屈沒被接住。"
      },
      {
        id: "W7A5", role: "subtle",
        text: "「以後發大群組的數字前，可以先貼到備忘錄核對一次，這樣就比較不會被抓包。」",
        lights: { zhen: 2, shan: 2, shi: 0, yi: 1 },
        energy: -4, safety: -7, ledger: 0,
        os: "「我知道以後要檢查啊，剛剛前輩才講完你怎麼又講一次…」",
        note: "好心給防呆方法，但在對方剛被公開指正後立刻重複提醒，變成二度說教。"
      },
      {
        id: "W7A6", role: "subtle",
        text: "「沒什麼啦！大家都忙著看自己的事，明天就沒人記得那個數字了，別想太多！」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 1 },
        energy: -2, safety: 2, ledger: 0,
        os: "「希望真的明天就沒人記得吧，但我現在還是好尷尬喔…」",
        note: "理性安慰沒錯，只是稍微快了一步叫對方『別想太多』。"
      }
    ],
    cardsB: [
      {
        id: "W7B1", role: "best",
        text: "「你剛剛馬上大方補上更正版其實處理得很穩，別再一直點回大群看了，去走走喝口水吧！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「真的嗎？有處理好就好，好，我把視窗關掉去倒水！」",
        note: "看見對方立刻更正的優點（慶悅語），同時幫他切斷反覆重播的內耗。"
      },
      {
        id: "W7B2", role: "funny",
        text: "「我等下在大群貼一張超可愛的系統公告圖，幫你把剛剛那條訊息火速洗到三頁上面去！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈哈謝啦洗版俠，雖然好像有點刻意但好暖！」",
        note: "可愛的義氣搞笑，氣氛瞬間輕鬆，但現實中亂洗大群可不行喔！"
      },
      {
        id: "W7B3", role: "funny",
        text: "「往好處想，這代表全公司今天至少有確定你真的有在認真上班，不是幽靈人口！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 2, ledger: 0,
        os: "「哈哈我寧願當安靜的幽靈人口啦！」",
        note: "搞笑轉念，能換來一聲苦笑，對穩定情緒幫助有限。"
      },
      {
        id: "W7B4", role: "subtle",
        text: "「下次發大群前如果不確定，也可以先傳給我幫你看一眼喔！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 1 },
        energy: -3, safety: 6, ledger: 1,
        os: "「太感謝了！有你把關我就安心多了。」",
        note: "非常溫暖的支援提議，只要確保自己有餘裕、不會變成額外負擔就很棒。"
      },
      {
        id: "W7B5", role: "subtle",
        text: "「其實那個前輩自己上個月也發錯過連結啦，他憑什麼講你這麼嚴格！」",
        lights: { zhen: 1, shan: 1, shi: 0, yi: 0 },
        energy: -5, safety: -3, ledger: 0,
        os: "「欸小聲點，講他壞話我反而更怕被聽到…」",
        note: "靠一起說第三者壞話來取暖，既耗心神又容易埋下辦公室八卦風險。"
      },
      {
        id: "W7B6", role: "subtle",
        text: "「你等等要不要買杯咖啡去跟前輩道個歉？這樣他應該會對你印象好很多。」",
        lights: { zhen: 1, shan: 2, shi: 0, yi: 0 },
        energy: -4, safety: -6, ledger: 1,
        os: "「已經公開道過歉了還要買咖啡討好他，我覺得心裡更委屈了…」",
        note: "好心教他做人，卻把小失誤升級成要花錢賠罪的討好劇本。"
      }
    ]
  },
  {
    id: 8,
    pool: "empathy",
    category: "慰喻接住",
    label: "發薪日低落",
    title: "《年終獎金比預期少一半》",
    sender: "剛查完薪資條的朋友",
    text: "「剛收到年終通知，竟然比去年少了一半…覺得自己這一整年加班趕專案好像都白忙了。」",
    cardsA: [
      {
        id: "W8A1", role: "best",
        text: "「辛苦加班一整年卻少了一半，那個落差感一定讓人超悶。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「對啊，原本連過年紅包跟旅遊預算都算好了，瞬間覺得心涼。」",
        note: "直接接住期待落空與付出不成正比的悶感，簡短就有力量。"
      },
      {
        id: "W8A2", role: "funny",
        text: "「你們老闆發年終的時候，是不是不小心把計算機按到『除二』鍵沒發現？」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈我希望他是按錯啦，明天一早會補匯一半給我！」",
        note: "好笑的吐槽能讓緊繃稍微鬆一點，但現實落差還是需要被承接。"
      },
      {
        id: "W8A3", role: "funny",
        text: "「看來你今年過年可以理直氣壯跟親戚說『今年改發精神紅包』了喔。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 2, ledger: 0,
        os: "「哈哈我媽應該會直接把我趕出家門吧！」",
        note: "幽默調侃，氣氛輕鬆，但沒真正安撫到一整年辛苦的委屈。"
      },
      {
        id: "W8A4", role: "subtle",
        text: "「往好處想至少還有發年終啦！今年很多產業連年終都縮水甚至沒發呢。」",
        lights: { zhen: 2, shan: 2, shi: 0, yi: 0 },
        energy: -3, safety: -7, ledger: 0,
        os: "「知道有人更慘，但這並不會讓我覺得自己不該難過啊…」",
        note: "常見的知足安慰，卻容易讓人覺得連失望都不被允許。"
      },
      {
        id: "W8A5", role: "subtle",
        text: "「那過完年真的該認真考慮跳槽了，這種公司繼續待下去太吃虧。」",
        lights: { zhen: 1, shan: 2, shi: 0, yi: 0 },
        energy: -4, safety: -4, ledger: 0,
        os: "「我知道可能該看外面，但現在剛收到通知，還沒心情立刻規劃轉職…」",
        note: "跳過感受直接下結論勸離職，容易讓人多一層決策焦慮。"
      },
      {
        id: "W8A6", role: "subtle",
        text: "「你是只有你這部門少，還是全公司都少一半？會不會是考績被打比較低？」",
        lights: { zhen: 2, shan: 1, shi: 0, yi: 0 },
        energy: -5, safety: -9, ledger: 0,
        os: "「我已經夠難過了，你還懷疑是我考績差…」",
        note: "出於好奇追問原因，卻一不小心踩在對方最敏感的自尊線上。"
      }
    ],
    cardsB: [
      {
        id: "W8B1", role: "best",
        text: "「今天先別算預算也別急著做決定，晚上想約吃頓平價好吃的吐吐苦水再找我。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「『平價好吃』太貼心了吧！好，晚上一起去吃巷口麵店大聊！」",
        note: "體貼荷包又留出傾訴空間，不急著給職涯大建議，省電又有溫度。"
      },
      {
        id: "W8B2", role: "funny",
        text: "「走，今晚我們去超商挑兩碗最豪華的泡麵加一顆茶葉蛋，舉辦一場低成本慶功宴！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈哈好淒涼但聽起來莫名溫馨，再加一瓶無糖綠！」",
        note: "幽默又接地氣的陪伴點子，笑完心情確實會好一點。"
      },
      {
        id: "W8B3", role: "funny",
        text: "「那你明天上班記得幫公司多省一點電——包含你自己大腦的運轉電量。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈明天先切換到節能待機模式五分鐘！」",
        note: "上班族超懂的幽默共鳴，好玩無害。"
      },
      {
        id: "W8B4", role: "subtle",
        text: "「過完年如果你真的想看看外面，我可以幫你把履歷順一下、整理今年的專案成績。」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 2 },
        energy: -2, safety: 5, ledger: 0,
        os: "「謝啦，等我過完年心情平復點再麻煩你！」",
        note: "很實質的支援承諾，稍微提早進入下一步，但語氣柔和。"
      },
      {
        id: "W8B5", role: "subtle",
        text: "「沒關係啦，錢再賺就有，身體健康比較重要，不要氣壞自己！」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 0 },
        energy: -1, safety: 0, ledger: 0,
        os: "「道理都懂，但這句聽起來好像長輩圖喔哈哈。」",
        note: "正確但過於泛泛的大道理，較難真正撫慰剛縮水的荷包心情。"
      },
      {
        id: "W8B6", role: "subtle",
        text: "「真過分！今晚我請你吃高級燒肉幫你補血，你一毛錢都不要出！」",
        lights: { zhen: 1, shan: 2, shi: 0, yi: 0 },
        energy: -11, safety: 2, ledger: 2,
        os: "「不用破費請高級燒肉啦，這樣我反而更不好意思…」",
        note: "過度用破財請客來安慰，既讓自己荷包失血也增加對方人情壓力。"
      }
    ]
  },
  {
    id: 9,
    pool: "empathy",
    category: "慰喻接住",
    label: "上線危機",
    title: "《專案上線前夕系統出包》",
    sender: "熬夜修 bug 的技術夥伴",
    text: "「剛剛測出一個大 bug 導致上線延後一天，我覺得都是我沒測乾淨才拖累整個團隊…」",
    cardsA: [
      {
        id: "W9A1", role: "best",
        text: "「你這幾天已經盯超緊了，會自責是因為你真的很在意這專案。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「謝謝你…我真的怕大家覺得都是我害的。」",
        note: "看見對方自責背後的責任感，讓緊繃的自責瞬間鬆開一半。"
      },
      {
        id: "W9A2", role: "funny",
        text: "「工程界名言：沒有在最後一刻跳出來的 bug，就不是真正的上線前夕！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈莫非定律太準了啦，但我還是覺得好對不起大家…」",
        note: "幽默感能稍微緩和氣氛，但還沒直接化解他的罪惡感。"
      },
      {
        id: "W9A3", role: "funny",
        text: "「至少這隻 bug 是在上線前被你抓到，不是在明天早上十點老闆展示時才出來打招呼！」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 1 },
        energy: 0, safety: 4, ledger: 0,
        os: "「欸這樣想好像確實救了明天一場災難！」",
        note: "幽默又帶點真實安慰，差一點就滿分了，補一句看見他的辛勞會更完整。"
      },
      {
        id: "W9A4", role: "subtle",
        text: "「這也不是你一個人的錯啦，測試流程本來就大家都有責任，別全往自己身上攬。」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 1 },
        energy: -1, safety: 4, ledger: 0,
        os: "「嗯，我知道團隊一起扛，只是看到自己寫的那段出問題還是很在意。」",
        note: "客觀公正的寬慰，算是不錯的回應，若先同理他的緊繃感會更貼心。"
      },
      {
        id: "W9A5", role: "subtle",
        text: "「那你查出來是哪一段邏輯寫錯了嗎？這次修完記得把測試案例補齊比較穩。」",
        lights: { zhen: 2, shan: 2, shi: 0, yi: 1 },
        energy: -5, safety: -7, ledger: 0,
        os: "「我正在焦頭爛額修，先別跟我提後續文件要補什麼啦…」",
        note: "在夥伴已經自責到極點時補一句工作要求，容易加重壓迫感。"
      },
      {
        id: "W9A6", role: "subtle",
        text: "「延後一天而已沒關係啦，反正客戶那邊常常也在改時程，根本沒差！」",
        lights: { zhen: 1, shan: 2, shi: 0, yi: 0 },
        energy: -2, safety: -4, ledger: 0,
        os: "「可是為了這一天大家要重排公告跟客服班表，哪裡沒差…」",
        note: "過於輕描淡寫，反而讓重視品質的夥伴覺得不被理解。"
      }
    ],
    cardsB: [
      {
        id: "W9B1", role: "best",
        text: "「還好上線前就先攔下來了。你先去洗把臉休息十分鐘，有需要我幫忙對外通知延後時程我來處理。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「幫我處理對外通知真的幫大忙！我洗把臉馬上把它修好！」",
        note: "分工清楚且給出喘息，既減輕對方壓力又守住自己的專業角色。"
      },
      {
        id: "W9B2", role: "funny",
        text: "「我現在去幫你買一包綠色乖乖放主機上，今晚讓科技與信仰雙管齊下！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈哈記得買奶油椰子口味的，不要買錯顏色喔！」",
        note: "台灣職場最強都市傳說梗，笑果滿分，但別忘了實質協助分工。"
      },
      {
        id: "W9B3", role: "funny",
        text: "「我就靜靜坐在你後面當一隻安靜的橡皮鴨，你需要對著我唸程式碼嗎？」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈橡皮鴨除錯法嗎？被你盯著我可能會打錯更多字！」",
        note: "懂工程師梗的可愛陪伴，輕鬆好笑，但沒先讓對方喘口氣。"
      },
      {
        id: "W9B4", role: "subtle",
        text: "「你大概還需要多久能修好？跟我講個時間我比較好跟主管回報。」",
        lights: { zhen: 2, shan: 1, shi: 1, yi: 1 },
        energy: -2, safety: -2, ledger: 0,
        os: "「我也還在抓原因啊，現在逼我給時間點壓力好大…」",
        note: "工作上很合理的詢問，但在對方剛自責完的下一秒就追時程，略顯壓迫。"
      },
      {
        id: "W9B5", role: "subtle",
        text: "「別擔心，今天不管修到半夜幾點，我都留下來陪你盯螢幕絕不先走！」",
        lights: { zhen: 1, shan: 2, shi: 0, yi: 0 },
        energy: -14, safety: 1, ledger: 2,
        os: "「你留下來也幫不上程式，害你一起熬夜我只會更焦慮…」",
        note: "沒效率的陪熬夜看似熱血，實則耗盡自己電量又增加對方壓力。"
      },
      {
        id: "W9B6", role: "subtle",
        text: "「那你專心修喔，我先準時下班去吃飯了，加油！」",
        lights: { zhen: 2, shan: 1, shi: 0, yi: 0 },
        energy: 2, safety: -6, ledger: 0,
        os: "「好喔掰掰…（雖然本來就不關他的事，但聽起來有點涼）」",
        note: "守住下班時間沒錯，但少了一句具體分工或溫暖承接，略顯抽離。"
      }
    ]
  },
  {
    id: 10,
    pool: "empathy",
    category: "慰喻接住",
    label: "同輩焦慮",
    title: "《滑 LinkedIn 覺得同期都升遷了》",
    sender: "下班一起搭捷運的朋友",
    text: "「剛滑到以前同梯的又升職去外商了，我覺得自己這三年好像都在做差不多的事，有點怕被甩在後面…」",
    cardsA: [
      {
        id: "W10A1", role: "best",
        text: "「看到身邊同期都在換跑道升職，真的會突然很有時間焦慮。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「對！平常覺得還好，偏偏滑完職涯動態就突然開始慌。」",
        note: "直接點出社群比較引發的焦慮，讓對方不用覺得自己很脆弱。"
      },
      {
        id: "W10A2", role: "funny",
        text: "「LinkedIn 上每個人看起來都像明天就要上市敲鐘，建議改名叫『職場修圖軟體』。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 4, ledger: 0,
        os: "「哈哈哈職場修圖軟體超貼切，確實大家都只貼最亮眼的成績！」",
        note: "幽默神比喻能讓緊繃笑開，但仍需補上對他自身價值的看見。"
      },
      {
        id: "W10A3", role: "funny",
        text: "「至少你在這間公司已經練成『三分鐘看懂老闆潛台詞』的稀缺技能，外商還不一定學得到！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈這技能寫在履歷上會被當成怪人吧！」",
        note: "好笑的職場自嘲，能緩和心情，但對緩解停滯感幫助有限。"
      },
      {
        id: "W10A4", role: "subtle",
        text: "「外商壓力超大而且工時很長，你現在準時下班的生活品質其實很多人超羨慕！」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 1 },
        energy: -2, safety: 3, ledger: 0,
        os: "「知道生活品質不錯，但我還是會擔心自己能力是不是停滯了…」",
        note: "很常見的勸慰視角，但稍微忽略了對方渴望成長的內在需求。"
      },
      {
        id: "W10A5", role: "subtle",
        text: "「那你可以利用下班時間去考張證照或學 AI 工具啊，有在累積就不會慌了。」",
        lights: { zhen: 2, shan: 2, shi: 0, yi: 0 },
        energy: -5, safety: -7, ledger: 0,
        os: "「我下班在捷運上都快累死了，突然多一堆進修作業感覺更焦慮…」",
        note: "立刻開出進修清單，把情緒傾訴變成了自我提升壓力。"
      },
      {
        id: "W10A6", role: "subtle",
        text: "「每個人追求的不一樣啦，不用一直拿別人的標準來折磨自己，放寬心！」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 0 },
        energy: -2, safety: 0, ledger: 0,
        os: "「道理我都懂，但心就是放不太寬嘛…」",
        note: "正確但過於抽象的大道理，較難真正接住當下的不安。"
      }
    ],
    cardsB: [
      {
        id: "W10B1", role: "best",
        text: "「不過聽你這兩年獨立帶完幾個難搞的案子，其實穩度成長超多。你現在想先放空，還是想聊聊你理想的下一步？」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「被你一講才想起我去年扛了兩個大案子！先去吃飯放空，週末再慢慢想！」",
        note: "具體看見對方的累積（慶悅語），再把『聊或不聊』的選擇權交給對方。"
      },
      {
        id: "W10B2", role: "funny",
        text: "「來，先把那個 App 移到手機最後一頁的資料夾，眼不見為淨三天再說！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈物理隔離法嗎？好像滿實用的！」",
        note: "輕鬆有趣的行動梗，無害好笑。"
      },
      {
        id: "W10B3", role: "funny",
        text: "「不然明天我們也上去發一篇『感謝自己今天準時打卡並喝完兩千 cc 開水』的深度反思文？」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈哈還要記得加上 #自律 #成長思維 標籤喔！」",
        note: "反諷職場社群的搞笑點子，笑果滿分，但沒深入承接對方的期待。"
      },
      {
        id: "W10B4", role: "subtle",
        text: "「週末有空要不要約咖啡廳，我們各自帶筆電來盤點一下過去三年的代表作？」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 2 },
        energy: -3, safety: 5, ledger: 0,
        os: "「聽起來滿有幫助的，等我確認這週末電量夠不夠再跟你約！」",
        note: "暖心又具體的陪伴方案，若先問對方想休息還是想盤點會更剛好。"
      },
      {
        id: "W10B5", role: "subtle",
        text: "「少滑那些職場社群啦，我早就把通知全關掉了，真的省心超多。」",
        lights: { zhen: 2, shan: 1, shi: 0, yi: 0 },
        energy: -4, safety: -5, ledger: 0,
        os: "「好喔你比較看得開，但我有時候還是要看產業動態啊…」",
        note: "拿自己的習慣當標準解法，略微缺乏對對方處境的體諒。"
      },
      {
        id: "W10B6", role: "subtle",
        text: "「我下週剛好要跟一個獵頭吃飯，我順便把你的背景先推薦給他看看！」",
        lights: { zhen: 1, shan: 2, shi: 0, yi: 0 },
        energy: -10, safety: -2, ledger: 2,
        os: "「等一下我還沒打算要換工作耶，別隨便幫我推給獵頭啦！」",
        note: "沒先徵詢意願就熱心代為牽線，反而給對方造成意外壓力。"
      }
    ]
  }
);

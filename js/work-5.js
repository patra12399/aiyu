/* =========================================
   社會人版題庫 Part 5：進階界線、破冰與放手（第 41–50 題）
   每步後台 6 張備選牌（1 best + 2 funny + 3 subtle）
   ========================================= */
window.AIYU_DATA = window.AIYU_DATA || { campus: [], work: [], family: [] };

window.AIYU_DATA.work.push(
  {
    id: 41, pool: "boundary", category: "勝益界線", label: "會議超時",
    title: "《會議超時二十分鐘還一直離題》",
    sender: "越聊越嗨的跨組會議",
    text: "原本表定三點到四點的進度會，已經拖到四點二十分，有人還開始聊起別的案子，但你四點半有一個客戶線上會議要準備。",
    cardsA: [
      { id: "W41A1", role: "best", text: "趁換氣空檔溫和舉手：「不好意思打斷一下，剛剛這個點滿重要的，不過我四點半還有客戶會議要先準備。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「啊對不起我們聊超時了！感謝提醒，馬上把重點收尾！」", note: "肯定討論價值再提出下個行程限制，全場其實都會默默感謝你喊停。" },
      { id: "W41A2", role: "funny", text: "「不好意思提醒一下，這間會議室冷氣四點半好像會自動變熱，而且我四點半還有客戶會議喔！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈真的會變熱嗎？好啦我們加快！」", note: "幽默提醒能讓氣氛輕鬆，但沒順勢幫大家把今天結論收出來。" },
      { id: "W41A3", role: "funny", text: "「各位，我們現在討論的內容已經正式跨入下個月的專案範疇，要不要先幫這段設個『下集待續』？」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈好喔下集待續！」", note: "機智又好笑的喊停，但記得直接講出自己四點半要離開。" },
      { id: "W41A4", role: "subtle", text: "怕打斷前輩講話不禮貌，焦慮地一直盯著手錶，硬坐到四點二十八分才衝出去。", lights: { zhen: 0, shan: 1, shi: 0, yi: 0 }, energy: -12, safety: 1, ledger: 2, os: "「（你匆忙衝出去害下場客戶會差點遲到，整場超喘）」", note: "不敢溫和提醒超時，結果害自己下一個正式會議手忙腳亂。" },
      { id: "W41A5", role: "subtle", text: "「這場會已經超時二十分鐘而且嚴重離題了，大家可以照原本議程走嗎？」", lights: { zhen: 2, shan: 0, shi: 0, yi: 1 }, energy: -5, safety: -9, ledger: 0, os: "「口氣好衝喔，我們只是多討論一下相關細節而已…」", note: "直指『嚴重離題』容易讓正在發言的同事當場下不了台。" },
      { id: "W41A6", role: "subtle", text: "什麼都不說直接關上筆電站起來拎包包走出會議室。", lights: { zhen: 1, shan: 0, shi: 0, yi: 0 }, energy: -3, safety: -10, ledger: 0, os: "「他怎麼突然直接走人？是剛剛誰講錯話他生氣了嗎…」", note: "不打招呼直接離席，最容易引發辦公室誤會。" }
    ],
    cardsB: [
      { id: "W41B1", role: "best", text: "「我先把今天確定的三項待辦貼在群組，剛才提到的新議題我們另約十五分鐘討論，我先離席準備客戶會囉！」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「有幫忙整理待辦又優雅離席，專業度滿分！」", note: "幫大家快速收斂結論再乾脆離場，既顧全大局又守住時間。" },
      { id: "W41B2", role: "funny", text: "「我先撤退去迎接四點半的客戶，剩下的腦力激盪就交給各位精神飽滿的戰友了！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈快去吧，辛苦了！」", note: "輕鬆幽默的撤退語，氣氛不錯。" },
      { id: "W41B3", role: "funny", text: "「會議紀錄的最後一行我先寫上『四點二十五分大家意猶未盡』，我先告退囉！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「哈哈別真的這樣寫進會議紀錄啦！」", note: "可愛搞笑，但記得把正經的結論補齊。" },
      { id: "W41B4", role: "subtle", text: "「那我先離開去開下一個會，後面如果有決議到我的部分再麻煩群組 tag 我喔！」", lights: { zhen: 2, shan: 2, shi: 1, yi: 1 }, energy: -1, safety: 4, ledger: 0, os: "「好喔先去忙吧！」", note: "客氣穩妥，若順手把前面已確定的點收一下更周全。" },
      { id: "W41B5", role: "subtle", text: "傳訊息給客戶說「不好意思我們內部會議延誤，可不可以晚十五分鐘再開始？」", lights: { zhen: 0, shan: 1, shi: 0, yi: 0 }, energy: -10, safety: -5, ledger: 2, os: "「（為了不好意思打斷內部離題聊天，反而讓外部客戶乾等）」", note: "本末倒置的討好，犧牲了自己的專業信用。" },
      { id: "W41B6", role: "subtle", text: "離開會議室後在心裡越想越氣：「怎麼大家都這麼不會控管時間，浪費生命！」", lights: { zhen: 1, shan: 0, shi: 0, yi: 0 }, energy: -8, safety: 0, ledger: 1, os: "「（帶著滿腔怒火進下一場客戶會議，反而影響表現）」", note: "會議已經離開了，別把餘氣帶進下一場重要通話。" }
    ]
  },
  {
    id: 42, pool: "boundary", category: "勝益界線", label: "臨時請假",
    title: "《生病想請病假卻怕造成同事負擔》",
    sender: "早上起床發燒的你（準備傳訊給主管與代理人）",
    text: "早上起床頭暈發燒到 38 度，你真的很需要請病假休息，但心裡一直內疚怕代理的同事太忙，猶豫要不要硬撐去上班。",
    cardsA: [
      { id: "W42A1", role: "best", text: "果斷傳訊請假：「主管好，我今早發燒到 38 度需要請病假一天看醫生，今天最急的兩件事我已經條列整理給代理人囉！」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「生病就好好休息！交接得這麼清楚完全不用擔心！」", note: "不帶過度罪惡感，誠實請假並清楚交代最急的兩件事，最專業也最省電。" },
      { id: "W42A2", role: "funny", text: "「報告主管，我今天的體溫已經成功突破 38 度大關，為了避免把全組變成集體病號，申請居家隔離休養一天！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈確實不要傳染給大家，快去看醫生吧！（但急件還沒交代清楚）」", note: "幽默請假氣氛輕鬆，但別忘了補上急件交接資訊。" },
      { id: "W42A3", role: "funny", text: "「我的免疫系統今天決定罷工抗議，請准許我請假一天跟它進行勞資協商！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「哈哈好啦快去睡覺，記得看醫生！」", note: "可愛搞笑，但缺少專業交接細節。" },
      { id: "W42A4", role: "subtle", text: "「主管對不起我真的超不該生病的，給你跟同事添這麼大麻煩真的很抱歉，不然我下午退燒再遠端上線！」", lights: { zhen: 0, shan: 2, shi: 0, yi: 0 }, energy: -12, safety: 2, ledger: 2, os: "「生病又不是你故意的不用一直道歉啦，而且發燒還遠端怎麼會好…」", note: "把生病當成犯罪一樣過度道歉，還主動承諾帶病上班，最耗電。" },
      { id: "W42A5", role: "subtle", text: "覺得團隊正忙不好意思請假，吞了藥先傳訊息說「我吃個藥看看，待會盡量趕過去」。", lights: {"zhen":0,"shan":1,"shi":1,"yi":0}, energy: -16, safety: -8, ledger: 2, os: "「（同事其實心裡超希望你直接在家休息不要傳染給大家…）」", note: "為了證明自己很敬業而帶病上班，對自己跟整個辦公室都是傷害。" },
      { id: "W42A6", role: "subtle", text: "只簡短傳了四個字「今天請病假」，既沒講急件也沒告知代理人就立刻關機。", lights: { zhen: 2, shan: 0, shi: 0, yi: 0 }, energy: 1, safety: -9, ledger: 0, os: "「生病可以理解，但至少講一下今天十點那場會誰接手啊…」", note: "極致省電卻忘了基本交接，讓代理人一早手忙腳亂。" }
    ],
    cardsB: [
      { id: "W42B1", role: "best", text: "傳訊謝謝代理人「今天臨時麻煩你支援了，急件檔案放雲端這個資料夾，其他非急件我明天回來處理就好！」，接著安心關通知睡覺。", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「檔案連結都整理好了超好接手！你安心睡覺別看手機！」", note: "把急件與非急件分清楚，讓代理人輕鬆接手、自己也能徹底養病。" },
      { id: "W42B2", role: "funny", text: "「代理人大大，今天這兩件急件就託付給你了，等我康復回來幫你按三下肩膀答謝！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈不用按肩膀啦快去睡覺！」", note: "可愛輕鬆，但記得先給檔案路徑。" },
      { id: "W42B3", role: "funny", text: "「我現在要進入藥效昏迷模式了，如果夢到報表我會立刻把它趕出夢境！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「哈哈快去昏迷養病吧！」", note: "輕鬆幽默的收尾。" },
      { id: "W42B4", role: "subtle", text: "「如果今天有任何問題隨時打給我，我手機開著聲音放枕頭邊！」", lights: { zhen: 1, shan: 2, shi: 0, yi: 0 }, energy: -10, safety: 3, ledger: 2, os: "「（結果整天睡睡醒醒一直怕漏接電話，病假根本白請了）」", note: "請了假卻保持隨時待命，既沒睡好也浪費了一天病假。" },
      { id: "W42B5", role: "subtle", text: "「真的很過意不去，明天我康復回公司請全組喝星巴克賠罪！」", lights: { zhen: 0, shan: 2, shi: 0, yi: 0 }, energy: -9, safety: 1, ledger: 2, os: "「生病請假是合法權利，不用每次生病都要破財請全組啦…」", note: "把正常休養變成要花錢彌補的虧欠，悄悄加重心理壓力。" },
      { id: "W42B6", role: "subtle", text: "躺在床上發燒還一直滑開公司群組偷看訊息，擔心自己不在是不是一切大亂。", lights: { zhen: 1, shan: 1, shi: 0, yi: 0 }, energy: -11, safety: 0, ledger: 0, os: "「（少了你一天地球照樣轉，快閉眼休息吧！）」", note: "連發燒都在遠端自我監控，放過自己才能快點好起來。" }
    ]
  },
  {
    id: 43, pool: "boundary", category: "勝益界線", label: "下班聯絡",
    title: "《不太熟的廠商晚上十點狂傳私訊問報價》",
    sender: "剛換窗口的外部廠商（晚上 10:05）",
    text: "晚上十點你已經洗完澡準備睡覺，廠商窗口突然連傳五則 LINE 問：「哈囉方便現在幫我看一下這份新報價單嗎？明早想趕快定案！」",
    cardsA: [
      { id: "W43A1", role: "best", text: "簡短客氣回覆：「您好，現在已經是下班休息時間，這份報價我明早九點進公司後第一時間確認並回覆您！」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「不好意思這麼晚打擾！明早九點再麻煩您，晚安！」", note: "不卑不亢、給出明確處理時間，一次幫外部窗口建立健康的聯絡界線。" },
      { id: "W43A2", role: "funny", text: "「您好！我的報價計算機晚上九點後會自動鎖進保險箱，明早九點準時解鎖為您服務！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「哈哈了解！（對不太熟的外部廠商這樣講稍微有點跳 tone）」", note: "幽默但對不熟的外部窗口來說略顯不正式，穩重一點更專業。" },
      { id: "W43A3", role: "funny", text: "「晚上十點的我只看得懂外送菜單，看不懂報價單數字喔，明天白天見！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「哈哈好喔明早見！（熟窗口會笑，不熟窗口會愣一下）」", note: "好笑的上班族幹話，但對外聯絡還是保留專業感比較妥當。" },
      { id: "W43A4", role: "subtle", text: "「不好意思這麼晚讓您等，我馬上開電腦幫您核對報價單！」", lights: { zhen: 0, shan: 2, shi: 0, yi: 0 }, energy: -14, safety: 5, ledger: 2, os: "「太棒了這窗口半夜十點也隨叫隨到！（以後每週都半夜傳給你）」", note: "一次半夜秒回開工，就等於替對方設定了『24 小時免費客服』的期待。" },
      { id: "W43A5", role: "subtle", text: "「現在已經晚上十點了耶，請不要在下班時間傳工作訊息打擾人好嗎？」", lights: { zhen: 2, shan: 0, shi: 0, yi: 0 }, energy: -5, safety: -10, ledger: 0, os: "「只是先傳著放明天看而已，口氣幹嘛這麼兇…」", note: "雖然守住界線，但對外口氣太衝容易把合作關係一次搞僵。" },
      { id: "W43A6", role: "subtle", text: "已讀後心想明天再回，但越躺越焦慮怕對方投訴我態度差，翻到十二點才睡著。", lights: { zhen: 1, shan: 1, shi: 0, yi: 0 }, energy: -11, safety: -3, ledger: 0, os: "「（與其已讀後自己內耗兩小時，花十秒約明早九點回更省電）」", note: "沒回應卻自己在腦中演完被投訴的劇本，完全沒省到電。" }
    ],
    cardsB: [
      { id: "W43B1", role: "best", text: "順手把這件事設一個明早九點的手機提醒，然後把工作通訊軟體切換成勿擾，安心睡覺。", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「（明天九點準時專業回覆，雙方合作順暢又彼此尊重！）」", note: "用工具記下明早的待辦，把大腦記憶體清空去睡覺。" },
      { id: "W43B2", role: "funny", text: "把手機放去離床三公尺遠的書桌上，宣布自己正式進入「與世隔絕原始人模式」。", lights: { zhen: 2, shan: 2, shi: 1, yi: 0 }, energy: 1, safety: 2, ledger: 0, os: "「（物理隔離手機其實滿有助睡眠的！）」", note: "可愛又無害的睡前儀式。" },
      { id: "W43B3", role: "funny", text: "在心裡默念三次「我領的是日班薪水不是夜間急診費」，翻身蓋被子！", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 1, safety: 2, ledger: 0, os: "「（笑出來就不氣了，安心睡！）」", note: "幽默自我心理建設，輕鬆無壓。" },
      { id: "W43B4", role: "subtle", text: "「另外也請您同步把報價單寄到我公司信箱，明早一併確認比較不會漏喔！」", lights: { zhen: 2, shan: 2, shi: 1, yi: 1 }, energy: -1, safety: 4, ledger: 0, os: "「好的馬上寄信！（專業有禮，但小心對方又繼續追回信）」", note: "把溝通導回正式信箱很專業，記得回完就下線。" },
      { id: "W43B5", role: "subtle", text: "嘴上說了明早九點看，但忍不住還是先點開 PDF 用手機小螢幕核對完所有數字。", lights: { zhen: 0, shan: 1, shi: 0, yi: 0 }, energy: -11, safety: 1, ledger: 1, os: "「（結果越看越清醒，根本沒守住自己的休息時間）」", note: "嘴巴設了界線，大腦卻還忍不住偷加班。" },
      { id: "W43B6", role: "subtle", text: "順便補一句長長的客套話：「真的很不好意思讓您白跑一趟訊息，明天一定優先幫您處理！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: -5, safety: 2, ledger: 1, os: "「（晚上十點被吵本來就不用道歉，簡潔禮貌就好！）」", note: "沒做錯事卻過度致歉，容易拉低自己的專業界線。" }
    ]
  },
  {
    id: 44, pool: "boundary", category: "勝益界線", label: "意見分歧",
    title: "《開會時同事否定你辛苦提的方案》",
    sender: "在會議上提出反對意見的同事",
    text: "部門討論會上，你花兩天寫的企劃剛報告完，同事直接說：「這個方案預算太高而且風險太大，我覺得應該直接用我的保守版。」",
    cardsA: [
      { id: "W44A1", role: "best", text: "「謝謝你直接點出預算跟風險的顧慮！這兩塊確實需要評估，我這邊原本估的預期效益是這樣，我們可以一起比對看看。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「哇氣度超穩！完全沒被激怒還理性拿數據對照，令人佩服！」", note: "把『被否定』轉成『一起評估方案』，不防衛也不退縮，氣場最穩。" },
      { id: "W44A2", role: "funny", text: "「看來我們這組剛好同時擁有『熱血衝刺派』跟『安全煞車派』，合體應該可以安全上路？」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈這比喻不錯，那我們到底要採哪一版？」", note: "幽默化解劍拔弩張氣氛，但還沒拿客觀依據替自己方案說明。" },
      { id: "W44A3", role: "funny", text: "「我的預算表剛剛聽完你講話已經在旁邊發抖了，我們要不要先給它三分鐘辯護時間？」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈好啦請預算表發言！」", note: "機智輕鬆，能緩和火藥味，記得接著講實質重點。" },
      { id: "W44A4", role: "subtle", text: "「喔好吧，既然你覺得預算太高，那我們就直接用你的保守版也沒關係。」", lights: { zhen: 0, shan: 1, shi: 0, yi: 0 }, energy: -11, safety: 2, ledger: 2, os: "「（自己花兩天心血直接秒退讓，會後越想越委屈）」", note: "一被反對就為了和氣立刻退縮，既浪費兩天心血也埋下心結。" },
      { id: "W44A5", role: "subtle", text: "「你的保守版去年就用過一次了，成效那麼普通，不敢冒一點風險怎麼會有突破？」", lights: { zhen: 2, shan: 0, shi: 0, yi: 0 }, energy: -8, safety: -11, ledger: 0, os: "「你現在是當眾翻我去年舊帳嗆我嗎？會議直接變吵架現場！」", note: "立刻反咬對方舊案子，把討論方案變成兩個人互撕。" },
      { id: "W44A6", role: "subtle", text: "「我花兩天熬夜才寫完這份企劃耶，你連細節都還沒問就直接說風險太大，會不會太武斷？」", lights: { zhen: 2, shan: 0, shi: 0, yi: 0 }, energy: -7, safety: -9, ledger: 1, os: "「我們在討論公司方案，不是在比誰熬夜比較久啊…」", note: "把個人辛苦跟方案好壞綁在一起，容易顯得情緒化。" }
    ],
    cardsB: [
      { id: "W44B1", role: "best", text: "「要不我們先用小規模預算做兩週測試，既能控制你擔心的風險，也能驗證新方向有沒有效果？」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「小規模測試完全解決我的風險顧慮！這個整合版超強！」", note: "把對方的顧慮納入方案變成升級版，對事不對人的最高境界。" },
      { id: "W44B2", role: "funny", text: "「不如把兩個方案放進抽籤箱，交給命運跟主管的幸運手指決定？」", lights: { zhen: 0, shan: 2, shi: 0, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「哈哈開會預算案不能靠抽籤啦！」", note: "純屬搞笑緩場，對會議決策沒實質幫助。" },
      { id: "W44B3", role: "funny", text: "「看來今天這場會議值得我們會後各買一杯無糖烏龍來冷靜一下！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「哈哈好啦先決定方案再去買！」", note: "幽默降溫，但結論還沒定。" },
      { id: "W44B4", role: "subtle", text: "「那我們請主管最後拍板決定要走哪一版，我這邊兩種都配合！」", lights: { zhen: 2, shan: 2, shi: 1, yi: 1 }, energy: -2, safety: 4, ledger: 0, os: "「好，那聽主管的。（安全省力，但稍微放棄了整合出更好版本的機會）」", note: "中立穩妥，交由主管裁決也不失禮。" },
      { id: "W44B5", role: "subtle", text: "散會後越想越不甘心，跑去跟別的同事吐槽「他剛剛在會議上根本故意針對我」。", lights: { zhen: 1, shan: 0, shi: 0, yi: 0 }, energy: -10, safety: -6, ledger: 1, os: "「（原本只是工作意見不同，事後碎念反而變成人際心結）」", note: "把會議室裡的對事討論，帶出門變成對人的怨氣。" },
      { id: "W44B6", role: "subtle", text: "為了證明自己是對的，會後又花四小時做了一張二十頁的比較表硬寄給全組看。", lights: { zhen: 2, shan: 0, shi: 0, yi: 0 }, energy: -13, safety: -6, ledger: 2, os: "「會議都定案了還寄二十頁來打臉，好執著喔…」", note: "被『我一定要贏』的我執綁住，把自己累垮還傷了團隊氣氛。" }
    ]
  },
  {
    id: 45, pool: "presence", category: "慶悅看見", label: "行政幕後",
    title: "《想謝謝默默準備會議點心的總務同事》",
    sender: "每次開會前都悄悄擺好水跟點心的總務",
    text: "每次大型會議結束大家都急著散場，你注意到總務同事不只提早把冷氣開好、延長線拉好，連麥克風電池都事先換了新的，正默默在收杯子。",
    cardsA: [
      { id: "W45A1", role: "best", text: "順手幫他把桌上幾個空杯收過去，笑說：「剛剛麥克風一路順到底完全沒斷電，連延長線都預先拉到每個位子，真的超細心！」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「哇竟然有人注意到我有先換電池跟拉延長線！太感動了！」", note: "小小身施＋具體細節的慶悅語，讓總是被當成理所當然的幕後夥伴被真正看見。" },
      { id: "W45A2", role: "funny", text: "「這場會議的投影機跟麥克風今天乖得像受過專業訓練，一定是被你的神秘氣場鎮住了！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈是我提早半小時來全部測過一遍換新電池啦！」", note: "幽默稱讚滿可愛的，但直接說出你看見他做的準備會更有溫度。" },
      { id: "W45A3", role: "funny", text: "「你準備的小餅乾好吃到害我剛剛開會一半差點忘記記筆記，這算職場甜蜜陷阱喔！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈好吃就好，剩的可以多拿兩包！」", note: "輕鬆俏皮的誇獎，氣氛愉快。" },
      { id: "W45A4", role: "subtle", text: "經過他旁邊點頭說：「總務今天辛苦了喔，謝謝！」", lights: { zhen: 2, shan: 2, shi: 1, yi: 1 }, energy: -1, safety: 4, ledger: 0, os: "「不會啦應該的～（有禮貌，但比較像標準客套）」", note: "禮貌省電，若多補一句具體觀察到的細節會讓人記一整天。" },
      { id: "W45A5", role: "subtle", text: "「哇你準備得超周到！對了下次點心可不可以換成鹹的蘇打餅，甜的我比較少吃！」", lights: { zhen: 2, shan: 1, shi: 0, yi: 0 }, energy: -3, safety: -6, ledger: 0, os: "「還沒收完場馬上就收到客訴許願單…」", note: "剛誇完立刻挑剔點心口味，前面那句感謝瞬間打折。" },
      { id: "W45A6", role: "subtle", text: "心裡覺得他很用心，但看他忙著收桌子怕打擾他，就什麼也沒說直接走出會議室。", lights: { zhen: 1, shan: 1, shi: 0, yi: 0 }, energy: 0, safety: -3, ledger: 0, os: "「（默默收完三十個杯子，感覺自己像會議室裡的透明人）」", note: "把感謝放在心裡不說，對方永遠不會知道你其實有看見他。" }
    ],
    cardsB: [
      { id: "W45B1", role: "best", text: "順手把椅子靠攏、帶走自己的水杯，微笑道謝後自在回座位，不硬留著尬聊也不記功德。", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「椅子都幫我推好了，這同事真的好有教養又溫暖！」", note: "舉手之勞的身施加上乾脆放手，零耗電就能結下深厚職場善緣。" },
      { id: "W45B2", role: "funny", text: "「我先幫這兩張椅子排隊靠攏，免得它們下班後在會議室裡自己開派對！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈謝謝你幫我管好椅子！」", note: "輕鬆可愛的順手幫忙。" },
      { id: "W45B3", role: "funny", text: "「辛苦啦！祝你今天剩下的時間連一張紙都不會卡在影印機裡！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈哈這祝福對總務來說最實用了！」", note: "很懂總務痛點的幽默祝福。" },
      { id: "W45B4", role: "subtle", text: "「需要我把這疊沒用到的空白講義順手拿回你位子放嗎？」", lights: { zhen: 2, shan: 2, shi: 1, yi: 1 }, energy: -1, safety: 4, ledger: 0, os: "「不用啦我自己拿就好，謝謝你！」", note: "熱心詢問很貼心，順手做自己能做的那小步更自然。" },
      { id: "W45B5", role: "subtle", text: "硬留下來花二十分鐘幫他把整間會議室白板擦乾淨、地毯檢查完，結果害自己誤了報告時間。", lights: { zhen: 0, shan: 2, shi: 0, yi: 0 }, energy: -12, safety: 2, ledger: 2, os: "「其實不用留這麼久幫我收啦，你回位子忙自己的事就好…」", note: "幫過頭反而讓原本負責的人覺得不好意思，自己也超載。" },
      { id: "W45B6", role: "subtle", text: "回到座位後忍不住想：「剛才我特地稱讚總務，旁邊主管應該有看到我人緣很好吧？」", lights: { zhen: 0, shan: 1, shi: 1, yi: 0 }, energy: -7, safety: 0, ledger: 2, os: "「（原本很單純的善意，一旦開始想『誰有看到我做好事』就變質了）」", note: "記得三輪體空：做好事不留功德帳本，心才輕鬆。" }
    ]
  },
  {
    id: 46, pool: "presence", category: "無畏破冰", label: "商務社交",
    title: "《參加產業交流會一個人誰都不認識》",
    sender: "站在自助飲料區旁的陌生與會者",
    text: "公司派你去參加一場產業交流講座，中場休息二十分鐘大家都忙著交換名片，你一個人拿著咖啡站在角落，旁邊也有位看起來同樣有點社恐的與會者。",
    cardsA: [
      { id: "W46A1", role: "best", text: "微笑點頭輕鬆開頭：「剛才講者提到的那個案例滿有趣的，趁中場出來透口氣喝杯咖啡，你也是同產業的嗎？」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「呼…終於遇到一個不是衝過來狂發名片推銷的人，聊起來超舒服！」", note: "從共同體驗（剛聽完的講座）切入，自然零推銷感，雙方都放鬆。" },
      { id: "W46A2", role: "funny", text: "「你好！我看大家交換名片的手速好像在發撲克牌，我們先在咖啡機這裡喘口氣應該不算違規吧？」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈哈真的像在發撲克牌！我也剛逃來這裡倒咖啡！」", note: "超有共鳴的社恐冷幽默，一秒拉近距離，再自然接回講座話題更好。" },
      { id: "W46A3", role: "funny", text: "「這場交流會的小點心看起來比我的名片盒還有吸引力，你試過那個可頌了嗎？」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈可頌滿脆的喔！」", note: "輕鬆吃貨開場，無壓力但話題略淺。" },
      { id: "W46A4", role: "subtle", text: "立刻雙手遞上名片連問：「你好請問貴姓？在哪家公司高就？負責哪塊業務？我們有機會合作嗎？」", lights: { zhen: 2, shan: 2, shi: 0, yi: 0 }, energy: -8, safety: -8, ledger: 0, os: "「救命！我只是想安靜喝杯咖啡，怎麼突然進入高壓業務開發模式…」", note: "太急著展現商務效率，瞬間拉響對方的防空警報。" },
      { id: "W46A5", role: "subtle", text: "低頭假裝專心回手機信件二十分鐘，整場休息時間沒跟任何人對到眼。", lights: { zhen: 1, shan: 1, shi: 0, yi: 0 }, energy: -7, safety: -2, ledger: 0, os: "「（雖然安全，但心裡其實一直覺得自己很格格不入）」", note: "徹底關機躲進手機裡，反而容易讓自己越來越緊繃。" },
      { id: "W46A6", role: "subtle", text: "「哈囉，你也是一個人被公司派來的嗎？這種社交場合真的好尷尬好無聊喔！」", lights: { zhen: 2, shan: 1, shi: 0, yi: 0 }, energy: -4, safety: -5, ledger: 0, os: "「呃…其實我覺得剛剛講座滿精彩的耶，不知道怎麼接你的抱怨…」", note: "一開頭就用負面抱怨破冰，萬一對方其實很期待這場活動會立刻冷掉。" }
    ],
    cardsB: [
      { id: "W46B1", role: "best", text: "聊得投緣就輕鬆換張名片，覺得差不多就笑說「下半場快開始了，很高興認識你，祝收穫滿滿！」，不硬拖。", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「聊這五分鐘比硬換二十張名片還有收穫！很高興認識你！」", note: "短而真誠的交流加上優雅收尾，這就是成年人的高共鳴節能社交。" },
      { id: "W46B2", role: "funny", text: "「今天成功跟一位人類自然聊了五分鐘，我已經提前達成公司派我來交流的 KPI 了！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈我也是！KPI 達成！」", note: "自嘲搞笑，氣氛愉快。" },
      { id: "W46B3", role: "funny", text: "「下半場如果聽到打瞌睡，我們就隔著走道互相點頭確認彼此還活著喔！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈沒問題，遠端互相監督！」", note: "可愛輕鬆的道別。" },
      { id: "W46B4", role: "subtle", text: "「很高興認識你，等下回座位繼續聽講囉！」（結束得自然但忘了順口換個聯絡方式）", lights: { zhen: 2, shan: 2, shi: 1, yi: 1 }, energy: -1, safety: 4, ledger: 0, os: "「很高興認識你！（聊得滿開心的，有點可惜沒留到聯絡方式）」", note: "非常省電無壓，偶爾聊得投緣也可以大方留個名片。" },
      { id: "W46B5", role: "subtle", text: "為了讓對方印象深刻，趁最後十分鐘把自家公司三項產品優勢從頭到尾背了一遍。", lights: { zhen: 2, shan: 1, shi: 0, yi: 0 }, energy: -10, safety: -7, ledger: 0, os: "「原本覺得人很親切，結果最後十分鐘變成強制聽業配…」", note: "把原本舒服的破冰硬扭成推銷，瞬間破壞信任感。" },
      { id: "W46B6", role: "subtle", text: "換完名片後回到座位一直盯著看：「他剛剛收我名片動作很快，是不是根本沒打算聯絡我？」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: -9, safety: 0, ledger: 0, os: "「（交換名片本來就是隨緣結善緣，不必事後對帳！）」", note: "剛結束一段不錯的交流就啟動事後監控，白白消耗電量。" }
    ]
  },
  {
    id: 47, pool: "presence", category: "三輪放手", label: "推薦好店",
    title: "《熱心推薦餐廳給同事卻被說「還好」》",
    sender: "照你推薦去吃飯回來的同事",
    text: "同事問附近有什麼好吃的，你熱情推薦了自己最愛的巷口乾麵店，結果他午休回來順口說：「剛剛去吃了，覺得味道好像還好耶，偏淡。」",
    cardsA: [
      { id: "W47A1", role: "best", text: "笑著輕鬆接住：「哈哈真的喔！他們家確實偏清淡派，下次你要吃重口味的我再推薦你隔壁那家川味！」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「好大方完全不介意！跟你聊美食好輕鬆零壓力！」", note: "分清楚『他不愛這家店』不等於『否定我這個人』，這就是無我的自由！" },
      { id: "W47A2", role: "funny", text: "「完蛋了，看來我們的味蕾目前存在時差，這家店我先自己私藏獨享好了！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈哈味蕾時差太好笑了，那你幫我多吃兩碗！」", note: "幽默化解尷尬，氣氛很輕鬆。" },
      { id: "W47A3", role: "funny", text: "「難道你沒有加桌上那罐傳說中的秘密辣油嗎？沒加那罐等於只體驗了 30% 的劇本喔！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈我真的沒看到辣油耶！」", note: "可愛有趣的美食梗，輕鬆好玩。" },
      { id: "W47A4", role: "subtle", text: "「咦真的嗎？可是網路上評價 4.6 顆星而且我每次去都覺得超好吃耶，是不是今天師傅換人？」", lights: { zhen: 2, shan: 1, shi: 0, yi: 0 }, energy: -5, safety: -5, ledger: 0, os: "「喔…可能我口味比較怪吧，抱歉不該說還好的…」", note: "急著為自己的推薦辯護，反而讓對方覺得說實話好像得罪你了。" },
      { id: "W47A5", role: "subtle", text: "「天啊對不起推薦到你不合胃口的店！害你浪費一頓午餐錢真不好意思！」", lights: { zhen: 1, shan: 2, shi: 0, yi: 0 }, energy: -7, safety: -2, ledger: 1, os: "「欸只是口味不同而已不用道歉啦，你這樣我以後不敢講實話了…」", note: "過度把別人的主觀口味扛成自己的過錯，反而讓雙方都緊繃。" },
      { id: "W47A6", role: "subtle", text: "微笑回說「哈哈沒關係每個人口味不同嘛」，轉身卻忍不住把這筆小尷尬記在心裡。", lights: {"zhen":0,"shan":1,"shi":1,"yi":0}, energy: -9, safety: -2, ledger: 2, os: "「（每個人本來就愛吃不同口味，不必把推薦變成自我價值考驗）」", note: "嘴上大方心裡記仇，是最隱微的我執漏電。" }
    ],
    cardsB: [
      { id: "W47B1", role: "best", text: "笑笑聊兩句彼此平常愛吃的重口味類型就自然翻頁，不把這件小事放在心上。", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「原來你也愛吃麻辣鍋，下次部門聚餐就提這間！」", note: "把一次口味差異變成更了解彼此的起點，輕盈自在。" },
      { id: "W47B2", role: "funny", text: "「為了補償你今天午餐的平淡，我宣布今天下午茶團購的點單主導權交給你！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈這權力不錯，那下午訂珍珠鮮奶！」", note: "幽默大方，氣氛愉快。" },
      { id: "W47B3", role: "funny", text: "「沒事，這證明了我的推薦名單非常多元，從重鹹到養生清淡通通涵蓋！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「哈哈很會幫自己圓場喔！」", note: "可愛自嘲，輕鬆收尾。" },
      { id: "W47B4", role: "subtle", text: "「了解！那你平常附近有什麼口袋愛店也分享一間給我踩點看看！」", lights: { zhen: 2, shan: 2, shi: 1, yi: 1 }, energy: -1, safety: 4, ledger: 0, os: "「好啊我推薦路口那家蔬食拉麵！」", note: "自然禮貌的交流，穩妥不尷尬。" },
      { id: "W47B5", role: "subtle", text: "為了挽回面子，下午特地花半小時寫了一份十家精選餐廳評比表傳給他。", lights: { zhen: 1, shan: 2, shi: 0, yi: 0 }, energy: -11, safety: 1, ledger: 2, os: "「哇不用這麼認真寫十家評比啦，我只是隨口說那碗麵偏淡而已…」", note: "過度用力證明自己眼光好，典型的自我形象維護耗電。" },
      { id: "W47B6", role: "subtle", text: "整個下午都在想：「他會不會覺得我品味很差，連餐廳都不會挑？」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: -10, safety: 0, ledger: 0, os: "「（人家吃完午飯三分鐘就去寫報告了，完全沒多想）」", note: "一碗麵只是麵，不用繞回來證明『我是誰』。" }
    ]
  },
  {
    id: 48, pool: "presence", category: "慶悅看見", label: "跨部門合作",
    title: "《原本難溝通的窗口這次意外超配合》",
    sender: "平常公事公辦的別部門窗口",
    text: "以前總是回信很慢、規定很硬的財務部窗口，這次你提前附上完整憑證後，對方竟然半小時就幫你火速核准撥款了。",
    cardsA: [
      { id: "W48A1", role: "best", text: "回信真誠道謝：「謝謝你半小時就幫我們火速完成審核！這個效率真的幫整個專案省下超多等待時間！」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「哇很少收到這麼具體的感謝信，而且他憑證附超齊全，以後優先幫他審！」", note: "慶悅語打破刻板印象：具體看見對方的高效率，直接把難搞窗口變成盟友。" },
      { id: "W48A2", role: "funny", text: "「這個半小時核准的速度簡直像高鐵直達車，我的請款單還沒坐穩就已經過站了，超感謝！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈高鐵直達車太誇張，但謝謝誇獎！」", note: "輕鬆俏皮的感謝，但對平常偏嚴肅的財務窗口還是簡潔真誠更穩。" },
      { id: "W48A3", role: "funny", text: "「請問財務部今天是不是幫系統升級了渦輪引擎？半小時審完太神啦！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈是因為你這次附件放很齊啦！」", note: "幽默輕鬆，能讓對方會心一笑。" },
      { id: "W48A4", role: "subtle", text: "只照慣例回兩字「收到，謝謝」，心想本來就是他的份內工作。", lights: { zhen: 2, shan: 1, shi: 1, yi: 0 }, energy: -1, safety: 1, ledger: 0, os: "「（嗯，公事公辦，沒什麼特別記憶點）」", note: "沒錯但略微可惜，多打十五個字就能大幅改善未來跨部門合作體驗。" },
      { id: "W48A5", role: "subtle", text: "「哇你今天效率怎麼突然變這麼快！跟以前比起來簡直判若兩人耶！」", lights: { zhen: 2, shan: 0, shi: 0, yi: 0 }, energy: -3, safety: -9, ledger: 0, os: "「意思是你平常都在嫌我審很慢囉？還不是你們以前憑證都漏附…」", note: "表面稱讚實則偷酸過去效率慢，一秒把好不容易建立的好感打碎。" },
      { id: "W48A6", role: "subtle", text: "「太好了！那以後我們組的急件請款都直接找你開綠燈幫忙加速喔！」", lights: { zhen: 1, shan: 1, shi: 0, yi: 0 }, energy: -3, safety: -6, ledger: 1, os: "「沒有什麼開綠燈啦，我是照規矩看到憑證齊才快審的…」", note: "把一次順利合作過度解讀成特權，反而讓重視規範的窗口立刻防備。" }
    ],
    cardsB: [
      { id: "W48B1", role: "best", text: "「之後送請款單我都會照這次的格式把憑證一次備齊，不增加你對帳的負擔，再次感謝！」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「全公司最懂財務部痛點的窗口就是你了！」", note: "把鏡頭轉向『怎麼讓對方工作更輕鬆』，這就是職場版的四攝法。" },
      { id: "W48B2", role: "funny", text: "「為了紀念這個歷史性的半小時審核紀錄，我決定把這封核准信截圖當成幸運護身符！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈不用當護身符啦，憑證齊全每次都很快！」", note: "搞笑可愛，氣氛滿輕鬆的。" },
      { id: "W48B3", role: "funny", text: "「祝你今天整天收到的每一張發票都端端正正、沒有半張折角！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈這句祝福超懂我們的心聲！」", note: "很懂對方職業痛點的幽默祝福。" },
      { id: "W48B4", role: "subtle", text: "「辛苦了，祝你本週工作順心！」", lights: { zhen: 2, shan: 2, shi: 1, yi: 1 }, energy: -1, safety: 4, ledger: 0, os: "「謝謝，你也是！」", note: "禮貌簡潔，很標準的收尾。" },
      { id: "W48B5", role: "subtle", text: "立刻跑去買一杯昂貴手搖飲送到他桌上：「感謝今天火速撥款，一點心意！」", lights: { zhen: 1, shan: 2, shi: 0, yi: 0 }, energy: -8, safety: 0, ledger: 2, os: "「財務部不太方便亂收別組請客啦，口頭謝謝就好…」", note: "忽略部門避嫌文化而花錢請客，反而讓對方覺得有點尷尬。" },
      { id: "W48B6", role: "subtle", text: "回信完還補一句：「對了，上個月另一張還沒下來的請款單順便幫我查一下進度喔！」", lights: { zhen: 2, shan: 1, shi: 0, yi: 0 }, energy: -3, safety: -5, ledger: 0, os: "「感謝信原來只是催另一張單的前菜…」", note: "把純粹的感謝信跟催件混在一起，讓謝意大打折扣。" }
    ]
  },
  {
    id: 49, pool: "presence", category: "三輪放手", label: "同事已讀",
    title: "《在專案群組分享心得卻一片冷清》",
    sender: "十人部門群組",
    text: "你剛上完外部進修課，熱心地整理了一份重點摘要貼到部門群組分享給大家，結果過了半天已讀 9 人，只有一個人默默按了個愛心符號。",
    cardsA: [
      { id: "W49A1", role: "best", text: "看見心裡那點「大家好像沒興趣」的失落，輕輕放開它：「我整理時自己先學透了，有需要的人之後隨時搜尋得到就好。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「（其實好幾位同事已經悄悄按了『儲存備忘』，只是上班在忙沒刷留言！）」", note: "三輪體空：把分享的價值放回自己與知識本身，不拿群組按讚數評斷自己。" },
      { id: "W49A2", role: "funny", text: "心想「太好了，這份筆記深度太高，大家一定都還在閉關參悟中，暫時無法打字回覆」。", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 1, safety: 2, ledger: 0, os: "「（可愛的樂觀腦補，笑一下就不失落了！）」", note: "幽默自我解嘲，能馬上澆熄玻璃心。" },
      { id: "W49A3", role: "funny", text: "看了一眼那顆孤單的愛心符號：「好，今天這篇筆記成功觸及率 100%，並獲得一位忠實讀者五星認證！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 1, safety: 2, ledger: 0, os: "「（懂得感謝唯一按愛心的那位同事，心態不錯喔！）」", note: "輕鬆自嘲，無害好玩。" },
      { id: "W49A4", role: "subtle", text: "在群組補傳一句：「大家有看懂嗎？覺得有幫助的話可以按個貼圖讓我知道喔！」", lights: { zhen: 1, shan: 1, shi: 0, yi: 0 }, energy: -7, safety: -5, ledger: 2, os: "「（大家突然被迫上來刷一排『謝謝分享』，場面變超像交作業）」", note: "公開催討回饋把原本瀟灑的分享變成了索回報現場。" },
      { id: "W49A5", role: "subtle", text: "覺得沒人理很丟臉，猶豫著要不要把剛才那份筆記直接『收回訊息』算了。", lights: { zhen: 1, shan: 1, shi: 0, yi: 0 }, energy: -10, safety: -3, ledger: 0, os: "「（如果突然收回，剛存完書籤的同事會超困惑你怎麼了）」", note: "因聚光燈效應想收回好內容，白白內耗。" },
      { id: "W49A6", role: "subtle", text: "暗自決定：「以後去上課學到好東西自己收著就好，誰都不分享了，浪費力氣！」", lights: { zhen: 1, shan: 0, shi: 0, yi: 0 }, energy: -9, safety: -3, ledger: 2, os: "「（其實下週開會有人還會突然提起你那份筆記超好用！）」", note: "因為當下沒收到掌聲就關掉善意，太可惜了。" }
    ],
    cardsB: [
      { id: "W49B1", role: "best", text: "關掉群組視窗專心做自己的工作，不去數幾個已讀、幾顆愛心。", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「（給出法施、不留帳本，心裡最清爽！）」", note: "給完就放下，不派內心保全去盯著有沒有回收掌聲。" },
      { id: "W49B2", role: "funny", text: "幫自己把這份筆記存進個人知識庫，心想「至少未來的我點開這份筆記一定會給自己按讚」。", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 1, safety: 2, ledger: 0, os: "「（整理筆記最大的受益者本來就是自己！）」", note: "幽默又實際，輕鬆收尾。" },
      { id: "W49B3", role: "funny", text: "順手去茶水間泡杯茶獎勵自己：「恭喜完成本日無私知識投遞任務！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 1, safety: 2, ledger: 0, os: "「（喝完茶就翻頁，不錯喔！）」", note: "可愛輕鬆的收尾。" },
      { id: "W49B4", role: "subtle", text: "私訊唯一按愛心的那位同事聊兩句，謝謝他有看，其他沒回的就不管。", lights: { zhen: 2, shan: 2, shi: 1, yi: 1 }, energy: -1, safety: 3, ledger: 0, os: "「不會啦那份重點寫超好！（不過稍微還有一點在意別人的反應）」", note: "溫和無害，放下對其他人的期待就更自在。" },
      { id: "W49B5", role: "subtle", text: "下午開會時刻意問大家：「對了，我早上貼在群組那份進修筆記大家都有空看了嗎？」", lights: { zhen: 1, shan: 1, shi: 0, yi: 0 }, energy: -7, safety: -5, ledger: 2, os: "「呃…還沒仔細看，好像突然被抽考課前預習一樣…」", note: "把主動分享變成強制抽查，瞬間製造壓力。" },
      { id: "W49B6", role: "subtle", text: "反覆點回自己貼的筆記檢查排版：「是不是我字太多太無聊，大家才懶得回我？」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: -10, safety: 0, ledger: 0, os: "「（同事們只是剛好在趕週報，根本沒覺得你寫不好）」", note: "把群組的安靜解讀成對自己的負評，徒增焦慮。" }
    ]
  },
  {
    id: 50, pool: "presence", category: "無畏破冰", label: "年後開工",
    title: "《年假結束第一天回辦公室不知道怎麼寒暄》",
    sender: "開工日早上剛進門的同事們",
    text: "過完九天年假第一天上班，大家都還沒完全收心，進茶水間遇到平常半熟的同事，不知道該怎麼開口寒暄才不會太乾。",
    cardsA: [
      { id: "W50A1", role: "best", text: "微笑點頭輕鬆說：「開工大吉！過年有好好睡飽充電嗎？」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「開工大吉！有睡超飽，今天還在暖機中哈哈！」", note: "簡短、親切、不探隱私（不問去哪花多少錢），一秒打開最舒服的開工招呼。" },
      { id: "W50A2", role: "funny", text: "「開工大吉！請問你的大腦今天順利準時打卡上班了嗎？我的好像還留在年假第三天！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈哈我的大概也還在初四！還好不是只有我！」", note: "超有共鳴的開工冷幽默，氣氛立刻鬆一半。" },
      { id: "W50A3", role: "funny", text: "「新年快樂！我們今天開工第一天要不要先約好，走路跟打字速度都先維持在 0.5 倍速？」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈全票通過，0.5 倍速暖機！」", note: "可愛又好笑的職場共識，輕鬆無壓。" },
      { id: "W50A4", role: "subtle", text: "「新年快樂！過年去哪裡玩？包了多少紅包？有沒有被親戚催婚啊？」", lights: { zhen: 2, shan: 2, shi: 0, yi: 0 }, energy: -7, safety: -8, ledger: 0, os: "「剛開工還沒喝咖啡就被連問紅包跟催婚，算力瞬間歸零…」", note: "把親戚餐桌上的隱私題搬進茶水間，瞬間引發對方防備。" },
      { id: "W50A5", role: "subtle", text: "怕打招呼後接不下話，低頭專心盯著飲水機出水口，想說這樣兩邊都省事。", lights: {"zhen":1,"shan":1,"shi":0,"yi":0}, energy: -6, safety: -6, ledger: 0, os: "「過完年回來第一天連聲新年快樂都沒講，氣氛好冰喔…」", note: "過度躲避反而讓原本最容易開口的開工招呼變得尷尬。" },
      { id: "W50A6", role: "subtle", text: "「新年快樂喔～祝你今年業績長紅、步步高升、身體健康、萬事如意！」（一口氣背完十句賀詞）", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: -5, safety: 1, ledger: 0, os: "「哈哈謝謝喔…（好像在聽超商語音播報）」", note: "背太長一串罐頭賀詞自己講到沒電，對方也覺得像公式寒暄。" }
    ],
    cardsB: [
      { id: "W50B1", role: "best", text: "聊兩句近況後笑說「今年也請多指教，我們慢慢收心吧！」，端著咖啡自在回座位。", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「今年也請多指教！短短一分鐘聊得好舒服！」", note: "有溫度又有節奏感地收尾，高共鳴真的不需要高字數。" },
      { id: "W50B2", role: "funny", text: "「祝我們今年都能達成『準時下班、信箱不爆、客戶秒核准』三大神蹟！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈哈這三大神蹟我雙手合十收下！」", note: "上班族最愛聽的幽默祝福，輕鬆歡樂。" },
      { id: "W50B3", role: "funny", text: "「走吧，一起勇敢走回座位面對那三百封放假期間累積的未讀信件！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「哈哈別提醒我未讀信件啦！」", note: "搞笑互相打氣，氣氛自然。" },
      { id: "W50B4", role: "subtle", text: "「那我先回位子收信囉，等等開工團拜見！」", lights: { zhen: 2, shan: 2, shi: 1, yi: 1 }, energy: -1, safety: 4, ledger: 0, os: "「好喔等下見！」", note: "簡潔俐落，穩妥省電。" },
      { id: "W50B5", role: "subtle", text: "覺得開工第一天應該多聯絡感情，硬拉著對方在茶水間聊了二十分鐘旅遊細節。", lights: { zhen: 1, shan: 2, shi: 0, yi: 0 }, energy: -10, safety: -3, ledger: 0, os: "「我咖啡都涼了而且信箱一堆急件等著看，好難打斷你…」", note: "開工早上大家都在收心整理，長篇大論反而讓人焦慮。" },
      { id: "W50B6", role: "subtle", text: "為了讓大家留下好印象，特地去買了全層樓五十個人份的高級伴手禮一一發送。", lights: { zhen: 0, shan: 2, shi: 0, yi: 0 }, energy: -14, safety: 2, ledger: 3, os: "「哇你也太破費了吧，這樣我沒帶伴手禮好有壓力…」", note: "過度破財做人情，不只荷包大失血也讓沒準備的同事感到壓力。" }
    ]
  }
);

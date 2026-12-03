/* =========================================
   社會人版題庫 Part 4：進階職場情緒與界線（第 31–40 題）
   每步後台 6 張備選牌（1 best + 2 funny + 3 subtle）
   ========================================= */
window.AIYU_DATA = window.AIYU_DATA || { campus: [], work: [], family: [] };

window.AIYU_DATA.work.push(
  {
    id: 31, pool: "empathy", category: "慰喻接住", label: "考績落空",
    title: "《同事以為穩升遷卻沒上榜》",
    sender: "剛看完全公司人事公告的同事",
    text: "「這一年我扛了兩個最大的案子，原本主管也暗示今年有機會升遷，結果剛剛公告出來竟然不是我，覺得好心寒…」",
    cardsA: [
      { id: "W31A1", role: "best", text: "「這一年扛了兩個大案子還被暗示有機會，結果落空那種心寒真的超難受。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「對啊…如果一開始沒給期待就算了，這樣真的好傷人。」", note: "精準接住期待落空的心寒，不急著評論公司或給職涯指導。" },
      { id: "W31A2", role: "funny", text: "「看來我們主管畫大餅的技術已經拿到米其林三星認證了耶！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈三星大餅我真的吃不下了啦…」", note: "幽默吐槽能小幅洩氣，但心寒感還需要被好好接住。" },
      { id: "W31A3", role: "funny", text: "「至少沒升遷代表你明天還不用進那個每週三開四小時的主管馬拉松會議？」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「哈哈我寧願進會議室領高一點的薪水啦！」", note: "幽默找亮點滿好笑的，但對剛落選的人來說沒什麼實質安慰。" },
      { id: "W31A4", role: "subtle", text: "「公司升遷本來就很看年資跟上面政治角力啦，不是你能力不好，別往心裡去。」", lights: { zhen: 2, shan: 2, shi: 1, yi: 1 }, energy: -2, safety: 2, ledger: 0, os: "「知道職場很現實，但聽完只覺得在這邊努力更沒意義了…」", note: "看似客觀寬慰，但略快用職場潛規則帶過了當下的委屈。" },
      { id: "W31A5", role: "subtle", text: "「你要不要趁機約主管一對一談一下，問清楚這次沒上的具體原因跟下次標準？」", lights: { zhen: 2, shan: 2, shi: 0, yi: 1 }, energy: -4, safety: -5, ledger: 0, os: "「公告才剛發十分鐘，我現在連看到主管的臉都覺得悶…」", note: "非常理性的職場建議，但在剛公告的當下說太早了。" },
      { id: "W31A6", role: "subtle", text: "「說真的，這家公司這樣對你太過分了，我建議你今天回家就開始打開 104 投履歷！」", lights: { zhen: 1, shan: 2, shi: 0, yi: 0 }, energy: -4, safety: -4, ledger: 0, os: "「我還沒想清楚要不要離職，不要幫我火上加油啦…」", note: "直接勸離職容易把對方推向更焦慮的情緒高點。" }
    ],
    cardsB: [
      { id: "W31B1", role: "best", text: "「你今年帶那兩個案子的穩度我們旁人都看在眼裡。今天先別急著做任何決定，下班想找人安靜吃頓飯或吐苦水我都陪你。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「有你肯定我今年的努力好多了，下班一起去吃個麵吧！」", note: "具體肯定他的實力（慶悅）加上不逼決定，最穩的職場陪伴。" },
      { id: "W31B2", role: "funny", text: "「走，先去茶水間把公司最貴的那款濾掛咖啡泡兩包來喝，先把心理落差補回來！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈哈喝兩包下午會心悸啦，但走吧去倒咖啡！」", note: "可愛的上班族小確幸幽默，能鬆口氣但較淺。" },
      { id: "W31B3", role: "funny", text: "「我現在口頭幫你加封為『本部門地下榮譽總監』，雖然沒加薪但氣勢滿分！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「哈哈謝謝，但地下總監沒辦法付房貸耶！」", note: "幽默逗笑可以，但對現實失落幫助不大。" },
      { id: "W31B4", role: "subtle", text: "「等這陣子心情平復點，你可以把今年那兩個大案子的數據整理成作品集，進可攻退可守！」", lights: { zhen: 2, shan: 2, shi: 1, yi: 1 }, energy: -2, safety: 3, ledger: 0, os: "「嗯，之後再來整理吧…」", note: "方向務實，但仍偏向立刻給策略，少了一點當下的溫度。" },
      { id: "W31B5", role: "subtle", text: "「下班我請你吃頓高級日料壓壓驚，這筆算我的不用跟我客氣！」", lights: { zhen: 1, shan: 2, shi: 0, yi: 0 }, energy: -11, safety: 2, ledger: 2, os: "「不用破費請高級日料啦，這樣我反而不好意思…」", note: "用花大錢請客來安慰，既傷荷包又默默累積人情帳。" },
      { id: "W31B6", role: "subtle", text: "「算了啦反正升上去責任更重、加班更多，領現在這份薪水準時下班搞不好更划算！」", lights: { zhen: 1, shan: 1, shi: 0, yi: 0 }, energy: -2, safety: -5, ledger: 0, os: "「可是我就是想往上走才這麼拚的啊…」", note: "酸葡萄式安慰，不小心貶低了對方原本的職涯目標。" }
    ]
  },
  {
    id: 32, pool: "empathy", category: "慰喻接住", label: "客戶刁難",
    title: "《業務朋友被客戶放鳥兩小時》",
    sender: "剛淋雨回公司的業務朋友",
    text: "「冒大雨騎車去客戶公司簽約，結果在樓下等了兩小時才被窗口通知說老闆臨時出國改期，我整個人又濕又氣…」",
    cardsA: [
      { id: "W32A1", role: "best", text: "「冒大雨跑一趟還乾等兩小時才說改期，完全不尊重人時間，難怪你會氣到不行！」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「對嘛！如果出門前講一聲就算了，讓人淋雨乾等兩小時太誇張了！」", note: "看見對方『淋雨＋乾等＋不被尊重』的三重委屈，瞬間高共鳴。" },
      { id: "W32A2", role: "funny", text: "「這位老闆是搭任意門臨時出國的嗎？連兩個小時前都不知道自己要上飛機喔？」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈哈真的！根本是窗口忘記通知我啦！」", note: "幽默吐槽能讓他笑出一口氣，但還沒關心到他淋濕發冷的狀態。" },
      { id: "W32A3", role: "funny", text: "「恭喜你在客戶公司大廳完成兩小時極限耐力賽，請問他們至少有提供免費 Wi-Fi 嗎？」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「連大廳冷氣都開超強，害我吹到快感冒了！」", note: "輕鬆冷幽默，好玩但沒對焦到當下的疲憊。" },
      { id: "W32A4", role: "subtle", text: "「下次這種大雨天出門拜訪前，記得前一天跟出發前兩小時都要再跟窗口確認一次比較保險！」", lights: { zhen: 2, shan: 2, shi: 0, yi: 0 }, energy: -5, safety: -8, ledger: 0, os: "「我昨天晚上明明就有確認過啊，現在全身濕透還被你上業務課…」", note: "沒先同理就給標準作業流程，聽起來像在怪對方沒確認好。" },
      { id: "W32A5", role: "subtle", text: "「跑業務本來就會常遇到這種鳥事啦，只要最後合約有簽下來就算值得了！」", lights: { zhen: 2, shan: 2, shi: 1, yi: 0 }, energy: -2, safety: -4, ledger: 0, os: "「知道業務辛苦，但現在又濕又冷實在沒辦法立刻看開…」", note: "用結果論淡化過程的委屈，少了點人情溫度。" },
      { id: "W32A6", role: "subtle", text: "「我上次去拜訪客戶更扯，開車開了兩小時到新竹才被通知取消，比你還慘！」", lights: { zhen: 2, shan: 1, shi: 0, yi: 0 }, energy: -5, safety: -6, ledger: 0, os: "「喔…那你真的比較辛苦，我就不抱怨了。」", note: "比慘把聚光燈搶回自己身上，直接截斷了對方的傾訴。" }
    ],
    cardsB: [
      { id: "W32B1", role: "best", text: "先遞條乾毛巾或熱飲：「先把衣服擦乾喝口熱的免得著涼，今天這口氣慢慢吐完，明天再處理改期就好！」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「這杯熱飲根本救命！先喝一口真的舒服多了！」", note: "照顧身體冷暖（微布施）＋把工作留到明天，省電又有溫度。" },
      { id: "W32B2", role: "funny", text: "「下次約改期的時候，記得要求在有附設免費高級下午茶的咖啡廳簽約，把這兩小時吃回來！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈這主意不錯，一定要挑最貴那間！」", note: "有趣又解氣的玩笑，但別忘了先關心他淋濕有沒有著涼。" },
      { id: "W32B3", role: "funny", text: "「我先幫你把今天這筆倒楣運氣記在帳上，保證下週報價單一送出客戶秒簽！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「哈哈借你吉言！」", note: "無害的幽默祝福，輕鬆好玩。" },
      { id: "W32B4", role: "subtle", text: "「那你趕快趁現在寫信給窗口確認下一次確切日期，免得這筆單拖久了涼掉！」", lights: { zhen: 2, shan: 2, shi: 1, yi: 1 }, energy: -3, safety: 1, ledger: 0, os: "「我知道要約啦，讓我先擦乾頭髮喘五分鐘好不好…」", note: "工作上沒錯，但太急著催促下一步動作。" },
      { id: "W32B5", role: "subtle", text: "「你去休息！改期的信跟後續報價單資料全部交給我幫你代寫跟聯絡！」", lights: { zhen: 0, shan: 2, shi: 0, yi: 0 }, energy: -13, safety: 1, ledger: 2, os: "「窗口只認識我，你幫我寫反而會搞亂，不用這麼勉強啦…」", note: "越界過度代勞，既累自己又沒真的幫對地方。" },
      { id: "W32B6", role: "subtle", text: "「這種不尊重人的客戶乾脆不要接了啦，就算簽下來以後一定也是大奧客！」", lights: { zhen: 1, shan: 1, shi: 0, yi: 0 }, energy: -3, safety: -5, ledger: 0, os: "「這季業績就靠這張大單，哪能說不接就不接…」", note: "不懂對方業績壓力就喊放棄，反而讓人更無奈。" }
    ]
  },
  {
    id: 33, pool: "empathy", category: "慰喻接住", label: "簡報失誤",
    title: "《同事在大主管面前報告突然忘詞》",
    sender: "剛下台臉色發白的同事",
    text: "「剛才大主管突然插話問一個冷門數字，我整個腦袋空白卡了十秒講不出來，全會議室都在看我，覺得自己超不專業…」",
    cardsA: [
      { id: "W33A1", role: "best", text: "「報告到一半被突然抽考冷門數字，當下全場盯著看真的會一秒當機，超有壓力。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「對！平常背得很熟，被突然打斷那十秒覺得像一輩子那麼長…」", note: "接住突然被打斷的窒息感，讓對方不用覺得是自己不專業。" },
      { id: "W33A2", role: "funny", text: "「放心，你卡住那十秒大家其實都在心裡慶幸『還好大主管抽考的不是我』！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈哈好像很有道理耶，大家應該都在低頭裝忙！」", note: "超真實的職場聚光燈笑話，能讓對方笑出來，但自責還需要正向回饋化解。" },
      { id: "W33A3", role: "funny", text: "「那十秒不叫忘詞，那叫『為了讓大主管充分思考而刻意保留的策略性靜默』！」", lights: { zhen: 0, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈你幫我取的名詞也太高級了吧！」", note: "幽默圓場挺好笑，但笑完還是會有點擔心主管看法。" },
      { id: "W33A4", role: "subtle", text: "「沒事啦哪有不專業，下次簡報最後面多放幾頁補充數據附錄，被問到直接翻就不會卡了！」", lights: { zhen: 2, shan: 2, shi: 0, yi: 1 }, energy: -4, safety: -6, ledger: 0, os: "「剛走出會議室心跳還沒降下來，先別急著檢討下次簡報好嗎…」", note: "實用技巧但時機太早，聽起來像在指導他剛才準備不足。" },
      { id: "W33A5", role: "subtle", text: "「其實大主管本來就很愛問細節，大家早就見怪不怪了，沒人覺得你怎樣啦！」", lights: { zhen: 2, shan: 2, shi: 1, yi: 1 }, energy: -2, safety: 3, ledger: 0, os: "「知道大家見怪不怪，但我自己還是覺得剛剛表現好糗…」", note: "客觀寬慰算溫和，但略快跳過了他當下的緊張。" },
      { id: "W33A6", role: "subtle", text: "「你剛剛其實可以先說『這數字會後補寄』就好，幹嘛硬站在那邊想十秒？」", lights: { zhen: 2, shan: 1, shi: 0, yi: 0 }, energy: -4, safety: -8, ledger: 0, os: "「我當下就是腦袋一片空白才沒想到這句啊…」", note: "事後諸葛的『幹嘛不這樣說』，最容易加重當事人懊惱。" }
    ],
    cardsB: [
      { id: "W33B1", role: "best", text: "「你後來穩住說會後補齊，前面重點邏輯其實講得超順！先去喝杯水喘口氣，需要我幫你對一下那個冷門數字再叫我。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「真的嗎？前面講得有順就好！我先喝口水再把數字補寄出去！」", note: "具體看見前面講得好的地方＋給出不勉強的小支援，滿分安撫。" },
      { id: "W33B2", role: "funny", text: "「走，去茶水間吃兩塊餅乾壓壓驚，規定每咬一口就忘掉兩秒鐘的會議室安靜！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈那我得吃五塊餅乾才夠忘！」", note: "可愛輕鬆，但少了對他整場報告的正面肯定。" },
      { id: "W33B3", role: "funny", text: "「下次開會前我們約好，如果大主管又抽考冷門數字，我在旁邊負責故意把水杯撞倒轉移焦點！」", lights: { zhen: 0, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈哈撞倒水杯會連你一起被主管盯上啦！」", note: "義氣搞笑幹話，逗笑效果佳但不能照做。" },
      { id: "W33B4", role: "subtle", text: "「趁現在趕快把那個冷門數字查出來寄給大主管，表現出你的效率，這樣分數馬上補回來！」", lights: { zhen: 2, shan: 2, shi: 1, yi: 1 }, energy: -3, safety: 2, ledger: 0, os: "「好啦我馬上去查，讓我先坐下來喘一口氣…」", note: "建議方向正確，但催得稍微急了一點。" },
      { id: "W33B5", role: "subtle", text: "「你先去休息不用管了，那個數字我幫你查好直接以你的名義寫信寄給大主管！」", lights: { zhen: 0, shan: 2, shi: 0, yi: 0 }, energy: -12, safety: 1, ledger: 2, os: "「不用代寫信啦，萬一大主管回信問細節我更接不住…」", note: "越界代勞不但耗電，在職場上也容易衍生後續風險。" },
      { id: "W33B6", role: "subtle", text: "「說真的大主管剛剛故意問那麼冷門的數字根本是在刁難人，太沒水準了！」", lights: { zhen: 1, shan: 0, shi: 0, yi: 0 }, energy: -4, safety: -4, ledger: 0, os: "「欸小聲點這裡在茶水間，講大主管壞話我更緊張…」", note: "靠抱怨主管取暖，反而讓同事在辦公室更提心吊膽。" }
    ]
  },
  {
    id: 34, pool: "empathy", category: "慰喻接住", label: "新人適應",
    title: "《剛入職三週的新人覺得自己跟不上》",
    sender: "下班前眼眶泛紅的新同事",
    text: "「進公司已經三週了，可是每天還是有好多流程跟縮寫看不懂，一直問大家覺得自己好笨又很拖累進度…」",
    cardsA: [
      { id: "W34A1", role: "best", text: "「才進來三週要一次吸收這麼多內部縮寫跟流程，會覺得腦袋超載真的很正常。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「真的嗎？聽你這樣說瞬間覺得自己沒那麼笨了！」", note: "正常化新手適應期的超載感，一秒卸下新人的自我否定。" },
      { id: "W34A2", role: "funny", text: "「本公司那些神祕英文縮寫根本是前輩們發明的摩斯密碼，我進來半年還常常偷偷查表！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈原來連前輩也要查表喔，稍微安心一點了！」", note: "幽默自嘲很親切，但還需要認真肯定他這三週的進步。" },
      { id: "W34A3", role: "funny", text: "「入職三週還在懷疑人生是標準流程，通常要滿三個月才會進化成『帶著微笑懷疑人生』！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「哈哈聽起來怎麼有點辛酸但又滿好笑的！」", note: "上班族黑色幽默，能逗笑一下，但對緩解焦慮幫助有限。" },
      { id: "W34A4", role: "subtle", text: "「哪有笨！你很聰明啦，剛進來大家都是這樣，撐過試用期三個月就海闊天空了！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 1 }, energy: -2, safety: 3, ledger: 0, os: "「謝謝安慰…只是想到還要撐兩個多月還是覺得好漫長…」", note: "語氣溫暖但略顯空泛，沒點出他具體做得好的地方。" },
      { id: "W34A5", role: "subtle", text: "「你平常問完問題記得馬上寫進自己的筆記本分類，這樣同一個問題就不用問第二次了！」", lights: { zhen: 2, shan: 2, shi: 0, yi: 1 }, energy: -4, safety: -7, ledger: 0, os: "「我明明就有做筆記啊，聽起來好像我都在重複問蠢問題…」", note: "好意教做筆記，卻不小心讓敏感的新人覺得自己在被嫌問太多次。" },
      { id: "W34A6", role: "subtle", text: "「剛來本來就要多花點時間適應啦，下班回家多看半小時手冊就會熟很快喔！」", lights: { zhen: 2, shan: 1, shi: 0, yi: 0 }, energy: -3, safety: -7, ledger: 0, os: "「上班已經夠緊繃了，連下班回家都要念公司手冊…」", note: "叫已經過載的新人下班繼續加班看手冊，只會更快把他壓垮。" }
    ],
    cardsB: [
      { id: "W34B1", role: "best", text: "「你這週交出來的紀錄其實條理已經很清楚了！剛來有問題本來就可以問，不急的可以集中下午三點一起來問我，完全不會打擾！」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「有固定可以發問的時段太安心了！不用一直怕打擾前輩！」", note: "肯定具體進步＋給出明確發問時段，兼顧新人安全感與自己的專注界線。" },
      { id: "W34B2", role: "funny", text: "「我這裡有一張祖傳的『公司奇怪縮寫翻譯小抄』，明天傳給你當作新人新手禮包！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈新手禮包太棒了，謝謝前輩！」", note: "有趣又親切，若順手約好發問節奏會更省電。" },
      { id: "W34B3", role: "funny", text: "「今天先準時下班去吃頓好料，把那些英文縮寫全部留在公司主機裡過夜！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈好，我今晚絕不帶縮寫回家！」", note: "幽默勸下班，輕鬆無壓。" },
      { id: "W34B4", role: "subtle", text: "「有不懂的隨時敲我沒關係，就算我在開會晚點看到也會立刻回你！」", lights: { zhen: 2, shan: 2, shi: 1, yi: 1 }, energy: -4, safety: 4, ledger: 1, os: "「謝謝前輩！（但沒有界線的隨時發問，久了自己會容易被打斷到心累）」", note: "很熱心，但若設個固定彙整發問時間，雙方都會更輕鬆。" },
      { id: "W34B5", role: "subtle", text: "「你這週手邊比較複雜那兩件先轉給我做，等你下個月熟一點再自己接！」", lights: { zhen: 0, shan: 2, shi: 0, yi: 0 }, energy: -14, safety: 1, ledger: 2, os: "「這樣我會更覺得自己真的拖累大家，而且還是學不會…」", note: "把新人的練習機會全搶過來自己做，自己累垮、新人也失去自信。" },
      { id: "W34B6", role: "subtle", text: "「慢慢來啦，其實這份工作上手後很無聊，你三個月後就會覺得超簡單了！」", lights: { zhen: 1, shan: 1, shi: 0, yi: 0 }, energy: -2, safety: -3, ledger: 0, os: "「現在對我來說一點都不簡單啊…」", note: "過度輕描淡寫，反而讓正在卡關的新人覺得自己能力差。" }
    ]
  },
  {
    id: 35, pool: "empathy", category: "慰喻接住", label: "育兒上班",
    title: "《已婚同事兩頭燒覺得都沒做好》",
    sender: "請完假剛回公司的同事",
    text: "「這禮拜小孩發燒請了兩天假，回來看到工作堆成山，覺得自己工作沒顧好、小孩也沒顧好，兩邊都對不起…」",
    cardsA: [
      { id: "W35A1", role: "best", text: "「小孩生病整晚沒睡好，回來又要面對滿桌工作，兩邊拉扯真的超耗心神。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「對…這兩天真的覺得自己快裂成兩半了，謝謝你懂。」", note: "精準看見雙重角色的拉扯與自責，不急著說教也不輕描淡寫。" },
      { id: "W35A2", role: "funny", text: "「你現在根本是在玩現實版『雙線即時戰略遊戲』，難度直接調到地獄級耶！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈而且這遊戲還不能按暫停存檔喔！」", note: "幽默比喻能讓他苦笑鬆一口氣，但沉重愧疚感還需要被接住。" },
      { id: "W35A3", role: "funny", text: "「別說對不起，連超人都只負責拯救地球，沒有規定他還要順便回 40 封公司信件！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈哈還好超人不用寫週報！」", note: "可愛幽默的減壓話術，能逗笑一下。" },
      { id: "W35A4", role: "subtle", text: "「小孩健康最重要啦，工作做不完慢慢補就好，不要給自己那麼大壓力！」", lights: { zhen: 2, shan: 2, shi: 1, yi: 1 }, energy: -2, safety: 3, ledger: 0, os: "「知道健康最重要，但死線就在週五還是沒辦法不焦慮啊…」", note: "溫暖正確但稍微泛泛，面對堆積的工作仍需要實際喘息感。" },
      { id: "W35A5", role: "subtle", text: "「你另一半這兩天沒辦法幫忙分擔請假嗎？全部你一個人扛太辛苦了啦！」", lights: { zhen: 2, shan: 2, shi: 0, yi: 0 }, energy: -4, safety: -6, ledger: 0, os: "「他剛好這週出差啊，我也不想一個人扛，講這個只會讓我更煩…」", note: "觸及別人家庭分工隱私，反而讓已經很累的同事還得解釋家務事。" },
      { id: "W35A6", role: "subtle", text: "「真的辛苦了！還好我還沒結婚生小孩，看你這樣我都覺得好佩服！」", lights: { zhen: 2, shan: 1, shi: 0, yi: 0 }, energy: -3, safety: -5, ledger: 0, os: "「嗯…聽起來好像在慶幸自己沒像我這麼慘一樣…」", note: "順嘴慶幸自己沒結婚，不小心把鏡頭拉回自己還刺了對方一下。" }
    ],
    cardsB: [
      { id: "W35B1", role: "best", text: "「小孩退燒平安就是最大的事！你先挑最急的兩件處理，明天那份例行報表我這週剛好有空可以先順手幫你填好。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「天啊幫我填掉例行報表簡直救命！我瞬間沒那麼慌了！」", note: "在自己量力而為的範圍內給出一個具體小支援，溫暖又不內耗。" },
      { id: "W35B2", role: "funny", text: "「先去茶水間泡杯熱拿鐵，把今天設為『低速暖機日』，不准對自己開高速罰單！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈低速暖機聽起來好溫柔，我去倒杯咖啡！」", note: "可愛幽默的提醒，但沒給到實際減壓協助。" },
      { id: "W35B3", role: "funny", text: "「我宣布今天誰敢在你桌上放非緊急文件，我就用眼神把他勸退到門口！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈謝謝門神護駕！」", note: "有趣的同事義氣幹話，純屬暖場。" },
      { id: "W35B4", role: "subtle", text: "「有需要我幫忙分擔的地方隨時開口喔，不用客氣！」", lights: { zhen: 2, shan: 2, shi: 1, yi: 1 }, energy: -1, safety: 3, ledger: 0, os: "「謝謝啦…（其實大家都很忙，我實在不好意思主動開口塞工作給你）」", note: "客氣的開放式幫忙，對不好意思麻煩別人的同事來說較難真的開口。" },
      { id: "W35B5", role: "subtle", text: "「你臉色太差了，今天這堆未讀信跟報告全轉給我，你乾脆直接回家補眠！」", lights: { zhen: 0, shan: 2, shi: 0, yi: 0 }, energy: -15, safety: 1, ledger: 2, os: "「不行啦那都是我的業務，全丟給你我會愧疚死而且主管會問！」", note: "超出負荷的全盤接手，既耗乾自己又讓對方更不安。" },
      { id: "W35B6", role: "subtle", text: "「那你這兩天可能要稍微加班趕一下進度囉，加油！」", lights: { zhen: 2, shan: 1, shi: 0, yi: 0 }, energy: -2, safety: -7, ledger: 0, os: "「我下班還要趕去接小孩，根本沒辦法加班啊…」", note: "沒體察對方現實限制的口頭加油，反而更添壓力。" }
    ]
  },
  {
    id: 36, pool: "empathy", category: "慰喻接住", label: "體力透支",
    title: "《朋友連續出差一週覺得好孤單》",
    sender: "在外縣市飯店加班的朋友（深夜私訊）",
    text: "「連續出差第五天了，剛剛一個人回飯店房間打開燈，突然覺得好安靜好累，超想回家睡自己的床…」",
    cardsA: [
      { id: "W36A1", role: "best", text: "「連續出差五天晚上自己回空飯店，那種既累又有點空落落的感覺真的超想家。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「對…白天應酬開會很吵，晚上回飯店一安靜下來就瞬間沒電。」", note: "精準接住出差人的孤單與疲憊，一句就送到心坎裡。" },
      { id: "W36A2", role: "funny", text: "「飯店的床明明比家裡貴三倍，但偏偏每次出差都會開始思念自己家那顆睡扁的舊枕頭！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈真的！飯店枕頭軟到我脖子好空虛！」", note: "超有共鳴的出差冷幽默，輕鬆好玩。" },
      { id: "W36A3", role: "funny", text: "「你可以把飯店電視打開轉到購物台當背景音，保證三分鐘內房間充滿熱鬧氣氛！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「哈哈結果聽一聽不小心下單買了一組不沾鍋怎麼辦！」", note: "可愛有趣的點子，能笑一下，但還是少了對他疲憊的承接。" },
      { id: "W36A4", role: "subtle", text: "「出差可以住免費飯店又報公帳吃好料，很多人超羨慕的耶，撐過明天就回家了！」", lights: { zhen: 1, shan: 2, shi: 0, yi: 0 }, energy: -3, safety: -6, ledger: 0, os: "「出差真的不是去旅遊啊，每天跑行程累到連飯店設施都沒空用…」", note: "把辛苦出差誤當成免費度假，最容易讓出差的人覺得不被懂。" },
      { id: "W36A5", role: "subtle", text: "「那你飯店附近有沒有夜市或按摩店？出去走走放鬆一下就不會覺得無聊了！」", lights: { zhen: 2, shan: 2, shi: 1, yi: 1 }, energy: -2, safety: 2, ledger: 0, os: "「我腳已經走到快斷了，現在真的只想躺著不動…」", note: "好心推薦行程，但沒注意到對方已經累到只想躺平。" },
      { id: "W36A6", role: "subtle", text: "「辛苦了！那你早點洗個熱水澡睡覺喔，晚安！」", lights: { zhen: 2, shan: 2, shi: 0, yi: 0 }, energy: -1, safety: -5, ledger: 0, os: "「喔好喔晚安…（原本想找人聊五分鐘結果三秒被句點）」", note: "看似關心早睡，但在對方感到孤單時立刻說晚安，顯得像禮貌關門。" }
    ],
    cardsB: [
      { id: "W36B1", role: "best", text: "「我還沒睡，如果你想語音隨便閒聊十分鐘配飯，或是只想傳幾張當地照片給我看看都可以！」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「太暖了！那我傳兩張今天吃到的怪料理照片給你看！」", note: "給出低壓力的在場陪伴與選擇權，對方瞬間不孤單。" },
      { id: "W36B2", role: "funny", text: "「快把飯店浴室裡免費的小肥皂跟牙刷檢閱一遍，確認一下本次出差的戰利品！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「哈哈現在飯店為了環保早就沒附牙刷了啦！」", note: "幽默搞笑，但稍微跟現實脫節，沒接住陪伴需求。" },
      { id: "W36B3", role: "funny", text: "「我現在遠端發射一張『准許你在飯店床上滾三圈』的許可證給你！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈已接收許可證，立刻滾一圈！」", note: "可愛輕鬆，逗笑效果不錯。" },
      { id: "W36B4", role: "subtle", text: "「等你這週末回來我們再約吃頓好吃的，順便聽你分享這趟出差的心得！」", lights: { zhen: 2, shan: 2, shi: 1, yi: 1 }, energy: -1, safety: 4, ledger: 0, os: "「好喔，等我回來再約！」", note: "溫暖有期待感，但稍嫌略過了『今晚』的孤單時刻。" },
      { id: "W36B5", role: "subtle", text: "「沒事我明天上班請半天假，今晚陪你講電話講到你睡著為止！」", lights: { zhen: 0, shan: 2, shi: 0, yi: 0 }, energy: -14, safety: 1, ledger: 2, os: "「千萬不要請假啦！我只是想聊個十分鐘而已…」", note: "為了陪伴而犧牲自己工作底線，既耗電又造成對方愧疚。" },
      { id: "W36B6", role: "subtle", text: "「對了你出差那個城市有一家超有名的伴手禮，明天有空記得順路去買一盒喔！」", lights: { zhen: 2, shan: 1, shi: 0, yi: 0 }, energy: -3, safety: -7, ledger: 1, os: "「我累到快崩潰了還要幫你記伴手禮代購…」", note: "在對方最累的時候順口提伴手禮，瞬間變成額外負擔。" }
    ]
  },
  {
    id: 37, pool: "empathy", category: "慰喻接住", label: "職場變動",
    title: "《最要好的同事突然宣布要離職》",
    sender: "私下先告訴你的好戰友同事",
    text: "「先私下跟你說一聲，我剛提離職了下個月底走…其實滿捨不得你的，這兩年還好有你在我才撐得下去。」",
    cardsA: [
      { id: "W37A1", role: "best", text: "「雖然聽到要少一個神隊友真的超捨不得，但很開心你有找到更適合自己的下一步！」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「謝謝你第一時間祝福我！講出口前我原本超怕你會難過！」", note: "真誠表達捨不得，同時大方送上祝福，不讓對方的離開帶著罪惡感。" },
      { id: "W37A2", role: "funny", text: "「等等！你走了以後誰要跟我用眼神同步吐槽每週二的例會啊？這個職缺很難補耶！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈哈放心，我會傳授你獨自內心吐槽的心法再走！」", note: "可愛幽默的捨不得，能沖淡離別感傷，記得再補一句正式祝福。" },
      { id: "W37A3", role: "funny", text: "「先說好，你離職那天不准只買廉價餅乾，至少要留一份你的隱藏美食外送名單給我繼承！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈沒問題，外送名單完整交接給你！」", note: "輕鬆搞笑的職場友情梗，好玩但偏輕快。" },
      { id: "W37A4", role: "subtle", text: "「天啊你怎麼突然要走？你走了以後那些難搞的專案跟窗口我一個人要怎麼撐啦…」", lights: { zhen: 2, shan: 1, shi: 0, yi: 0 }, energy: -6, safety: -7, ledger: 1, os: "「對不起啦…聽你這樣講我突然覺得自己好自私、好愧疚…」", note: "把焦點全放在『我之後怎麼辦』，會讓離職的朋友揹上沉重罪惡感。" },
      { id: "W37A5", role: "subtle", text: "「你確定新公司比較好嗎？現在外面景氣這麼不穩，要不要再多考慮一下？」", lights: { zhen: 2, shan: 2, shi: 0, yi: 0 }, energy: -4, safety: -6, ledger: 0, os: "「我都已經提完離職了，現在潑冷水只會讓我更焦慮…」", note: "在對方已下定決心後提出質疑，反而動搖對方的勇氣。" },
      { id: "W37A6", role: "subtle", text: "「喔真的喔，恭喜你找到新工作，祝你一切順利！」（語氣太快太公事公辦）", lights: { zhen: 2, shan: 2, shi: 1, yi: 0 }, energy: -1, safety: -3, ledger: 0, os: "「嗯…原本以為我們交情很好，怎麼反應這麼平淡…」", note: "為了掩飾失落而裝得太客套，反而讓特地先告訴你的好友有點小失落。" }
    ],
    cardsB: [
      { id: "W37B1", role: "best", text: "「謝謝你先告訴我！這兩年一起共事真的很開心，下個月離開前我們約一頓午飯好好慶祝你開啟新篇章！」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「太棒了！離職前一定要好好吃一頓，以後還是好朋友！」", note: "珍惜相聚的緣分也大方祝福離別，是最成熟的職場關係收尾。" },
      { id: "W37B2", role: "funny", text: "「等你在新公司站穩腳步，記得回報一下那邊的茶水間零食等級有沒有贏我們這裡！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈沒問題，第一週就拍照回報！」", note: "幽默輕鬆，能保持後續自然聯絡。" },
      { id: "W37B3", role: "funny", text: "「你走之前記得把你的好運氣留在座位上，我要去把你的辦公椅換過來坐！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈哈那張椅子超好坐，送你繼承！」", note: "可愛搞笑，氣氛很輕鬆。" },
      { id: "W37B4", role: "subtle", text: "「交接文件如果有需要我幫忙對接的地方，這一個月我都會全力配合你喔！」", lights: { zhen: 2, shan: 2, shi: 1, yi: 1 }, energy: -2, safety: 4, ledger: 0, os: "「謝謝你這麼靠譜！（很專業，若多一點對友誼的珍惜會更暖）」", note: "工作上很周到，但稍微偏公事導向。" },
      { id: "W37B5", role: "subtle", text: "「你走之後記得每週都要跟我傳訊息報告近況，不准換了新公司就把我忘記喔！」", lights: { zhen: 1, shan: 2, shi: 0, yi: 0 }, energy: -6, safety: -3, ledger: 2, os: "「哈哈我盡量啦…（被規定每週報備好像有點壓力）」", note: "用索取承諾來留住關係，反而給剛適應新環境的朋友添壓力。" },
      { id: "W37B6", role: "subtle", text: "「那你新公司薪水談到多少啊？職稱有變高嗎？快跟我講細節！」", lights: { zhen: 2, shan: 1, shi: 0, yi: 0 }, energy: -4, safety: -6, ledger: 0, os: "「呃…保密條款其實不太方便直接報數字耶…」", note: "一開口就直攻薪資隱私，容易讓對方為難。" }
    ]
  },
  {
    id: 38, pool: "boundary", category: "勝益界線", label: "休假被打擾",
    title: "《休特休出國玩卻被同事敲急事》",
    sender: "公司群組 tag 你的同事",
    text: "你早在兩週前就交接好休特休出國，正在京都逛街時，同事突然在群組 @你 問：「欸上次那份合約的雲端連結在哪裡？我找不到！」",
    cardsA: [
      { id: "W38A1", role: "best", text: "「我目前正在國外休假中，那份合約路徑我上週有寫在交接清單第三點，再麻煩看一下信箱或問代理人喔！」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「啊對不起我忘記翻交接信！找到了，祝你玩得開心！」", note: "不生氣也不開筆電，用一句話把球優雅導回交接清單與代理人。" },
      { id: "W38A2", role: "funny", text: "「我現在人在京都跟清水寺對看，合約連結大概被我留在桃園機場的置物櫃裡囉！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「哈哈玩得開心！但合約到底放在雲端哪個資料夾啦？」", note: "幽默提醒自己在度假，但沒指路給對方，他還是會再敲一次。" },
      { id: "W38A3", role: "funny", text: "「系統自動回覆：本員工目前定位於拉麵與抹茶之間，預計週一回歸地球！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「哈哈懂了，我再去翻翻看信箱好了…」", note: "可愛搞笑，但若順手指一下交接信第三點會更省事。" },
      { id: "W38A4", role: "subtle", text: "立刻停下逛街行程，蹲在路邊連手機熱點打開雲端幫他找檔案並截圖傳過去。", lights: { zhen: 0, shan: 2, shi: 0, yi: 0 }, energy: -14, safety: 4, ledger: 2, os: "「超感謝！（心想原來出國敲你也會立刻處理，等等再問你另一題）」", note: "一旦在休假中秒回幫找檔，就會把自己的特休徹底變成遠端上班。" },
      { id: "W38A5", role: "subtle", text: "「我出國前不是已經把交接信寄給大家了嗎？自己稍微搜尋一下信箱就有，不要休假還 @我。」", lights: { zhen: 2, shan: 0, shi: 0, yi: 0 }, energy: -6, safety: -9, ledger: 0, os: "「抱歉啦我一時找不到才問，在大群組這樣回好尷尬…」", note: "站得住腳但語氣帶火藥味，在大群組回嗆容易讓同事關係變僵。" },
      { id: "W38A6", role: "subtle", text: "看到通知裝作沒看到，但接下來兩小時逛街一直在擔心「會不會出大事害我週一被罵」。", lights: { zhen: 1, shan: 1, shi: 0, yi: 0 }, energy: -11, safety: -3, ledger: 0, os: "「（其實花十秒指一下交接清單，雙方都能立刻安心）」", note: "人還在京都，心已經飛回辦公室焦慮，最浪費機票錢。" }
    ],
    cardsB: [
      { id: "W38B1", role: "best", text: "回完那一句就乾脆把工作軟體通知暫時靜音，專心把手機收進包包享受京都散步。", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「（同事順利找到檔案，你也徹底享受了無干擾的假期！）」", note: "處理完就徹底下線不回頭檢查，真正的休假節能。" },
      { id: "W38B2", role: "funny", text: "順手傳一張清水寺藍天照跟大家說「幫大家吸收一點日本空氣，週一帶餅乾回去！」。", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈風景超美，等你餅乾！」", note: "可愛輕鬆，但小心在大群發照片反而開啟另一波閒聊通知。" },
      { id: "W38B3", role: "funny", text: "心想「太好了，這十秒的回覆值得我等下多吃一支抹茶霜淇淋補償自己！」。", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 1, safety: 2, ledger: 0, os: "「（霜淇淋理由成立！）」", note: "無害的小確幸幽默。" },
      { id: "W38B4", role: "subtle", text: "補一句「如果還是找不到再跟我說，我晚上回飯店有 Wi-Fi 再幫你找喔！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 1 }, energy: -5, safety: 4, ledger: 1, os: "「好喔謝啦！（結果晚上回飯店真的又被敲去加班）」", note: "太體貼留了晚上加班的活口，容易毀了晚上的休假時光。" },
      { id: "W38B5", role: "subtle", text: "回完後每隔半小時忍不住點開工作群組確認他到底有沒有找到那個檔案。", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: -10, safety: 0, ledger: 0, os: "「（人家早就在五分鐘內找到檔案去開會了！）」", note: "自己把自己拉回工作監控，白白耗掉出國好心情。" },
      { id: "W38B6", role: "subtle", text: "決定回國後一定要跟主管投訴這個同事連交接信都不看就亂打擾人休假。", lights: { zhen: 2, shan: 0, shi: 0, yi: 0 }, energy: -8, safety: -7, ledger: 1, os: "「（原本十秒就能翻頁的小插曲，卻演變成一整趟旅行的怒氣）」", note: "帶著怨氣逛京都，最後吃虧的其實是自己的假期。" }
    ]
  },
  {
    id: 39, pool: "boundary", category: "勝益界線", label: "八卦試探",
    title: "《同事在茶水間邀你一起講主管壞話》",
    sender: "壓低聲音靠近你的同事",
    text: "茶水間只有你們兩個人，同事壓低聲音說：「欸你不覺得我們主管最近決策超反覆又愛推責任嗎？你私底下一定也超受不了對不對？」",
    cardsA: [
      { id: "W39A1", role: "best", text: "「聽起來你這週被改來改去真的累壞了！專案方向一直變確實滿耗神，不過我比較不太習慣背後評價人。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「喔喔對啦，我只是這週改稿改到很煩，謝謝你沒跟我一起亂罵！」", note: "接住同事『工作很煩』的感受，同時溫和守住不講人是非的原則。" },
      { id: "W39A2", role: "funny", text: "「茶水間的牆壁聽說都裝有超靈敏回音系統，我們還是聊中午便當要點三杯杏鮑菇還是麻婆豆腐比較安全！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈哈好啦你很謹慎耶，那中午吃麻婆豆腐好了！」", note: "幽默提醒隔牆有耳，輕鬆避開八卦地雷，就是稍微沒接住他的煩躁。" },
      { id: "W39A3", role: "funny", text: "「主管的決策邏輯屬於高深玄學領域，我目前的薪水等級還沒解鎖評論權限喔！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈好喔，那等我們加薪再來研究玄學！」", note: "幽默打太極滿好笑，不站隊也不得罪人。" },
      { id: "W39A4", role: "subtle", text: "怕場面冷掉，順著語氣附和：「對啊，上次那件事大家好像也都有點驚訝。」", lights: {"zhen":0,"shan":1,"shi":1,"yi":0}, energy: -9, safety: 2, ledger: 2, os: "「（過兩週萬一這句話傳進主管耳裡，你就莫名背上講壞話的黑鍋）」", note: "為了合群跟著批評主管，是辦公室裡風險最高、後座力最強的暗雷。" },
      { id: "W39A5", role: "subtle", text: "「我覺得背後講主管壞話不太好，有問題應該直接去跟主管當面反映才對。」", lights: { zhen: 2, shan: 1, shi: 0, yi: 0 }, energy: -4, safety: -8, ledger: 0, os: "「喔…好喔正義魔人，以後我什麼都不會跟你聊了。」", note: "語氣太像道德說教，直接把同事推到對立面。" },
      { id: "W39A6", role: "subtle", text: "「其實主管上面也有大老闆給壓力啦，你站在他的角度看就知道他也很無奈！」", lights: { zhen: 2, shan: 1, shi: 0, yi: 0 }, energy: -3, safety: -6, ledger: 0, os: "「好喔你比較懂主管苦衷，難怪我剛剛不該跟你講…」", note: "立刻幫主管辯護，容易被貼上『主管派』的標籤而疏遠。" }
    ],
    cardsB: [
      { id: "W39B1", role: "best", text: "「我們把焦點放回手邊案子比較省心，你那份需求如果有卡住的地方，等下我可以幫你看怎麼寫確認信保護自己！」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「寫確認信留紀錄這招太實用了！比罵主管有用多了！」", note: "把負面八卦優雅導向有建設性的自我保護解法，真正做到『勝益語』。" },
      { id: "W39B2", role: "funny", text: "「來，喝一口無糖綠茶降降火，下午我們專心把工作做完準時下班就是最好的勝利！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈沒錯，準時下班才是真的！」", note: "輕鬆正向的收尾，無害好笑。" },
      { id: "W39B3", role: "funny", text: "「剛剛好我水倒滿了，先回座位假裝認真打字，免得被誤認成茶水間秘密會議！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「哈哈好啦各自回位子！」", note: "幽默撤退，輕鬆脫身。" },
      { id: "W39B4", role: "subtle", text: "微笑點個頭倒完水說「真的辛苦了，我先回位子回一封信喔！」，自然結束話題。", lights: { zhen: 2, shan: 2, shi: 1, yi: 1 }, energy: -1, safety: 3, ledger: 0, os: "「好喔先忙吧！」", note: "禮貌抽身很省電，穩妥無風險。" },
      { id: "W39B5", role: "subtle", text: "忍不住反問：「真的嗎？那他上次說的另一個案子後來到底發生什麼事？快講給我聽！」", lights: { zhen: 1, shan: 0, shi: 0, yi: 0 }, energy: -8, safety: 2, ledger: 1, os: "「（越聊越起勁，結果兩人一起捲進辦公室是非漩渦）」", note: "好奇心一打開就掉進八卦耗電迴圈。" },
      { id: "W39B6", role: "subtle", text: "回到座位後心神不寧，擔心剛才被路過的人聽到自己站在茶水間，整個下午都在內耗。", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: -9, safety: 0, ledger: 0, os: "「（你根本沒講壞話，不用替自己加上莫須有的罪名）」", note: "沒做的事就不用腦內重播審查。" }
    ]
  },
  {
    id: 40, pool: "boundary", category: "勝益界線", label: "同事請客",
    title: "《別組同事一直送點心想拜託你走後門插隊》",
    sender: "笑咪咪遞來手工餅乾的同事",
    text: "別組同事提了一盒名店點心放你桌上笑說：「一點小心意！對了，我們組下週那個急件排程，可不可以偷偷幫我們插隊先跑一下？」",
    cardsA: [
      { id: "W40A1", role: "best", text: "「謝謝你的心意！不過點心我先不收囉，因為排程還是得照原本的優先順序走，我沒辦法私下插隊。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「喔喔了解，原則很清楚，那我照正常流程送單！」", note: "先當場婉拒人情點心再說明原則，不拿人手短、立場最穩。" },
      { id: "W40A2", role: "funny", text: "「這盒點心看起來太誘人了，但我怕吃下去之後，排程系統會自動發出『偵測到可疑餅乾賄賂』警報喔！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈哪有賄賂啦，就順手買的，那能不能幫忙喬一下嘛？」", note: "幽默化解尷尬氣氛，但沒把『點心不收、不能插隊』講死。" },
      { id: "W40A3", role: "funny", text: "「如果一盒餅乾就能插隊，前面排隊的三組同事明天大概會直接推一台餐車過來喔！」", lights: { zhen: 2, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈餐車太誇張了啦，好吧那照排隊！」", note: "好笑的職場比喻，笑著點出公平性。" },
      { id: "W40A4", role: "subtle", text: "不好意思退回點心先笑著收下：「謝謝！排程的部分我再幫你看看有沒有辦法擠一下！」", lights: { zhen: 0, shan: 2, shi: 0, yi: 0 }, energy: -11, safety: 4, ledger: 3, os: "「太棒了吃人嘴軟，那我明天早上再來問你插隊進度喔！」", note: "收下點心又留活口，直接把自己綁進最難脫身的人情帳本。" },
      { id: "W40A5", role: "subtle", text: "「你這樣送點心叫我插隊對前面照規矩排隊的組很不公平，我不會收這種東西。」", lights: { zhen: 2, shan: 0, shi: 0, yi: 1 }, energy: -5, safety: -9, ledger: 0, os: "「不過是一盒小餅乾講得好像我在行賄一樣，場面好難看…」", note: "原則正確但語氣太像廉政公署審訊，傷了同事顏面。" },
      { id: "W40A6", role: "subtle", text: "「這盒點心我拿去放茶水間大家分好了，插隊的事可能要請你自己去跟前面幾組商量喔。」", lights: { zhen: 2, shan: 2, shi: 1, yi: 1 }, energy: -2, safety: 3, ledger: 0, os: "「好喔那我去問問前面那組願不願意換順序。」", note: "把點心公用化很聰明，但沒有明確講出正常急件申請管道。" }
    ],
    cardsB: [
      { id: "W40B1", role: "best", text: "「如果這件真的非常緊急，你們可以走急件單請雙方主管核准，只要主管同意調順序我馬上配合跑！」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「有正式急件管道就好辦了！謝謝你講得這麼清楚！」", note: "把私下人情壓力導回公開透明的正規流程，自己零風險又幫對方指路。" },
      { id: "W40B2", role: "funny", text: "「這盒餅乾你快拿回你們組當下午茶，等案子照流程順利結案我們再一起慶祝！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 3, ledger: 0, os: "「哈哈好啦那我拿回去跟組員分！」", note: "輕鬆退回點心不傷和氣，但少了指明正規急件流程。" },
      { id: "W40B3", role: "funny", text: "「我的良心跟減肥計畫今天聯合投票，決定把這盒高熱量點心退回給原主人！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「哈哈連減肥計畫都搬出來了喔！」", note: "俏皮無害的退禮理由，笑果不錯。" },
      { id: "W40B4", role: "subtle", text: "「照目前排程最快後天下午會輪到你們，一輪到我一定第一時間處理喔！」", lights: { zhen: 2, shan: 2, shi: 1, yi: 1 }, energy: -1, safety: 4, ledger: 0, os: "「好喔那麻煩你後天幫我們留意一下！」", note: "清楚給出正常時程，算穩妥，補上主管核准急件路徑更專業。" },
      { id: "W40B5", role: "subtle", text: "「不然這週六我抽空遠端連回公司幫你們偷跑一下，這樣就不會影響前面的人！」", lights: { zhen: 0, shan: 2, shi: 0, yi: 0 }, energy: -15, safety: 3, ledger: 3, os: "「哇你太罩了吧！（你自己犧牲週末幫別組免費加班）」", note: "為了兩邊不得罪而犧牲自己假日，最典型的職場過勞討好。" },
      { id: "W40B6", role: "subtle", text: "拒絕完後怕他記恨，下午特地買了一杯咖啡回送給他想修補關係。", lights: { zhen: 0, shan: 2, shi: 0, yi: 0 }, energy: -8, safety: 1, ledger: 2, os: "「（堅守正常流程本來就沒錯，不用反過來買咖啡安撫對方）」", note: "守原則不是做錯事，不需要花錢買安心。" }
    ]
  }
);

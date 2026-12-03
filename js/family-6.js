/* =========================================
   《愛語檢查器：拆除對話地雷》家庭版題庫 Part 6 (#51 - #60)
   主題：面對難搞、故意搗亂或充滿惡意的家庭情境（愛語有界線，而非全然討好）
   ========================================= */
(function () {
  window.AIYU_DATA = window.AIYU_DATA || { campus: [], work: [], family: [] };

  const scenarios = [
    {
      id: 51,
      pool: "boundary",
      label: "親戚聚會・惡意比較貶低",
      category: "堅定界線｜勝益語",
      title: "《過年飯桌上親戚刻意羞辱你的收入》",
      sender: "愛炫耀又尖酸的親戚（除夕飯桌）",
      text: "年夜飯全家族坐滿兩大桌，某位親戚故意當眾大聲問你：「聽說你換工作薪水還是沒破百萬喔？你看我兒子才二十八歲就年薪兩百萬了，你是不是平常太懶沒上進心啊？」",
      cardsA: [
        { id: "F51A1", role: "best", text: "語氣平靜微笑看著對方說：「恭喜表哥事業很順！不過每個人的職業節奏跟生活目標不同，這樣當眾說人沒上進心不太妥當喔。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 8, ledger: 0, os: "「咦，他既稱讚我兒子又平靜指出我講話過火，全桌都在看我，好尷尬…」", note: "不因對方是長輩就委屈吞下羞辱，先大方祝福再穩穩點出界線，格局完勝。" },
        { id: "F51A2", role: "funny", text: "「表哥這麼厲害，那今年發紅包的重責大任我們就全權交給他囉！」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: 1, safety: 2, ledger: 0, os: "「哈哈他今年真的包很大包，哪像你還要努力！」", note: "玩笑帶過雖沒冷場，但尖酸親戚順勢就能再補你一刀。" },
        { id: "F51A3", role: "funny", text: "「我走的不是年薪百萬路線，我走的是『準時下班、頭髮茂密』的健康養生路線！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 1, safety: 3, ledger: 0, os: "「哈哈身體健康也很重要，不過錢還是要多賺啦！」", note: "機智自嘲很加分，但還沒明確阻止對方繼續拿收入羞辱你。" },
        { id: "F51A4", role: "subtle", text: "低頭陪笑說：「對啊我真的比較笨沒表哥厲害，以後還要多跟表哥學習啦…」", lights: { zhen: 0, shan: 1, shi: 1, yi: 0 }, energy: -9, safety: 3, ledger: 2, os: "「就是嘛，還好你有自知之明，來我教你怎麼做人！」", note: "用自我貶低換取飯桌和諧，只會迎來對方長達半小時的說教羞辱。" },
        { id: "F51A5", role: "subtle", text: "直接放下筷子回嗆：「你兒子賺兩百萬也沒看你多開心，過年只會靠貶低晚輩刷存在感喔？」", lights: { zhen: 1, shan: 0, shi: 0, yi: 0 }, energy: -8, safety: -10, ledger: 0, os: "「大家看喔！現在晚輩講兩句就對長輩大呼小叫，太沒教養了！」", note: "當場翻桌式回嗆會讓爸媽夾在中間超為難，還讓對方占了『被晚輩頂撞』的便宜。" },
        { id: "F51A6", role: "subtle", text: "尷尬地急著報出自己的年終跟投資獲利，想證明自己其實沒有很差。", lights: { zhen: 1, shan: 1, shi: 0, yi: 0 }, energy: -7, safety: 0, ledger: 1, os: "「喔喔原來才這樣啊，那還是差我兒子一大截喔！」", note: "跳進對方的比較擂台自證，不管你報多少數字都會被他拿來繼續品頭論足。" }
      ],
      cardsB: [
        { id: "F51B1", role: "best", text: "「我目前對自己的生活跟工作都很滿意，薪資就不在飯桌上聊了；這道佛跳牆蔬食湯頭超鮮，大家趁熱喝！」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 5, safety: 9, ledger: 0, os: "「話說得不卑不亢又立刻幫大家轉場，我真的沒辦法再追問了。」", note: "收尾乾淨俐落，既讓自己免於內耗，又優雅救回整桌的過年氣氛。" },
        { id: "F51B2", role: "funny", text: "「今天除夕休戰一天，工作跟薪水都放年假去囉，現在只討論哪道年菜最好吃！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 1, safety: 3, ledger: 0, os: "「哈哈好啦先吃菜！」", note: "輕鬆轉移話題很不錯，只是對臉皮極厚的親戚力道稍微柔和。" },
        { id: "F51B3", role: "funny", text: "「阿姨你這問題難度太高，我要先多吃三塊蘿蔔糕補一下腦力才能回答！」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「哈哈那你慢慢吃，吃完再聊喔！」", note: "搞笑緩頰但留了『吃完再聊』的尾巴。" },
        { id: "F51B4", role: "subtle", text: "「今年景氣真的不好啦，我明年會更拚命加班的，讓阿姨擔心了不好意思…」", lights: { zhen: 0, shan: 1, shi: 1, yi: 0 }, energy: -7, safety: 3, ledger: 2, os: "「對嘛，年輕人就是要肯吃苦！」", note: "順著對方的標準認錯討好，明年過年對方一定會繼續來查帳。" },
        { id: "F51B5", role: "subtle", text: "整頓飯臭臉滑手機完全不跟任何長輩講話，吃完立刻奪門而出。", lights: { zhen: 1, shan: 0, shi: 0, yi: 0 }, energy: -8, safety: -9, ledger: 2, os: "「你看他脾氣多差，連頓年夜飯都吃不好！」", note: "因為一個難搞親戚而冷落所有無辜家人，傷敵八百自損一千。" },
        { id: "F51B6", role: "subtle", text: "「其實收入高低不能衡量一個人的價值，阿姨你這種世俗觀念該更新一下了。」", lights: { zhen: 2, shan: 0, shi: 0, yi: 0 }, energy: -5, safety: -9, ledger: 0, os: "「你在教訓長輩喔？了不起喔！」", note: "在飯桌上跟親戚講大道理說教，只會引爆更長的爭辯。" }
      ]
    },
    {
      id: 52,
      pool: "boundary",
      label: "親子關係・情緒勒索控制",
      category: "堅定界線｜勝益語",
      title: "《長輩以「不孝」威脅你放棄人生決定》",
      sender: "控制欲強的長輩（客廳對話）",
      text: "你經過半年評估決定調職到外縣市發展，長輩聽完立刻拉下臉大聲說：「我辛辛苦苦把你養這麼大，你說搬走就搬走，根本沒把我放在眼裡！你敢去的話，就當作沒我這個家長！」",
      cardsA: [
        { id: "F52A1", role: "best", text: "語氣溫和但堅定地說：「我知道你捨不得我住遠、也擔心我；我很感謝你的養育，但這份工作是我深思熟慮的選擇，不會因為這樣就變成不愛這個家。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 9, ledger: 0, os: "「原來他不是不顧家，也沒有因為我發脾氣就跟我對罵，只是真的下定決心了…」", note: "看見惡言背後的恐懼（怕孤單），同時絕不接受『調職＝不孝』的道德綁架。" },
        { id: "F52A2", role: "funny", text: "「現在高鐵不到一小時就到了，我又不是要去火星殖民，連訊號都還是滿格的啦！」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: 1, safety: 2, ledger: 0, os: "「少跟我嬉皮笑臉！我現在很認真！」", note: "在長輩情緒激動時開玩笑，容易被認為不尊重他的擔心。" },
        { id: "F52A3", role: "funny", text: "「放心啦，我就算搬去外縣市，逢年過節還是會準時回來搶你的招牌滷豆腐！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 1, safety: 3, ledger: 0, os: "「誰要煮給你吃，都說要斷絕關係了還開玩笑！」", note: "撒嬌幽默很可愛，但沒正面接住對方的情緒也還沒穩住自己的決定。" },
        { id: "F52A4", role: "subtle", text: "嚇得趕緊改口：「好啦好啦你別生氣！那我明天打電話跟公司推掉調職，我留在這裡陪你就好！」", lights: { zhen: 0, shan: 1, shi: 0, yi: 0 }, energy: -10, safety: 4, ledger: 2, os: "「這才像話嘛，乖乖聽話就對了！」", note: "在威脅下犧牲自己的人生規劃，心裡會埋下巨大的怨懟帳本，反而傷害親情。" },
        { id: "F52A5", role: "subtle", text: "「你每次都拿養育之恩來情緒勒索我！我又不是你的附屬品，你煩不煩啊！」", lights: { zhen: 2, shan: 0, shi: 0, yi: 0 }, energy: -8, safety: -10, ledger: 0, os: "「講我情緒勒索？好，以後你的死活我都不管了！」", note: "用尖銳標籤反擊長輩，只會讓原本怕失去你的焦慮徹底轉為仇恨。" },
        { id: "F52A6", role: "subtle", text: "「我也是為了賺多一點錢才去的啊，你幹嘛這麼不講理，別人家的父母都會支持小孩欸！」", lights: { zhen: 1, shan: 0, shi: 0, yi: 0 }, energy: -7, safety: -9, ledger: 0, os: "「嫌我不如別人父母？那你去當別人小孩啊！」", note: "拿別人家父母來比較，是最容易點燃親子戰火的隱形地雷。" }
      ],
      cardsB: [
        { id: "F52B1", role: "best", text: "「調職的決定不會改變，但我會安排每個月固定回家兩次、每週視訊；現在大家情緒都比較激動，我先去泡杯熱茶，等晚一點心靜下來我們再聊細節。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 5, safety: 9, ledger: 0, os: "「他決定很堅定但依然把回家排進計畫裡，看來我真的要學著放手了。」", note: "底線清楚（決定不變）＋給出具體安心承諾（定期回家）＋暫停情緒拉扯，堪稱典範。" },
        { id: "F52B2", role: "funny", text: "「我等等幫你把視訊通話快捷鍵設在手機桌面正中央，以後按一下就能隨時查勤！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 1, safety: 3, ledger: 0, os: "「哼，誰稀罕查勤啦…」", note: "可愛貼心，但還沒把『調職決定不變』的原則正式定錨。" },
        { id: "F52B3", role: "funny", text: "「如果當作沒我這個小孩，那以後誰幫你修家裡老是斷線的 Wi-Fi 呀！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 1, safety: 3, ledger: 0, os: "「哈哈就你會修嗎？別吵我！」", note: "幽默軟化氣氛，但核心界線仍需說清楚。" },
        { id: "F52B4", role: "subtle", text: "「那我先去三個月試試看，如果你真的不習慣我立刻辭職回來，這樣可以嗎？」", lights: { zhen: 0, shan: 1, shi: 1, yi: 0 }, energy: -8, safety: 3, ledger: 2, os: "「好喔那三個月後你一定要回來喔！」", note: "給出做不到的妥協承諾，三個月後只會迎來更猛烈的衝突。" },
        { id: "F52B5", role: "subtle", text: "「反正話我已經講完了，你同不同意我下禮拜都會直接搬走。」說完摔門回房。", lights: { zhen: 2, shan: 0, shi: 0, yi: 0 }, energy: -7, safety: -10, ledger: 1, os: "「翅膀硬了連門都敢摔，真是白養了！」", note: "守住決定卻失了善意與溫度，讓親情留下難以修補的裂痕。" },
        { id: "F52B6", role: "subtle", text: "「對不起啦都是我不夠孝順，我每個月多寄一萬塊回家當補償好不好？」", lights: { zhen: 0, shan: 1, shi: 0, yi: 0 }, energy: -7, safety: 1, ledger: 2, os: "「你以為用錢就能打發我嗎？」", note: "把正常的人生選擇當成『不孝』並用金錢贖罪，反而更傷長輩的心。" }
      ]
    },
    {
      id: 53,
      pool: "boundary",
      label: "親戚互動・亂翻房間弄壞東西",
      category: "堅定界線｜勝益語",
      title: "《親戚小孩故意摔壞收藏還被家長護短》",
      sender: "護短的親戚（家中客廳）",
      text: "親戚帶小孩來家裡作客，小孩未經同意衝進你房間，故意把你珍藏的限量模型從架上推下來摔斷。你心痛開口提醒，親戚卻冷笑說：「哎唷就一個塑膠玩具而已，他還小不懂事，你一個大人跟小孩計較這麼多幹嘛？」",
      cardsA: [
        { id: "F53A1", role: "best", text: "保持冷靜但語氣嚴肅地說：「阿姨，這不是普通的塑膠玩具，是我花很久存錢買的限量收藏，而且剛剛沒有經過同意就進房間拿東西，這件事需要好好處理。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 8, ledger: 0, os: "「糟糕，他沒發瘋罵小孩但口氣好嚴肅，看來這東西真的很貴不能隨便糊弄…」", note: "不被『跟小孩計較』的話術帶偏，直接還原物品價值與越界事實。" },
        { id: "F53A2", role: "funny", text: "「阿姨，這個『塑膠玩具』的價格大概等於十台玩具車，我的心現在跟它一樣碎成兩半了！」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: 1, safety: 1, ledger: 0, os: "「哪有這麼貴，你騙人的吧！」", note: "幽默形容價值雖有創意，但容易讓護短親戚以為你在誇張開玩笑。" },
        { id: "F53A3", role: "funny", text: "「看來這位小朋友很有物理重力實驗的天分，不過下次請改在自己家做實驗喔！」", lights: { zhen: 1, shan: 0, shi: 0, yi: 0 }, energy: 1, safety: -2, ledger: 0, os: "「講話怎麼這麼酸啊，小孩子而已耶！」", note: "帶刺幽默會立刻激怒護短的家長，讓焦點從賠償變成吵態度。" },
        { id: "F53A4", role: "subtle", text: "強忍淚水擠出笑容：「沒關係啦弟弟不是故意的，我等一下拿三秒膠黏一黏就好，你們繼續吃水果！」", lights: { zhen: 0, shan: 1, shi: 1, yi: 0 }, energy: -10, safety: 4, ledger: 2, os: "「你看人家大哥哥多大方，去吧再去客廳玩！」", note: "過度討好吞下委屈，不只收藏毀了，也錯失了讓對方尊重你空間的機會。" },
        { id: "F53A5", role: "subtle", text: "對著小孩跟親戚大罵：「不會教小孩就不要帶出來害人！沒家教就滾出我家！」", lights: { zhen: 1, shan: 0, shi: 0, yi: 0 }, energy: -9, safety: -10, ledger: 0, os: "「你敢罵我小孩沒家教？這親戚以後別做了！」", note: "失控辱罵小孩會瞬間引爆兩家決裂，且原本站得住腳的理反而輸在態度。" },
        { id: "F53A6", role: "subtle", text: "默默把斷掉的模型撿起來關上房門躲在裡面生悶氣，整天不出來。", lights: { zhen: 0, shan: 1, shi: 1, yi: 0 }, energy: -8, safety: -3, ledger: 2, os: "「還好沒要我們賠，這小孩脾氣真怪。」", note: "委屈退回房間不表態，對方不僅不會道歉賠償，還可能背後說你小氣。" }
      ],
      cardsB: [
        { id: "F53B1", role: "best", text: "「請先帶弟弟離開我的房間，並請他為沒經過同意弄壞東西道歉；至於維修或照價賠償的部分，我把購買憑證傳給您，我們照實處理。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 5, safety: 8, ledger: 0, os: "「他有憑證又態度這麼穩，我真的不能再護短了，還是乖乖叫小孩道歉賠錢吧。」", note: "清楚提出三個合理界線（離開空間、基本道歉、憑證照價處理），公正又有尊嚴。" },
        { id: "F53B2", role: "funny", text: "「為了避免其他收藏也慘遭毒手，我現在先宣布我的房間進入緊急封鎖狀態！」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: 1, safety: 2, ledger: 0, os: "「哈哈好啦我叫他別進去就是了！」", note: "幽默關門雖守住剩下的東西，卻沒處理已造成的損害與尊重問題。" },
        { id: "F53B3", role: "funny", text: "「弟弟，這隻模型現在要送進急診室搶救，門外先幫我貼一張禁止進入喔！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 1, safety: 3, ledger: 0, os: "「好喔哥哥！」", note: "對小孩很溫柔，但護短的大人完全沒學到教訓也未負責。" },
        { id: "F53B4", role: "subtle", text: "「賠錢就算了大家親戚一場，但阿姨你下次來真的要顧好他喔！」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: -6, safety: 3, ledger: 2, os: "「知道啦知道啦（心想：太好了省一筆）！」", note: "輕輕放過賠償，自己看著壞掉的珍藏還是會越想越嘔。" },
        { id: "F53B5", role: "subtle", text: "「你今天不把錢掏出來賠我，就別想踏出這個客廳大門！」", lights: { zhen: 1, shan: 0, shi: 0, yi: 0 }, energy: -7, safety: -10, ledger: 0, os: "「你是要軟禁親戚嗎？太誇張了吧！」", note: "語氣過度具威脅性，把正當求償變成激烈衝突。" },
        { id: "F53B6", role: "subtle", text: "轉頭對爸媽大吼：「都是你們硬要叫他們來家裡，現在東西壞了你們賠我！」", lights: { zhen: 0, shan: 0, shi: 0, yi: 1 }, energy: -8, safety: -9, ledger: 1, os: "「爸媽也覺得超無辜，整屋子氣氛全毀…」", note: "把怒氣發洩到無辜的爸媽身上，反而讓真正的肇事者置身事外。" }
      ]
    },
    {
      id: 54,
      pool: "boundary",
      label: "伴侶溝通・冷暴力與翻舊帳",
      category: "堅定界線｜勝益語",
      title: "《爭執時對方故意說傷人狠話激怒你》",
      sender: "情緒上頭的伴侶（客廳）",
      text: "只是討論週末要不要換家餐廳吃飯，伴侶卻突然把三年前的舊帳全翻出來，語帶惡意地說：「你一直以來都這麼自私只想到自己，跟你在一起真的浪費我時間！」",
      cardsA: [
        { id: "F54A1", role: "best", text: "停頓三秒穩住呼吸說：「我知道你現在很生氣，我們可以討論剛剛餐廳的事，但我不接受你用『自私』和『浪費時間』這種話傷害我。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 9, ledger: 0, os: "「我剛剛氣話說太重了…他沒有回罵我，但底線劃得讓我瞬間清醒。」", note: "親密關係裡最珍貴的愛語：接住情緒但不容忍言語傷害，直接踩煞車。" },
        { id: "F54A2", role: "funny", text: "「哇，你居然連三年前的考古資料都存得這麼完整，不去當歷史學家太可惜了！」", lights: { zhen: 1, shan: 0, shi: 0, yi: 0 }, energy: 1, safety: -2, ledger: 0, os: "「我認真在講我的委屈，你還在旁邊說風涼話！」", note: "伴侶氣頭上開這種玩笑，只會讓對方覺得你毫無同理心。" },
        { id: "F54A3", role: "funny", text: "「等等，我們不是在選週末要吃義大利麵還是蔬食火鍋嗎？怎麼突然跳轉到人生檢討大會了？」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: 1, safety: 1, ledger: 0, os: "「哪有跳轉！你每次都這樣！」", note: "幽默點出離題雖有趣，但沒立住『不能人身攻擊』的底線。" },
        { id: "F54A4", role: "subtle", text: "急著認錯討好：「對不起都是我太自私沒顧慮到你！你不要說浪費時間啦，週末全部聽你的都好！」", lights: { zhen: 0, shan: 1, shi: 0, yi: 0 }, energy: -9, safety: 2, ledger: 2, os: "「哼，每次都要我講重話你才肯聽！」", note: "只要對方說狠話你就立刻跪地討好，等於訓練對方以後吵架越講越毒。" },
        { id: "F54A5", role: "subtle", text: "立刻反擊：「覺得浪費時間現在就分手啊！你脾氣這麼差又愛翻舊帳，我忍你才忍夠久了！」", lights: { zhen: 1, shan: 0, shi: 0, yi: 0 }, energy: -9, safety: -10, ledger: 0, os: "「好啊分就分！誰怕誰！」", note: "以狠話對抗狠話，一頓飯的小事瞬間升級成分手大戰。" },
        { id: "F54A6", role: "subtle", text: "一言不發直接抓起鑰匙摔門出門，一整晚關機不接電話讓他急。", lights: { zhen: 0, shan: 0, shi: 0, yi: 1 }, energy: -8, safety: -9, ledger: 2, os: "「又搞失蹤冷暴力，更證明你只在乎自己！」", note: "不交代去向直接消失，只會讓對方的焦慮與怒氣倍增。" }
      ],
      cardsB: [
        { id: "F54B1", role: "best", text: "「現在我們雙方情緒都很高，繼續講只會互相傷害；我先去陽台冷靜二十分鐘，等彼此都能好好說話時我們再一起把這件事講開。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 5, safety: 9, ledger: 0, os: "「他有說二十分鐘後會回來談，不是逃避，我也趁機冷靜一下順便道歉吧…」", note: "高段關係界線：『暫停爭吵但約定回來時間』，既止損又給足安全感。" },
        { id: "F54B2", role: "funny", text: "「我宣布中場休息十五分鐘，大家先去喝杯溫開水降溫再回場上！」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: 1, safety: 2, ledger: 0, os: "「誰跟你中場休息，別耍寶！」", note: "構想正確，但語氣太輕鬆容易讓正在生氣的伴侶覺得不被重視。" },
        { id: "F54B3", role: "funny", text: "「為了避免我們把三年前的帳單印成百科全書，我先去洗把臉重開機！」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: 1, safety: 2, ledger: 0, os: "「哼，去洗吧！」", note: "幽默收尾，但少了約定何時回來好好談的安定感。" },
        { id: "F54B4", role: "subtle", text: "「好啦我們別吵了，你現在先不要講話，等一下我去買你最愛的甜點回來給你消氣。」", lights: { zhen: 0, shan: 1, shi: 1, yi: 0 }, energy: -7, safety: 3, ledger: 2, os: "「買甜點就想混過去？但算了先吃再說。」", note: "用物質安撫跳過『不能說傷人狠話』的溝通，問題下次照樣爆發。" },
        { id: "F54B5", role: "subtle", text: "「你現在立刻把剛剛那兩句話收回去跟我道歉，不然這件事沒完！」", lights: { zhen: 2, shan: 0, shi: 0, yi: 0 }, energy: -6, safety: -9, ledger: 1, os: "「我幹嘛道歉？明明是你先惹我的！」", note: "在對方情緒最高點逼迫立刻道歉，只會引發更激烈的對立。" },
        { id: "F54B6", role: "subtle", text: "「算了反正都是我的錯，你愛吃哪家就去哪家，我都沒意見。」", lights: { zhen: 0, shan: 0, shi: 1, yi: 0 }, energy: -7, safety: -5, ledger: 2, os: "「講得這麼委屈好像我在逼你一樣！」", note: "冷冰冰的假順從其實是隱形攻擊，雙方心裡都更堵。" }
      ]
    },
    {
      id: 55,
      pool: "boundary",
      label: "家族金錢・惡意借錢不還",
      category: "堅定界線｜勝益語",
      title: "《欠過兩次債的親戚又來強迫借大錢》",
      sender: "愛借錢的親戚（電話中）",
      text: "之前借過兩次錢都沒還的親戚突然打電話來：「我最近週轉不靈，你先轉十萬塊給我應急！反正你單身也沒養小孩，賺那麼多放銀行幹嘛？親戚一場你不救我說得過去嗎？」",
      cardsA: [
        { id: "F55A1", role: "best", text: "語氣平靜清楚地說：「聽起來你最近財務壓力很大，但我自己的資金都有長期規劃，而且前兩筆借款也還沒結清，這十萬塊我沒辦法借。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 8, ledger: 0, os: "「他口氣很穩還直接提到前兩筆沒還，看來這回真的拗不到錢了…」", note: "不被『單身沒養小孩』的綁架話術動搖，直接把前帳與原則說清楚。" },
        { id: "F55A2", role: "funny", text: "「我雖然單身沒養小孩，但我養了一張每個月準時來報到的房租帳單，胃口比小孩還大！」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: 1, safety: 2, ledger: 0, os: "「哈哈年輕人賺錢很快啦，先借我五萬也好！」", note: "幽默閃避沒把門關死，對方立刻就會改口殺價借五萬。" },
        { id: "F55A3", role: "funny", text: "「我銀行帳戶裡現在只剩下滿滿的勇氣跟少少的餘額，可能救不了急喔！」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: 1, safety: 2, ledger: 0, os: "「別裝窮了啦，借幾萬塊哪會傷筋動骨！」", note: "開玩笑哭窮往往擋不住臉皮厚的借錢親戚。" },
        { id: "F55A4", role: "subtle", text: "「十萬真的太多了啦…不然我最多借你三萬，但這次你真的要寫借據按時還喔！」", lights: { zhen: 0, shan: 1, shi: 0, yi: 0 }, energy: -10, safety: 4, ledger: 2, os: "「耶！喊十萬拿到三萬，超划算，明年再打來！」", note: "面對有欠債前科的人還讓步借三萬，這筆錢幾乎注定有去無回。" },
        { id: "F55A5", role: "subtle", text: "「前面兩次都賴帳不還現在還敢開口要十萬？你把我當提款機嗎？臉皮怎麼這麼厚！」", lights: { zhen: 2, shan: 0, shi: 0, yi: 0 }, energy: -7, safety: -10, ledger: 0, os: "「不借就算了還羞辱親戚，我等一下就打電話跟你爸媽講！」", note: "情緒辱罵只會惹來對方在家族裡到處抹黑你，徒增煩惱。" },
        { id: "F55A6", role: "subtle", text: "「不好意思我錢都拿去買定存跟基金被鎖住了領不出來，等下個月解約看看喔…」", lights: { zhen: 0, shan: 1, shi: 1, yi: 0 }, energy: -6, safety: 2, ledger: 1, os: "「喔喔下個月幾號解約？我那天再打給你！」", note: "編『暫時領不出來』的藉口，只會讓對方下個月準時再來堵你。" }
      ],
      cardsB: [
        { id: "F55B1", role: "best", text: "「我能理解你需要週轉，建議可以找銀行或正規管道評估方案；借錢的事我立場確定不會變，先祝你順利度過，我還要忙先掛囉。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 5, safety: 8, ledger: 0, os: "「完全不留餘地又挑不出禮貌毛病，掛得這麼乾脆我只能找別人了。」", note: "給出正規管道建議＋立場封頂＋禮貌結束通話，徹底防堵情緒勒索。" },
        { id: "F55B2", role: "funny", text: "「我幫你查了幾間合法銀行的利率，祝你早日找到比我更有錢的財神爺！」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: 1, safety: 1, ledger: 0, os: "「哼，真現實！」", note: "幽默帶點調侃，對方容易覺得你在嘲笑他缺錢。" },
        { id: "F55B3", role: "funny", text: "「不然我們先等前兩筆借款順利返鄉團圓，再來討論有沒有第三季續集！」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: 1, safety: 1, ledger: 0, os: "「講得這麼難聽幹嘛，我又不是不還！」", note: "有趣但容易引發對方狡辯前兩筆的事，拖長通話。" },
        { id: "F55B4", role: "subtle", text: "「真的很對不起幫不上忙，改天我買盒伴手禮去看看你喔！」", lights: { zhen: 0, shan: 1, shi: 0, yi: 0 }, energy: -6, safety: 2, ledger: 2, os: "「拿伴手禮來不如借我兩萬啦！」", note: "拒絕無底洞借錢完全不需要道歉或送禮賠罪。" },
        { id: "F55B5", role: "subtle", text: "「你平常花錢不懂節制才會一直週轉不靈，應該先學著記帳而不是到處跟親戚伸手。」", lights: { zhen: 2, shan: 0, shi: 0, yi: 0 }, energy: -5, safety: -9, ledger: 0, os: "「又不是我長輩，輪得到你來教訓我花錢嗎？」", note: "拒絕完順便當理財老師說教，只會白白結仇。" },
        { id: "F55B6", role: "subtle", text: "「那你先等我問問看我爸媽意見，如果他們說可以我再轉給你…」", lights: { zhen: 0, shan: 1, shi: 0, yi: 0 }, energy: -7, safety: 1, ledger: 1, os: "「太好了！我立刻先打給你爸媽求情！」", note: "把拒絕的責任推給爸媽，反而害爸媽承受親戚的情緒勒索。" }
      ]
    },
    {
      id: 56,
      pool: "boundary",
      label: "家庭相處・手足惡意推卸責任",
      category: "堅定界線｜勝益語",
      title: "《手足故意把照顧長輩的責任全丟給你》",
      sender: "推卸責任的手足（家庭群組）",
      text: "爸爸下週要動門診小手術需要有人陪同照顧三天，手足卻在群組直接丟下一句：「我下週工作超忙還要陪老婆回娘家，你平常又沒什麼大事，這三天就全權交給你囉，辛苦啦！」完全沒跟你商量。",
      cardsA: [
        { id: "F56A1", role: "best", text: "「我下週同樣有排定的工作，照顧爸爸是我們共同的責任，不能沒商量就直接全部指派給我。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 8, ledger: 0, os: "「糟糕，以前只要先喊忙他就會默默全接，這次居然直接把『共同責任』點出來…」", note: "溫和而堅定地打破『先喊忙就不用負責』的家族不公平潛規則。" },
        { id: "F56A2", role: "funny", text: "「哇，我竟然在不知不覺中榮升為『全家族最閒代表』！請問這個職位有配薪水嗎？」", lights: { zhen: 1, shan: 0, shi: 0, yi: 0 }, energy: 1, safety: -1, ledger: 0, os: "「大家一家人計較什麼薪水，講話這麼酸幹嘛！」", note: "反諷幽默雖解氣，卻容易讓手足轉移焦點指責你斤斤計較。" },
        { id: "F56A3", role: "funny", text: "「我的行事曆剛剛聽到你說我沒大事，氣到差點自己跳起來抗議！」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: 1, safety: 2, ledger: 0, os: "「哈哈你調一下班比較容易嘛，拜託啦！」", note: "幽默語氣太軟，手足只會順勢繼續把三天全推給你。" },
        { id: "F56A4", role: "subtle", text: "「好吧沒關係，你工作比較重要，我再去跟公司硬請三天特休來顧爸爸就好…」", lights: { zhen: 0, shan: 1, shi: 1, yi: 0 }, energy: -10, safety: 4, ledger: 2, os: "「太棒了！果然只要搶先說忙就能安全下莊！」", note: "一次次吞忍全扛，只會讓手足越來越理所當然，日後成為長期照顧的心結炸彈。" },
        { id: "F56A5", role: "subtle", text: "「爸爸是你一個人的爸爸嗎？每次要出力你就找藉口裝忙，你良心不會痛嗎？」", lights: { zhen: 2, shan: 0, shi: 0, yi: 0 }, energy: -8, safety: -10, ledger: 0, os: "「我真的工作忙又不是故意推託，有必要在群組罵我沒良心嗎？」", note: "直接指責對方沒良心，只會在家庭群組引爆大戰、讓生病的爸爸更擔心。" },
        { id: "F56A6", role: "subtle", text: "群組裡回一個「喔」，私下氣到整晚睡不著，隔天偷偷去跟媽媽抱怨手足超自私。", lights: { zhen: 0, shan: 0, shi: 1, yi: 0 }, energy: -8, safety: -5, ledger: 2, os: "「他回喔就是答應了，讚！」", note: "表面默認卻私下抱怨，不但事還是你做，還讓媽媽夾在中間難過。" }
      ],
      cardsB: [
        { id: "F56B1", role: "best", text: "「我可以負責手術當天與隔天共兩天，第三天請你排假接手；如果你真的無法請假，我們也可以一起平分費用請專業照服員協助，你選哪一種？」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 5, safety: 9, ledger: 0, os: "「出力或平分出錢二選一，完全公平合理，我沒辦法再裝死了。」", note: "勝益語的經典示範：『輪班出力』或『平分請照服員』二選一，不委屈自己也把爸爸照顧好。" },
        { id: "F56B2", role: "funny", text: "「不然我們用線上抽籤決定誰顧哪幾天，一切交給命運安排最公平！」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: 1, safety: 2, ledger: 0, os: "「我下週真的沒空抽什麼籤啦！」", note: "有趣但無法處理對方真的喊忙時的替代方案。" },
        { id: "F56B3", role: "funny", text: "「要我全包三天也可以，但之後三個月的家庭聚餐全部由你買單喔！」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「哈哈聚餐小事啦，那就交給你囉！」", note: "開玩笑交換條件，結果還是由你一個人硬扛所有照顧壓力。" },
        { id: "F56B4", role: "subtle", text: "「那這次三天我先扛，但下次不管什麼事都一定要換你顧喔，不准再推託！」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: -7, safety: 3, ledger: 2, os: "「好啦下次一定！（心想：下次的事下次再說）」", note: "把希望寄託在沒有保障的『下一次』，只會累積更厚的親情帳本。" },
        { id: "F56B5", role: "subtle", text: "「如果你一天都不願意出面，以後爸爸的財產跟家裡的事你也全部別插手！」", lights: { zhen: 1, shan: 0, shi: 0, yi: 0 }, energy: -8, safety: -10, ledger: 1, os: "「講到財產來了？你心眼也太小了吧！」", note: "把照顧分工扯到財產威脅，會瞬間把整個家庭推向撕裂。" },
        { id: "F56B6", role: "subtle", text: "「不然你至少下班後過來換我兩小時讓我去吃個飯好不好？拜託一下啦…」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: -6, safety: 2, ledger: 2, os: "「好啦我盡量看情況！」", note: "卑微懇求施捨兩小時，完全模糊了這本來就是共同責任的事實。" }
      ]
    },
    {
      id: 57,
      pool: "boundary",
      label: "長輩互動・強硬干涉教養",
      category: "堅定界線｜勝益語",
      title: "《長輩當著孩子的面故意唱反調破規矩》",
      sender: "愛破規矩的長輩（飯桌旁）",
      text: "你剛跟小孩約定好「吃完晚餐才能吃糖果」，長輩卻當著孩子的面直接塞給他兩顆糖，還笑著對小孩說：「不要理你爸媽啦，他們好兇好小氣，阿公／阿嬤偷偷給你吃！」",
      cardsA: [
        { id: "F57A1", role: "best", text: "語氣溫和但堅定地對長輩說：「我知道你很疼小孩，不過剛剛我們已經約定好吃完飯再吃糖，當著孩子的面說爸媽小氣會讓他混淆規矩。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 8, ledger: 0, os: "「糟糕，我本來只是想哄孫子開心，沒想到真的破壞他們建立的規矩了…」", note: "先肯定長輩的疼愛，再清楚指出『當面唱反調』對孩子教育的實際影響。" },
        { id: "F57A2", role: "funny", text: "「哇，這兩顆糖一出手，我經營一整年的爸媽威信瞬間跌停板了耶！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 1, safety: 3, ledger: 0, os: "「哈哈威信哪有這麼脆弱，吃兩顆不會怎樣啦！」", note: "幽默不傷和氣，但長輩笑完還是把糖塞進孩子手裡。" },
        { id: "F57A3", role: "funny", text: "「既然您當了白臉大英雄，那等一下小孩吃不下正餐跟刷牙的關卡就交給英雄處理囉！」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: 1, safety: 1, ledger: 0, os: "「哎唷哪有那麼嚴重啦！」", note: "幽默帶點小抱怨，沒能當場把糖果與規矩穩住。" },
        { id: "F57A4", role: "subtle", text: "怕長輩不高興，笑著打圓場：「好啦那今天就破例聽長輩的，趕快吃一吃喔！」", lights: { zhen: 0, shan: 1, shi: 1, yi: 0 }, energy: -7, safety: 4, ledger: 2, os: "「耶！以後只要找長輩當靠山，爸媽的話都可以不用聽！」", note: "為了討好長輩而推翻自己的原則，孩子很快就會學會利用大人的分裂。" },
        { id: "F57A5", role: "subtle", text: "直接一把把糖果從小孩手裡搶過來大喊：「我說過幾次飯前不准給糖！你到底懂不懂尊重我們教小孩！」", lights: { zhen: 2, shan: 0, shi: 0, yi: 0 }, energy: -8, safety: -10, ledger: 0, os: "「給顆糖而已這麼兇，這孩子嚇哭了你看！」", note: "當場搶糖飆罵會嚇壞孩子，也讓長輩覺得顏面掃地而徹底翻臉。" },
        { id: "F57A6", role: "subtle", text: "忍住不講話，但整頓飯臉色鐵青，等長輩一進廚房就對孩子大發脾氣。", lights: { zhen: 0, shan: 0, shi: 0, yi: 1 }, energy: -9, safety: -9, ledger: 2, os: "「孩子一頭霧水，不知道自己到底做錯了什麼…」", note: "不敢對長輩立界線卻拿無辜孩子出氣，是最耗損家庭安全感的做法。" }
      ],
      cardsB: [
        { id: "F57B1", role: "best", text: "蹲下來溫柔對孩子說：「阿公／阿嬤很愛你才給你糖，我們先把這兩顆糖放在餐桌旁當『飯後寶藏』，吃完這碗飯就可以立刻開吃！」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 5, safety: 10, ledger: 0, os: "「既給足長輩面子又讓孩子乖乖遵守規矩，這招真的太高明了！」", note: "不搶糖也不退讓，把糖果轉成『飯後寶藏』，同時照顧長輩心意與教養原則。" },
        { id: "F57B2", role: "funny", text: "「我幫這兩顆糖申請了『飯後 VIP 保留席』，誰先吃完青菜就能領走！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 1, safety: 3, ledger: 0, os: "「好耶！我要先吃青菜！」", note: "對孩子超有趣，只是還需要補一句跟長輩確認日後別當面唱反調。" },
        { id: "F57B3", role: "funny", text: "「這兩顆糖先由爸媽銀行代為保管，等吃完飯連本帶利一起還給你！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 1, safety: 3, ledger: 0, os: "「哈哈不要偷吃掉喔！」", note: "幽默可愛，若沒先跟長輩溝通界線，下次還是會發生一樣的事。" },
        { id: "F57B4", role: "subtle", text: "「那吃完這兩顆就不准再吃囉，等一下一定要把飯吃光知道嗎？」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: -5, safety: 2, ledger: 1, os: "「太好了還是先吃到糖了！」", note: "原則已經被打破，飯前吃甜食後小孩通常更吃不下正餐。" },
        { id: "F57B5", role: "subtle", text: "「你以後如果還要一直破壞我的教養原則，那週末我們就減少帶小孩回來吃飯。」", lights: { zhen: 1, shan: 0, shi: 0, yi: 1 }, energy: -7, safety: -10, ledger: 0, os: "「拿不讓我看孫子來威脅我喔？太過分了！」", note: "直接祭出核彈級威脅，會讓長輩極度受傷、家庭關係降至冰點。" },
        { id: "F57B6", role: "subtle", text: "「好啦快謝謝長輩，以後私下偷偷給沒關係，別在我面前給就好。」", lights: { zhen: 0, shan: 1, shi: 0, yi: 0 }, energy: -6, safety: 1, ledger: 2, os: "「那我等一下帶去客廳再偷塞三顆！」", note: "允許私下偷給反而教孩子瞞著父母，規矩依然徹底破功。" }
      ]
    },
    {
      id: 58,
      pool: "boundary",
      label: "家庭隱私・偷看手機與個資",
      category: "堅定界線｜勝益語",
      title: "《家人偷翻你的抽屜與訊息還說「是為你好」》",
      sender: "侵犯隱私的家人（房間門口）",
      text: "你回家發現房間書桌抽屜明顯被翻過，帳單跟筆記本都被移位了。你問家人是不是進來翻東西，他反而理直氣壯說：「一家人有什麼不能看的？我是在關心你最近有沒有亂花錢或交壞朋友，這都是為你好！」",
      cardsA: [
        { id: "F58A1", role: "best", text: "平靜但堅定地說：「我知道你出發點是關心我，但未經同意翻看我的私人物品跟抽屜，讓我覺得很不被尊重，這已經越界了。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 8, ledger: 0, os: "「他語氣這麼認真又沒跟我大吵，我突然覺得隨便翻人抽屜好像真的不對…」", note: "拆解『為你好』的包裝：肯定關心，但明確拒絕侵犯隱私的行為。" },
        { id: "F58A2", role: "funny", text: "「我的抽屜裡只有發票跟沒寫完的待辦清單，劇情比八點檔無聊一百倍啦！」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: 1, safety: 2, ledger: 0, os: "「哈哈沒有秘密就代表我看看也沒關係嘛！」", note: "幽默圓場反而讓對方更覺得『沒秘密就能隨便翻』。" },
        { id: "F58A3", role: "funny", text: "「既然你這麼關心我的財務，那下次翻到待繳帳單的時候可以順便幫我付一下嗎？」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: 1, safety: 2, ledger: 0, os: "「少來這套，我只是幫你把關！」", note: "搞笑回擊很機智，但沒立住『不准再翻』的嚴肅底線。" },
        { id: "F58A4", role: "subtle", text: "「好啦對不起我不是藏秘密，那你現在想看什麼我都拿給你看，別生氣好不好？」", lights: { zhen: 0, shan: 1, shi: 0, yi: 0 }, energy: -9, safety: 3, ledger: 2, os: "「這才對嘛，以後我每週幫你檢查一次！」", note: "為了證明自己沒做壞事而主動交出全部隱私，只會讓控制越來越窒息。" },
        { id: "F58A5", role: "subtle", text: "「你簡直有控制狂！整天像變態一樣偷窺別人隱私，住這個家真的像坐牢！」", lights: { zhen: 1, shan: 0, shi: 0, yi: 0 }, energy: -8, safety: -10, ledger: 0, os: "「把我講得像變態？好啊你現在就搬出去！」", note: "用極具羞辱性的字眼反擊，只會引爆劇烈家庭革命。" },
        { id: "F58A6", role: "subtle", text: "什麼都不敢說，默默把所有重要東西跟帳單全部藏去公司或包包裡，每天提心吊膽。", lights: { zhen: 0, shan: 1, shi: 1, yi: 0 }, energy: -8, safety: -2, ledger: 2, os: "「奇怪他抽屜怎麼都空了，是不是藏了什麼見不得人的東西？」", note: "不表態只偷偷藏東西，對方反而更起疑、翻得更徹底。" }
      ],
      cardsB: [
        { id: "F58B1", role: "best", text: "「你如果擔心我的近況，隨時可以直接開口問我，我願意跟你分享；但請答應我，以後不要再未經同意進來翻動我的私人物品。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 5, safety: 9, ledger: 0, os: "「原來直接問他就願意聊，那我以後真的不要再偷偷翻了。」", note: "給出健康的關心管道（直接問）＋要求明確承諾（不再翻動），既護隱私又維繫信任。" },
        { id: "F58B2", role: "funny", text: "「我明天在抽屜裡放一張『抓到了！請投幣十元』的小紙條當作防盜機制！」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: 1, safety: 2, ledger: 0, os: "「哈哈你很調皮欸！」", note: "可愛輕鬆，但缺少正面的原則約定。" },
        { id: "F58B3", role: "funny", text: "「以後想知道我的近況，歡迎付費訂閱我的晚餐口頭報告頻道，免費免翻抽屜喔！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 1, safety: 3, ledger: 0, os: "「哈哈好啦那你晚餐多講一點！」", note: "溫暖幽默，但『未經同意不可翻東西』這句話還是要說清楚。" },
        { id: "F58B4", role: "subtle", text: "「那帳單你可以看啦，但日記本真的不要翻拜託你！」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: -6, safety: 2, ledger: 1, os: "「喔喔原來秘密都在日記本裡喔…」", note: "半開隱私大門只會讓對方更覺得有權利干涉你的其他部分。" },
        { id: "F58B5", role: "subtle", text: "「我明天就請鎖匠來幫我房門換新鎖，以後這間房你一步都別想進來！」", lights: { zhen: 1, shan: 0, shi: 0, yi: 1 }, energy: -6, safety: -9, ledger: 1, os: "「在自己家防家人像防賊，真讓人心寒！」", note: "還沒溝通就先強硬對抗，容易讓原本的關心徹底變調。" },
        { id: "F58B6", role: "subtle", text: "「算了反正住家裡也沒什麼人權，你愛看就看吧。」", lights: { zhen: 0, shan: 0, shi: 1, yi: 0 }, energy: -7, safety: -5, ledger: 2, os: "「講得這麼酸好像我欺負你一樣！」", note: "擺爛式退讓只會留下深深的怨氣，問題完全沒解決。" }
      ]
    },
    {
      id: 59,
      pool: "boundary",
      label: "家族群組・故意散播假消息與嘲諷",
      category: "堅定界線｜勝益語",
      title: "《長輩在家族群組公開嘲笑你吃素或生活習慣》",
      sender: "愛指指點點的親戚（家族群組）",
      text: "某位親戚在三十人的家族群組轉發一篇偏激文章並刻意標記你：「看看吧！年紀輕輕吃什麼素、又不去應酬喝酒，這樣哪會有營養跟人脈？改天身體弄壞別怪長輩沒提醒喔！」",
      cardsA: [
        { id: "F59A1", role: "best", text: "「謝謝關心我的健康！我平常都有均衡搭配豆類、堅果跟蔬果，健檢報告也都正常；飲食與社交選擇因人而異，請尊重我現在的生活方式。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 9, ledger: 0, os: "「他回答得這麼客氣又有理有據，連健檢都正常，我再講下去就顯得我多管閒事了…」", note: "不落入筆戰、用平靜事實回應關切，同時大方請對方尊重個人選擇。" },
        { id: "F59A2", role: "funny", text: "「放心啦，我最近吃的杏鮑菇跟豆腐營養超豐富，走路都還會自動發光呢！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 1, safety: 3, ledger: 0, os: "「別開玩笑了，那都是假營養啦！」", note: "幽默可愛，但愛說教的親戚可能會繼續轉發五篇農場文章過來。" },
        { id: "F59A3", role: "funny", text: "「如果應酬喝酒就能換到人脈，那我的肝臟可能會先遞出離職申請書喔！」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: 1, safety: 2, ledger: 0, os: "「年輕人哪有這麼脆弱，少找藉口！」", note: "好笑解氣，但容易把話題拉進無止境的拌嘴。" },
        { id: "F59A4", role: "subtle", text: "「不好意思讓長輩擔心了，那以後家族聚餐我配合大家隨便吃一點就好，不給大家添麻煩…」", lights: { zhen: 0, shan: 1, shi: 0, yi: 0 }, energy: -9, safety: 4, ledger: 2, os: "「對嘛！這樣才像正常人，早該聽我的話了！」", note: "為了討好親戚的評價而放棄自己重視的飲食與生活原則，是最委屈的退讓。" },
        { id: "F59A5", role: "subtle", text: "「這篇一看就是沒根據的網路假文章！你每天抽菸喝酒三高超標，自己顧好再來管我吧！」", lights: { zhen: 1, shan: 0, shi: 0, yi: 0 }, energy: -8, safety: -10, ledger: 0, os: "「在家族群組這樣羞辱長輩，你爸媽怎麼教的！」", note: "當眾揭長輩傷疤會瞬間引爆整個家族群組大混戰。" },
        { id: "F59A6", role: "subtle", text: "直接秒退家族群組，讓爸媽在群組裡面面相覷超尷尬。", lights: { zhen: 0, shan: 0, shi: 0, yi: 1 }, energy: -6, safety: -8, ledger: 1, os: "「講兩句就玻璃心退群，年輕人抗壓性真差！」", note: "突然退群容易讓事情過度放大，反而給對方更多話題做文章。" }
      ],
      cardsB: [
        { id: "F59B1", role: "best", text: "「這類飲食文章以後不用特地轉給我沒關係，大家各自吃得健康開心最重要！祝各位長輩週末愉快～」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 5, safety: 9, ledger: 0, os: "「話講得大方得體又把轉發管道關了，真挑不出毛病。」", note: "禮貌關上未來的說教大門＋大方祝安收尾，讓全家族都覺得你有風度又有立場。" },
        { id: "F59B2", role: "funny", text: "「我先去吃一盤香噴噴的三杯杏鮑菇慶祝今天健檢全綠，大家午安！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 1, safety: 3, ledger: 0, os: "「哈哈吃得開心就好！」", note: "幽默輕鬆，但沒明講『以後不用再轉這類文章』。" },
        { id: "F59B3", role: "funny", text: "「下次聚餐我帶大家去吃超強蔬食餐廳，保證吃完立刻改觀！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 1, safety: 3, ledger: 0, os: "「哼，我才不信素食能多好吃！」", note: "熱情邀約很可愛，但如果對方本來就帶著惡意，容易繼續挑剔。" },
        { id: "F59B4", role: "subtle", text: "「謝謝叔叔提醒，我晚點會認真把文章看完再檢討一下的。」", lights: { zhen: 0, shan: 1, shi: 1, yi: 0 }, energy: -6, safety: 3, ledger: 2, os: "「太好了他有聽進去，明天再轉三篇給他看！」", note: "敷衍順從只會讓對方誤以為你很歡迎他繼續轉發說教。" },
        { id: "F59B5", role: "subtle", text: "立刻貼出五篇營養學論文連結在群組長篇大論反駁他，要求他收回剛剛的話。", lights: { zhen: 2, shan: 0, shi: 0, yi: 0 }, energy: -7, safety: -8, ledger: 0, os: "「貼這麼多字誰要看啊，愛辯！」", note: "在家族群組打學術筆戰極度耗電，對方也不會因此認錯。" },
        { id: "F59B6", role: "subtle", text: "已讀完全不回，心裡卻氣得要命，決定以後過年都找藉口不出席家族聚餐。", lights: { zhen: 0, shan: 1, shi: 1, yi: 0 }, energy: -6, safety: -2, ledger: 2, os: "「默不吭聲就是被我說中了嘛！」", note: "逃避不表態雖暫時省字，但容易讓對方繼續肆無忌憚標記你。" }
      ]
    },
    {
      id: 60,
      pool: "boundary",
      label: "家庭界線・伴侶家人無理要求",
      category: "堅定界線｜勝益語",
      title: "《伴侶家人把所有家務當成你理所當然的義務》",
      sender: "態度強硬的姻親長輩（廚房內）",
      text: "過年回伴侶家吃團圓飯，其他人全在客廳吹暖氣看電視聊天，只有你從早忙到晚煮完十人份年菜。吃完飯你剛坐下喘口氣，對方長輩就指著堆成山的碗盤說：「廚房還沒收喔！你嫁進來／當女婿的，這點事還要長輩提醒嗎？」",
      cardsA: [
        { id: "F60A1", role: "best", text: "微笑穩住語氣說：「我今天已經負責準備一整桌年菜，現在真的需要休息一下；家務應該大家一起分擔，而不是由一個人全包。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 8, ledger: 0, os: "「咦，他沒有忍氣吞聲也沒有發脾氣，講出來的事實讓我沒辦法反駁…」", note: "在傳統角色綁架面前不卑不亢，直接把『已完成一整桌菜』與『共同分擔』擺上檯面。" },
        { id: "F60A2", role: "funny", text: "「我今天的『總舖師體驗券』剛剛到期了，接下來要換客廳那排 VIP 接手『洗碗體驗券』囉！」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: 1, safety: 2, ledger: 0, os: "「別開玩笑了，他們上班都很累，你順手洗一洗很快啦！」", note: "幽默提醒雖輕鬆，但面對強勢長輩時常會被當成玩笑直接駁回。" },
        { id: "F60A3", role: "funny", text: "「水槽裡的碗盤剛剛跟我說，它們很期待跟大家輪流見面，不想只看我一張臉！」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: 1, safety: 2, ledger: 0, os: "「哈哈你真會講，快去洗吧！」", note: "可愛幽默，但沒辦法真正讓自己坐下來休息。" },
        { id: "F60A4", role: "subtle", text: "趕緊站起來賠笑：「不好意思我忘了！我現在立刻去把廚房全部洗完擦乾淨，你們慢慢看電視！」", lights: { zhen: 0, shan: 1, shi: 0, yi: 0 }, energy: -10, safety: 4, ledger: 2, os: "「這才懂事嘛！以後過年廚房都交給你囉！」", note: "委屈討好接下全部勞動，不只今年累垮，未來十年過年都會變成你的惡夢。" },
        { id: "F60A5", role: "subtle", text: "當場翻臉大吼：「我是來過年的不是來當你們家免費幫傭的！你們客廳那一排人手都斷了嗎？」", lights: { zhen: 1, shan: 0, shi: 0, yi: 0 }, energy: -9, safety: -10, ledger: 0, os: "「大過年的你罵誰手斷了？太沒規矩了吧！」", note: "失控飆罵雖宣洩了長期委屈，卻會讓整場團圓飯徹底炸開。" },
        { id: "F60A6", role: "subtle", text: "不講話走進廚房故意把碗盤洗得鏗鏘作響摔給大家聽，氣到眼眶發紅。", lights: { zhen: 0, shan: 0, shi: 0, yi: 1 }, energy: -9, safety: -7, ledger: 2, os: "「洗個碗甩臉色給誰看啊，真難相處！」", note: "邊做邊摔碗是最吃虧的被動攻擊：苦你受了、壞人名聲也你背了。" }
      ],
      cardsB: [
        { id: "F60B1", role: "best", text: "轉頭自然地叫伴侶跟在場家人：「我先坐著喝杯茶，洗碗跟收廚房就交給你們大家一起分工囉，謝謝！」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 5, safety: 9, ledger: 0, os: "「伴侶也站起來帶頭去洗了，這樣分工其實最合理，以後過年也該這麼做。」", note: "優雅把責任交棒給伴侶與全體家人，自己安心坐下喝茶，不爭不吵卻守住尊嚴。" },
        { id: "F60B2", role: "funny", text: "「我宣布現在啟動『誰沒煮菜誰洗碗』的公平輪值表，先搶先贏可以挑最輕的湯匙！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 1, safety: 3, ledger: 0, os: "「哈哈好啦我們去洗！」", note: "輕鬆活潑，若在長輩較嚴肅的家裡需搭配更穩重的語氣。" },
        { id: "F60B3", role: "funny", text: "「不然我們今年集資買一台洗碗機，明年過年全家一起坐著看它表演！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 1, safety: 3, ledger: 0, os: "「哈哈洗碗機很貴欸，但好像不錯！」", note: "好笑又具建設性，但沒解決『今晚眼前這堆碗誰洗』。" },
        { id: "F60B4", role: "subtle", text: "「那我先把大鍋子洗掉，剩下小碗等大家看完這段節目再幫我收好不好？」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: -7, safety: 3, ledger: 2, os: "「好喔（結果看完節目還是沒人動，最後又你洗完）。」", note: "自己先攬最重的工作，剩下的往往還是沒人接手。" },
        { id: "F60B5", role: "subtle", text: "「如果以後過年都要我一個人做牛做馬，那明年開始我就不回來吃年夜飯了！」", lights: { zhen: 1, shan: 0, shi: 0, yi: 1 }, energy: -7, safety: -10, ledger: 0, os: "「威脅我喔？不來就不來！」", note: "先直接分工合作即可化解，過早下最後通牒只會加深對立。" },
        { id: "F60B6", role: "subtle", text: "「對不起我剛剛真的太累了才坐一下，再給我五分鐘我立刻進去收！」", lights: { zhen: 0, shan: 1, shi: 0, yi: 0 }, energy: -9, safety: 3, ledger: 2, os: "「嗯，五分鐘後記得收乾淨喔。」", note: "為自己合理的休息道歉，徹底坐實了不平等的家務階級。" }
      ]
    }
  ];

  window.AIYU_DATA.family.push(...scenarios);
})();

/* =========================================
   情境題庫 Part 1：情緒傾訴與慰喻語（第 1–10 題）
   每步後台 6 張備選牌：
   - best   (1張)：必出，高共鳴節能愛語（四燈全綠）
   - funny  (2張)：每次隨機抽 1 張，好笑但沒什麼用
   - subtle (3張)：每次隨機抽 2 張，乍聽之下很合理但暗含微雷或帳本
   ========================================= */
window.AIYU_DATA = window.AIYU_DATA || { campus: [], work: [], family: [] };

window.AIYU_DATA.campus.push(
  {
    id: 1,
    pool: "empathy",
    category: "慰喻接住",
    label: "私訊突襲",
    title: "《今天心情不好買了麵包》",
    sender: "好朋友（LINE 私訊）",
    text: "「我今天心情不好，剛剛去買了一個波羅麵包。」",
    cardsA: [
      {
        id: "1A1", role: "best",
        text: "「聽起來今天真的有點悶，是發生什麼事了嗎？」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「太好了，你有注意到重點是我心情不好，不是麵包。」",
        note: "把鏡頭從誘餌『麵包』轉回眼前的人，用慰喻語先接住情緒。"
      },
      {
        id: "1A2", role: "funny",
        text: "「所以這個波羅裡面有夾奶油嗎？沒有奶油的我怕它扛不住你的壞心情喔。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 2, ledger: 0,
        os: "「哈哈有點好笑啦，但你還是沒問我為什麼心情不好耶！」",
        note: "嘴角會失守的幽默歪樓，氣氛輕鬆了兩秒，但核心情緒還是沒被接住。"
      },
      {
        id: "1A3", role: "funny",
        text: "「等一下，這題我看過網路實測！正確答案是不是要問你買哪一家的？」",
        lights: { zhen: 2, shan: 2, shi: 0, yi: 0 },
        energy: 0, safety: 1, ledger: 0,
        os: "「誰在跟你玩網路實測啦，我今天是真的心情不好！」",
        note: "把真情流露當成社群梗圖在破關，好笑但完全錯過陪伴的時機。"
      },
      {
        id: "1A4", role: "subtle",
        text: "「那這個波羅麵包吃完，心情有稍微好一點了嗎？」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 1 },
        energy: -2, safety: 4, ledger: 0,
        os: "「有稍微被關心到啦，只是好像有點不好意思接著說為什麼難過。」",
        note: "乍聽很體貼又不逼問隱私，但焦點仍停在結果，若對方還沒好轉會不知怎麼開口。"
      },
      {
        id: "1A5", role: "subtle",
        text: "「怎麼了？是報告組員又出包，還是打工那邊被唸了？跟我說說看！」",
        lights: { zhen: 2, shan: 2, shi: 0, yi: 1 },
        energy: -6, safety: -5, ledger: 0,
        os: "「我知道你很關心我，但我現在電量見底，沒力氣從頭交代案情…」",
        note: "熱心猜測加連環提問，看似積極傾聽，實則讓低電量的人感到交代壓力。"
      },
      {
        id: "1A6", role: "subtle",
        text: "「懂你，我前幾天心情很煩也跑去買炸雞，結果吃完反而覺得更空虛。」",
        lights: { zhen: 2, shan: 1, shi: 0, yi: 0 },
        energy: -5, safety: -6, ledger: 0,
        os: "「喔…那我手上的波羅現在吃起來突然有點心酸。」",
        note: "想用自身經驗共鳴，卻不知不覺把聚光燈拉回自己，還順手澆熄了對方的小確幸。"
      }
    ],
    cardsB: [
      {
        id: "1B1", role: "best",
        text: "「先慢慢吃麵包，想吐苦水或想安靜待著我都陪你。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「完全沒壓力，想講再講的感覺好安心。」",
        note: "忍住不急著處理，把節奏與選擇權溫柔交還給對方。"
      },
      {
        id: "1B2", role: "funny",
        text: "「記得趁熱吃，涼掉的波羅皮掉滿桌只會讓你心情更不好喔。」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 2, ledger: 0,
        os: "「確實很中肯啦，但這算哪門子的安慰哈哈！」",
        note: "超真實的生活觀察，讓人會心一笑，但對當下的低落沒什麼實質幫助。"
      },
      {
        id: "1B3", role: "funny",
        text: "「好，我現在遠端幫你唸一段波羅麵包加持咒，祝它熱量歸零、快樂加倍。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈哈什麼東西啦，雖然有被逗笑但心情還是有點悶。」",
        note: "可愛的冷幽默稍微緩和氣氛，但缺乏真正承接對方需求的後續。"
      },
      {
        id: "1B4", role: "subtle",
        text: "「偶爾吃點甜的犒賞自己很正常啦，早點洗洗睡明天就會好很多喔。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 1 },
        energy: -2, safety: 2, ledger: 0,
        os: "「道理我都懂，但聽起來好像在暗示我趕快結束這個話題…」",
        note: "語氣溫暖卻帶著『趕快好起來』的收尾感，無意間縮短了對方的傾訴空間。"
      },
      {
        id: "1B5", role: "subtle",
        text: "「不過晚上吃甜的等下血糖掉下來容易更累，要不要順便泡杯熱茶配著吃？」",
        lights: { zhen: 2, shan: 2, shi: 0, yi: 0 },
        energy: -5, safety: -7, ledger: 0,
        os: "「謝謝你的健康小知識，但我現在只想安靜吃口麵包。」",
        note: "包裝成貼心叮嚀的養生指導，時機不對反而打斷了對方的自我安撫。"
      },
      {
        id: "1B6", role: "subtle",
        text: "「你在宿舍嗎？我剛好順路，要不要幫你多買一杯熱可可送過去？別跟我客氣！」",
        lights: { zhen: 1, shan: 2, shi: 0, yi: 1 },
        energy: -12, safety: 2, ledger: 2,
        os: "「其實沒那麼嚴重，你專程跑一趟我反而覺得欠你一筆人情…」",
        note: "聽起來超暖超講義氣，卻容易給對方心理負擔，也悄悄開起人情帳本。"
      }
    ]
  },
  {
    id: 2,
    pool: "empathy",
    category: "慰喻接住",
    label: "宿舍深夜",
    title: "《室友期中大考爆》",
    sender: "剛考完期中的室友",
    text: "室友回到宿舍把書包往椅背一掛，嘆了口氣說：「讀了兩個禮拜還是寫不出來，這科大概真的要掰了。」",
    cardsA: [
      {
        id: "2A1", role: "best",
        text: "「你這兩週真的拼很久，寫不出來一定又累又悶。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「對啊，我真的讀到半夜，謝謝你有看見我的努力。」",
        note: "精準說出聽見的挫折與努力，讓對方的失落有地方安放。"
      },
      {
        id: "2A2", role: "funny",
        text: "「沒事，至少你的筆芯在考場上沒有突然斷水，已經贏過三成考生了。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 2, ledger: 0,
        os: "「哈哈這什麼超低標安慰，但我還是考爆了啊！」",
        note: "幽默荒謬的自我解嘲感，能換來一聲乾笑，但沒接住核心挫折。"
      },
      {
        id: "2A3", role: "funny",
        text: "「教授出題的手速跟心狠程度，應該可以申請列入校園都市傳說了吧。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「確實很都市傳說，但講完我還是覺得好想哭。」",
        note: "一起吐槽教授聽起來很解氣，但笑完後失落感依然留在原地。"
      },
      {
        id: "2A4", role: "subtle",
        text: "「聽說這科老師本來就出很難，說不定大家都考很爛會大調分，別太早灰心！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 1 },
        energy: -2, safety: 3, ledger: 0,
        os: "「希望真的會調分吧…只是我現在還是覺得很挫敗。」",
        note: "聽起來很正向體貼，但太快跳去安慰『會調分』，稍微稀釋了他當下的難過。"
      },
      {
        id: "2A5", role: "subtle",
        text: "「我覺得你這週好像都讀太晚了，考前精神不夠集中真的很容易臨時當機。」",
        lights: { zhen: 2, shan: 2, shi: 0, yi: 0 },
        energy: -6, safety: -8, ledger: 0,
        os: "「我知道要早睡啊，現在回頭檢討只會讓我更懊惱…」",
        note: "語氣客氣也確實合理，但在剛考完的當下進行原因分析，違反了『適時』。"
      },
      {
        id: "2A6", role: "subtle",
        text: "「我上學期修這堂也是，考完覺得穩死，後來才發現我都在背錯重點章節。」",
        lights: { zhen: 2, shan: 1, shi: 0, yi: 0 },
        energy: -5, safety: -6, ledger: 0,
        os: "「嗯…所以你是要說我也背錯重點，還是要聊你的修課史？」",
        note: "想用過來人經驗拉近距離，卻默默把鏡頭轉回自己身上。"
      }
    ],
    cardsB: [
      {
        id: "2B1", role: "best",
        text: "遞一包零食過去停兩秒：「今晚先不聊考試，你想抱怨還是先去買杯飲料？」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「太懂我了！先走去買珍奶，我路上慢慢吐苦水。」",
        note: "微布施加上留白不急著解題，把當下最舒服的選項交給對方。"
      },
      {
        id: "2B2", role: "funny",
        text: "「來，我幫你把期中考卷的記憶按 Shift+Delete 永久刪除，三秒後生效。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 2, ledger: 0,
        os: "「如果真的能刪除就好了啦哈哈！」",
        note: "理工味十足的可愛幹話，能緩和兩秒鐘氣氛，但實質陪伴感有限。"
      },
      {
        id: "2B3", role: "funny",
        text: "「要不要現在立刻去查重修教室的冷氣夠不夠涼，提早做個田野調查？」",
        lights: { zhen: 1, shan: 1, shi: 0, yi: 0 },
        energy: 0, safety: -1, ledger: 0,
        os: "「喂！不要幫我預約重修啦，我還沒收到成績單耶！」",
        note: "黑色幽默雖然有梗，但對剛考砸的人來說有點踩在痛點邊緣。"
      },
      {
        id: "2B4", role: "subtle",
        text: "「這科期末比例好像比較重，要不要現在一起看一下配分，算算看還有沒有救？」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 1 },
        energy: -4, safety: 2, ledger: 0,
        os: "「謝謝你啦，但我現在腦袋超糊，真的先不想看到成績配分表…」",
        note: "務實又熱心，但過早切換到解題計算模式，沒先留時間讓情緒落地。"
      },
      {
        id: "2B5", role: "subtle",
        text: "「放心啦，大學生誰沒被當過一兩科，大不了下學期重修，根本沒什麼！」",
        lights: { zhen: 1, shan: 2, shi: 0, yi: 0 },
        energy: -3, safety: -7, ledger: 0,
        os: "「可是我真的很不想重修啊，講得好像無所謂一樣…」",
        note: "看似豁達減壓，實則不小心把對方很在乎的事輕輕帶過。"
      },
      {
        id: "2B6", role: "subtle",
        text: "「別擔心，之後期末我每天晚上都抽空幫你複習跟整理重點，一定拉回來！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: -13, safety: 2, ledger: 2,
        os: "「哇你這樣說我壓力好大，萬一我還是考不好豈不是對不起你…」",
        note: "一時心軟過度承諾，既超支自己未來的時間，也默默寫下了人情帳本。"
      }
    ]
  },
  {
    id: 3,
    pool: "empathy",
    category: "慰喻接住",
    label: "打工下班",
    title: "《朋友狂罵奧客與店長》",
    sender: "剛下晚班的朋友",
    text: "「今天遇到一個超盧的客人，明明自己點錯飲料還對我大小聲，結果店長竟然叫我先道歉，真的氣死！」",
    cardsA: [
      {
        id: "3A1", role: "best",
        text: "「明明不是你的錯還被要求先低頭，換作是我也會超委屈。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「對嘛！我真的不是愛計較，是那個感覺太差了！」",
        note: "直接點出核心情緒『委屈』，不用加油添醋也能帶來高共鳴。"
      },
      {
        id: "3A2", role: "funny",
        text: "「那個客人是不是以為點錯飲料只要音量夠大，糖度就會自動校正回歸？」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈哈講得超貼切，不過我還是好氣店長喔！」",
        note: "精準吐槽逗樂對方，但光靠嘴奧客還沒接住他對店長的委屈。"
      },
      {
        id: "3A3", role: "funny",
        text: "「我覺得服務業薪水裡應該要單獨列一項『情緒耐受度折舊費』才合理。」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 2, ledger: 0,
        os: "「真的該列！可惜這條法規還沒三讀通過哈哈。」",
        note: "很有共鳴的職場幹話，輕鬆好笑但稍微把焦點帶成制度討論。"
      },
      {
        id: "3A4", role: "subtle",
        text: "「服務業真的很多奇葩客人，店長大概也是怕被留一星負評才先息事寧人吧。」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 0 },
        energy: -2, safety: 0, ledger: 0,
        os: "「我知道店長怕負評啊，但你現在幫店長分析苦衷我聽了好悶…」",
        note: "語氣客觀理性，但在朋友最委屈時急著幫對方立場說話，容易讓人孤單。"
      },
      {
        id: "3A5", role: "subtle",
        text: "「你那家店制度好像本來就偏雷耶，要不要趁這個機會順便看看別家打工？」",
        lights: { zhen: 1, shan: 2, shi: 0, yi: 0 },
        energy: -5, safety: -6, ledger: 0,
        os: "「可是離宿舍近又好排班啊，講得好像換打工很輕鬆一樣…」",
        note: "看似為他著想給出路，反而讓對方得花力氣替自己繼續留任辯護。"
      },
      {
        id: "3A6", role: "subtle",
        text: "「辛苦你了啦，拍拍～那你現在安全回到宿舍了嗎？記得吃晚餐喔。」",
        lights: { zhen: 2, shan: 2, shi: 0, yi: 0 },
        energy: -2, safety: -6, ledger: 0,
        os: "「喔…好，看來你現在不太想聽我繼續抱怨。」",
        note: "看似體貼關懷生活起居，但在情緒高點立刻轉話題，聽起來像禮貌句點。"
      }
    ],
    cardsB: [
      {
        id: "3B1", role: "best",
        text: "安靜聽他把經過講完，問：「你現在想先大罵一場，還是轉移注意力聊別的？」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「讓我再罵五分鐘就好！罵完我們再來聊週末要吃什麼。」",
        note: "完整套用社恐友善愛語三步驟：聽見、停住、確認需求。"
      },
      {
        id: "3B2", role: "funny",
        text: "「好，我現在宣布給你頒發本日『忍住沒把飲料倒他頭上』和平諾貝爾獎。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈謝囉，獎金可以折現買宵夜嗎？」",
        note: "幽默頒獎緩和情緒，但沒確認對方接下來想聊還是想休息。"
      },
      {
        id: "3B3", role: "funny",
        text: "「下次他再來，你可以用最溫柔的微笑幫他把冰塊加到剛好卡住吸管的高度。」",
        lights: { zhen: 0, shan: 1, shi: 1, yi: 0 },
        energy: 0, safety: 2, ledger: 0,
        os: "「哈哈哈好幼稚喔！但光想那個畫面有稍微消氣一點。」",
        note: "純屬嘴砲紓壓的搞笑點子，好笑歸好笑，現實中當然不能照做。"
      },
      {
        id: "3B4", role: "subtle",
        text: "「下次遇到這種的，點單時直接複誦兩次並請他確認明細，比較有證據保護自己。」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 1 },
        energy: -4, safety: 1, ledger: 0,
        os: "「嗯，下次會注意啦，只是今天真的忙到來不及反應。」",
        note: "非常實用的防身 SOP，但在氣頭上立刻教學，聽起來略帶檢討味。"
      },
      {
        id: "3B5", role: "subtle",
        text: "「別為了奧客氣壞身體啦，下班就把店裡的事放掉，生氣只會傷自己喔。」",
        lights: { zhen: 2, shan: 2, shi: 0, yi: 0 },
        energy: -4, safety: -6, ledger: 0,
        os: "「我也想放掉啊，但現在剛下班就是還在氣頭上嘛…」",
        note: "道理完全正確，卻在情緒還沒出口前急著叫對方冷靜，反而顯得疏離。"
      },
      {
        id: "3B6", role: "subtle",
        text: "「你等我，我把明天班表調一下，這禮拜你休假我專程請你吃頓大餐壓壓驚！」",
        lights: { zhen: 1, shan: 2, shi: 0, yi: 1 },
        energy: -11, safety: 2, ledger: 2,
        os: "「不用特地調班請吃大餐啦，這樣我反而覺得欠你好多…」",
        note: "過度用請客與犧牲行程來表達義氣，悄悄把單純傾訴變成人情債。"
      }
    ]
  },
  {
    id: 4,
    pool: "empathy",
    category: "慰喻接住",
    label: "專題受挫",
    title: "《指導教授退回企劃》",
    sender: "同系專題夥伴",
    text: "「剛從老師辦公室出來，寫了兩週的企劃書幾乎被打槍重來，我是不是根本不適合念這個系…」",
    cardsA: [
      {
        id: "4A1", role: "best",
        text: "「花了兩週心血被退回，真的會一下子很有挫敗感。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「對，剛剛在辦公室差點眼眶紅，覺得這兩週都白費了。」",
        note: "先接住受挫的情緒，不急著反駁他的自我懷疑，反而能讓他慢慢冷靜。"
      },
      {
        id: "4A2", role: "funny",
        text: "「教授的紅筆是不是有內建『看到完整企劃就自動觸發重寫』的被動技能？」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 2, ledger: 0,
        os: "「哈哈確實像遊戲 Boss 技能，但我還是好累喔…」",
        note: "用遊戲梗吐槽教授滿好笑的，稍微降溫但沒真正安撫到自我懷疑。"
      },
      {
        id: "4A3", role: "funny",
        text: "「別怕，我剛剛幫你算了一下，至少你的 Word 排版功力這兩週提升了 200%。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 1, ledger: 0,
        os: "「這算哪門子安慰啦，我又不是來念排版系的哈哈！」",
        note: "硬找亮點的冷笑話，雖然無惡意，但對此刻的挫敗幫助不大。"
      },
      {
        id: "4A4", role: "subtle",
        text: "「怎麼可能不適合！你平常上課那麼認真，老師只是標準比較高啦。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 1 },
        energy: -3, safety: 3, ledger: 0,
        os: "「謝謝你鼓勵我…但我還是覺得自己好像哪裡沒做好。」",
        note: "出於好意立刻否認他的難過，有時會讓對方覺得沒辦法坦誠表達低落。"
      },
      {
        id: "4A5", role: "subtle",
        text: "「老師具體是說哪一段不行？是不是文獻回顧或研究方法還要再補資料？」",
        lights: { zhen: 2, shan: 2, shi: 0, yi: 1 },
        energy: -6, safety: -6, ledger: 0,
        os: "「我才剛走出辦公室，腦袋還一片空白，先別考問我細節…」",
        note: "很有責任感地立刻想除錯，但忽略對方還沒從剛被打槍的震撼裡回神。"
      },
      {
        id: "4A6", role: "subtle",
        text: "「我們老師本來就超愛退件，上屆學長還被退過四次才過，這真的很正常啦。」",
        lights: { zhen: 2, shan: 1, shi: 0, yi: 0 },
        energy: -4, safety: -7, ledger: 0,
        os: "「我知道有人被退更慘，但這並沒有讓我現在比較不難過…」",
        note: "看似用歷史案例幫他減壓，實則容易讓對方覺得自己的痛苦微不足道。"
      }
    ],
    cardsB: [
      {
        id: "4B1", role: "best",
        text: "「先坐下來喝口水喘一下，等你想看修改方向的時候，我再陪你一起順。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「好，那我先放空十分鐘，等下再拿筆記給你看。」",
        note: "留出喘息空間同時表達支持，既省電又真正幫得上忙。"
      },
      {
        id: "4B2", role: "funny",
        text: "「走，我們先去系館販賣機抽一罐飲料，看看今天運氣是不是已經觸底反彈了。」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈萬一抽到我不愛喝的口味怎麼辦？不過走一下也好。」",
        note: "輕鬆有趣的轉移注意力，但少了針對專題焦慮的安心承接。"
      },
      {
        id: "4B3", role: "funny",
        text: "「我先幫這份舊企劃辦一個簡短的告別式，感謝它這兩週燃燒了我們的肝。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 2, ledger: 0,
        os: "「哈哈有夠鬧，但我真的不想再寫一份新的啦！」",
        note: "幽默感滿分，不過儀式辦完還是得面對接下來的陪伴需求。"
      },
      {
        id: "4B4", role: "subtle",
        text: "「趁剛講完記憶還新鮮，要不現在把老師的意見條列下來，免得等下忘記？」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 2 },
        energy: -3, safety: 1, ledger: 0,
        os: "「很有道理啦，只是我現在手有點重，想先休息五分鐘…」",
        note: "非常有效率的做法，但稍嫌急促，若先給一點緩衝空間會更貼心。"
      },
      {
        id: "4B5", role: "subtle",
        text: "「別想那麼多了，專題這種東西本來就是求畢業有過就好，不要太要求完美。」",
        lights: { zhen: 1, shan: 1, shi: 0, yi: 0 },
        energy: -3, safety: -7, ledger: 0,
        os: "「可是我就是想把這份做好才這麼難過啊…」",
        note: "想幫他降低標準來減壓，卻無意間否定了他對這份專題的投入。"
      },
      {
        id: "4B6", role: "subtle",
        text: "「不然這週改寫的部分交給我來主筆吧，你先好好休息兩天沒關係！」",
        lights: { zhen: 0, shan: 2, shi: 0, yi: 0 },
        energy: -14, safety: 2, ledger: 2,
        os: "「這樣不好吧…全交給你寫，我心裡反而更有愧疚感。」",
        note: "聽起來超罩超暖心，實則過度代勞，既耗電又悄悄埋下失衡帳本。"
      }
    ]
  },
  {
    id: 5,
    pool: "empathy",
    category: "慰喻接住",
    label: "求職焦慮",
    title: "《實習面試又收感謝函》",
    sender: "大三好朋友",
    text: "「第五家實習的感謝函剛寄來了…看大家都有著落，我開始懷疑是不是自己履歷真的很差。」",
    cardsA: [
      {
        id: "5A1", role: "best",
        text: "「連收五封感謝函真的會很磨人，會開始懷疑自己也很正常。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「聽你這樣說突然鬆了一口氣，原來不是我太玻璃心。」",
        note: "正常化對方的挫折感，不急著灌雞湯，讓對方感到被穩穩接住。"
      },
      {
        id: "5A2", role: "funny",
        text: "「恭喜你集滿五張感謝函，再集兩張好像就可以召喚一顆龍珠了耶。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 2, ledger: 0,
        os: "「哈哈我才不要集這個！我要的是錄取通知書啦！」",
        note: "很懂玩梗的冷幽默，能讓他笑一下，但焦慮還在原地打轉。"
      },
      {
        id: "5A3", role: "funny",
        text: "「那些人資真的很客氣，連拒絕人都要寫『感謝您的投遞』，禮貌到讓人沒辦法生氣。」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 2, ledger: 0,
        os: "「真的，每次看到『成為遺珠』都覺得好諷刺哈哈。」",
        note: "吐槽信件公版文案滿有共鳴的，只是沒接住他對自我價值的懷疑。"
      },
      {
        id: "5A4", role: "subtle",
        text: "「才投五家而已啦，很多人投二十家才上，你能力這麼好一定沒問題的！」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 1 },
        energy: -2, safety: 3, ledger: 0,
        os: "「知道機率本來就低，只是被拒絕五次當下還是滿痛的…」",
        note: "數據上沒錯也有鼓勵之意，但稍微太快跳過了對方此刻的失落。"
      },
      {
        id: "5A5", role: "subtle",
        text: "「你要不要把履歷丟給我看看？我覺得可能是排版或專案成果寫得不夠量化。」",
        lights: { zhen: 2, shan: 2, shi: 0, yi: 1 },
        energy: -6, safety: -6, ledger: 0,
        os: "「我才剛收到拒絕信，現在還沒心理準備被紅筆健檢履歷…」",
        note: "非常熱心想幫他加分，但在剛受挫的瞬間進入評審模式，時機太早。"
      },
      {
        id: "5A6", role: "subtle",
        text: "「沒上說不定是老天幫你過濾掉血汗公司啦，塞翁失馬焉知非福！」",
        lights: { zhen: 1, shan: 2, shi: 0, yi: 0 },
        energy: -3, safety: -6, ledger: 0,
        os: "「可是那間其實是我最想去的夢幻公司耶…」",
        note: "聽起來很正向樂觀，卻忽略了對方其實真的很想去那家公司。"
      }
    ],
    cardsB: [
      {
        id: "5B1", role: "best",
        text: "「今天先別刷求職網了，等你心情緩一點，如果需要我幫忙看履歷隨時說。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「謝謝！那我明天整理好再請你幫我瞄兩眼就好。」",
        note: "先保護對方當下的休息權，再把後續協助做成無壓力的開放邀請。"
      },
      {
        id: "5B2", role: "funny",
        text: "「不然我們去買張刮刮樂，測試一下今天的運氣是不是都轉移到偏財運去了。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈萬一刮刮樂也沒中我會直接崩潰喔！」",
        note: "輕鬆搞笑的提案，但對求職焦慮沒有實質安撫效果。"
      },
      {
        id: "5B3", role: "funny",
        text: "「我現在幫你把那些公司的名字寫進小本本，以後你當大老闆就去併購他們。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈哈好中二喔！謝謝你逗我笑。」",
        note: "很義氣的中二發言，能短暫轉換心情，但後續還是需要務實的陪伴。"
      },
      {
        id: "5B4", role: "subtle",
        text: "「週末我們約咖啡廳，順便把履歷大改一版、多投十間備案怎麼樣？」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 2 },
        energy: -4, safety: 4, ledger: 0,
        os: "「感覺很罩，但我想先確定自己週末有沒有力氣面對履歷…」",
        note: "具體又熱心的陪伴，只是還沒先確認對方想休息還是想立刻開工。"
      },
      {
        id: "5B5", role: "subtle",
        text: "「這幾天就先少滑 IG 看別人分享實習吧，一直比較真的只會讓自己更焦慮。」",
        lights: { zhen: 2, shan: 2, shi: 0, yi: 0 },
        energy: -4, safety: -6, ledger: 0,
        os: "「我也知道不要滑啊，聽起來好像我在自找焦慮一樣。」",
        note: "建議很正確也有善意，但語氣帶點指正，容易讓對方產生防衛。"
      },
      {
        id: "5B6", role: "subtle",
        text: "「我認識幾個學長在業界，我晚上一個一個幫你私訊打聽看看有沒有內推！」",
        lights: { zhen: 1, shan: 2, shi: 0, yi: 1 },
        energy: -12, safety: 2, ledger: 2,
        os: "「等一下，去拜託你不熟的學長我會超不好意思耶…」",
        note: "還沒問對方意願就大包大攬，不只消耗自己人情，也讓對方揹上壓力。"
      }
    ]
  },
  {
    id: 6,
    pool: "empathy",
    category: "慰喻接住",
    label: "活動散場",
    title: "《覺得自己主持搞砸了》",
    sender: "社團同屆幹部",
    text: "迎新茶會剛結束，負責主持的夥伴低著頭說：「我剛剛念錯兩次遊戲規則還冷場五秒，大家一定覺得我很尷尬…」",
    cardsA: [
      {
        id: "6A1", role: "best",
        text: "「剛下台還在腎上腺素退掉的時候，那些小卡詞真的會在腦袋裡放大。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「對！我腦袋現在一直重播那五秒，原來不是只有我這樣。」",
        note: "溫和點出聚光燈效應與剛下台的緊繃感，既真實又不敷衍。"
      },
      {
        id: "6A2", role: "funny",
        text: "「冷場五秒還好啦，至少我們社團的冷氣很強，大家以為是刻意營造涼爽感。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 2, ledger: 0,
        os: "「哈哈什麼冷笑話啦，不過聽到你開玩笑沒那麼緊張了。」",
        note: "巧妙的諧音冷笑話，能稍微破冰，但還沒真正解開他的自責。"
      },
      {
        id: "6A3", role: "funny",
        text: "「放心，你念錯規則的時候，大家看起來都以為是今年新增的隱藏版困難模式。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈最好是隱藏版模式啦！但聽起來好像沒那麼慘了。」",
        note: "很有創意的搞笑圓場，輕鬆有趣，但稍微帶過了他的真實情緒。"
      },
      {
        id: "6A4", role: "subtle",
        text: "「哪有尷尬！你今天主持得超穩超棒的，完全看不出來有任何失誤啊！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 1 },
        energy: -3, safety: 3, ledger: 0,
        os: "「可是我明明就有念錯兩次啊…你這樣說我反而覺得你在客套安慰。」",
        note: "出於鼓勵全盤否認剛發生的事實，反而讓稱讚少了點真實重量。"
      },
      {
        id: "6A5", role: "subtle",
        text: "「其實已經很不錯了，下次手卡字體印大一點、行距拉寬，就比較不會念錯喔。」",
        lights: { zhen: 2, shan: 2, shi: 0, yi: 1 },
        energy: -5, safety: -7, ledger: 0,
        os: "「活動才剛散場三分鐘，就已經進入檢討會議了嗎…」",
        note: "實用的優化建議，但在剛下台最脆弱的時刻提出，違反了『適時』。"
      },
      {
        id: "6A6", role: "subtle",
        text: "「真的沒人在看你啦，新生都在滑手機或吃點心，根本沒人記得那五秒。」",
        lights: { zhen: 1, shan: 1, shi: 0, yi: 0 },
        energy: -3, safety: -7, ledger: 0,
        os: "「聽起來好像大家根本沒在聽我主持，好像更受傷了…」",
        note: "想用聚光燈效應安撫，但措辭太直白反而讓人覺得白忙一場。"
      }
    ],
    cardsB: [
      {
        id: "6B1", role: "best",
        text: "「老實說台下都在忙著分組，我反而記得你後面救場那句大家都笑了。先去喝杯水吧！」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「真的嗎？有聽到大家笑那我就放心多了！」",
        note: "結合具體觀察（慶悅語）與輕盈收尾，幫對方把聚光燈關小聲。"
      },
      {
        id: "6B2", role: "funny",
        text: "「走啦，我們現在去吃宵夜，用兩塊雞排的熱量把剛才那五秒的記憶覆蓋掉。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈吃兩塊會太飽吧，但我確實有點餓了！」",
        note: "熱血搞笑的宵夜提案，轉移焦點有效，但沒給出具體正向回饋。"
      },
      {
        id: "6B3", role: "funny",
        text: "「下屆迎新我們就把這五秒剪進社團回顧片，標題就叫『最真實的校園紀錄片』。」",
        lights: { zhen: 1, shan: 1, shi: 0, yi: 0 },
        energy: 0, safety: -2, ledger: 0,
        os: "「拜託千萬不要剪進去！我會直接連夜轉學喔！」",
        note: "想開玩笑幫他看開，但拿剛出糗的畫面當梗，容易讓對方更緊張。"
      },
      {
        id: "6B4", role: "subtle",
        text: "「等下慶功宵夜我請你喝杯飲料壓壓驚，別再想剛剛那五秒了！」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 1 },
        energy: -5, safety: 4, ledger: 1,
        os: "「謝啦，不過不用特別請客啦，大家一起買就好。」",
        note: "暖心又大方，但稍微靠破財轉移焦點，長期下來容易養成討好習慣。"
      },
      {
        id: "6B5", role: "subtle",
        text: "「我上次上台還整個忘詞十秒勒，比你慘多了，過兩天大家就忘光光啦！」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 0 },
        energy: -4, safety: -3, ledger: 0,
        os: "「哈哈好吧，謝謝你自爆黑歷史，只是我現在還是有點懊惱。」",
        note: "拿自己墊背想讓他好過，雖出自善意，卻少了對眼前這場表現的真實看見。"
      },
      {
        id: "6B6", role: "subtle",
        text: "「你今天站整場最累了，剩下的器材跟場地我全部幫你收完，你先回宿舍！」",
        lights: { zhen: 1, shan: 2, shi: 0, yi: 0 },
        energy: -12, safety: 1, ledger: 2,
        os: "「不用啦，你全收走我反而覺得自己主持失誤還擺爛，更愧疚…」",
        note: "過度代勞既讓自己累垮，反而讓正在自責的夥伴更有心理負擔。"
      }
    ]
  },
  {
    id: 7,
    pool: "empathy",
    category: "慰喻接住",
    label: "深夜語音",
    title: "《和平分手後的空洞感》",
    sender: "多年好友（半夜傳訊）",
    text: "「我們剛剛和平分手了。其實早就知道兩個人步調不合，也覺得分開是對的，但回到房間還是覺得胸口空空的。」",
    cardsA: [
      {
        id: "7A1", role: "best",
        text: "「就算理智知道分開是對的，習慣突然空了一塊還是會很難受。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「對…就是這種感覺，原來不需要找理由也可以難過一下。」",
        note: "接住『理智懂、情感痛』的矛盾，是最省電也最有深度的慰喻語。"
      },
      {
        id: "7A2", role: "funny",
        text: "「至少以後去吃火鍋不用再為了要點麻辣鍋還是昆布鍋開協調會了？」",
        lights: { zhen: 1, shan: 2, shi: 0, yi: 0 },
        energy: 0, safety: 1, ledger: 0,
        os: "「哈哈你很鬧欸…但現在想到以前一起吃鍋反而更想哭。」",
        note: "輕鬆幽默的單身好處梗，但在剛分手兩小時講這個有點太早。"
      },
      {
        id: "7A3", role: "funny",
        text: "「歡迎光臨單身俱樂部，你的會員卡我等下幫你升級成尊榮白金版。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 2, ledger: 0,
        os: "「噗哧，好啦有稍微笑出來，只是還是有點空虛。」",
        note: "無傷大雅的搞笑歡迎詞，能逗笑一下，但沒接住核心的失落。"
      },
      {
        id: "7A4", role: "subtle",
        text: "「和平分手已經非常成熟了，總比拖到最後互相傷害好，你做得很勇敢。」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 1 },
        energy: -2, safety: 4, ledger: 0,
        os: "「嗯，我也是這樣告訴自己的，只是現在不太想當勇敢的人…」",
        note: "肯定對方很成熟沒錯，但這句話容易讓人覺得『那我應該要堅強不能哭』。"
      },
      {
        id: "7A5", role: "subtle",
        text: "「下一個一定會更適合你！你條件這麼好，恢復單身剛好可以多認識新朋友。」",
        lights: { zhen: 1, shan: 2, shi: 0, yi: 0 },
        energy: -4, safety: -7, ledger: 0,
        os: "「我才剛分手兩小時，現在完全沒有心情想什麼下一個…」",
        note: "急著幫對方快轉到下一章，忽略了他此刻需要哀悼這段關係的結束。"
      },
      {
        id: "7A6", role: "subtle",
        text: "「老實說我之前也隱約覺得你們步調差滿多的，早點講開對彼此真的比較好。」",
        lights: { zhen: 2, shan: 1, shi: 0, yi: 0 },
        energy: -5, safety: -8, ledger: 0,
        os: "「原來旁觀者早就看出來了喔…聽起來有點刺耳。」",
        note: "說的是實話且語氣平靜，但在剛分手當晚當事後諸葛，會讓對方更孤單。"
      }
    ],
    cardsB: [
      {
        id: "7B1", role: "best",
        text: "「我今天還沒睡，你想打電話安靜待著、聊一聊，或只是傳訊息都可以，不用急著回。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「知道你在就很安心了，那我先傳幾句碎念給你就好。」",
        note: "給出在場感與彈性選項，不強迫通話也不丟下對方。"
      },
      {
        id: "7B2", role: "funny",
        text: "「需要我現在傳十張超醜的貓咪迷因圖轟炸你，強行佔滿你的記憶體嗎？」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈先傳三張就好，十張我怕笑到忘記自己在難過。」",
        note: "可愛又無壓力的迷因療法，很暖心，但若對方想認真傾訴會稍微斷掉。"
      },
      {
        id: "7B3", role: "funny",
        text: "「要不要趁現在半夜點一份大份鹽酥雞？聽說蒜片可以有效驅散寂寞感。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 2, ledger: 0,
        os: "「哈哈吃完明天嘴巴超臭而且會水腫啦！」",
        note: "幽默的生活歪樓，能緩和緊繃，但對空洞感的陪伴稍嫌單薄。"
      },
      {
        id: "7B4", role: "subtle",
        text: "「要不要把他的東西先收進紙箱眼不見為淨，明天我們再一起去吃頓好的？」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 1 },
        energy: -4, safety: 3, ledger: 0,
        os: "「吃飯可以，但現在叫我動手收東西我真的會哭出來…」",
        note: "約吃飯很棒，但順手給的斷捨離建議稍微超前了對方的情緒進度。"
      },
      {
        id: "7B5", role: "subtle",
        text: "「那你今晚早點洗洗睡喔，好好休息，明天醒來又是新的一天，加油！」",
        lights: { zhen: 1, shan: 2, shi: 0, yi: 0 },
        energy: -2, safety: -7, ledger: 0,
        os: "「好吧，你應該也要睡了，那我還是自己戴耳機聽歌好了。」",
        note: "非常禮貌標準的晚安收尾，但在對方最空虛的時刻顯得像溫柔關機。"
      },
      {
        id: "7B6", role: "subtle",
        text: "「沒事！我明天早八乾脆請假，今晚通宵開語音陪你聊到天亮都行！」",
        lights: { zhen: 1, shan: 2, shi: 0, yi: 0 },
        energy: -15, safety: 1, ledger: 2,
        os: "「千萬不要為了我翹課啦！這樣我反而會超愧疚…」",
        note: "犧牲自己底線的熱血陪伴，既耗盡電量，也讓對方承受額外心理負擔。"
      }
    ]
  },
  {
    id: 8,
    pool: "empathy",
    category: "慰喻接住",
    label: "社群比較",
    title: "《滑 IG 覺得自己一事無成》",
    sender: "滑手機嘆氣的室友",
    text: "「看高中同學不是出國交換就是進大公司實習，我這學期除了追劇跟趕死線好像什麼都沒做到…」",
    cardsA: [
      {
        id: "8A1", role: "best",
        text: "「半夜滑社群真的很容易越看越焦慮，好像只有自己停在原地。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「對！平常還好，偏偏滑完限動就突然覺得自己好廢。」",
        note: "先同理那種比較帶來的窒息感，讓對方知道這不是他的個人缺陷。"
      },
      {
        id: "8A2", role: "funny",
        text: "「至少你這學期成功守住了學餐阿姨的營業額，對校內經濟貢獻很大喔。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈哈阿姨確實每次都多夾一塊豆干給我，但這不能寫進履歷啦！」",
        note: "超接地氣的大學生冷幽默，好笑歸好笑，焦慮還是沒真正化解。"
      },
      {
        id: "8A3", role: "funny",
        text: "「IG 演算法根本有讀心術，專門挑你躺平的時候推別人上台領獎的限動。」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「真的！滑三則有兩則在慶祝錄取，演算法太壞了吧哈哈。」",
        note: "吐槽演算法很有共鳴，稍微轉移焦點，但還缺少對本人的真實看見。"
      },
      {
        id: "8A4", role: "subtle",
        text: "「大家限動都只發光鮮亮麗的那一面啦，他們私底下搞不好也很崩潰。」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 1 },
        energy: -2, safety: 3, ledger: 0,
        os: "「道理我都懂，但看著人家有具體成果還是會忍不住羨慕嘛。」",
        note: "很常見也合理的理性提醒，不過稍微早了一步跳到說理。"
      },
      {
        id: "8A5", role: "subtle",
        text: "「那你可以從這學期開始慢慢規劃呀，看要不要先報個多益或找社團歷練？」",
        lights: { zhen: 2, shan: 2, shi: 0, yi: 0 },
        energy: -5, safety: -7, ledger: 0,
        os: "「我只是感嘆一下，怎麼突然變成長輩職涯諮詢時間…」",
        note: "出於熱心直接開行動清單，讓已經焦慮的人瞬間背上更多待辦壓力。"
      },
      {
        id: "8A6", role: "subtle",
        text: "「哪有，你至少比我好多了吧，我這學期連選修學分都差點修不滿。」",
        lights: { zhen: 1, shan: 1, shi: 0, yi: 0 },
        energy: -5, safety: -5, ledger: 0,
        os: "「嗯…那我是不是現在要反過來安慰你其實也很棒？」",
        note: "用貶低自己來安慰對方，反而把話題拉進比慘迴圈。"
      }
    ],
    cardsB: [
      {
        id: "8B1", role: "best",
        text: "「不過這學期我看你每堂早八都沒翹、還穩穩把報告交完，其實超不容易。要不要先放下手機去散個步？」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「欸對耶，這學期我全勤欸！走啦，去操場繞一圈吹吹風。」",
        note: "用具體觀察（慶悅語）幫對方找回真實立足點，再輕輕邀請轉換場域。"
      },
      {
        id: "8B2", role: "funny",
        text: "「來，我們現在把手機螢幕朝下蓋住，舉行三分鐘的『假裝自己活在 1995 年』儀式。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈 1995 年我還沒出生耶，不過關掉螢幕好像真的比較安靜。」",
        note: "幽默有創意的無害小提案，能笑一下但稍微沒點出對方本身的價值。"
      },
      {
        id: "8B3", role: "funny",
        text: "「不然我們明天也去買杯咖啡拍張超有質感的限動，配文寫『新專案啟動』嚇嚇大家？」",
        lights: { zhen: 0, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 2, ledger: 0,
        os: "「哈哈哈結果新專案是指決定晚餐吃什麼嗎？」",
        note: "反諷社群文化的搞笑點子，好笑但沒有真的幫對方從比較裡抽身。"
      },
      {
        id: "8B4", role: "subtle",
        text: "「每個人都有自己的時區啦，不用急著跟別人比，照自己的步調慢慢來就好。」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 1 },
        energy: -1, safety: 4, ledger: 0,
        os: "「嗯，謝謝你，這句話聽起來確實舒服一點。」",
        note: "溫和無害，但稍微偏抽象金句，若補上一個具體看見會更有力量。"
      },
      {
        id: "8B5", role: "subtle",
        text: "「所以我之前乾脆把 IG 刪了一陣子，少看這些真的省心很多，你也試試看！」",
        lights: { zhen: 2, shan: 2, shi: 0, yi: 0 },
        energy: -4, safety: -6, ledger: 0,
        os: "「好喔你比較自律，但我還是需要用 IG 看系學會公告啊。」",
        note: "分享自己的成功做法，但不小心帶著『照我做就對了』的說教感。"
      },
      {
        id: "8B6", role: "subtle",
        text: "「不然這學期我每週固定督促你背單字、一起投競賽，這樣就不會覺得廢了！」",
        lights: { zhen: 1, shan: 2, shi: 0, yi: 0 },
        energy: -12, safety: -1, ledger: 2,
        os: "「先不要啦，被室友每週盯進度我壓力會更大…」",
        note: "熱心過度變成互相綁定，既耗費心力又容易讓宿舍氣氛變緊繃。"
      }
    ]
  },
  {
    id: 9,
    pool: "empathy",
    category: "慰喻接住",
    label: "連假收假",
    title: "《回家又被親戚比較》",
    sender: "剛搭車回宿舍的朋友",
    text: "「放假回家原本想休息，結果吃飯又一直被問未來要考研究所還是考公職，還拿堂哥出來比，回來比上課還累。」",
    cardsA: [
      {
        id: "9A1", role: "best",
        text: "「原本想回家充電，結果一直在應付身家調查，難怪回來反而更累。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「完全講中！吃頓飯像在面試一樣，回來超想躺平。」",
        note: "準確翻譯出『回家沒充到電反而耗電』的無奈，一秒建立共鳴。"
      },
      {
        id: "9A2", role: "funny",
        text: "「親戚的聊天樹狀圖好像永遠只有兩個分支：考研究所、考公職，外加隱藏支線交男女朋友。」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈哈完全正確！而且還沒辦法按跳過劇情！」",
        note: "超精準的過年連假吐槽，笑果十足，但還缺一點對疲憊本身的接住。"
      },
      {
        id: "9A3", role: "funny",
        text: "「聽起來你這趟連假不是回家休息，是去參加為期三天的家族模擬面試營。」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「笑死，而且還沒有發結業證書跟便當！」",
        note: "比喻很有畫面感，能逗他笑一下，但別忘了接回他現在有多累。"
      },
      {
        id: "9A4", role: "subtle",
        text: "「長輩就是這樣，其實他們也是關心你啦，只是不知道怎麼找年輕人話題而已。」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 0 },
        energy: -2, safety: 1, ledger: 0,
        os: "「我知道他們沒惡意啊，但當下被一直唸還是很不舒服…」",
        note: "幫長輩緩頰出自善意，但在對方剛受完氣時講，會覺得沒被站在同一邊。"
      },
      {
        id: "9A5", role: "subtle",
        text: "「那你自己心裡比較傾向考研究所還是先工作？有方向好像就比較不會被影響。」",
        lights: { zhen: 2, shan: 2, shi: 0, yi: 0 },
        energy: -5, safety: -9, ledger: 0,
        os: "「救命！我才剛逃離親戚餐桌，怎麼回宿舍又被問同一題…」",
        note: "看似認真關心他的未來，卻不小心重複了剛讓他焦慮的考題。"
      },
      {
        id: "9A6", role: "subtle",
        text: "「哈哈每家連假都這樣啦，左耳進右耳出就好，不要放在心上。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: -2, safety: -4, ledger: 0,
        os: "「我也想左耳進右耳出啊，但坐在同一張桌子哪有那麼輕鬆。」",
        note: "輕快帶過雖然省力，但稍微淡化了對方此刻的無力感。"
      }
    ],
    cardsB: [
      {
        id: "9B1", role: "best",
        text: "「回宿舍就不用應付任何人了，你先慢慢整理行李，晚點想點外送再叫我。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「太棒了，終於回到不用解釋人生規劃的地方！」",
        note: "給出空間與留白（無畏施），讓對方在身邊可以徹底卸下防備。"
      },
      {
        id: "9B2", role: "funny",
        text: "「下次回家我借你一副超像在聽課的耳機，只要眼神放空點頭就能省 80% 電量。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 2, ledger: 0,
        os: "「哈哈戴耳機吃團圓飯我會直接被我媽盯到社死吧！」",
        note: "好笑但不切實際的防身招，緩和氣氛可以，實戰用不上。"
      },
      {
        id: "9B3", role: "funny",
        text: "「我建議你下次反客為主，先問堂哥最近股票有沒有被套牢，直接掌握主場。」",
        lights: { zhen: 1, shan: 1, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈哈太狠了吧！那整桌氣氛應該會瞬間結冰！」",
        note: "爽感滿滿的搞笑嘴砲，笑完就算了，沒真正幫到當下的休息。"
      },
      {
        id: "9B4", role: "subtle",
        text: "「下次親戚再問，你就笑笑說『還在評估中』然後順勢誇他們的菜很好吃，超好用！」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 2 },
        energy: -3, safety: 4, ledger: 0,
        os: "「這招好像不錯，下次試試看，不過現在先讓我放空一下。」",
        note: "實用的應對技巧，只是略早進入教學，先給一點休息緩衝會更好。"
      },
      {
        id: "9B5", role: "subtle",
        text: "「不然以後短連假就留在宿舍休息啊，回學校圖書館吹冷氣不是比較清靜？」",
        lights: { zhen: 1, shan: 1, shi: 0, yi: 0 },
        energy: -4, safety: -6, ledger: 0,
        os: "「也不是不想回家看爸媽，只是希望吃飯不要像在考試…」",
        note: "把複雜的家庭情感簡化成『不要回去』，聽起來略顯冷硬。"
      },
      {
        id: "9B6", role: "subtle",
        text: "「你先躺著休息，我等下順路去影印店幫你把明天早八講義印好，你完全不用動！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: -10, safety: 2, ledger: 2,
        os: "「欸不用特地幫我跑一趟啦，我自己去印就好，這樣怪不好意思的。」",
        note: "過於熱心的代勞，雖然對方會道謝，卻讓小互動悄悄累積人情帳。"
      }
    ]
  },
  {
    id: 10,
    pool: "empathy",
    category: "慰喻接住",
    label: "高壓期中週",
    title: "《連續三天睡不到五小時》",
    sender: "同系朋友（私訊）",
    text: "「這禮拜三份報告加兩個小考，我已經連續三天睡不到五小時了，覺得腦袋快要燒乾了…」",
    cardsA: [
      {
        id: "10A1", role: "best",
        text: "「三份報告加兩個小考全撞在一起，聽起來你這週真的被榨乾了。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「真的，講出來有人懂那個累度就好很多了。」",
        note: "直接反映對方的負荷與疲累，簡短一句就有高共鳴。"
      },
      {
        id: "10A2", role: "funny",
        text: "「聽起來你現在體內的血液成分大概有 60% 都是冰美式了吧。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈哈沒錯，今天已經喝到第二杯大冰美了…」",
        note: "很懂大學生生態的幽默吐槽，輕鬆有趣但稍微缺了點心疼與承接。"
      },
      {
        id: "10A3", role: "funny",
        text: "「你現在的腦袋如果放一顆荷包蛋上去，應該三分鐘就能煎出太陽蛋了喔。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 2, ledger: 0,
        os: "「哈哈好餓喔，講完我反而更想吃早餐店了啦！」",
        note: "可愛的冷笑話，能短暫放鬆，但沒接住對方快撐不住的壓力。"
      },
      {
        id: "10A4", role: "subtle",
        text: "「辛苦了！再撐一下這禮拜過完就解脫了，加油加油！」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 1 },
        energy: -1, safety: 3, ledger: 0,
        os: "「謝謝…但我現在就是連『再撐一下』都覺得好累。」",
        note: "標準的暖心打氣，但對已經透支的人來說『加油』有時反而微增壓力。"
      },
      {
        id: "10A5", role: "subtle",
        text: "「還是要找空檔睡一下啦，平常如果能提早一週分段寫，期中週就不會這麼傷身。」",
        lights: { zhen: 2, shan: 2, shi: 0, yi: 0 },
        energy: -5, safety: -8, ledger: 0,
        os: "「我知道早寫比較好，但老師們這週全擠在一起我也很無奈啊…」",
        note: "包裝在關心身體裡的時間管理說教，時機不對反而讓人悶。"
      },
      {
        id: "10A6", role: "subtle",
        text: "「超懂你，我這週也爆掉，昨天趕程式到四點差點看到人生跑馬燈。」",
        lights: { zhen: 2, shan: 1, shi: 0, yi: 0 },
        energy: -5, safety: -5, ledger: 0,
        os: "「哈哈辛苦了，那我們各自繼續加油吧。」",
        note: "想表達同病相憐，但把鏡頭轉回自己的熬夜戰績，讓對方沒機會繼續說。"
      }
    ],
    cardsB: [
      {
        id: "10B1", role: "best",
        text: "「不用急著回我沒關係，先專心撐完今天，這週結束我們再去大吃一頓。」",
        lights: { zhen: 2, shan: 2, shi: 2, yi: 2 },
        energy: 4, safety: 10, ledger: 0,
        os: "「『不用急著回』這五個字根本救星！撐完馬上約！」",
        note: "主動解除對方的回覆義務（無畏施），同時留住溫暖的連結。"
      },
      {
        id: "10B2", role: "funny",
        text: "「我決定在精神上幫你分擔 1% 的作業量，剩下 99% 交給你囉！」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 2, ledger: 0,
        os: "「哈哈 1% 是幫我打封面頁名字嗎？算了還是謝謝你！」",
        note: "很欠揍但好笑的幹話，能逗樂一下，不過沒真的減輕對方回覆壓力。"
      },
      {
        id: "10B3", role: "funny",
        text: "「如果等下你突然傳一堆亂碼給我，我就知道你的額頭已經倒在鍵盤上了。」",
        lights: { zhen: 1, shan: 2, shi: 1, yi: 0 },
        energy: 0, safety: 3, ledger: 0,
        os: "「哈哈哈真的有可能喔！到時候記得幫我按 Ctrl+S！」",
        note: "畫面感十足的幽默回應，輕鬆暖心，但若補一句不用急著回會更貼心。"
      },
      {
        id: "10B4", role: "subtle",
        text: "「要不要先設個二十分鐘鬧鐘趴一下，精神回來寫報告效率會高很多喔。」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 2 },
        energy: -2, safety: 5, ledger: 0,
        os: "「好像有道理，我把這段收完來瞇一下好了。」",
        note: "很體貼的小建議，雖稍微帶點解題感，但語氣柔和、負荷低。"
      },
      {
        id: "10B5", role: "subtle",
        text: "「記得多喝水、不要空腹喝咖啡喔，那我先不打擾你了。」",
        lights: { zhen: 2, shan: 2, shi: 1, yi: 0 },
        energy: -2, safety: -2, ledger: 0,
        os: "「嗯嗯好，謝啦。」",
        note: "客氣禮貌但略像長輩叮嚀，情感連結稍微停在表面。"
      },
      {
        id: "10B6", role: "subtle",
        text: "「哪一份報告最趕？你把資料丟給我，我今晚熬夜幫你先寫一半！」",
        lights: { zhen: 0, shan: 2, shi: 0, yi: 0 },
        energy: -15, safety: 1, ledger: 2,
        os: "「不用啦！你幫我寫反而害你也沒睡，我會超愧疚的。」",
        note: "把別人的死線扛到自己身上，是標準的高耗電討好模式。"
      }
    ]
  }
);

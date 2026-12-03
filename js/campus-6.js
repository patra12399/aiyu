/* =========================================
   《愛語檢查器：拆除對話地雷》大學生版題庫 Part 6 (#51 - #60)
   主題：面對難搞、故意搗亂或充滿惡意的校園情境（愛語有界線，而非全然討好）
   ========================================= */
(function () {
  window.AIYU_DATA = window.AIYU_DATA || { campus: [], work: [], family: [] };

  const scenarios = [
    {
      id: 51,
      pool: "boundary",
      label: "分組報告・惡意搭便車",
      category: "堅定界線｜勝益語",
      title: "《全程消失卻在截稿前指指點點》",
      sender: "擺爛組員（群組訊息）",
      text: "整個學期從沒交過進度、開會全缺席的組員，在明天要上台報告的半夜十一點突然在群組說：「這份簡報做得很普通欸，排版這麼醜老師一定給低分，你們明天前重做一下啦！」",
      cardsA: [
        { id: "51A1", role: "best", text: "「這份簡報是過去三週大家依分工完成的定稿；你這段時間未參與討論也沒交負責的段落，現在不適合推翻整份重做。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 8, ledger: 0, os: "「被客觀攤開時間線完全無法反駁，原來大家不是好欺負的…」", note: "不情緒化也不討好，直接陳述事實與界線，穩住主導權。" },
        { id: "51A2", role: "funny", text: "「哇！你終於從百慕達三角洲收到訊號了！恭喜重返地球群組！」", lights: { zhen: 1, shan: 1, shi: 0, yi: 0 }, energy: 1, safety: 1, ledger: 0, os: "「少在那邊陰陽怪氣啦，簡報本來就很普通！」", note: "吐槽很有梗，但無法處理眼前的惡意挑剔，反而容易引爆口水戰。" },
        { id: "51A3", role: "funny", text: "「既然你品味這麼高，那今晚的『深夜美術總監大位』我就正式禪讓給你囉！」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: 1, safety: 2, ledger: 0, os: "「我明天有早八欸，別開玩笑了啦！」", note: "幽默反將一軍很紓壓，但沒有講清楚實際的底線與分工結果。" },
        { id: "51A4", role: "subtle", text: "「對不起啦可能是我們趕得比較急，那你覺得哪幾頁不好看？我熬夜再幫你改一下…」", lights: { zhen: 0, shan: 1, shi: 1, yi: 0 }, energy: -9, safety: 3, ledger: 2, os: "「我就說嘛，還好我有提醒你們，那第 3 到 12 頁都重排喔。」", note: "典型過度討好！把對方的惡意往自己身上扛，不僅爆肝還助長搭便車。" },
        { id: "51A5", role: "subtle", text: "「你整個學期憑空消失現在還有臉講別人？你自己什麼都沒做憑什麼嘴秋？」", lights: { zhen: 2, shan: 0, shi: 1, yi: 0 }, energy: -7, safety: -10, ledger: 0, os: "「講一下意見就爆氣，你們自己EQ才差吧！」", note: "說的是實話，但情緒反擊會讓對方順勢轉移焦點變成吵態度。" },
        { id: "51A6", role: "subtle", text: "「哈哈謝謝建議，我們先睡了，有空再看喔～」", lights: { zhen: 0, shan: 1, shi: 1, yi: 1 }, energy: -3, safety: 1, ledger: 1, os: "「敷衍我喔？反正我明天上台照樣掛名就好。」", note: "表面客氣冷處理雖暫時省事，但沒劃清貢獻界線，心裡仍會悶出帳本。" }
      ],
      cardsB: [
        { id: "51B1", role: "best", text: "「如果你願意在明天早上八點前接手美化並補齊你負責的第三章，我們會放進定稿；否則我們照原版上台，並依實際貢獻填寫組員互評表。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 5, safety: 8, ledger: 0, os: "「居然會如實填互評表…好吧，我現在立刻把我那段補完。」", note: "勝益語的精髓：給出公平選項＋明確後果，不羞辱人但底線如山。" },
        { id: "51B2", role: "funny", text: "「我剛剛幫你開了一個空白雲端簡報叫『總監個人秀』，祝你今晚創作愉快！」", lights: { zhen: 1, shan: 1, shi: 0, yi: 0 }, energy: 1, safety: 1, ledger: 0, os: "「搞排擠喔？太誇張了吧！」", note: "好笑解氣，但容易讓對方抓到『你排擠我』的把柄。" },
        { id: "51B3", role: "funny", text: "「要改的話可以，潤稿費一頁一杯珍珠奶茶，明天早八前現金結清喔！」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「哈哈別鬧了啦，大家同學一場～」", note: "用玩笑帶過，對方只會順勢打哈哈繼續不做事。" },
        { id: "51B4", role: "subtle", text: "「算了別吵了，明天還是把你名字放上去，下次分組記得早點幫忙就好。」", lights: { zhen: 0, shan: 1, shi: 1, yi: 0 }, energy: -8, safety: 4, ledger: 2, os: "「耶！果然只要裝沒事就能穩穩拿學分！」", note: "為了和平而全然退讓，既不公平又會讓自己與其他組員內傷。" },
        { id: "51B5", role: "subtle", text: "「我已經截圖這學期所有已讀不回的紀錄了，明天直接拿去給教授看！」", lights: { zhen: 2, shan: 0, shi: 0, yi: 1 }, energy: -6, safety: -10, ledger: 1, os: "「有必要搞得這麼難看嗎？那我明天也去跟老師說你們都不通知我！」", note: "直接威脅舉報雖有底氣，但會把局面推向玉石俱焚。" },
        { id: "51B6", role: "subtle", text: "「好啦那我稍微調一下字體，但你明天上台時要幫我們按下一頁喔。」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: -5, safety: 3, ledger: 2, os: "「按個滑鼠就能拿分數，超賺的。」", note: "看似各退一步，實則是繼續替擺爛者善後，帳本只會越積越厚。" }
      ]
    },
    {
      id: 52,
      pool: "boundary",
      label: "社團活動・故意搗亂",
      category: "堅定界線｜勝益語",
      title: "《體驗課上故意大聲唱反調》",
      sender: "愛起鬨的參加者（現場）",
      text: "社團辦靜心與交流體驗課，有位同學全程故意大聲接話吐槽：「這種活動超無聊的啦，幹嘛浪費時間坐在這裡！」旁邊幾個新生已經被影響到坐立難安。",
      cardsA: [
        { id: "52A1", role: "best", text: "平靜看著他說：「聽得出來這場活動的節奏不太合你的胃口，不過現場其他同學正在專心體驗。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 10, ledger: 0, os: "「咦，他沒有生氣也沒有被我帶節奏，反而讓我覺得自己有點吵…」", note: "不與挑釁者對罵，先點出他的狀態再把焦點拉回維護全場品質。" },
        { id: "52A2", role: "funny", text: "「哇，這位同學今天自帶彈幕音效喔！不過我們這場沒開即時留言功能啦！」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: 1, safety: 2, ledger: 0, os: "「哈哈我就是免費彈幕啊，不用謝！」", note: "現場會笑一下，但愛起鬨的人反而會覺得被給了舞台、越鬧越嗨。" },
        { id: "52A3", role: "funny", text: "「無聊也是一種難得的放空體驗，恭喜你比大家提早進入神遊階段！」", lights: { zhen: 1, shan: 1, shi: 0, yi: 0 }, energy: 0, safety: 1, ledger: 0, os: "「那我就繼續在旁邊大聲神遊囉？」", note: "幽默歸幽默，但沒有幫其他受干擾的新生守住現場秩序。" },
        { id: "52A4", role: "subtle", text: "「不好意思讓你覺得無聊了！我等一下講快一點，拜託再給我五分鐘好不好？」", lights: { zhen: 0, shan: 1, shi: 0, yi: 1 }, energy: -8, safety: -3, ledger: 2, os: "「哈哈主講人慌了欸，看來再鬧一下就能提早結束！」", note: "向故意搗亂者低頭道歉，只會讓全場失去安全感、讓對方更囂張。" },
        { id: "52A5", role: "subtle", text: "「你這麼沒禮貌幹嘛報名？不想聽就自己滾出去，不要在這裡丟人現眼！」", lights: { zhen: 1, shan: 0, shi: 0, yi: 1 }, energy: -8, safety: -10, ledger: 0, os: "「哇這社團態度超兇，大家快看！」", note: "雖然想維持秩序，但失控飆罵會嚇到所有無辜新生，正中搗亂者下懷。" },
        { id: "52A6", role: "subtle", text: "假裝完全沒聽到，把麥克風音量調大繼續硬講，心裡祈禱他自己安靜。", lights: { zhen: 0, shan: 1, shi: 1, yi: 0 }, energy: -6, safety: -5, ledger: 1, os: "「他不敢管我耶，那我再跟旁邊大聲聊幾句好了。」", note: "消極忍讓並不是無畏施，放任干擾反而犧牲了多數認真參加者的權益。" }
      ],
      cardsB: [
        { id: "52B1", role: "best", text: "「如果你覺得不適合，門就在右手邊，隨時可以自由離場沒關係；若要留在場內，請配合保持安靜尊重其他同學。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 5, safety: 10, ledger: 0, os: "「台階給得很乾脆、底線也很硬，我還是乖乖閉嘴或自己走吧。」", note: "最經典的溫柔堅定：不逼人留下也不容許破壞，立刻讓全場感到安心。" },
        { id: "52B2", role: "funny", text: "「不然我們等一下頒發『全場最誠實影評人獎』給你，先請你暫時靜音三十分鐘領獎！」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「獎品是什麼？沒吃的我可不閉嘴喔！」", note: "拿搞笑跟搗亂者討價還價，容易讓整場活動失焦。" },
        { id: "52B3", role: "funny", text: "「外面走廊冷氣更強、Wi-Fi 訊號也滿格，那邊是 VIP 滑手機特區喔！」", lights: { zhen: 1, shan: 1, shi: 0, yi: 0 }, energy: 1, safety: 1, ledger: 0, os: "「你在趕我出去嗎？幹嘛講得拐彎抹角？」", note: "略帶諷刺的幽默，容易讓對方借題發揮吵起來。" },
        { id: "52B4", role: "subtle", text: "「大家別介意啦，他只是比較活潑，我們繼續下一個環節喔～」", lights: { zhen: 0, shan: 1, shi: 1, yi: 0 }, energy: -5, safety: -4, ledger: 1, os: "「連主辦都說我活潑，那我待會再接幾句梗！」", note: "替惡意行為打圓場看似和氣，實則默許干擾繼續發生。" },
        { id: "52B5", role: "subtle", text: "「我們準備這場活動花了一整個禮拜，你這樣尊重過工作人員的辛苦嗎？」", lights: { zhen: 2, shan: 0, shi: 0, yi: 1 }, energy: -6, safety: -5, ledger: 1, os: "「又不是我叫你們花一禮拜準備的，講不贏就情緒勒索喔？」", note: "站在道德高地說教對故意搗亂的人無效，反而拖長尷尬時間。" },
        { id: "52B6", role: "subtle", text: "「好啦我等一下私下請你喝飲料，你先幫我撐完這半小時拜託！」", lights: { zhen: 0, shan: 1, shi: 0, yi: 1 }, energy: -7, safety: -3, ledger: 2, os: "「吵一吵還有免費飲料喝？下次再來！」", note: "用討好和獎勵換取安靜，只會強化對方的惡意行為。" }
      ]
    },
    {
      id: 53,
      pool: "boundary",
      label: "校園社交・惡意起哄",
      category: "堅定界線｜勝益語",
      title: "《當眾拿你外貌或個性開低級玩笑》",
      sender: "愛開過火玩笑的學長（聚餐現場）",
      text: "迎新聚餐上，一位學長為了炒熱氣氛，當眾指著你笑說：「欸你看他一臉邊緣人樣子，該不會大學四年都交不到朋友吧哈哈哈！」全桌安靜了兩秒。",
      cardsA: [
        { id: "53A1", role: "best", text: "保持平靜微笑，直視對方說：「學長，拿別人長相或交友狀況開這種玩笑，我覺得不太舒服。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 9, ledger: 0, os: "「糟了，我剛才真的太過火了，他語氣這麼穩反而顯得我很沒水準…」", note: "不陪笑也不暴走，用『我訊息』直接指出越界，是最具分量的愛語界線。" },
        { id: "53A2", role: "funny", text: "「學長你這算命功力要收費嗎？我剛好今天沒帶零錢包喔！」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: 1, safety: 2, ledger: 0, os: "「哈哈我免費幫你算啦，看來你真的很有邊緣人潛力！」", note: "自嘲搞笑雖能暫時緩解尷尬，卻讓對方以為你不介意、下次照樣拿你開刀。" },
        { id: "53A3", role: "funny", text: "「別這樣，我這叫『低耗電高質感氣質』，不是邊緣，是省電模式！」", lights: { zhen: 1, shan: 2, shi: 1, yi: 0 }, energy: 1, safety: 3, ledger: 0, os: "「哈哈這個好笑！以後就叫你省電哥好了！」", note: "機智幽默沒錯，但沒有明確阻止人身攻擊，可能反而多了一個討厭的綽號。" },
        { id: "53A4", role: "subtle", text: "尷尬跟著大笑：「哈哈哈對啊學長超準的，我平常真的很宅啦沒關係！」", lights: { zhen: 0, shan: 1, shi: 1, yi: 0 }, energy: -9, safety: 1, ledger: 2, os: "「他自己都笑得這麼開心，看來開他玩笑最安全！」", note: "用討好陪笑換取現場不冷場，結果是把自己的尊嚴交出去讓人反覆踩踏。" },
        { id: "53A5", role: "subtle", text: "「學長你這樣靠貶低學弟妹來找優越感，才比較像交不到真心朋友吧？」", lights: { zhen: 1, shan: 0, shi: 0, yi: 1 }, energy: -6, safety: -10, ledger: 0, os: "「開個玩笑而已這麼嗆喔？新人現在都這麼難搞嗎？」", note: "以惡意回敬惡意雖然當下很爽，但會讓整桌氣氛結冰且消耗自己大量情緒。" },
        { id: "53A6", role: "subtle", text: "低頭猛喝麥茶假裝沒聽到，心裡難受得要命卻一句話都不敢回。", lights: { zhen: 0, shan: 1, shi: 1, yi: 0 }, energy: -8, safety: -3, ledger: 2, os: "「哇他真的超安靜超好欺負的哈哈哈！」", note: "沉默吞忍只會讓愛起哄的人覺得沒阻力，自己回家還會反覆內耗。" }
      ],
      cardsB: [
        { id: "53B1", role: "best", text: "「我知道你可能想炒熱氣氛，但我們換個話題聊吧——這道三杯杏鮑菇滿好吃的，大家吃過了嗎？」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 5, safety: 9, ledger: 0, os: "「他既有原則又願意給台階下，我以後真的要尊重他一點。」", note: "立好界線後主動轉移話題，既不讓對方難堪到翻臉，也徹底終結惡意玩笑。" },
        { id: "53B2", role: "funny", text: "「罰學長幫大家一人倒一杯烏龍茶，今天這回合我就當作沒聽到！」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: 1, safety: 2, ledger: 0, os: "「哈哈倒茶小事啦，那我再講一個更好笑的！」", note: "用玩笑輕輕放過，對方可能沒意識到你真的在意這條界線。" },
        { id: "53B3", role: "funny", text: "「我宣布今天桌上的笑話配額已用完，接下來改播純音樂吃飯時間！」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: 1, safety: 2, ledger: 0, os: "「哈哈好啦好啦先吃飯！」", note: "輕鬆帶過，但少了把底線講明白的清晰度。" },
        { id: "53B4", role: "subtle", text: "「沒事啦大家繼續玩，我沒有生氣，真的不用在意我！」", lights: { zhen: 0, shan: 1, shi: 1, yi: 0 }, energy: -7, safety: 2, ledger: 2, os: "「太好了他真的不介意，下次聚餐繼續這樣鬧他！」", note: "急著幫對方開脫、否認自己的不舒服，是最常見的委屈型討好。" },
        { id: "53B5", role: "subtle", text: "「你現在當著大家的面跟我道歉，不然這頓飯我吃不下去了！」", lights: { zhen: 2, shan: 0, shi: 0, yi: 0 }, energy: -7, safety: -10, ledger: 1, os: "「有必要在迎新聚餐搞得這麼僵嗎？」", note: "逼對方在眾目睽睽下低頭容易引發防衛反彈，反而讓場面更耗電。" },
        { id: "53B6", role: "subtle", text: "「其實心理學研究說愛拿別人開玩笑的人內心都很自卑，學長你還好嗎？」", lights: { zhen: 0, shan: 0, shi: 1, yi: 1 }, energy: -5, safety: -9, ledger: 0, os: "「你在跟我講什麼大道理，陰陽怪氣的！」", note: "包裝成關心的反酸，本質仍是隱性攻擊，會讓衝突升級。" }
      ]
    },
    {
      id: 54,
      pool: "boundary",
      label: "宿舍生活・惡意佔便宜",
      category: "堅定界線｜勝益語",
      title: "《室友偷用物品還理直氣壯反咬》",
      sender: "愛佔便宜的室友（宿舍內）",
      text: "你發現室友沒問過就拿走你剛買的全新沐浴乳跟零食，開口提醒時他反而翻白眼說：「住同一間連這點東西都要計較喔？你怎麼這麼小氣啊！」",
      cardsA: [
        { id: "54A1", role: "best", text: "語氣平穩地說：「這不是小不小氣的問題，私人物品使用前先經過同意，是室友之間最基本的尊重。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 8, ledger: 0, os: "「他完全沒被我『小氣』這兩個字激到，講的道理我也沒辦法回嘴…」", note: "不被『小氣』的標籤綁架，直接把焦點拉回『知情同意』的客觀原則。" },
        { id: "54A2", role: "funny", text: "「既然你這麼大方，那你桌上那台最新筆電我等一下也先借去跑個三天演算喔！」", lights: { zhen: 1, shan: 1, shi: 0, yi: 0 }, energy: 1, safety: 1, ledger: 0, os: "「筆電跟一包餅乾能比嗎？你很愛扯欸！」", note: "類比好笑又解氣，但容易變成價值高低的無意義爭辯。" },
        { id: "54A3", role: "funny", text: "「我這個人平常走小資路線，每擠一下沐浴乳我心裡都會響起收銀機的叮咚聲！」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「哈哈那我下次擠小力一點好了！」", note: "自嘲化解尷尬，但對方只會當你在開玩笑、繼續隨便拿。" },
        { id: "54A4", role: "subtle", text: "「沒有啦我不是小氣，只是我這週生活費比較緊，不然零食給你吃，沐浴乳留給我好不好？」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: -8, safety: 3, ledger: 2, os: "「喔喔原來是這樣，那零食我就不客氣囉！」", note: "一被貼『小氣』標籤就慌忙解釋讓步，正中對方的情緒勒索。" },
        { id: "54A5", role: "subtle", text: "「未經同意拿別人東西就叫偷！你家都沒教過什麼是界線嗎？」", lights: { zhen: 1, shan: 0, shi: 0, yi: 1 }, energy: -7, safety: -10, ledger: 0, os: "「罵我小偷還牽拖我家人，你想吵架是不是！」", note: "直接上升到人身與家庭攻擊，只會讓同住屋簷下徹底撕破臉。" },
        { id: "54A6", role: "subtle", text: "「算了算了，反正也沒多少錢，你喜歡就拿去用吧。」", lights: { zhen: 0, shan: 1, shi: 1, yi: 0 }, energy: -8, safety: 4, ledger: 2, os: "「太好講話了，以後缺什麼直接拿他的就好。」", note: "假裝大度吞下去，換來的是無止境的越界與每天回宿舍的委屈。" }
      ],
      cardsB: [
        { id: "54B1", role: "best", text: "「我的物品之後會固定放書桌右側抽屜，沒有先問過都請不要拿；如果偶爾急用先講一聲，我方便就會借。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 5, safety: 8, ledger: 0, os: "「規則劃得清清楚楚，我以後還是乖乖自己買好了。」", note: "清楚定義物理空間與借用規則，有界線又保有基本室友禮節。" },
        { id: "54B2", role: "funny", text: "「我決定明天去買一張『本區設有紅外線警報』的貼紙貼在我的櫃子上！」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: 1, safety: 2, ledger: 0, os: "「哈哈你很幼稚欸！」", note: "幽默收尾，但沒把真正的使用規則說死。" },
        { id: "54B3", role: "funny", text: "「不然我們宿舍成立一個公用物資基金會，你先當創會會長出資一半！」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「免了免了，我才沒錢！」", note: "好笑歸好笑，但還沒明確禁止他再動你的私人物品。" },
        { id: "54B4", role: "subtle", text: "「那你這次用的我就當請你，但下次真的要先跟我說一聲喔拜託！」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: -5, safety: 3, ledger: 2, os: "「好啦下次會講（心裡想：反正講了你也一定會借）。」", note: "用『拜託』的姿態要求對方尊重你的所有權，底氣不足容易再犯。" },
        { id: "54B5", role: "subtle", text: "什麼都不說，明天買一把超大號密碼鎖把櫃子鎖死，從此見面都臭臉冷戰。", lights: { zhen: 1, shan: 0, shi: 0, yi: 1 }, energy: -7, safety: -8, ledger: 2, os: "「防我像防賊一樣，超無聊！」", note: "不溝通直接冷戰，每天同寢室的空氣都會極度耗電。" },
        { id: "54B6", role: "subtle", text: "「你如果真的缺日用品我可以借你錢去買，不要用拿的好不好？」", lights: { zhen: 1, shan: 1, shi: 0, yi: 1 }, energy: -5, safety: -6, ledger: 1, os: "「誰缺你那點錢啊，講得好像我很窮一樣！」", note: "看似體貼卻帶有居高臨下的暗示，反而更容易激怒愛面子的室友。" }
      ]
    },
    {
      id: 55,
      pool: "boundary",
      label: "打工現場・無理奧客",
      category: "堅定界線｜勝益語",
      title: "《故意找碴拍桌要求免單的客人》",
      sender: "無理取鬧的客人（櫃檯前）",
      text: "你在蔬食飲料店打工，客人已經喝掉三分之二杯，突然走回櫃檯大聲拍桌：「這杯太甜了我根本沒辦法喝！你們做這麼難喝還敢收錢，現在立刻免費幫我重做一杯大杯的！」",
      cardsA: [
        { id: "55A1", role: "best", text: "站穩語速、不卑不亢地說：「不好意思這杯甜度不合您口味，不過依門市規定，已飲用超過一半的飲品無法免費整杯重做。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 8, ledger: 0, os: "「咦，工讀生沒有被我拍桌嚇到，口氣這麼穩還直接搬出規定…」", note: "保持基本服務禮儀但不向惡意施壓低頭，直接把界線歸因於客觀規範。" },
        { id: "55A2", role: "funny", text: "「天啊您已經忍痛喝掉三分之二了，您的味蕾耐力真的太令人佩服了！」", lights: { zhen: 1, shan: 0, shi: 0, yi: 0 }, energy: 1, safety: -2, ledger: 0, os: "「你在諷刺我貪小便宜嗎？叫你們店長出來！」", note: "機智吐槽對付惡意奧客只會瞬間點燃戰火，讓自己陷入更大的麻煩。" },
        { id: "55A3", role: "funny", text: "「這杯的甜度今天可能剛好跟您的心情不太搭，要不要先喝口白開水壓壓驚？」", lights: { zhen: 1, shan: 1, shi: 0, yi: 0 }, energy: 0, safety: 0, ledger: 0, os: "「少跟我扯心情，我現在就要一杯新的！」", note: "幽默打岔在對方情緒高漲時毫無幫助，還會被當作敷衍。" },
        { id: "55A4", role: "subtle", text: "嚇得趕緊九十度鞠躬：「對不起對不起都是我的錯！我現在立刻自己貼錢幫您重做一杯大杯的！」", lights: { zhen: 0, shan: 1, shi: 1, yi: 0 }, energy: -10, safety: 4, ledger: 2, os: "「哼，果然拍桌就有效，下次再來這招！」", note: "過度恐慌討好甚至自掏腰包，既委屈自己又破壞店家規矩。" },
        { id: "55A5", role: "subtle", text: "「你明明喝掉大半杯才來凹免單，後面排隊的人都在看你這樣不會不好意思嗎？」", lights: { zhen: 2, shan: 0, shi: 0, yi: 0 }, energy: -7, safety: -10, ledger: 0, os: "「你敢當眾羞辱客人？我要投訴總公司還要拍影片上網！」", note: "當眾揭穿羞辱雖然事實正確，但會讓衝突失控、害自己承擔客訴風險。" },
        { id: "55A6", role: "subtle", text: "「可是剛剛點餐時您自己說要全糖的啊，發票上面都印得清清楚楚欸…」", lights: { zhen: 2, shan: 1, shi: 0, yi: 1 }, energy: -4, safety: -5, ledger: 0, os: "「我說全糖誰知道你們家全糖這麼死甜！推責任給客人喔？」", note: "急著辯論『是誰的錯』會陷入無限爭執，不如直接回到可提供的處理方案。" }
      ],
      cardsB: [
        { id: "55B1", role: "best", text: "「我可以免費幫您在剩下的飲料裡加冰塊或無糖茶稀釋調整；若需要全新一杯則需重新結帳，請問您要選哪一種？若需進一步反映我也能請店長協助。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 5, safety: 8, ledger: 0, os: "「方案合理也沒破綻，再吵下去也沒好處，算了加無糖茶好了。」", note: "提供合規的有限協助＋把超出權限的衝突交給店長，專業又極度省電。" },
        { id: "55B2", role: "funny", text: "「還是我幫您把剩下的三分之一倒進冰塊裡，免費升級成『清爽冰沙特調』？」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: 1, safety: 2, ledger: 0, os: "「我才不要喝什麼特調，認真一點好不好！」", note: "想用搞笑圓場，但對無理取鬧的客人容易顯得不夠嚴肅。" },
        { id: "55B3", role: "funny", text: "「我現在手速很快，可以幫您再畫一顆笑臉在杯身上補償一下！」", lights: { zhen: 1, shan: 1, shi: 0, yi: 0 }, energy: 0, safety: 0, ledger: 0, os: "「誰要你的笑臉啊！別敷衍我！」", note: "好笑的冷處理在現場只會火上加油。" },
        { id: "55B4", role: "subtle", text: "「好啦今天算我破例幫您重做一杯中杯的，但您不要跟別人講喔…」", lights: { zhen: 0, shan: 1, shi: 1, yi: 0 }, energy: -7, safety: 4, ledger: 2, os: "「下次來我還要找這個工讀生破例！」", note: "私下破例討好看似息事寧人，實則留下後患且對守規矩的客人不公平。" },
        { id: "55B5", role: "subtle", text: "「沒辦法就是沒辦法，你站這裡會擋到後面客人點餐，請你離開。」", lights: { zhen: 2, shan: 0, shi: 1, yi: 0 }, energy: -5, safety: -9, ledger: 0, os: "「態度這麼差還趕客人！我今天不走了！」", note: "生硬趕人雖劃出界線，但少了合理方案與緩衝，反而讓對方更想賴著不走。" },
        { id: "55B6", role: "subtle", text: "眼眶泛紅低頭不說話，轉身直接躲進後場把現場丟給旁邊同事。", lights: { zhen: 0, shan: 1, shi: 0, yi: 1 }, energy: -8, safety: -6, ledger: 1, os: "「講兩句就跑進去躲，這家店怎麼回事？」", note: "直接逃離現場雖暫時躲開壓力，但會把火燒到同事身上且讓自己內耗更深。" }
      ]
    },
    {
      id: 56,
      pool: "boundary",
      label: "校園學習・惡意伸手牌",
      category: "堅定界線｜勝益語",
      title: "《想抄作業被拒就情緒勒索》",
      sender: "平常沒往來的同學（私訊）",
      text: "期中個人報告截止前三小時，平常根本沒講過話的同學私訊你：「欸把你寫好的報告傳給我參考一下啦，反正我會改字不會被抓。你不借我就是見死不救喔，大家同系一場不要這麼自私！」",
      cardsA: [
        { id: "56A1", role: "best", text: "「這份報告需要查重比對，而且我自己的原則是不外傳個人作業原檔，所以我沒辦法借你。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 8, ledger: 0, os: "「居然完全不被我說自私影響，口氣還這麼乾脆，看來只能找別人或自己寫了…」", note: "不辯解『我沒有自私』，直接說出風險與個人原則，乾淨俐落拒絕。" },
        { id: "56A2", role: "funny", text: "「我的報告寫得超像外星文，借你參考只會害我們兩個一起被教授送去重修火星語！」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: 1, safety: 2, ledger: 0, os: "「沒關係啦我看得懂外星文，快傳給我啦！」", note: "搞笑婉拒留了模糊空間，厚臉皮的人只會順著話繼續盧。" },
        { id: "56A3", role: "funny", text: "「江湖救急可以，但學術誠信的大門上面貼了封條，我手太短撕不開！」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: 1, safety: 2, ledger: 0, os: "「別講幹話了啦，趕快傳檔案！」", note: "好笑歸好笑，但沒給出明確的最終底線。" },
        { id: "56A4", role: "subtle", text: "「我真的不是自私啦！只是我怕被老師發現…不然我先把前兩頁傳給你，你千萬要改掉喔！」", lights: { zhen: 1, shan: 1, shi: 0, yi: 0 }, energy: -9, safety: 3, ledger: 2, os: "「耶！盧一下就拿到前兩頁了，待會再跟他要後兩頁！」", note: "害怕被貼『自私』標籤就交出部分檔案，把抄襲風險全攬在自己身上。" },
        { id: "56A5", role: "subtle", text: "「平常翹課打遊戲不寫作業，現在剩三小時才來道德綁架我，你自己不覺得丟臉嗎？」", lights: { zhen: 2, shan: 0, shi: 0, yi: 0 }, energy: -6, safety: -10, ledger: 0, os: "「不借就不借，順便教訓我幹嘛，書呆子毛一堆！」", note: "說的雖是事實，但斥責對方只會引來惡意回嗆，浪費自己的寶貴時間。" },
        { id: "56A6", role: "subtle", text: "假裝沒看到訊息不讀不回，結果整個晚上焦慮到一直偷看對方有沒有又傳訊息罵你。", lights: { zhen: 0, shan: 1, shi: 1, yi: 0 }, energy: -7, safety: -3, ledger: 1, os: "「故意裝死不回喔？真現實！」", note: "不敢明說拒絕而逃避，反而讓自己在內心上演好幾小時的小劇場。" }
      ],
      cardsB: [
        { id: "56B1", role: "best", text: "「原檔不能給，但課本第三章跟老師上次給的範例架構對這題很有幫助，祝你趕稿順利，我先去忙囉。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 5, safety: 8, ledger: 0, os: "「好吧他都指了方向也把話說死了，我還是自己硬寫吧。」", note: "拒絕得寸進尺的同時給出無害的公開方向，然後乾脆結束對話，完全零內耗。" },
        { id: "56B2", role: "funny", text: "「我這裡可以免費贊助你三句精神加油：你可以的、加油、快打字！」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: 1, safety: 1, ledger: 0, os: "「少煩我了啦，我要沒時間了！」", note: "輕鬆搞笑，但對方可能會覺得你在幸災樂禍。" },
        { id: "56B3", role: "funny", text: "「建議你現在立刻泡一杯超濃黑咖啡，開啟大學生最後三小時的潛能模式！」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「我已經喝兩杯了還是寫不出來啦！」", note: "有趣的閒聊，沒幫忙把這段對話乾淨收尾。" },
        { id: "56B4", role: "subtle", text: "「對不起真的幫不上忙，改天我請你喝飲料賠罪好不好？」", lights: { zhen: 0, shan: 1, shi: 0, yi: 0 }, energy: -7, safety: 2, ledger: 2, os: "「嗯那改天請我喝星巴克喔。」", note: "守住正當界線完全不需要『賠罪』，過度討好反而顛倒是非。" },
        { id: "56B5", role: "subtle", text: "「以後記得期初就要規劃進度，每次都臨時抱佛腳對你未來出社會很不好喔。」", lights: { zhen: 2, shan: 1, shi: 0, yi: 0 }, energy: -4, safety: -8, ledger: 0, os: "「又不是我爸媽，講這麼多大道理幹嘛！」", note: "在對方火燒屁股時開始說教，既沒幫助又徒增彼此厭煩。" },
        { id: "56B6", role: "subtle", text: "「不然你把題目拍給我看，我幫你把大綱跟重點先打好再傳給你？」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: -8, safety: 5, ledger: 2, os: "「太棒了！幫我打詳細一點喔謝啦！」", note: "拒絕抄原檔卻變成免費代寫大綱，還是掉進了討好耗電的陷阱。" }
      ]
    },
    {
      id: 57,
      pool: "boundary",
      label: "校園社交・惡意散播謠言",
      category: "堅定界線｜勝益語",
      title: "《有人在系上亂傳你的不實八卦》",
      sender: "愛嚼舌根的同學（走廊碰面）",
      text: "你發現某位同學到處跟別人亂講你「跟系學會鬧翻、故意退組害活動開天窗」，正好在走廊遇到他，他還裝沒事笑嘻嘻跟你打招呼：「嗨～最近忙嗎？」",
      cardsA: [
        { id: "57A1", role: "best", text: "停下腳步平靜地說：「剛好遇到你，我聽說你最近在跟其他人聊我退出系學會的事，而且內容跟事實不太一樣。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 8, ledger: 0, os: "「慘了，他居然直接平靜點破，完全沒給我裝傻的空間…」", note: "不裝沒事也不發飆，直接把暗地裡的惡意攤在陽光下，是最省電的止謠方式。" },
        { id: "57A2", role: "funny", text: "「超忙的啊！忙著追你在系上幫我連載的架空小說，請問下一集什麼時候更新？」", lights: { zhen: 1, shan: 0, shi: 1, yi: 0 }, energy: 1, safety: -2, ledger: 0, os: "「你在講什麼啊？誰幫你連載了，神經病喔！」", note: "諷刺很有創意，但對方只會裝無辜反咬你莫名其妙。" },
        { id: "57A3", role: "funny", text: "「最近忙著幫自己澄清沒有害活動開天窗，這份兼職工資還挺低的！」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: 1, safety: 1, ledger: 0, os: "「哈哈是喔，系上八卦本來就很多嘛！」", note: "講得太像玩笑，對方順勢裝無辜就能輕鬆滑過去。" },
        { id: "57A4", role: "subtle", text: "勉強擠出笑容說：「哈哈還好啦最近滿忙的，你呢？」轉身回宿舍氣到睡不著。", lights: { zhen: 0, shan: 1, shi: 1, yi: 0 }, energy: -9, safety: 2, ledger: 2, os: "「看來他還不知道我在傳他的事，繼續聊應該沒差。」", note: "為了表面和平而假裝沒事，只會縱容不實謠言繼續傷害你的名聲。" },
        { id: "57A5", role: "subtle", text: "在走廊大吼：「你少在那邊裝好人！到處造謠抹黑我很好玩嗎？你怎麼這麼噁心！」", lights: { zhen: 1, shan: 0, shi: 0, yi: 0 }, energy: -8, safety: -10, ledger: 0, os: "「大家快來看喔，他突然在走廊發瘋罵人！」", note: "公開失控反而坐實了對方口中『你很難相處』的抹黑劇本。" },
        { id: "57A6", role: "subtle", text: "「我是不是之前有哪裡得罪你啊？如果有做不好的地方我可以跟你道歉，拜託別再亂講了…」", lights: { zhen: 0, shan: 1, shi: 0, yi: 0 }, energy: -9, safety: 1, ledger: 2, os: "「哈哈原來他這麼怕被講話喔，真是軟柿子。」", note: "明明是對方造謠卻反過來低頭求饒，會讓惡意者更有掌控感。" }
      ],
      cardsB: [
        { id: "57B1", role: "best", text: "「我是提前兩週交接完畢才因課業退出，都有紀錄可查。以後關於我的事若不清楚可以直接問我，請不要再轉述不實的版本。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 5, safety: 8, ledger: 0, os: "「他有紀錄又這麼冷靜，我真的不能再亂講下去了…」", note: "陳述可驗證事實＋提出明確停止要求，既維護尊嚴又沒留把柄。" },
        { id: "57B2", role: "funny", text: "「下次要當我的發言人記得先來領正確新聞稿，不然收視率會掉喔！」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: 1, safety: 2, ledger: 0, os: "「哈哈好啦誤會一場嘛！」", note: "用幽默給台階雖然輕鬆，但力道稍弱，可能沒能真正震懾對方。" },
        { id: "57B3", role: "funny", text: "「放心啦我現在名聲已經這麼戲劇化了，下次記得幫我加一點武打戲比較精彩！」", lights: { zhen: 1, shan: 1, shi: 0, yi: 0 }, energy: 0, safety: 1, ledger: 0, os: "「哈哈你想像力也很豐富耶！」", note: "自嘲雖顯得大度，卻沒明確制止對方繼續造謠。" },
        { id: "57B4", role: "subtle", text: "「沒關係啦可能是你聽別人講錯了，我沒有怪你，就這樣過去吧。」", lights: { zhen: 0, shan: 1, shi: 1, yi: 0 }, energy: -6, safety: 3, ledger: 2, os: "「太好了，反正他也沒追究！」", note: "過早替造謠者找台階，對方既不會澄清也不會收斂。" },
        { id: "57B5", role: "subtle", text: "「你再亂講一次我就發 Dcard 公開你的名字，讓全校看看你的真面目！」", lights: { zhen: 1, shan: 0, shi: 0, yi: 1 }, energy: -7, safety: -10, ledger: 1, os: "「威脅我喔？那我先發文說你霸凌我！」", note: "威脅上網公審會把事情推向失控的網路大戰，耗盡所有心力。" },
        { id: "57B6", role: "subtle", text: "「算了反正清者自清，我也不用跟你多說什麼。」轉頭默默走掉。", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: -5, safety: -1, ledger: 1, os: "「哼，不敢反駁就是心虛嘛！」", note: "只丟一句清者自清卻沒講出正確事實，有時反而會被曲解。" }
      ]
    },
    {
      id: 58,
      pool: "boundary",
      label: "校園互動・情緒操控",
      category: "堅定界線｜勝益語",
      title: "《用絕交威脅你立刻幫他跑腿》",
      sender: "控制欲強的朋友（語音訊息）",
      text: "你正在圖書館準備明天的重要期中考，一位朋友連打三通電話要你現在騎車去幫他拿網購包裹，你說在念書，他語氣瞬間轉冷：「喔，原來考試比我還重要，你如果不幫我，以後就別當朋友了。」",
      cardsA: [
        { id: "58A1", role: "best", text: "「聽起來你現在拿包裹有點趕，但我明天有重要考試真的走不開；用『不當朋友』來要求幫忙，我沒辦法接受。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 8, ledger: 0, os: "「咦，以前只要說絕交他就會立刻答應，這次居然直接點破我不行這樣講…」", note: "看清情緒勒索而不接招，同時尊重彼此的處境，溫柔但極具力量。" },
        { id: "58A2", role: "funny", text: "「我們的友誼竟然只值一件超商包裹的運費嗎？這市場行情跌太快了吧！」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: 1, safety: 2, ledger: 0, os: "「別開玩笑了，你到底要不要幫我拿？」", note: "幽默反吐槽很準，但對方還在情緒上時只會繼續施壓。" },
        { id: "58A3", role: "funny", text: "「我現在被書桌上的微積分綁架了，除非你先來幫我解三題，不然我出不去！」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「那你先出來十分鐘幫我拿完再回去解啊！」", note: "輕鬆推託沒點破『絕交威脅』的越界，對方會繼續得寸進尺。" },
        { id: "58A4", role: "subtle", text: "「不要生氣啦！對不起對不起，我現在立刻收書包騎車過去幫你拿，別說不當朋友嘛！」", lights: { zhen: 0, shan: 1, shi: 0, yi: 0 }, energy: -10, safety: 3, ledger: 2, os: "「哼，這才像話嘛，下次也要這麼乖喔！」", note: "向絕交威脅投降，只會教會對方『每次威脅就能控制你』。" },
        { id: "58A5", role: "subtle", text: "「好啊不當就不當！你這種只會使喚人的公主病朋友我早就受夠了！」", lights: { zhen: 1, shan: 0, shi: 0, yi: 0 }, energy: -8, safety: -10, ledger: 0, os: "「終於露出真面目了！虧我還把你當好朋友！」", note: "被激怒後貼標籤開罵，雖守住考試時間卻把自己拖進劇烈內耗。" },
        { id: "58A6", role: "subtle", text: "「我真的不是覺得你沒考試重要啦…只是這科被當我會延畢，拜託你體諒我這一次好不好？」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: -6, safety: 1, ledger: 1, os: "「那你考完記得請我吃飯補償喔！」", note: "過度解釋求諒解，無形中承認了『沒幫你跑腿是我的錯』。" }
      ],
      cardsB: [
        { id: "58B1", role: "best", text: "「我現在會把手機開靜音專心念書，你可以找其他有空的朋友或改期領取；等彼此冷靜、考完試後我們再好好聊。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 5, safety: 8, ledger: 0, os: "「他直接開靜音守住自己的事，看來這次真的不能靠發脾氣逼他了。」", note: "說完界線立刻執行（開靜音），不陪演情緒拉扯劇，省電又清醒。" },
        { id: "58B2", role: "funny", text: "「不然我先幫你念一段祈禱包裹不會被退貨的咒語，剩下的我考完再說！」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: 1, safety: 1, ledger: 0, os: "「都什麼時候了還在耍寶！」", note: "幽默輕鬆，但沒交代清楚你接下來的聯絡界線。" },
        { id: "58B3", role: "funny", text: "「如果我們友誼真的暫停營業，記得幫我留一張復業折價券喔！」", lights: { zhen: 1, shan: 1, shi: 0, yi: 0 }, energy: 1, safety: 0, ledger: 0, os: "「你根本不在乎我嘛！」", note: "開玩笑回應絕交威脅，容易讓對方更抓狂。" },
        { id: "58B4", role: "subtle", text: "「那我明天考完試立刻幫你拿、順便送去你宿舍門口，這樣可以嗎？」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: -6, safety: 4, ledger: 2, os: "「好吧算你識相，記得順便買杯無糖綠！」", note: "雖然保住了今晚念書，但急著用加碼補償來安撫對方，帳本悄悄翻頁。" },
        { id: "58B5", role: "subtle", text: "「你這樣情緒勒索真的很不成熟，建議你去看看心理學的書學一下什麼叫邊界感。」", lights: { zhen: 2, shan: 0, shi: 0, yi: 0 }, energy: -5, safety: -9, ledger: 0, os: "「少在那邊高高在上教訓我！」", note: "拿專業名詞說教只會刺激對方防衛，無助於穩定局勢。" },
        { id: "58B6", role: "subtle", text: "嘴上說沒空，但怕他真的絕交，整個晚上邊念書邊傳十幾條安慰訊息安撫他。", lights: { zhen: 0, shan: 1, shi: 0, yi: 0 }, energy: -9, safety: 2, ledger: 2, os: "「再冷淡他一下，他就會更乖了。」", note: "人沒離開圖書館，心卻完全被對方綁架，書沒念進去電量也歸零。" }
      ]
    },
    {
      id: 59,
      pool: "boundary",
      label: "校園空間・無視他人權益",
      category: "堅定界線｜勝益語",
      title: "《自習室開擴音還嗆你管太多》",
      sender: "開擴音看影片的同學（自習室）",
      text: "期中考週的安靜自習室裡，隔壁桌同學開著手機擴音大聲看短影音。你好聲提醒他戴耳機，他卻不耐煩瞪你一眼說：「我音量已經調很小了欸，嫌吵不會自己回家念喔？」",
      cardsA: [
        { id: "59A1", role: "best", text: "語氣平穩、音量放低但堅定地說：「這裡是安靜自習區，依規定觀看影片需要配戴耳機，聲音已經影響到周圍的人。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 8, ledger: 0, os: "「他口氣很冷靜又講規定，旁邊好幾個人也在看我，好像真的站不住腳…」", note: "不被對方嗆聲激怒，用冷靜語氣與公共規範站穩立場。" },
        { id: "59A2", role: "funny", text: "「你剛剛那部影片的配樂超洗腦，我現在滿腦子都是旋律，快考不出經濟學了！」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: 1, safety: 2, ledger: 0, os: "「哈哈這部很好笑吧？我調小聲一格啦！」", note: "幽默化解火藥味，但對方可能只調小一格繼續開擴音。" },
        { id: "59A3", role: "funny", text: "「如果這區改建成免費電影院，我是不是也要去櫃檯補買爆米花？」", lights: { zhen: 1, shan: 0, shi: 0, yi: 0 }, energy: 1, safety: -1, ledger: 0, os: "「講什麼風涼話啊，有病喔！」", note: "諷刺幽默面對已經不耐煩的對象，容易引爆正面衝突。" },
        { id: "59A4", role: "subtle", text: "「喔喔不好意思打擾你了，那沒關係你繼續看，我戴耳塞就好…」", lights: { zhen: 0, shan: 1, shi: 1, yi: 0 }, energy: -7, safety: 2, ledger: 2, os: "「哼，果然兇一下就乖乖退讓了！」", note: "在對方明顯違規時反而道歉退讓，既忍氣吞聲又助長歪風。" },
        { id: "59A5", role: "subtle", text: "「你是不識字沒看到牆上寫保持安靜嗎？全場就你最沒公德心！」", lights: { zhen: 2, shan: 0, shi: 0, yi: 0 }, energy: -7, safety: -10, ledger: 0, os: "「你再罵一句試試看！我們出去講！」", note: "貼『沒公德心』標籤會瞬間引爆自習室大吵，害自己也沒辦法念書。" },
        { id: "59A6", role: "subtle", text: "故意把自己的筆袋重重摔在桌上發出巨響，然後死盯著他看。", lights: { zhen: 0, shan: 0, shi: 1, yi: 1 }, energy: -6, safety: -8, ledger: 1, os: "「摔東西給誰看啊？那我開更大聲！」", note: "被動攻擊只會讓對立升級，雙方都在比誰更沒風度。" }
      ],
      cardsB: [
        { id: "59B1", role: "best", text: "「如果你沒帶耳機，麻煩切換靜音或移步到一樓討論區；若繼續開擴音，我會請館員過來協助處理。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 5, safety: 8, ledger: 0, os: "「找館員來我也理虧，算了直接轉靜音吧。」", note: "提供合規做法＋平靜告知求助管理者的界線，不與惡意糾纏最省電。" },
        { id: "59B2", role: "funny", text: "「不然我們猜拳，你輸了就靜音，我輸了我就把這本原文書唸給你聽！」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: 1, safety: 2, ledger: 0, os: "「誰要跟你猜拳啊，無聊！」", note: "好笑歸好笑，面對不講理的人反而顯得沒有威信。" },
        { id: "59B3", role: "funny", text: "「我剛好帶了一副沒拆封的耳塞，要不要現場跟你交換五分鐘的安靜？」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「不用啦我自己看我的！」", note: "善意搞笑，但無法真正解決開擴音的問題。" },
        { id: "59B4", role: "subtle", text: "心想多一事不如少一事，默默收拾所有書本換去最角落的位子，氣到半小時看不進書。", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: -6, safety: 1, ledger: 1, os: "「哈哈自己走了，真清靜！」", note: "換位子雖避免衝突，但若因害怕退縮而悶氣半天，其實也很耗電。" },
        { id: "59B5", role: "subtle", text: "拿出手機對著他錄影說：「你繼續放啊，我現在就拍下來寄給學務處！」", lights: { zhen: 1, shan: 0, shi: 0, yi: 1 }, energy: -7, safety: -10, ledger: 0, os: "「你拍什麼拍！把手機給我刪掉！」", note: "舉手機錄影極易引發肢體衝突，直接請館員處理安全又有效得多。" },
        { id: "59B6", role: "subtle", text: "「大家都是大學生要考試，互相體諒一下好不好，拜託啦！」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: -4, safety: 0, ledger: 1, os: "「我就已經很小聲了，還要我怎樣？」", note: "用哀求取代規則界線，面對難搞對象往往效果有限。" }
      ]
    },
    {
      id: 60,
      pool: "boundary",
      label: "校園金錢・賴帳反嗆",
      category: "堅定界線｜勝益語",
      title: "《欠錢不還還反過來酸你愛計較》",
      sender: "欠款兩個月的同學（私訊）",
      text: "兩個月前社團慶功宴你幫某位同學先代墊了 650 元餐費，催了三次他都不還，今天你再傳訊息提醒，他回：「才六百多塊一直催，你是最近很缺錢嗎？改天有空就會轉啦，煩不煩！」",
      cardsA: [
        { id: "60A1", role: "best", text: "「這跟缺不缺錢無關，650 元是兩個月前幫你代墊的餐費，按時結清本來就是雙方的約定。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 4, safety: 8, ledger: 0, os: "「糟糕，拿缺錢激他完全沒用，我確實拖了兩個月理虧…」", note: "徹底免疫『你很缺錢嗎』的羞辱式轉移焦點，穩穩把責任還給對方。" },
        { id: "60A2", role: "funny", text: "「對啊我超缺的，我錢包現在每天都在唱空城計，急需那 650 元進帳救駕！」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: 1, safety: 2, ledger: 0, os: "「哈哈原來真的這麼缺喔，那我下個月領零用錢再轉啦！」", note: "自嘲雖不傷和氣，但反而讓對方覺得可以繼續拖延。" },
        { id: "60A3", role: "funny", text: "「系統溫馨提醒：您的 650 元體驗期已滿六十天，再不續約將自動轉成每日一則貼圖問候！」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: 1, safety: 2, ledger: 0, os: "「哈哈別發貼圖啦，我有空就轉！」", note: "客服梗好笑，但欠錢的人最愛回『有空就轉』繼續拖。" },
        { id: "60A4", role: "subtle", text: "「沒有啦我不是嫌煩或催你，只是怕你忘記…如果你最近手頭不方便，那先不用急沒關係！」", lights: { zhen: 0, shan: 1, shi: 1, yi: 0 }, energy: -8, safety: 4, ledger: 2, os: "「太好了又過關了，過陣子他應該就不好意思再要了吧！」", note: "一被兇就退縮說『不用急』，等於親手幫賴帳者簽了無限期展延。" },
        { id: "60A5", role: "subtle", text: "「欠錢還比債主大聲？我看你是根本沒打算還吧，人品怎麼這麼差！」", lights: { zhen: 2, shan: 0, shi: 0, yi: 0 }, energy: -7, safety: -10, ledger: 0, os: "「罵我人品差？那我偏不還了，看你能拿我怎樣！」", note: "情緒開罵雖痛快，但很容易讓厚臉皮的人順理成章擺爛不還。" },
        { id: "60A6", role: "subtle", text: "覺得被酸得好丟臉，決定這 650 元認賠當作買教訓，從此封鎖對方不再往來。", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: -6, safety: -2, ledger: 2, os: "「太讚了，罵一句煩就省了六百五！」", note: "雖然遠離了損友，但白白吞下惡意與損失，心裡還是留了一筆悶帳。" }
      ],
      cardsB: [
        { id: "60B1", role: "best", text: "「帳號再貼一次在下面，請在這週五晚上十點前轉帳完成並截圖給我；之後我也不再幫忙代墊，謝謝配合。」", lights: { zhen: 2, shan: 2, shi: 2, yi: 2 }, energy: 5, safety: 8, ledger: 0, os: "「期限跟帳號都給這麼明確，我還是趕快轉一轉省得麻煩。」", note: "給出明確期限＋清楚表態日後不再代墊，有原則又零情緒消耗。" },
        { id: "60B2", role: "funny", text: "「等你轉完帳我立刻送你一張『信用優良市民』的手繪獎狀喔！」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: 0, safety: 2, ledger: 0, os: "「哈哈好啦記得的時候再轉！」", note: "玩笑語氣少了明確期限，難以真正收回款項。" },
        { id: "60B3", role: "funny", text: "「不用壓力太大，這 650 元目前年利率是零，但友情信用分數正在慢慢打折中！」", lights: { zhen: 1, shan: 1, shi: 1, yi: 0 }, energy: 1, safety: 1, ledger: 0, os: "「別這麼嚴重啦，改天一定還！」", note: "幽默帶刺，對方依然用『改天』敷衍過去。" },
        { id: "60B4", role: "subtle", text: "「不然這禮拜你請我喝兩杯飲料抵掉一半，剩下的你方便再給就好？」", lights: { zhen: 0, shan: 1, shi: 1, yi: 0 }, energy: -6, safety: 4, ledger: 2, os: "「哈哈好啊，這樣省超多的！」", note: "主動幫賴帳者打折，只會讓自己越想越委屈。" },
        { id: "60B5", role: "subtle", text: "「明天以前沒轉的話，我就在社團大群組把你的名字標記出來催款喔！」", lights: { zhen: 1, shan: 0, shi: 0, yi: 1 }, energy: -6, safety: -9, ledger: 1, os: "「你敢標我試試看，大家一起難看！」", note: "直接威脅公開處刑容易玉石俱焚，先給明確私下期限更合乎適時原則。" },
        { id: "60B6", role: "subtle", text: "「好啦我不是要逼你，你這月底以前有想到再轉給我就好，辛苦了喔～」", lights: { zhen: 0, shan: 1, shi: 1, yi: 0 }, energy: -5, safety: 3, ledger: 2, os: "「拖到月底應該又忘了吧哈哈。」", note: "用過度客氣的語氣收尾，對方根本感受不到你的底線。" }
      ]
    }
  ];

  window.AIYU_DATA.campus.push(...scenarios);
})();

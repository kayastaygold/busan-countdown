// ============================================================
// 釜山跨年 2026→2027 網站資料
// 要改內容只改這個檔案。時間都是韓國時間（KST，比台灣快 1 小時）。
// who 用代號：lin 林、gao 高、luo 羅、wu 吳、s S、hong 洪
// ============================================================
window.TRIP = {
  title: "釜山跨年 2026→2027",
  updated: "2026-12-25",

  // 愛心按鈕用的 Firebase 設定（空白 = 不顯示愛心）
  firebase: { projectId: "busan-countdown", apiKey: "AIzaSyBLx2xd9LAudbNWqBOyjXE1-ZHiXt4-MOw" },

  people: [
    { id: "lin",  name: "林", arrive: "2026-12-29T18:50", depart: "2027-01-05T19:50" },
    { id: "gao",  name: "高", arrive: "2026-12-29T18:50", depart: "2027-01-05T19:50" },
    { id: "hong", name: "洪", arrive: "2026-12-30T06:10", depart: "2027-01-03T20:50" },
    { id: "luo",  name: "羅", arrive: "2026-12-29T17:00", depart: "2027-01-02T15:00" },
    { id: "wu",   name: "吳", arrive: "2026-12-30T10:50", depart: "2027-01-03T10:00" },
    { id: "s",    name: "S",  arrive: "2026-12-30T10:50", depart: "2027-01-03T10:00" }
  ],

  // 全員都在的時段（畫在人員時間條上）
  overlap: { from: "2026-12-30T15:00", to: "2027-01-02T11:30", label: "全員都在：12/30 下午～1/2 上午" },

  // 住宿：地址給大家複製、開 Naver 地圖（nv = 搜尋用的韓文地址）
  stays: [
    { nights: ["2026-12-29"], who: ["lin", "gao"], area: "廣安里", status: "已訂",
      name: "Hotel 1（호텔 1）",
      ko: "부산광역시 수영구 광안해변로 203",
      en: "203 Gwanganhaebyeon-ro, Suyeong-gu, Busan",
      nv: "부산광역시 수영구 광안해변로 203" },
    { nights: ["2026-12-29"], who: ["luo"], area: "廣安里", status: "住處名稱待補" },
    { nights: ["2026-12-30", "2026-12-31", "2027-01-01", "2027-01-02"], who: "all", area: "海雲台（海雲台站附近）", status: "已訂",
      name: "Urban Egg Haeundae / 어반에그 해운대",
      ko: "부산 해운대구 우동1로20번길 53, 3층",
      en: "3F, 53, Udong 1-ro 20beon-gil, Haeundae-gu, Busan 48087",
      nv: "부산 해운대구 우동1로20번길 53" },
    { nights: ["2027-01-03", "2027-01-04"], who: ["lin", "gao"], area: "西面", status: "已訂",
      name: "Lion Hotel／라이온호텔",
      ko: "부산광역시 부산진구 중앙대로691번가길 14-7",
      en: "14-7, Jungang-daero 691beonga-gil, Busanjin-gu, Busan",
      nv: "부산광역시 부산진구 중앙대로691번가길 14-7" }
  ],

  energy: { "🟢": "輕鬆", "🟡": "普通", "🔴": "很累" },

  days: [
    {
      date: "2026-12-29", energy: "🟢", who: ["lin", "gao", "luo"],
      summary: "羅、林、高抵達，住廣安里",
      items: [
        { time: "17:00", title: "羅抵達金海機場", who: ["luo"], flight: true, note: "羅也住廣安里" },
        { time: "18:50", title: "林、高抵達金海機場", who: ["lin", "gao"], flight: true },
        { time: "晚上", title: "民樂水產市場晚餐", spot: "millak" },
        { time: "晚上", title: "廣安大橋夜景", spot: "gwangan" }
      ]
    },
    {
      date: "2026-12-30", energy: "🟢", who: ["lin", "gao", "hong", "luo", "wu", "s"],
      summary: "洪、吳、S 抵達，大家搬到海雲台，羅下午會合",
      items: [
        { time: "06:10", title: "洪抵達", who: ["hong"], flight: true },
        { time: "早上", title: "洪：累就去 Spa Land 休息，或到廣安里吃早餐", spot: "spaland", who: ["hong"], note: "林、高住處沒辦法補眠。Spa Land 約 9:00 開" },
        { time: "上午", title: "廣安里早午餐，再一起去海雲台", spot: "gwangan", who: ["lin", "gao", "hong"] },
        { time: "10:50", title: "吳、S 抵達，計程車到海雲台", who: ["wu", "s"], flight: true },
        { time: "中午", title: "海雲台 check-in、會合", who: ["lin", "gao", "hong", "wu", "s"], note: "房東說到了就能先去放行李；前一晚沒人住的話可以提早入住" },
        { time: "白天", title: "羅遠端上班，下午到海雲台會合", who: ["luo"] },
        { time: "", title: "剪頭髮（待定）", who: ["lin"], tbd: true },
        { time: "下午", title: "逛海雲台市場", spot: "haeundae-market", who: "all" },
        { time: "", title: "Lotte Outlet（想去再去）", spot: "lotte-outlet", optional: true, note: "計程車約 25–30 分" },
        { time: "晚上", title: "海雲台光之祭", spot: "haeundae-beach", who: "all" }
      ]
    },
    {
      date: "2026-12-31", energy: "🟡", who: "all",
      summary: "跨年夜：龍宮寺、天空膠囊、無人機秀",
      items: [
        { time: "早上", title: "醫美（想做的人）", spot: "beauty", optional: true, note: "想當天有效果的人和羅排這天，1/1 很多診所休息。趕不上龍宮寺就到松亭會合" },
        { time: "上午", title: "海東龍宮寺", spot: "yonggungsa", note: "13:30 前離開，到青沙浦要留 1 小時以上" },
        { time: "13:30", title: "計程車到松亭，搭海岸列車到青沙浦", spot: "blueline", ticket: true, note: "計程車約 10 分。列車可用 Busan Pass，現場買，跨年可能人多" },
        { time: "15:00", title: "天空膠囊 2 人座（青沙浦→尾浦）", spot: "blueline", note: "已訂。15:00–15:30 之間上車，遲到可能不能搭" },
        { time: "16:00", title: "天空膠囊 4 人座（青沙浦→尾浦）", spot: "blueline", note: "已訂。16:00–16:30 之間上車，現場要排隊" },
        { time: "17:20", title: "日落，從尾浦走回住處休息" },
        { time: "21:00", title: "鰻魚晚餐（Jangdeok 鰻魚）", spot: "eel", note: "已訂，6 人。在民樂洞，吃完走去廣安里" },
        { time: "23:50", title: "廣安里跨年無人機秀", spot: "countdown", note: "23:50 開始，3,000 架無人機＋雷射，24:00 倒數。吃完飯就走過去卡位。21:00 起 Wi-Fi 暫停，先下載離線地圖" },
        { time: "00:10", title: "回海雲台", note: "走到民樂站搭車，避開廣安站人潮" }
      ]
    },
    {
      date: "2027-01-01", energy: "🟡", who: "all",
      summary: "元旦：松島纜車、白淺灘、Arte Museum",
      items: [
        { time: "11:00", title: "睡飽再出門" },
        { time: "中午", title: "松島海上纜車", spot: "songdo", ticket: true },
        { time: "下午", title: "白淺灘文化村", spot: "huinnyeoul", note: "日落約 17:20，趁有陽光拍照" },
        { time: "傍晚", title: "Arte Museum", spot: "arte", ticket: true, note: "最晚 19:00 入場，建議 18:00 前到" },
        { time: "晚上", title: "烤肉晚餐（맛찬들 海雲台店）", spot: "bbq", note: "已訂，6 人" }
      ]
    },
    {
      date: "2027-01-02", energy: "🟢", who: "all",
      summary: "羅回程；西面醫美、逛街，晚上遊艇",
      items: [
        { time: "上午", title: "羅去機場（15:00 起飛）", who: ["luo"], flight: true },
        { time: "上午", title: "西面醫美", spot: "beauty", who: ["lin", "gao", "hong", "wu", "s"], tbd: true, note: "週六只開半天，要提早預約" },
        { time: "中午", title: "西面、田浦逛街", spot: "jeonpo", who: ["lin", "gao", "hong", "wu", "s"] },
        { time: "下午", title: "百貨逛街（新世界或樂天）", spot: "shinsegae-centum", who: ["lin", "gao", "hong", "wu", "s"] },
        { time: "20:30+", title: "夜間煙火遊艇", spot: "yacht", ticket: true, who: ["lin", "gao", "hong", "wu", "s"], note: "吳、S 隔天 07:00 出發，不要訂太晚" }
      ],
      notes: ["醫美後 2～3 天不要去汗蒸幕或桑拿"]
    },
    {
      date: "2027-01-03", energy: "🟡", who: ["lin", "gao", "hong", "wu", "s"],
      summary: "吳、S 一早回程；林、高、洪逛南浦，洪晚上回國",
      items: [
        { time: "07:00", title: "吳、S 去機場（10:00 起飛）", who: ["wu", "s"], flight: true, note: "前一晚先約好計程車" },
        { time: "上午", title: "甘川洞文化村", spot: "gamcheon", who: ["lin", "gao", "hong"] },
        { time: "中午", title: "札嘎其市場、國際市場", spot: "jagalchi", who: ["lin", "gao", "hong"], note: "週日部分店家休息" },
        { time: "下午", title: "洪去機場（20:50 起飛）", who: ["hong"], flight: true },
        { time: "傍晚", title: "林、高搬到西面", who: ["lin", "gao"] }
      ]
    },
    {
      date: "2027-01-04", energy: "🟡", who: ["lin", "gao"], tentative: true,
      summary: "林、高自由日，三選一",
      choose: true,
      items: [
        { time: "選項 A", title: "慶州包車一日遊", spot: "gyeongju" },
        { time: "選項 B", title: "影島：Arte Museum、太宗台", spot: "taejongdae" },
        { time: "選項 C", title: "機張：竹城聖堂、Lotte Outlet", spot: "jukseong" }
      ]
    },
    {
      date: "2027-01-05", energy: "🟢", who: ["lin", "gao"], tentative: true,
      summary: "西面逛街，晚上回國",
      items: [
        { time: "白天", title: "西面地下街、樂天百貨", spot: "seomyeon" },
        { time: "16:30", title: "去機場（19:50 起飛）", flight: true }
      ]
    }
  ],

  // 地圖上的區域（座標是示意圖用，不是真的經緯度）
  areas: [
    { id: "airport",  name: "金海機場",   x: 50,  y: 150 },
    { id: "seomyeon", name: "西面",       x: 170, y: 140 },
    { id: "nampo",    name: "南浦／影島", mapName: "南浦",       x: 150, y: 250 },
    { id: "gwangan",  name: "廣安里",     x: 255, y: 205 },
    { id: "haeundae", name: "海雲台",     x: 330, y: 170 },
    { id: "gijang",   name: "機張",       x: 345, y: 88 },
    { id: "gyeongju", name: "慶州",       x: 400, y: 0, offmap: true }
  ],

  // 從海雲台住處出發（前一位 AI 的估計，不含等車）
  travel: [
    { to: "海雲台海灘",             time: "走路 10 分" },
    { to: "海雲台傳統市場",         time: "走路 5 分" },
    { to: "天空膠囊尾浦站",         time: "走路 15 分" },
    { to: "冬柏島",                 time: "走路 20–25 分" },
    { to: "Centum City（新世界、Spa Land）", time: "地鐵 2 站約 5 分" },
    { to: "廣安里",                 time: "地鐵或計程車約 15 分" },
    { to: "海東龍宮寺",             time: "計程車 20 分／公車 40 分" },
    { to: "機張、Lotte Outlet",     time: "計程車 25–30 分" },
    { to: "西面",                   time: "地鐵 2 號線約 30 分" },
    { to: "南浦洞、札嘎其",         time: "地鐵約 50 分／計程車 35–40 分" },
    { to: "甘川洞",                 time: "約 60–70 分" },
    { to: "影島、太宗台",           time: "60 分以上" },
    { to: "金海機場",               time: "計程車 40–60 分／機場巴士 60–80 分" },
    { to: "跨年夜從廣安里回來",     time: "走路＋地鐵 45–70 分" }
  ],

  // 景點介紹：short 是一句話（小卡也會用），desc 是點開後的一小段介紹，facts 是 2～4 個重點。小圖在 art.js，用同一個代號。
  // photo 是點開後顯示的真實照片（放在 photos/，960×640）；沒有 photo 的景點顯示手繪圖。
  // 維基共享資源的照片要保留 by（作者）、lic（授權）、url；自己提供的照片只寫 by（來源）。
  // hours 是營業時間（網路查的，出發前再確認），len 是大概要花多久，rain 是下雨能不能去，best 是適合排哪天（備選才寫）。
  // links 是額外按鈕：[{ label, url }]
  // tag 是韓文 IG 標籤，tagZh 是中文 IG 標籤（中文貼文太少的景點就不放）。
  // ig 可以放特定貼文：[{ url: "...", cover: "圖片網址", title: "..." }]
  spots: {
    "haeundae-beach": { area: "haeundae", name: "海雲台海灘・光之祭", ko: "해운대해수욕장", tag: "해운대빛축제", tagZh: "海雲台",
      hours: "全天開放；光之祭燈飾去年 18:00–23:00", len: "1 小時", rain: false,
      photo: {"src": "photos/haeundae-beach.jpg", "by": "Haeundae District Municipality", "lic": "CC BY 4.0", "url": "https://commons.wikimedia.org/wiki/File:Haeundae_Beach_NightView.jpg"},
      short: "住處走路 10 分的海灘",
      desc: "釜山最有名的海灘，沙灘很長，後面就是整排高樓和飯店。冬天不能玩水，但傍晚散步、看海很舒服。晚上海灘和市場那條路會點亮光之祭的燈飾。",
      facts: ["冬天晚上有光之祭燈飾，今年日期還沒公布", "元旦可以看日出，約 07:31"] },
    "bbq": { area: "haeundae", name: "맛찬들 王鹽烤肉 海雲台店", ko: "맛찬들왕소금구이 해운대점", tag: "맛찬들왕소금구이",
      hours: "每天 11:30–23:00", len: "1–1.5 小時", rain: true,
      short: "元旦晚餐吃韓式烤肉",
      desc: "海雲台的鹽烤豬肉連鎖店，離海雲台站 7 號出口約 330 公尺。元旦逛完回海雲台吃。",
      facts: ["已訂：1/1 晚餐，6 人", "海雲台站 7 號出口走約 5 分", "地址：海雲台區佑洞 544-19"],
      links: [{ label: "Naver 店家頁", url: "https://naver.me/G5kVcT1n", icon: "pin" }] },
    "haeundae-market": { area: "haeundae", name: "海雲台傳統市場", ko: "해운대시장", tag: "해운대시장", tagZh: "海雲台市場",
      hours: "各店不同，大約中午到晚上", len: "1 小時", rain: false,
      photo: {"src": "photos/haeundae-market.jpg", "by": "Junho Jung", "lic": "CC BY-SA 3.0", "url": "https://commons.wikimedia.org/wiki/File:Korea-Busan-Haeundae_Market-Bokkeumbap-Fried_rice-01.jpg"},
      short: "住處旁的小吃市場",
      desc: "海雲台站走到海灘路上的一條小巷市場，短短的但很熱鬧。可以邊走邊吃魚糕、辣炒年糕、炸物和餃子，適合當下午點心或簡單吃一餐。",
      facts: ["走路約 5 分", "魚糕、辣炒年糕、炸物"] },
    "blueline": { area: "haeundae", name: "天空膠囊・海岸列車", ko: "해운대블루라인파크", tag: "해운대블루라인파크", tagZh: "天空膠囊列車",
      hours: "冬季天空膠囊 08:30–18:00、海岸列車 09:00–19:00", len: "1–2 小時", rain: false,
      photo: {"src": "photos/blueline.jpg", "by": "網路圖片"},
      short: "沿著海岸走的觀光小火車",
      desc: "用舊鐵道改成的海岸觀光路線。天空膠囊走尾浦到青沙浦這一段，在高架上慢慢開，一台一組人，約 30 分。海岸列車是面海座位的車廂，從尾浦一路開到松亭。",
      facts: ["天空膠囊每台最多 4 人，6 人訂 2 台", "12/31 已訂：15:30 2 人座、16:30 4 人座", "海岸列車可用 Busan Pass"] },
    "cheongsapo": { area: "haeundae", name: "青沙浦步道・踏石展望台", ko: "청사포 다릿돌전망대", tag: "청사포", tagZh: "青沙浦",
      hours: "步道 24 小時；踏石展望台 09:00–18:00", len: "1–2 小時", rain: false, best: "12/31 坐完天空膠囊順路走",
      short: "沿著海岸走的步道和海上展望台",
      desc: "沿著舊鐵道修的海岸步道，從尾浦一路走到松亭，一邊是海，一邊是海岸列車。中間的青沙浦是個小漁村，有紅白兩座燈塔和烤貝餐廳。踏石展望台從岸邊伸到海面上，可以透過玻璃地板往下看海。",
      facts: ["尾浦到松亭全長 4.8 公里，走完約 80 分", "踏石展望台免費", "天空膠囊的終點就是青沙浦，可以接著走"] },
    "xthesky": { area: "haeundae", name: "Busan X the Sky 展望台", ko: "부산엑스더스카이", tag: "부산엑스더스카이",
      hours: "10:00–21:00，最晚 20:30 入場", len: "1–2 小時", rain: true, best: "就在海雲台，隨時可塞",
      photo: {"src": "photos/xthesky.jpg", "by": "網路圖片"},
      short: "海灘邊的高樓展望台",
      desc: "在海雲台 LCT 大樓的最高幾層，是韓國最高的展望台之一。可以從高處看整片海雲台海灘、廣安大橋和市區，傍晚到晚上的景色最好。",
      facts: ["室內，下雨也能去", "Busan Pass 可用"] },
    "dongbaek": { area: "haeundae", name: "冬柏島・迎月路", ko: "동백섬", tag: "동백섬", tagZh: "冬柏島",
      hours: "步道全天開放", len: "1 小時", rain: false, best: "12/30 下午、元旦早上",
      photo: {"src": "photos/dongbaek.jpg", "by": "一起去巴黎 avec Liz"},
      short: "海灘西端的環島步道",
      desc: "海雲台海灘西邊突出去的小島，現在已經跟陸地相連。沿著木棧道繞一圈約 20 到 30 分，途中有燈塔和 APEC 世峰樓，可以遠看廣安大橋和海雲台的高樓。",
      facts: ["可以看廣安大橋", "住處走路 20–25 分"] },
    "spaland": { area: "haeundae", name: "Spa Land 汗蒸幕", ko: "스파랜드 센텀시티", tag: "스파랜드", tagZh: "釜山汗蒸幕",
      hours: "約 09:00–22:00，網路資料不一", len: "半天", rain: true, best: "12/30（洪可以直接來休息）、累的時候",
      photo: {"src": "photos/spaland.jpg", "by": "I'm Alice（IG @im_aliceyu）"},
      short: "百貨裡的大型汗蒸幕",
      desc: "新世界 Centum City 百貨裡的溫泉汗蒸幕，有很多種主題汗蒸房、溫泉池和休息區。環境新又乾淨，很適合第一次去汗蒸幕的人，可以待上半天。",
      facts: ["離海雲台地鐵 2 站", "補眠、下雨天都適合", "醫美後 2～3 天不要去", "Busan Pass 可用"],
      links: [{ label: "Threads 分享文", url: "https://www.threads.com/share/Klp9i0cYF", icon: "star" }] },
    "shinsegae-centum": { area: "haeundae", name: "新世界・樂天百貨 Centum City", ko: "신세계 센텀시티", tag: "신세계센텀시티",
      hours: "約 10:30–20:00，每月休一天", len: "半天", rain: true, best: "下雨天、1/2 下午",
      photo: {"src": "photos/shinsegae-centum.jpg", "by": "Modamoda", "lic": "CC BY-SA 3.0", "url": "https://commons.wikimedia.org/wiki/File:Shinsegye_Dept_store_Centum_city.JPG"},
      short: "超大百貨，可以逛一下午",
      desc: "新世界 Centum City 曾被金氏世界紀錄認定為世界最大的百貨公司，裡面有免稅店、Spa Land、溜冰場和美食街。對面的樂天百貨可以一起逛。",
      facts: ["新世界對面就是樂天百貨", "Centum City 站", "元旦營業時間要再確認"] },
    "yacht": { area: "haeundae", name: "水營灣夜間煙火遊艇", ko: "수영만요트경기장", tag: "부산요트투어", tagZh: "釜山遊艇",
      hours: "看業者場次，夜間場傍晚以後", len: "1 小時", rain: false,
      photo: {"src": "photos/yacht.jpg", "by": "Damee"},
      short: "搭遊艇看廣安大橋夜景",
      desc: "從海雲台的水營灣遊艇碼頭出發，開到廣安大橋前面再繞回來，一趟約 1 小時。晚上的場次可以從海上看大橋點燈和市區夜景，有些業者會在船上放小煙火。",
      facts: ["部分場次有小煙火", "可以在 Klook 訂", "Busan Pass 限 Diamond Bay、The Yacht、Y Holic、Yacht Holic"] },

    "gwangan": { area: "gwangan", name: "廣安里海灘・廣安大橋", ko: "광안리해수욕장", tag: "광안리", tagZh: "廣安里",
      hours: "全天開放", len: "1–2 小時", rain: false,
      photo: {"src": "photos/gwangan.jpg", "by": "lumoplank", "lic": "公有領域（CC0）", "url": "https://commons.wikimedia.org/wiki/File:Gwangan_Bridge_and_Gwangalli_Beach_-_Gwangalli2721.jpg"},
      short: "正對廣安大橋的海灘",
      desc: "彎月形的海灘，正前方就是廣安大橋。白天可以在海邊咖啡廳坐著看海，晚上大橋點燈後最漂亮，海岸路整排都是餐廳和酒吧。",
      facts: ["晚上大橋會點燈", "海邊很多咖啡廳和酒吧", "週六無人機秀，冬天有沒有要再確認"] },
    "millak": { area: "gwangan", name: "民樂水產市場", ko: "민락회타운", tag: "민락회센터",
      hours: "約 09:00–02:00，各店不同", len: "1–2 小時", rain: true,
      photo: {"src": "photos/millak.jpg", "by": "網路圖片"},
      short: "邊吃生魚片邊看大橋",
      desc: "廣安里海灘東側的生魚片市場大樓。在一樓攤位挑好活魚和海鮮，付處理費後到樓上的餐廳坐著吃，窗邊座位可以看到廣安大橋。",
      facts: ["一樓挑海鮮，樓上代客料理", "在廣安里海灘東邊"] },
    "eel": { area: "gwangan", name: "Jangdeok 鰻魚 廣安本店", ko: "장덕풍천장어 광안본점", tag: "장덕풍천장어",
      hours: "12:00–23:00，22:00 最後點餐；平日 14:30–16:30 休息", len: "1–1.5 小時", rain: true,
      short: "跨年夜吃烤鰻魚，吃完走去海灘",
      desc: "在民樂洞，離廣安里海灘很近。12/31 21:00 吃完直接走去看跨年無人機秀。",
      facts: ["已訂：12/31 21:00，6 人", "全年無休", "地址：水營區民樂洞 110-17"],
      links: [{ label: "Naver 店家頁", url: "https://naver.me/x4lxA881", icon: "pin" }] },
    "countdown": { area: "gwangan", name: "廣安里跨年無人機秀", ko: "광안리 카운트다운", tag: "광안리카운트다운", tagZh: "釜山跨年",
      hours: "12/31（四）23:50 開始", len: "一晚", rain: false,
      photo: {"src": "photos/countdown.jpg", "by": "網路圖片"},
      short: "釜山最大的跨年活動，免費",
      desc: "每年 12/31 晚上在廣安里海灘舉行。無人機在大橋前排出倒數時鐘和新年圖案，搭配大橋的燈光秀。人非常多，要提早到，結束後散場也要花不少時間。",
      facts: ["今年 23:50 開始，3,000 架無人機＋雷射", "演唱會、交通管制、地鐵延長還沒公布", "現場約 7 萬人，提早到", "沒有煙火，天氣差可能取消"] },

    "yonggungsa": { area: "gijang", name: "海東龍宮寺", ko: "해동용궁사", tag: "해동용궁사", tagZh: "海東龍宮寺",
      hours: "04:30–20:30，全年開放", len: "1–2 小時", rain: false,
      photo: {"src": "photos/yonggungsa.jpg", "by": "Anna L Martin", "lic": "CC BY 2.0", "url": "https://commons.wikimedia.org/wiki/File:Haedong_Yonggungsa_Temple,_Busan,_South_Korea.jpg"},
      short: "蓋在海邊岩石上的寺廟",
      desc: "韓國少見的海邊寺廟，建在機張海岸的岩石上。從入口走下 108 階，過橋就能看到大殿和打上來的海浪，是釜山最有代表性的景色之一。",
      facts: ["從住處搭計程車約 20 分", "元旦會很擠，所以排 12/31"] },
    "lotte-outlet": { area: "gijang", name: "Lotte Premium Outlet 東釜山店", ko: "롯데프리미엄아울렛 동부산점", tag: "롯데아울렛동부산",
      hours: "10:00–21:00，農曆新年和中秋休", len: "半天", rain: true, best: "12/30 下午或 1/4",
      short: "機張的大型 Outlet",
      desc: "在機張 Osiria 觀光園區的大型 Outlet，外觀像地中海小鎮，品牌多，也有美食街。旁邊就是樂天世界釜山和 IKEA。",
      facts: ["離龍宮寺車程約 10 分", "從海雲台搭計程車 25–30 分"] },
    "jukseong": { area: "gijang", name: "竹城聖堂・Orangdae 海岸", ko: "죽성성당", tag: "죽성성당", tagZh: "竹城聖堂",
      hours: "外面全天可看", len: "1 小時", rain: false, best: "1/4（林、高），要包車",
      photo: {"src": "photos/jukseong.jpg", "by": "網路圖片"},
      short: "海邊小教堂和岩石海岸",
      desc: "機張竹城里海邊的小教堂，其實是為了拍韓劇搭的佈景，後來變成拍照景點。紅屋頂配上岩岸和海，天氣好時很上相。附近的 Orangdae 是可以看海的岩石海岸。",
      facts: ["韓劇場景，適合拍照", "比較偏遠，要包車或搭計程車"] },

    "lotte-world": { area: "gijang", name: "樂天世界 Adventure 釜山", ko: "롯데월드 어드벤처 부산", tag: "롯데월드부산", tagZh: "釜山樂天世界",
      hours: "每天 10:00–21:00", len: "一天", rain: false, best: "1/4（林、高），可以和 Outlet 排同一天",
      photo: {"src": "photos/lotte-world.jpg", "by": "Gruturgi", "lic": "公有領域", "url": "https://commons.wikimedia.org/wiki/File:Giant_Digger,_Lotte_World_Adventure_Busan,_c._June_2022,.jpg"},
      short: "童話城堡主題的戶外樂園",
      desc: "2022 年在機張 Osiria 開幕的主題樂園，以童話王國為主題，有城堡、雲霄飛車和大擺錘。大部分設施在戶外，冬天要穿暖一點。就在 Lotte Outlet 旁邊，可以排同一天。",
      facts: ["成人一日券約 ₩47,000，網路買常有折扣", "東海線 Osiria 站", "戶外設施多，下雨或強風會暫停"] },
    "luge": { area: "gijang", name: "Skyline Luge 釜山", ko: "스카이라인 루지 부산", tag: "스카이라인루지부산", tagZh: "釜山斜坡滑車",
      hours: "平日 10:00–19:00，週末假日 10:00–20:00；關門前 30 分停售", len: "1–2 小時", rain: false, best: "和龍宮寺、Outlet 排同一天",
      photo: {"src": "photos/luge.jpg", "by": "YILING TSN"},
      short: "自己開的下坡滑車",
      desc: "紐西蘭 Skyline 在機張開的斜坡滑車場。坐上沒有動力的小車，自己控制方向和煞車沿著彎道滑下山，再搭纜椅上去。邊滑邊看得到海，一群人一起玩很好笑。",
      facts: ["票按趟數買，多買幾趟比較划算", "6 歲且 110 公分以上可以自己開", "在 Osiria，離龍宮寺很近", "Busan Pass 可用，免費玩，趟數以現場為準"] },

    "songdo": { area: "nampo", name: "松島海上纜車", ko: "송도해상케이블카", tag: "송도해상케이블카", tagZh: "松島海上纜車",
      hours: "冬季 09:00–20:00，關門前 30 分停售，天氣差停駛", len: "1–2 小時", rain: false,
      photo: {"src": "photos/songdo.jpg", "by": "Klook"},
      short: "橫跨海面的纜車",
      desc: "從松林公園搭到岩南公園，全長約 1.6 公里，纜車直接從海面上方通過。可以看到松島海灘、影島和南港大橋，另一端有展望台和吊橋。",
      facts: ["Busan Pass 可用，透明車廂不含"] },
    "huinnyeoul": { area: "nampo", name: "白淺灘文化村", ko: "흰여울문화마을", tag: "흰여울문화마을", tagZh: "白淺灘文化村",
      hours: "村子全天開放，店家各自營業", len: "1–2 小時", rain: false,
      photo: {"src": "photos/huinnyeoul.jpg", "by": "Appleysj", "lic": "CC BY-SA 4.0", "url": "https://commons.wikimedia.org/wiki/File:%ED%9D%B0%EC%97%AC%EC%9A%B8%EB%A7%88%EC%9D%84.jpg"},
      short: "海邊懸崖上的白色小村",
      desc: "影島西岸懸崖上的小村子，白色的房子沿著海岸一排排蓋。村子下方是絕影海岸步道，中間有彩色隧道和階梯，到處是可以看海的小咖啡廳。",
      facts: ["人稱「釜山的聖托里尼」", "下午有陽光最好拍", "日落約 17:20"] },
    "arte": { area: "nampo", name: "Arte Museum 釜山", ko: "아르떼뮤지엄 부산", tag: "아르떼뮤지엄부산",
      hours: "10:00–20:00，最晚 19:00 入場，全年無休", len: "1.5 小時", rain: true,
      photo: {"src": "photos/arte.jpg", "by": "YILING TSN"},
      short: "沉浸式光影美術館",
      desc: "韓國很紅的沉浸式媒體藝術展，釜山館在影島。整個空間用投影、聲音和香氣做出海浪、瀑布、花園等場景，很適合拍照和拍影片。",
      facts: ["10:00–20:00，最晚 19:00 入場", "全年無休，不用預約", "逛完約 90 分，18:00 後人比較少", "Busan Pass 可用"] },
    "taejongdae": { area: "nampo", name: "太宗台", ko: "태종대", tag: "태종대", tagZh: "太宗台",
      hours: "公園 05:00–24:00；接駁車週三到週日 09:30–17:30", len: "半天", rain: false, best: "1/4",
      photo: {"src": "photos/taejongdae.jpg", "by": "Christophe95", "lic": "CC BY-SA 4.0", "url": "https://commons.wikimedia.org/wiki/File:Taejongdae_in_2018.jpg"},
      short: "影島最南端的海岸公園",
      desc: "影島最南端的海岸公園，有茂密的樹林和陡峭的海崖。園區很大，平常可以搭 Danubi 小火車繞一圈，中途在展望台和燈塔下車看海。",
      facts: ["懸崖、燈塔、海岸步道", "Danubi 小火車檢修停駛中，改搭免費接駁車", "出發前再確認是否恢復"] },
    "gamcheon": { area: "nampo", name: "甘川洞文化村", ko: "감천문화마을", tag: "감천문화마을", tagZh: "甘川洞文化村",
      hours: "冬季 09:00–17:00，全年無休", len: "2 小時", rain: false,
      photo: {"src": "photos/gamcheon.jpg", "by": "S h y numis", "lic": "CC BY 4.0", "url": "https://commons.wikimedia.org/wiki/File:Gamcheon_Culture_Village_March_30_2024_7.jpg"},
      short: "山坡上的彩色房子藝術村",
      desc: "山坡上一層一層的彩色小房子，原本是韓戰時期的難民聚落，後來變成藝術村。巷子裡有壁畫、小店和咖啡廳，最有名的拍照點是小王子和狐狸的雕像，常常要排隊。",
      facts: ["小王子雕像等拍照點", "從海雲台過去約 1 小時"] },
    "jagalchi": { area: "nampo", name: "札嘎其市場・國際市場", ko: "자갈치시장", tag: "자갈치시장", tagZh: "札嘎其市場",
      hours: "約 05:00–22:00，每月第 1、3 個週二休", len: "2 小時", rain: true,
      photo: {"src": "photos/jagalchi.jpg", "by": "Mobius6", "lic": "CC BY-SA 4.0", "url": "https://commons.wikimedia.org/wiki/File:Jagalchi_Market_20200523_019.jpg"},
      short: "釜山最大的海鮮市場",
      desc: "韓國最大的海鮮市場，一樓賣活海鮮，樓上可以代客料理。走路就能到 BIFF 廣場吃糖餅，還有國際市場和富平罐頭市場，可以排在一起逛。",
      facts: ["旁邊國際市場、BIFF 廣場小吃多", "週日部分店家休息", "每月第 1、3 個週二公休"] },

    "seomyeon": { area: "seomyeon", name: "西面地下街・樂天百貨釜山本店", ko: "서면 지하상가", tag: "서면", tagZh: "釜山西面",
      hours: "地下街約 10:00–22:00；百貨約 10:30–20:00", len: "半天", rain: true,
      photo: {"src": "photos/seomyeon.jpg", "by": "Carey Ciuro", "lic": "CC BY 2.0", "url": "https://commons.wikimedia.org/wiki/File:Seomyeon,_Busan.jpg"},
      short: "釜山市中心，地下街很長",
      desc: "釜山的市中心，地鐵 1、2 號線在這裡交會。地下街賣衣服、飾品和美妝，價格親民。地面上有樂天百貨和一整區的餐廳、酒吧。",
      facts: ["樂天百貨釜山本店也在這裡", "Busan Pass 有餐飲折扣", "醫美診所集中在這區"] },
    "jeonpo": { area: "seomyeon", name: "田浦咖啡街・釜山市民公園", ko: "전포카페거리", tag: "전포카페거리", tagZh: "田浦咖啡街",
      hours: "各店不同，多半中午到晚上", len: "半天", rain: false, best: "1/2 中午（已排）、1/5",
      photo: {"src": "photos/jeonpo.jpg", "by": "網路圖片"},
      short: "西面旁的咖啡廳街",
      desc: "西面站旁邊的巷子，原本是五金工具街，現在開滿個性咖啡廳、甜點店和選物店。適合慢慢逛、喝咖啡，附近還有釜山市民公園。",
      facts: ["小店多，好逛", "市民公園可以散步"] },
    "beauty": { area: "seomyeon", name: "西面醫美", ko: "서면 피부과", tag: "서면피부과", tagZh: "釜山醫美", page: "beauty",
      hours: "診所多半平日 10:00–19:00，週六只到下午", len: "看療程", rain: true,
      short: "釜山醫美診所最多的一區",
      desc: "西面站到田浦站一帶有很多皮膚科和醫美診所，不少有中文或英文諮詢。想做什麼、大概多少錢，可以到「醫美」分頁用選單看。",
      facts: ["細節看「醫美」分頁"] },

    "gyeongju": { area: "gyeongju", name: "慶州包車一日遊", ko: "경주", tag: "경주여행", tagZh: "慶州",
      hours: "佛國寺 09:00–18:00（17:00 前入場）；東宮與月池 09:00–22:00", len: "一天", rain: false, best: "1/4（林、高）",
      photo: {"src": "photos/gyeongju.jpg", "by": "網路圖片"},
      short: "新羅古都，車程約 1 小時",
      desc: "新羅王朝的千年古都，整座城市像一座露天博物館。常見的一日路線是佛國寺、大陵苑古墳、皇理團路逛街吃東西，晚上看東宮與月池的夜景。",
      facts: ["佛國寺、大陵苑、皇理團路、東宮與月池", "包車整台約 NT$10,000–15,000，建議 7～9 人座", "跟一日團每人約 NT$1,500–2,000"],
      links: [{ label: "Klook 慶州一日遊", url: "https://s.klook.com/c/gXB7k_Gow8" }] }
  },


  // 待決定：done=true 表示已經決定，result 寫結論
  decide: [
    { title: "要不要去慶州、哪天去", note: "目前放 1/4 給林、高，或當備選", done: false },
    { title: "誰要做醫美、做什麼", note: "1/2 上午最多 5 人；想當天有效果的人和羅排 12/31 早上", done: false },
    { title: "元旦遊艇要在 1/1 還是改 1/2", note: "", result: "改到 1/2（六）晚上，羅搭不到", done: true },
    { title: "1/4 林、高要去哪", note: "慶州／影島／機張三選一", done: false },
    { title: "天空膠囊怎麼分組", note: "已訂 4 人座（16:30）＋2 人座（15:30），誰坐哪台還沒分", done: false },
    { title: "Busan Pass 買哪種", note: "建議 Big 5（₩65,000），下單前以 Klook 價格為準", result: "大家都買好了", done: true },
    { title: "12/30 剪頭髮要不要排", note: "只有林", done: false },
    { title: "羅 12/29 晚上住哪裡", note: "", result: "住廣安里；12/30 白天遠端上班，下午會合", done: true }
  ],

  // 要訂、要確認的事。deadline 用 YYYY-MM-DD，沒有就留空
  book: [
    { title: "天空膠囊 12/31（2 台）", deadline: "2026-12-01", note: "Klook 已訂，青沙浦出發：15:30 2 人座、16:30 4 人座。前 24 小時可免費取消", done: true },
    { title: "醫美診所預約", deadline: "", note: "1/2 上午或 12/31 早上，越早約越好", done: false },
    { title: "煙火遊艇 1/2 晚上（5 人）", deadline: "", note: "訂 20:30 以後的場次", done: false },
    { title: "Busan Pass", deadline: "", note: "Klook 手機版", result: "大家都買好了", done: true },
    { title: "西面住宿 1/3–1/5（林、高）", deadline: "", note: "已訂", done: true },
    { title: "吳、S 的班機", deadline: "", note: "", result: "12/30 10:50 抵達、1/3 10:00 起飛", done: true },
    { title: "跟海雲台房東確認入住時間", deadline: "2026-12-20", note: "已確認：到了就能放行李，前一晚沒人住可提早入住", done: true },
    { title: "查今年廣安里跨年公告", deadline: "2026-12-15", note: "", result: "12/31 23:50 開始，3,000 架無人機＋雷射。演唱會、交通管制還沒公布", done: true },
    { title: "12/31 鰻魚、1/1 烤肉訂位", deadline: "", note: "都用 Naver 訂好了，各 6 人", done: true },
    { title: "確認 Arte Museum 元旦營業時間", deadline: "", note: "", result: "官網寫全年無休，10:00–20:00，最晚 19:00 入場，不用預約", done: true },
    { title: "確認 Spa Land 年底營業時間", deadline: "", note: "", done: false },
    { title: "慶州包車（如果要去）", deadline: "", note: "旺季建議 11 月訂", done: false }
  ],

  // 行前注意事項（icon 是 icons.js 裡的圖示名稱）
  // 行李清單：每個人自己打勾，存在 Firebase（packing/{人}）。id 不要改，改了大家勾過的會不見。
  packing: [
    { group: "證件・錢", items: [
      ["passport", "護照（效期 6 個月以上）"],
      ["ticket", "電子機票、訂房資料（存手機）"],
      ["keta", "K-ETA：免申請到 2026/12/31，我們入境在這之前，不用辦"],
      ["won", "韓元現金"],
      ["card", "海外回饋高的信用卡"],
      ["tmoney", "T-money 或 WOWPASS 卡"],
      ["insurance", "旅平險、不便險"]
    ] },
    { group: "手機・電子", items: [
      ["sim", "eSIM 或網卡"],
      ["apps", "叫車 App 註冊好（Uber、K.Ride）"],
      ["naver", "Naver Map、Papago"],
      ["plug", "轉接頭（韓國 220V 圓頭）"],
      ["charger", "充電器、充電線"],
      ["power", "行動電源（隨身帶，不能托運）"]
    ] },
    { group: "保暖", items: [
      ["down", "羽絨外套"],
      ["thermal", "發熱衣、發熱褲"],
      ["scarf", "圍巾、手套、毛帽"],
      ["heat", "暖暖包（跨年夜要站很久）"],
      ["shoes", "好走的鞋"]
    ] },
    { group: "日用", items: [
      ["meds", "常用藥、感冒藥、腸胃藥"],
      ["lotion", "乳液、護唇膏（很乾）"],
      ["toilet", "盥洗用品"],
      ["bag", "折疊購物袋"]
    ] }
  ],

  prep: [
    {
      icon: "thermo", title: "天氣",
      lead: "比台北冷很多，海邊風大。跨年夜要在海邊站好幾個小時，保暖最重要。",
      // 每日天氣：手機打開時抓 Open-Meteo 預報（海雲台），還沒有預報的日子顯示往年平均
      forecast: { lat: 35.163, lon: 129.163, from: "2026-12-29", to: "2027-01-05",
        avg: { "12": "平均 3～9°C", "01": "平均 1～7°C" } },
      items: [
        "帶：羽絨外套、圍巾、手套、毛帽、發熱衣、暖暖包",
        "1 月風最大，海邊體感更冷；日落約 17:20"
      ],
      links: [
        { label: "Naver 釜山天氣", url: "https://search.naver.com/search.naver?query=%EB%B6%80%EC%82%B0+%EB%82%A0%EC%94%A8" },
        { label: "韓國氣象廳", url: "https://www.weather.go.kr/w/index.do" }
      ],
      source: [{ label: "Open-Meteo 預報", url: "https://open-meteo.com/" }, { label: "Weather Spark 往年平均", url: "https://weatherspark.com/y/142699/Average-Weather-in-Busan-South-Korea-Year-Round" }]
    },
    {
      icon: "won", title: "換錢",
      lead: "機場先換約 NT$1,000 夠搭車就好，其他到市區換。海雲台匯率也不差，不用特地跑。",
      rows: [
        ["金海機場", "Money Box（輕軌機場站 1 樓）06:00–21:00"],
        ["海雲台", "Money Box（海灘前 Sea Cloud Hotel 1 樓）09:00–19:00"],
        ["西面", "娜英換錢所 09:00–19:00；Money Box（西面站 7 號出口）"],
        ["南浦洞", "光復路上好幾家，MONEYPLANET 有 24 小時換錢機"]
      ],
      items: [
        "要帶護照正本",
        "帶 1,000 元大鈔匯率最好",
        "地鐵卡加值只收現金",
        "換完當場點清楚",
        "營業時間出發前再確認"
      ],
      source: [{ label: "Creatrip（2026/5）", url: "https://creatrip.com/blog/9469" }]
    },
    {
      icon: "taxi", title: "叫車 App（出國前裝好）",
      lead: "在台灣先裝好、註冊、綁信用卡。到韓國換網卡後可能收不到驗證簡訊。",
      rows: [
        ["Uber", "原本的帳號就能用，最簡單"],
        ["K.Ride", "Kakao 的外國人版，有中文，稍貴"],
        ["Kakao T", "外國門號和信用卡常失敗，不建議"]
      ],
      items: [
        "Uber 和 K.Ride 都裝，互相備用",
        "6 人要叫 2 台，或叫大型計程車",
        "跨年夜很難叫車，走到民樂站搭地鐵",
        "順便裝 Naver Map、Papago"
      ],
      source: [{ label: "韓國叫車 App 比較（2026）", url: "https://thebitjoy.com/blogs/blog/korea-taxi-apps-for-foreigners" }]
    }
  ],

  // 醫美：一步一題的選單和「直接看全部」比較表都用這份資料。
  // goal：lift 輪廓拉提、skin 膚質改善。rec：none 不用恢復期、days 會紅腫幾天。
  // last：weeks 幾週、months 幾個月、half 半年以上。now：true = 做完當天就看得出來（適合 12/31）。
  // kr 是韓國價（萬韓元），tw 是台灣價（新台幣）。都是網路行情的概略區間，還沒逐家查證。
  // 醫美診所：整理自林在 Threads 上爬的筆記，加上 Creatrip、韓國診所資料站（modoodoc）。評價都是網路說法，僅供參考。
  // verdict：ok 可參考、mix 評價兩極、no 網路負評多。area：haeundae 海雲台・Centum、seomyeon 西面、nampo 南浦、other 其他、unknown 待確認。
  // price：1 便宜、2 中等、3 偏貴（網路印象，不是報價）。sat：週六營業時間（1/2 是週六）。
  clinics: {
    // 2026-12-18 改版：只放 9 家（不分精選／備案）。評價來自 Threads 心得和求推薦串的顧客留言，每點都附原文連結。
    areas: [["haeundae", "海雲台 Centum", "wave"], ["seomyeon", "西面", "shop"], ["daeyeon", "大淵", "pin"], ["nampo", "南浦", "fish"]],
    filters: [["", "全部", "star"], ["d11", "1/1 可能有開", "cal"], ["sun", "1/3 週日有開", "sun"], ["near", "海雲台附近", "wave"]],
    items: [
      { id: "kimyangje", tier: "pick", name: "金陽濟皮膚科", ko: "고운세상 김양제장봉석피부과의원", area: "seomyeon", where: "西面站 2 號出口前・5 樓",
        price: 2, why: "求推薦串裡顧客推最多的之一，皮膚科專科、開了 40 年",
        tags: ["皮膚科專科", "顧客推薦多", "中文翻譯"], d11: true, sun: false,
        good: [["求推薦串裡好幾個人推薦（求推薦串留言）", "https://www.threads.com/@ziminhsu/post/DXHQIFzETD-"],
               ["二訪，美版音波沒想像中痛", "https://www.threads.com/@somewherehungry_mm/post/DgRx6_9GEvG"],
               ["醫師和護理師溫柔細心", "https://www.threads.com/@maizi.zinn/post/DXYIBcDmeoA"],
               ["不推銷、有中文翻譯", "https://www.threads.com/@immmel/post/DgHnOIIkVeH"]],
        bad: [["有人覺得價格偏高（留言）", "https://www.threads.com/@abbbbby1000/post/DX8dffqEVlh"]],
        hours: "平日 09:30–19:00（午休 13:00–14:30）、週六 09:30–15:30、週日休。國定假日登錄 09:30–13:00，1/1 還沒公告",
        priceNote: "",
        book: "Creatrip 免費預約，2 天前要約好",
        prices: [["Potenza 黃金微針 500 發", "₩33 萬（約 NT$8,110）", "年末特價，限 12/14–12/20 預約"], ["美版音波 300 發＋V-Ro＋美白雷射", "約 NT$43,990", "Creatrip 套裝"], ["電波 600 發＋V-Ro＋美白雷射", "約 NT$73,310", "Creatrip 套裝"], ["只看診不做療程", "約 NT$244", ""]],
        links: [["Creatrip 預約／方案", "https://creatrip.com/zh-TW/spot/15315"]] },
      { id: "first", tier: "pick", name: "The First 皮膚科", ko: "더퍼스트피부과의원", area: "daeyeon", where: "慶星大・釜慶大站 6 號出口旁・9 樓（2 號線，海雲台過去約 20 分）",
        price: 2, why: "顧客留言和心得都有，院長是皮膚科專科醫師",
        tags: ["皮膚科專科", "不推銷", "中文翻譯"], d11: false, sun: false,
        good: [["「院長是專科醫師，很可靠」（求推薦串留言）", "https://www.threads.com/@1998___722/post/DgJrPkTE9Ff"],
               ["兩位院長技術好，全程舒服", "https://www.threads.com/@ella.lan0610/post/DafGAxDGAUO"],
               ["翻譯好、醫師不推銷", "https://www.threads.com/@pp112_____/post/Dgg0EWMkZK3"],
               ["先做皮膚分析再客製建議", "https://www.threads.com/@joyce__23/post/DgwUYimk-Au"]],
        bad: [["線上回覆慢，線上和現場報價不一樣（求推薦串留言）", "https://www.threads.com/@ziminhsu/post/DXHQIFzETD-"]],
        hours: "平日 10:00–19:00（週五到 20:00，午休 13:00–14:00）、週六 09:00–14:00、週日休",
        priceNote: "",
        book: "Creatrip 免費預約，2 天前要約好",
        prices: [["麗珠蘭 2cc＋水光 2cc", "₩53 萬（約 NT$13,030）", "Creatrip 方案"], ["十蓓電波 600 發", "₩115 萬（約 NT$28,270）", "Creatrip 方案"], ["Alltite 500 發＋下顎線肉毒", "₩115 萬（約 NT$28,270）", "Creatrip 方案"], ["十蓓電波 600 發＋美版音波 300 發", "₩259 萬（約 NT$63,670）", "Creatrip 方案"], ["只諮詢不做", "₩2 萬（約 NT$490）", ""]],
        links: [["Threads 官方", "https://www.threads.com/@thefirst.clinic"], ["Creatrip 預約／方案", "https://creatrip.com/zh-TW/spot/15461"]] },
      { id: "dday", tier: "pick", name: "D-DAY", ko: "디데이의원", area: "nampo", where: "南浦站附近・쏠레마빌딩（從西面約 15–20 分）",
        price: 0, why: "在「不要業配」的求推薦串裡被推最多，週日也有開",
        tags: ["週日有開", "中文翻譯", "雙人房"], d11: false, sun: true,
        good: [["求推薦串裡好幾個人推薦（求推薦串留言）", "https://www.threads.com/@reinull/post/Dar1Po3INvg"],
               ["週日有開、唇形很滿意（自費）", "https://www.threads.com/@weeei_1125/post/DfzA-IeFFMX"],
               ["諮詢詳細，給正品證明", "https://www.threads.com/@3_1_1_/post/DgMNJ80El1v"],
               ["比較過兩家後選它，不推銷", "https://www.threads.com/@cowoat_117/post/Dgue51SHyyz"]],
        bad: [["被一篇黑名單留言點名「流水線」", "https://www.threads.com/@p_dndobi__157/post/DgHck7dIxdJ"]],
        hours: "平日約 10:00–20:00、週六日約 09:00–17:00（兩個網站寫的不一樣）",
        priceNote: "",
        book: "Creatrip 免費預約",
        links: [["Threads 官方", "https://www.threads.com/@ddaybusan_tw"], ["Creatrip 預約", "https://creatrip.com/zh-TW/spot/15408"]] },
      { id: "evers", tier: "pick", name: "Dr. Evers", ko: "닥터에버스의원 부산서면점", area: "seomyeon", where: "樂天飯店 7 樓，和西面站相連",
        price: 1, why: "最便宜，寫全年 365 天營業，有明寫自費的心得",
        tags: ["365 天營業", "平價", "有自費心得"], d11: true, sun: true,
        good: [["廣告價照算、沒有隱藏費用、不強推（自費）", "https://www.threads.com/@more_0818/post/DgfewQjkmsZ"],
               ["預算透明、流程快（自費）", "https://www.threads.com/@more_0818/post/Dgfe4wikt_f"],
               ["促銷多、在地回頭客多", "https://www.threads.com/@wakano208/post/DguGBiSgLdB"]],
        bad: [["人很多，沒敷麻藥很痛（留言）", "https://www.threads.com/@yunwoo717/post/DgFqVKiknyc"],
              ["要自己卸妝，節奏偏趕", "https://www.threads.com/@more_0818/post/DgfewQjkmsZ"]],
        hours: "平日 09:00–20:00、週末 09:00–16:30（最後受理 19:30／16:00）。寫全年無休，1/1 還沒公告",
        priceNote: "",
        book: "Creatrip 免費預約，預約日前 3 天內不能改",
        prices: [["美版音波 Ulthera Prime 100 發", "₩23 萬（約 NT$5,650）", "第一次去的優惠價"], ["韓版音波 Shurink 100 發", "₩1.9 萬（約 NT$470）", "第一次去的優惠價"], ["咬肌肉毒（韓國製 50 單位）", "₩0.9 萬（約 NT$220）", "第一次去的優惠價"], ["鮭魚水光 2cc", "₩3.9 萬（約 NT$960）", "第一次去的優惠價"], ["麗珠蘭 2cc", "₩13.9 萬（約 NT$3,420）", "第一次去的優惠價"], ["V-Line 肉毒", "₩12.9 萬（約 NT$3,170）", "限時特價，不含 VAT"]],
        links: [["Threads 官方", "https://www.threads.com/@dr.evers_busan"], ["Creatrip 預約／價目", "https://creatrip.com/zh-TW/spot/15629"]] },
      { id: "banobagi", tier: "pick", name: "佰諾佰琪 Banobagi", ko: "바노바기의원 부산점", area: "seomyeon", where: "西面",
        price: 0, why: "顧客留言加 3 篇好評，查不到負評",
        tags: ["不推銷", "中文翻譯"], d11: false, sun: false,
        good: [["環境舒適、諮詢專業（求推薦串留言）", "https://www.threads.com/@ziminhsu/post/DXHQIFzETD-"],
               ["中文諮詢專業，依預算推薦", "https://www.threads.com/@nssemknms/post/Df9a4QvDxaY"],
               ["全程翻譯，價格透明", "https://www.threads.com/@1z_0q/post/DgwmjBkI7hc"]],
        bad: [["有人說做到一半被加購", "https://www.threads.com/@justin_huang1220/post/DgKCCIMAQU8"]],
        hours: "", priceNote: "", book: "",
        links: [] },
      { id: "lala", tier: "pick", name: "LALA Clinic", ko: "라라피부과의원", area: "haeundae", where: "Centum City 站走 5 分（APEC로 17），離住處最近",
        price: 3, why: "住處附近最方便，3 篇好評都說院長親自看、不推銷",
        tags: ["院長親自", "離住處近", "不推銷"], d11: false, sun: false, near: true,
        good: [["院長親自諮詢、注射，很細心", "https://www.threads.com/@lin305442/post/DgPJExxn6P4"],
               ["翻譯全程陪同，依預算建議", "https://www.threads.com/@o_mo___na/post/Dg9MhtcmFqG"],
               ["沒想像中痛，不推加購", "https://www.threads.com/@puppchua/post/DhC3M9-kzZy"]],
        bad: [],
        hours: "平日 10:00–20:00（午休 13:00–14:30）、週六 10:00–15:00（韓文名稱還沒百分之百確認）",
        priceNote: "水光可選麗珠蘭、喬雅露、Re20、喬雅登長效水光；肉毒要先說想打哪個部位", book: "LINE／WeChat 私訊",
        priceSrc: "我們 12/21 私訊問到的報價，診所說已含稅、沒有其他額外費用",
        prices: [["美版音波 Ulthera 第二代 300 發", "₩138 萬（約 NT$33,920）", ""], ["鳳凰電波 Thermage 600 發", "₩255 萬（約 NT$62,690）", ""], ["喬雅露 Juvelook 1 瓶・全臉", "₩79 萬（約 NT$19,420）", ""], ["InMode Mini FX（臉部）", "₩47 萬（約 NT$11,550）", "沒有 ONDA，診所建議用這個代替"]],
        links: [["Threads 中文室長", "https://www.threads.com/@lalaskin.busan"]] },

      { id: "midam", tier: "backup", name: "Midam 美談", ko: "미담의원", area: "haeundae", where: "Centum 센텀코아大樓 2 樓",
        price: 2, why: "評價很好，但要提前好幾個月約，現在可能約不到",
        tags: ["院長一對一", "很難約"], d11: false, sun: false, near: true,
        good: [["院長一對一，連咬肌肉毒都勸不用打", "https://www.threads.com/@mi_yang619/post/DgSKAVBk7iA"],
               ["面診清楚、不強迫推銷", "https://www.threads.com/@amigo71610/post/Df2bj9Do9A0"],
               ["員工溫柔、不用久等", "https://www.threads.com/@peggy.chung_/post/DgwU26AE9aI"]],
        bad: [["很難排，有人約不到改去別家", "https://www.threads.com/@xiaooolin___/post/DbiTsRFmMAY"]],
        hours: "", priceNote: "", book: "",
        priceSrc: "我們 12/21 私訊拿到的冬季活動價（節錄），未含 10% 稅；每項限一份，活動價不能疊加",
        prices: [["美版音波 Ulthera PRIME 400 發", "₩140 萬（約 NT$34,420）", ""], ["美版音波 600 發＋全臉水光肉毒＋面膜", "₩205 萬（約 NT$50,390）", ""], ["海芙電波 Volnewmer 630 發＋全臉水光肉毒", "₩109 萬（約 NT$26,790）", ""], ["喬雅露 Juvelook Skin 1 瓶（4cc）・全臉", "₩26 萬（約 NT$6,390）", "一人一瓶"], ["玻尿酸填充 喬雅登 第 1cc", "₩25 萬（約 NT$6,150）", "追加的照原價"], ["美白雷射＋麗珠蘭水光（機打）", "₩40–54 萬（約 NT$9,830–13,270）", "Brighton 40 萬、V532 除斑 54 萬"], ["水飛梭／拉拉煥膚", "₩2–4 萬（約 NT$490–980）", "加 LDM 是 7–8 萬"], ["肉毒：除皺 1 部位／咀嚼肌", "₩1–8 萬（約 NT$250–1,970）", "韓國 Newlux 1 萬、德國 Xeomin 8 萬"], ["Potenza 黃金微針套餐", "₩30–58 萬（約 NT$7,370–14,260）", "配 PDRN 30 萬、外泌體 35 萬、喬雅露 50 萬、麗珠蘭 58 萬"], ["ONDA 80kJ＋溶脂針 2 瓶", "₩60 萬（約 NT$14,750）", "身體"]],
        links: [["Threads 官方", "https://www.threads.com/@midam_tw.hk"]] },
      { id: "vands", tier: "backup", name: "本思 VANDS", ko: "밴스의원", area: "seomyeon", where: "西面站 7 號出口前（另有南浦、海雲台、Centum 分店）",
        price: 1, why: "便宜、分店多；但網路聲量多是官方自己留言",
        tags: ["平價", "分店多", "週末有開"], d11: true, sun: true,
        good: [["醫師溫柔（留言）", "https://www.threads.com/@liy001873/post/DfZaYDjEs91"],
               ["海雲台店中文諮詢、電波很放鬆", "https://www.threads.com/@sawadikap__kenny/post/DgKOfVOgqX1"],
               ["西面店項目完整、服務有系統", "https://www.threads.com/@wakano208/post/DguGBiSgLdB"]],
        bad: [],
        hours: "西面店平日 10:00–19:00 或 20:00、週末 10:00–17:00 或 18:00（網站寫法不一）。有人說 1/1 有開，只有西面店",
        priceNote: "",
        book: "Creatrip 免費預約，當天也可以",
        prices: [["臉部肉毒 4 個部位＋下顎肉毒", "₩6.6 萬（約 NT$1,620）", "Creatrip 方案"], ["美版音波 Ulthera Prime 100 發", "₩24.09 萬（約 NT$5,920）", "年末特價"], ["水光 2.5cc＋麗珠蘭 3cc＋皮膚肉毒", "₩38.5 萬（約 NT$9,460）", "Creatrip 方案"], ["美版音波 300 發＋XERF 300 發", "₩132 萬（約 NT$32,450）", "Creatrip 方案"], ["美版音波 300 發（南浦店）", "₩69 萬（約 NT$16,960）", "12 月菜單，VAT 未註明"]],
        links: [["Threads 西面店", "https://www.threads.com/@vands.busan"], ["Creatrip 預約／方案", "https://creatrip.com/zh-TW/spot/15618"]] },
      { id: "jryn", tier: "backup", name: "JRYN 珍妍", ko: "제이린의원", area: "seomyeon", where: "西面站地下街出口前（南浦也有分店）",
        price: 1, why: "價目公開、可能很便宜；但推銷、流水線的負評很具體",
        tags: ["價目公開", "一個時段最多 3 人"], d11: false, sun: false,
        good: [["美版音波 300 發 69 萬韓元，本地人多（求推薦串留言）", "https://www.threads.com/@ru_0511/post/Dgna6S_kzG_"],
               ["原本怕被推銷，結果很放鬆", "https://www.threads.com/@pala.pala8888/post/DghVEHeE-_f"],
               ["醫師保守、翻譯順", "https://www.threads.com/@honghuanglan2/post/DgKBVHugUnm"]],
        bad: [["止血手法粗魯、下針前沒先說", "https://www.threads.com/@maitil8989/post/Dg0aOVVEiFm"],
              ["流水線，療程是諮詢師建議的", "https://www.threads.com/@amber09041999/post/DVS_i5Tk-6q"],
              ["西面店推銷積極（求推薦串留言）", "https://www.threads.com/@ziminhsu/post/DXHQIFzETD-"]],
        hours: "平日 10:30–19:00 或 20:00、週六到 14:30 或 17:00；週日有沒有開，網站寫法互相矛盾",
        priceNote: "",
        book: "Creatrip 免費預約，2 天前要約好",
        prices: [["韓版音波 Shurink 300 發", "₩7.5 萬（約 NT$1,840）", "促銷"], ["咬肌肉毒（德國製）", "₩8 萬（約 NT$1,970）", "促銷"], ["Potenza 黃金微針", "₩14.9 萬（約 NT$3,660）", "促銷"], ["無限電波＋麗珠蘭 2cc", "₩19 萬（約 NT$4,670）", "每天限 5 名（Creatrip）"], ["美版音波 300 發", "₩99 萬（約 NT$24,340）", "官方台灣優惠；有留言說付 69 萬"]],
        links: [["Threads 西面總店", "https://www.threads.com/@jrynclinic_tw"], ["Creatrip 預約", "https://creatrip.com/zh-TW/spot/15397"]] }
    ],
    notes: [
      "評價整理自 Threads 心得和求推薦串的顧客留言，不是我們自己去過的結果；每點都可以點進去看原文",
      "診所官方在留言區自己推銷的不算進來",
      "2026 年起醫美不能退稅了，問價時要問含不含 VAT（10%）",
      "還沒有一家公告 1/1 的時間，出發前一定要私訊確認"
    ]
  },

  beauty: {
    status: "這一頁還是草稿，內容確認中",
    won: 220,   // ₩10,000 大約換多少新台幣（概算）
    notes: [
      "診所集中在西面，從海雲台搭地鐵約 30 分",
      "1/2 週六多半只開到 14–16 點，1/1 多半休息",
      "想當天有效果的人和羅，排 12/31 早上",
      "做完 2～3 天不要去汗蒸幕，當晚少喝酒",
      "韓國便宜的活動價常是「第一次體驗價」，要先問清楚發數、劑量和品牌"
    ],
    items: [
      { id: "ulthera", goal: ["lift"], rec: "none", last: "half", now: false,
        name: "美國音波 Ulthera", what: "打到筋膜層，拉提下顎線和臉頰",
        tw: "極線音波、2 代美國音波（Ulthera Prime）", kr: "울쎄라", krRead: "Ulthera",
        dose: "300–600 發", recText: "幾乎沒有，可能痠痛或微腫幾天", lastText: "約 1 年，1–3 個月慢慢變緊",
        twPrice: [50000, 120000], krPrice: [100, 250],
        doseLabel: "發數", doses: [["300 發", "集中下顎線、雙下巴"], ["400–600 發", "全臉，中下臉一起拉"], ["800 發以上", "全臉＋頸部"]],
        tip: "最痛的一種，問有沒有麻藥；確認是原廠 Ulthera 或 Ulthera Prime（2 代），探頭當面拆。韓國 300 發約 NT$3 萬內。" },
      { id: "sofwave", goal: ["lift", "skin"], rec: "none", last: "half", now: false, src: "creatrip",
        name: "索夫波 Sofwave", what: "超音波打在真皮層，緊緻加上細紋、毛孔，痛感比美國音波低",
        tw: "索夫波", kr: "소프웨이브", krRead: "Sofwave",
        dose: "全臉約 300 發", recText: "沒有，可能微紅", lastText: "半年到 1 年，1–3 個月慢慢變緊",
        twPrice: [35000, 150000], krPrice: [70, 270],
        doseLabel: "發數", doses: [["100 發", "局部：法令紋、下顎線"], ["200 發", "中下臉"], ["300 發", "全臉"]],
        tip: "韓國 100 發約 NT$1.5–2 萬，台灣約 NT$3.5–5 萬；常和美國音波混打，一個拉深層、一個顧表層。" },
      { id: "shurink", goal: ["lift"], rec: "none", last: "months", now: false,
        name: "韓版音波 Shurink", what: "平價版音波，效果較輕、要定期做",
        tw: "海芙音波、韓版音波", kr: "슈링크 유니버스", krRead: "Shurink Universe",
        dose: "300–600 發", recText: "沒有", lastText: "3–4 個月",
        twPrice: [8000, 30000], krPrice: [10, 45],
        doseLabel: "發數", doses: [["300 發", "局部：下顎線、雙下巴"], ["600 發", "全臉，最常見"], ["900 發以上", "全臉加強或加頸部"]],
        tip: "一發便宜，所以常被灌很多發。比發數更重要的是問深度（4.5mm、3mm）怎麼分配；3～4 個月補一次。" },
      { id: "thermage", goal: ["lift"], rec: "none", last: "half", now: false,
        name: "電波拉提 Thermage FLX", what: "加熱真皮層，緊緻、改善鬆弛和細紋",
        tw: "鳳凰電波", kr: "써마지 FLX", krRead: "Thermage FLX",
        dose: "600–900 發", recText: "沒有，可能微紅 1 天", lastText: "1 年以上，3–6 個月最明顯",
        twPrice: [90000, 180000], krPrice: [180, 350],
        doseLabel: "發數", doses: [["300 發", "眼周（眼皮專用探頭）"], ["600 發", "全臉，最常見"], ["900 發", "全臉＋下顎線加強或頸部"]],
        tip: "確認是 FLX 原廠探頭，當面拆封、看發數歸零；痛感中等。" },
      { id: "oligio", goal: ["lift"], rec: "none", last: "half", now: false,
        name: "韓系電波 Oligio／Volnewmer", what: "韓國品牌的電波，俗稱小鳳凰，價格低很多",
        tw: "玩美電波等韓系電波", kr: "올리지오／볼뉴머", krRead: "Oligio／Volnewmer",
        dose: "300–600 發", recText: "沒有", lastText: "約半年",
        twPrice: [40000, 90000], krPrice: [30, 90],
        doseLabel: "發數", doses: [["300 發", "局部或眼周"], ["600 發", "全臉"], ["900 發", "全臉加強"]],
        tip: "韓國品牌，比鳳凰電波便宜很多，可以多打幾發；Volnewmer 比 Oligio 新、據說比較不痛。" },
      { id: "botox", goal: ["lift"], rec: "none", last: "months", now: false,
        name: "肉毒瘦小臉（咬肌）", what: "放鬆咬肌，臉型變小",
        tw: "肉毒桿菌、瘦臉針", kr: "사각턱 보톡스", krRead: "下顎肉毒",
        dose: "約 50–60 單位", recText: "沒有", lastText: "4–6 個月，2–4 週後才明顯",
        twPrice: [5000, 15000], krPrice: [3, 25],
        doseLabel: "單位", doses: [["咬肌", "兩邊共約 50 單位，肌肉大的到 100"], ["額頭、眉間", "約 10–20 單位"], ["魚尾紋", "每邊約 5–10 單位"]],
        tip: "肉毒是算「單位」不是 cc；韓國品牌便宜，美國 Botox 貴 2～3 倍，打之前看藥盒。" },
      { id: "filler", goal: ["lift"], rec: "none", last: "half", now: true,
        name: "玻尿酸填充", what: "補下巴、蘋果肌、法令紋，當下就有形狀",
        tw: "玻尿酸", kr: "필러", krRead: "Filler",
        dose: "每 1cc", recText: "大多沒有，可能小瘀青或微腫", lastText: "半年到 1 年半",
        twPrice: [12000, 25000], krPrice: [10, 40],
        doseLabel: "CC 數", doses: [["下巴", "1–2cc"], ["蘋果肌", "每邊 1–2cc"], ["法令紋", "每邊 0.5–1cc"], ["額頭", "2–4cc"], ["嘴唇", "0.5–1cc"]],
        tip: "以 cc 計價，喬雅登等進口品牌（韓國 1cc 約 ₩27–35 萬）比韓國品牌貴一倍以上；當面看針劑盒和序號。" },
      { id: "thread", goal: ["lift"], rec: "days", last: "half", now: true,
        name: "埋線拉提", what: "用線把臉往上拉，效果最直接",
        tw: "埋線拉提、線雕", kr: "실리프팅", krRead: "Thread lifting",
        dose: "依線的數量", recText: "腫脹、瘀青 3–7 天，表情會卡卡的", lastText: "半年到 1 年",
        twPrice: [30000, 100000], krPrice: [30, 150],
        doseLabel: "線數", doses: [["4–6 條", "局部：下顎線"], ["8–12 條", "全臉"]],
        tip: "線的種類（PDO、可吸收的倒鉤線）和條數決定價格，恢復期最長，最好排在最後一天。" },

      { id: "inmode", goal: ["lift"], rec: "none", last: "months", now: true, src: "threads",
        name: "InMode 鑽石超塑形", what: "電波加熱，局部緊緻、修雙下巴",
        tw: "鑽石超塑形、InMode", kr: "인모드", krRead: "InMode FX／Forma",
        dose: "依部位", recText: "沒有，可能微紅", lastText: "2–3 個月，要做幾次",
        twPrice: [10000, 30000], krPrice: [10, 30],
        doseLabel: "探頭", doses: [["FX", "打脂肪，消雙下巴、臉頰肉"], ["Forma", "加熱緊緻、改善細紋"], ["FX＋Forma", "最常見的組合"]],
        tip: "通常按部位或次數算，想消脂又想緊緻，要問清楚兩種探頭都有做。" },
      { id: "onda", goal: ["lift"], rec: "none", last: "months", now: false, src: "threads",
        name: "ONDA 超微波", what: "微波消脂，下顎線、小腹、大腿都能做",
        tw: "ONDA 超微波", kr: "온다리프팅", krRead: "ONDA lifting",
        dose: "臉約 2–5 萬焦耳", recText: "沒有，可能微腫 1–2 天", lastText: "2–3 個月",
        twPrice: [15000, 40000], krPrice: [15, 50],
        doseLabel: "能量", doses: [["20 kJ", "下顎線、雙下巴局部"], ["40 kJ", "全臉"], ["60 kJ", "全臉加強，韓國活動價約 ₩40 萬起"], ["100 kJ 以上", "身體：小腹、大腿、手臂"]],
        tip: "用能量（kJ）計價，問清楚是臉部還是身體的探頭；臉部常和音波一起做。" },
      { id: "titanium", goal: ["lift"], rec: "none", last: "months", now: true, src: "threads",
        name: "鈦提升 Titanium", what: "三波長雷射，下顎線更立體，當天就有亮感",
        tw: "鈦提升", kr: "티타늄 리프팅", krRead: "Titanium lifting",
        dose: "依發數", recText: "沒有", lastText: "2–3 個月",
        twPrice: [20000, 50000], krPrice: [25, 60],
        doseLabel: "份量", doses: [["全臉 1 次", "最常見"], ["＋頸部", "另外加價"]],
        tip: "當天就有亮感、緊實感，適合排在拍照前；效果比音波短，約 2～3 個月。" },

      { id: "toning", goal: ["skin"], rec: "none", last: "weeks", now: true,
        name: "淨膚雷射／皮秒淨膚", what: "提亮膚色、淡斑，要定期做",
        tw: "淨膚雷射、皮秒雷射", kr: "레이저토닝／피코토닝", krRead: "Laser toning／Pico toning",
        dose: "1 次", recText: "沒有，可能微紅幾小時", lastText: "幾週，做多次才持久",
        twPrice: [1500, 10000], krPrice: [1, 15] },
      { id: "aqua", goal: ["skin"], rec: "none", last: "weeks", now: true,
        name: "水飛梭／LDM 水滴提升", what: "清粉刺、補水，做完當天臉就透亮",
        tw: "水飛梭、LDM 水滴提升", kr: "아쿠아필／LDM 물방울리프팅", krRead: "Aqua peel／LDM",
        dose: "1 次", recText: "沒有", lastText: "1–2 週",
        twPrice: [2500, 6000], krPrice: [3, 15] },
      { id: "juvelook", goal: ["skin"], rec: "days", last: "months", now: false, src: "threads",
        name: "喬雅露水光 Juvelook skin", what: "刺激膠原，淡化暗沉、收細毛孔",
        tw: "喬雅露", kr: "쥬베룩 스킨", krRead: "Juvelook skin",
        dose: "1–2cc", recText: "針孔小凸點 2–3 天", lastText: "3–6 個月，約 1 個月後慢慢變好",
        twPrice: [15000, 30000], krPrice: [20, 50],
        doseLabel: "CC 數", doses: [["1cc", "局部：毛孔、痘疤"], ["2cc", "全臉"]],
        tip: "效果約 1 個月後慢慢出來，不適合想當天看到效果的人。" },
      { id: "skinbotox", goal: ["skin", "lift"], rec: "days", last: "months", now: false,
        name: "皮膚肉毒", what: "打在很淺的皮膚層，縮毛孔、撫平細紋",
        tw: "肉毒水光、微滴肉毒", kr: "스킨보톡스", krRead: "Skin botox",
        dose: "全臉 1 次", recText: "針孔小凸點 1–2 天", lastText: "3–4 個月",
        twPrice: [8000, 20000], krPrice: [8, 25],
        doseLabel: "份量", doses: [["全臉 1 次", "最常見"], ["＋頸部", "另外加價"]],
        tip: "問清楚用韓國品牌還是進口肉毒、總共幾單位。" },
      { id: "booster", goal: ["skin"], rec: "days", last: "months", now: false,
        name: "水光針（玻尿酸）", what: "把玻尿酸打進皮膚，補水、有光澤",
        tw: "水光針", kr: "물광주사", krRead: "水光注射",
        dose: "全臉 1 次", recText: "針孔紅點 1–3 天", lastText: "1–2 個月",
        twPrice: [8000, 20000], krPrice: [8, 25],
        doseLabel: "CC 數", doses: [["1cc", "局部或體驗"], ["2–3cc", "全臉，最常見"]],
        tip: "價格差很多，要問是哪一種玻尿酸、幾 cc；做完 1～3 天有針孔紅點。" },
      { id: "rejuran", goal: ["skin"], rec: "days", last: "months", now: false,
        name: "麗珠蘭 Rejuran", what: "修復型，改善膚質、細紋、痘疤，建議做 3 次",
        tw: "麗珠蘭、鮭魚針（台灣多是導入版）", kr: "리쥬란 힐러", krRead: "Rejuran Healer",
        dose: "2cc", recText: "小凸點或微腫 1–3 天", lastText: "3–6 個月",
        twPrice: [15000, 30000], krPrice: [20, 45],
        doseLabel: "CC 數", doses: [["2cc", "全臉，最常見"], ["4cc", "全臉加強或加頸部"], ["眼下 1cc", "Rejuran i，專打黑眼圈、細紋"]],
        tip: "很痛，記得敷麻藥；建議 3～4 週一次，做 3 次效果最好。" },
      { id: "potenza", goal: ["skin"], rec: "days", last: "months", now: false,
        name: "微針電波 Potenza", what: "毛孔、痘疤、泛紅，建議做 3 次",
        tw: "黃金微針、Potenza、微針電波、矽谷電波", kr: "포텐자／실펌X", krRead: "Potenza／Sylfirm X",
        dose: "全臉 1 次", recText: "紅腫 1–3 天", lastText: "幾個月",
        twPrice: [10000, 25000], krPrice: [15, 40] },
      { id: "picofrax", goal: ["skin"], rec: "days", last: "months", now: false,
        name: "蜂巢皮秒", what: "毛孔、痘疤、膚質粗糙",
        tw: "蜂巢皮秒、皮秒飛梭", kr: "피코프락셀", krRead: "Pico fractional",
        dose: "1 次，建議 3 次", recText: "泛紅、小結痂 2–5 天", lastText: "幾個月",
        twPrice: [8000, 20000], krPrice: [10, 30] }
    ],
    source: [
      { label: "Creatrip 鳳凰電波整理", url: "https://creatrip.com/blog/14909" },
      { label: "Threads 依維持時間分的療程", url: "https://www.threads.com/share/DoDSN_Z8K" },
      { label: "Creatrip 麗珠蘭整理", url: "https://creatrip.com/blog/14283" },
      { label: "Creatrip 索夫波整理", url: "https://creatrip.com/zh-TW/blog/14912" },
      { label: "Creatrip 美國音波整理", url: "https://creatrip.com/blog/14916" },
      { label: "Korea Experience 拉提價格（2026）", url: "https://korea-experience.pages.dev/blog/non-invasive-skin-tightening-ultherapy-vs-shurink-vs-thermage-prices-2026" }
    ]
  }
};

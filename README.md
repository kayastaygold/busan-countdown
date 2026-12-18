# 釜山跨年 2026→2027

給旅伴看的行程網站，網址：https://kayastaygold.github.io/busan-countdown/

- 內容都在 `data.js`，改行程、打勾待辦只要改這個檔案
- 顏色、字體在 `theme.css`（Memphis 風：粉、紫、黃、藍），換配色只改這個檔案
- 版面和動畫在 `style.css`，圖示在 `icons.js`，景點小圖在 `art.js`（都是自己畫的 SVG）
- 景點文字在 `data.js` 的 `spots`：`short` 一句話、`facts` 幾個重點
- 愛心按鈕在 `likes.js`，資料存在 Firebase Firestore
- 總覽「住哪裡」的地址和 Naver 地圖搜尋字在 `data.js` 的 `stays`；行前「天氣」的每日預報由手機直接抓 [Open-Meteo](https://open-meteo.com/)（CC BY 4.0），沒預報的日子顯示 `forecast.avg`
- 總覽的加分扣分表在 `scores.js`，每筆紀錄存在 Firestore 的 `scores`，總分是紀錄加總
- 純靜態網頁，不需要建置

英文和數字用的字體是 [Anton](https://github.com/googlefonts/AntonFont)（SIL Open Font License 1.1），檔案在 `fonts/`。

## 照片來源

`photos/` 裡的照片來自 [Wikimedia Commons](https://commons.wikimedia.org/)，裁成 960×640。作者和授權如下（網站上每張照片下面也有標示）：

- `photos/gamcheon.jpg`：[Gamcheon Culture Village March 30 2024 7.jpg](https://commons.wikimedia.org/wiki/File:Gamcheon_Culture_Village_March_30_2024_7.jpg)，S h y numis，CC BY 4.0
- `photos/gwangan.jpg`：[Gwangan Bridge and Gwangalli Beach - Gwangalli2721.jpg](https://commons.wikimedia.org/wiki/File:Gwangan_Bridge_and_Gwangalli_Beach_-_Gwangalli2721.jpg)，lumoplank，CC0
- `photos/haeundae-beach.jpg`：[Haeundae Beach NightView.jpg](https://commons.wikimedia.org/wiki/File:Haeundae_Beach_NightView.jpg)，Haeundae District Municipality，CC BY 4.0
- `photos/haeundae-market.jpg`：[Korea-Busan-Haeundae Market-Bokkeumbap-Fried rice-01.jpg](https://commons.wikimedia.org/wiki/File:Korea-Busan-Haeundae_Market-Bokkeumbap-Fried_rice-01.jpg)，Junho Jung，CC BY-SA 3.0
- `photos/huinnyeoul.jpg`：[흰여울마을.jpg](https://commons.wikimedia.org/wiki/File:%ED%9D%B0%EC%97%AC%EC%9A%B8%EB%A7%88%EC%9D%84.jpg)，Appleysj，CC BY-SA 4.0
- `photos/jagalchi.jpg`：[Jagalchi Market 20200523 019.jpg](https://commons.wikimedia.org/wiki/File:Jagalchi_Market_20200523_019.jpg)，Mobius6，CC BY-SA 4.0
- `photos/seomyeon.jpg`：[Seomyeon, Busan.jpg](https://commons.wikimedia.org/wiki/File:Seomyeon,_Busan.jpg)，Carey Ciuro，CC BY 2.0
- `photos/shinsegae-centum.jpg`：[Shinsegye Dept store Centum city.JPG](https://commons.wikimedia.org/wiki/File:Shinsegye_Dept_store_Centum_city.JPG)，Modamoda，CC BY-SA 3.0
- `photos/taejongdae.jpg`：[Taejongdae in 2018.jpg](https://commons.wikimedia.org/wiki/File:Taejongdae_in_2018.jpg)，Christophe95，CC BY-SA 4.0
- `photos/yonggungsa.jpg`：[Haedong Yonggungsa Temple, Busan, South Korea.jpg](https://commons.wikimedia.org/wiki/File:Haedong_Yonggungsa_Temple,_Busan,_South_Korea.jpg)，Anna L Martin，CC BY 2.0
- `photos/lotte-world.jpg`：[Giant Digger, Lotte World Adventure Busan, c. June 2022,.jpg](https://commons.wikimedia.org/wiki/File:Giant_Digger,_Lotte_World_Adventure_Busan,_c._June_2022,.jpg)，Gruturgi，公有領域

另外這幾張是站主另外提供的網路圖片，不是維基共享資源的授權照片，有浮水印的保留原樣並在照片下方標示來源：`photos/blueline.jpg`、`photos/xthesky.jpg`、`photos/dongbaek.jpg`、`photos/spaland.jpg`、`photos/yacht.jpg`、`photos/millak.jpg`、`photos/countdown.jpg`、`photos/jukseong.jpg`、`photos/songdo.jpg`、`photos/arte.jpg`、`photos/jeonpo.jpg`、`photos/gyeongju.jpg`、`photos/luge.jpg`。原作者如果希望移除，請開 issue，會馬上拿掉。

## 行李清單（Firebase 規則）

行李清單存在 Firestore 的 `packing/{人}`，要在 Firebase 後台的 Firestore 規則裡加上 `packing` 這段（放在 `match /databases/{database}/documents { ... }` 裡面，和 `likes` 那段並排）：

```
match /packing/{who} {
  allow read: if true;
  allow create, update: if who in ['lin', 'gao', 'hong', 'luo', 'wu', 's']
    && request.resource.data.keys().hasOnly(['done', 'extra', 'at'])
    && request.resource.data.done is list && request.resource.data.done.size() <= 80
    && request.resource.data.extra is list && request.resource.data.extra.size() <= 30
    && request.resource.data.at is timestamp;
}
```

規則還沒加之前，清單會先存在各自的手機上，加好之後下次打勾會自動上傳。

## 加分扣分表（Firebase 規則）

每筆紀錄存在 `scores/{id}`（給誰 `to`、誰記的 `by`、分數 `pts` 只能是 ±1～±3、理由 `why` 最多 40 字、時間 `at`）。任何人都能新增和刪除，紀錄不能修改。每次新增或刪除會一起更新 `meta/scores` 的時間，打開總覽的手機每 4 秒看一下這一筆，有變才重新讀全部紀錄，所以大家幾秒內就會看到。

完整規則（愛心、行李清單、加分扣分表），在 Firebase 後台 Firestore 的「規則」整段換成這個：

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /likes/{id} {
      allow read: if true;
      allow delete: if id.matches('^[a-z0-9-]+__(lin|gao|hong|luo|wu|s)$');
      allow create, update: if id.matches('^[a-z0-9-]+__(lin|gao|hong|luo|wu|s)$')
        && request.resource.data.keys().hasOnly(['spot', 'who', 'at'])
        && id == request.resource.data.spot + '__' + request.resource.data.who;
    }
    match /packing/{who} {
      allow read: if true;
      allow create, update: if who in ['lin', 'gao', 'hong', 'luo', 'wu', 's']
        && request.resource.data.keys().hasOnly(['done', 'extra', 'at'])
        && request.resource.data.done is list && request.resource.data.done.size() <= 80
        && request.resource.data.extra is list && request.resource.data.extra.size() <= 30
        && request.resource.data.at is timestamp;
    }
    match /scores/{id} {
      allow read: if true;
      allow delete: if id.matches('^[a-z0-9]{6,24}$');
      allow create: if id.matches('^[a-z0-9]{6,24}$')
        && request.resource.data.keys().hasOnly(['to', 'by', 'pts', 'why', 'at'])
        && request.resource.data.to in ['lin', 'gao', 'hong', 'luo', 'wu', 's']
        && request.resource.data.by in ['lin', 'gao', 'hong', 'luo', 'wu', 's']
        && request.resource.data.pts in [-3, -2, -1, 1, 2, 3]
        && request.resource.data.why is string
        && request.resource.data.why.size() > 0 && request.resource.data.why.size() <= 40
        && request.resource.data.at is timestamp;
    }
    match /meta/{doc} {
      allow read: if true;
      allow create, update: if doc == 'scores'
        && request.resource.data.keys().hasOnly(['at'])
        && request.resource.data.at == request.time;
    }
  }
}
```

規則還沒換之前，總覽會顯示「記分板還沒開通」，不能加分。

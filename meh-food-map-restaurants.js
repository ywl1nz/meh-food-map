// 小羊的命定餐廳資料庫｜由 Google Maps Takeout CSV 整理
// 152 家收藏餐廳供抽籤使用。city/category 依名稱與筆記中的線索初步分類，未確認者保留「未分類」。
// GitHub Pages 是公開網站：此檔案中的餐廳名稱、評分與 Google Maps 連結都可被訪客查看。
const allRestaurants = [
  {
    "id": "r001",
    "name": "四米大石鍋拌飯專賣",
    "mapUrl": "https://www.google.com/maps/place/%E5%9B%9B%E7%B1%B3%E5%A4%A7%E7%9F%B3%E9%8D%8B%E6%8B%8C%E9%A3%AF%E5%B0%88%E8%B3%A3/data=!4m2!3m1!1s0x3442a943bbbde1a7:0xaacf08479d811ea6",
    "rating": 7.0,
    "city": "台北",
    "category": "正餐",
    "featured": false
  },
  {
    "id": "r002",
    "name": "BREAD, ESPRESSO & 麵包店 咖啡廳 早午餐",
    "mapUrl": "https://www.google.com/maps/place/BREAD,+ESPRESSO+%26+%E9%BA%B5%E5%8C%85%E5%BA%97+%E5%92%96%E5%95%A1%E5%BB%B3+%E6%97%A9%E5%8D%88%E9%A4%90/data=!4m2!3m1!1s0x3442a9cd1cb00495:0x5f9c1cb3b3cbe4d2",
    "rating": 7.0,
    "city": "台北",
    "category": ["咖啡廳", "甜點"],
    "featured": false
  },
  {
    "id": "r003",
    "name": "麵屋千雲 光華店",
    "mapUrl": "https://www.google.com/maps/place/%E9%BA%B5%E5%B1%8B%E5%8D%83%E9%9B%B2+%E5%85%89%E8%8F%AF%E5%BA%97/data=!4m2!3m1!1s0x3442a9c2cf96bbf9:0xfb4d765a274a7fda",
    "rating": 8.5,
    "city": "台北",
    "category": "正餐",
    "featured": false
  },
  {
    "id": "r004",
    "name": "FLIPPER'S 奇蹟的舒芙蕾鬆餅 誠品南西店",
    "mapUrl": "https://www.google.com/maps/place/FLIPPER'S+%E5%A5%87%E8%B9%9F%E7%9A%84%E8%88%92%E8%8A%99%E8%95%BE%E9%AC%86%E9%A4%85+%E8%AA%A0%E5%93%81%E5%8D%97%E8%A5%BF%E5%BA%97/data=!4m2!3m1!1s0x3442a9e3f1bacca3:0x27f78bd04d97b3fc",
    "rating": 7.0,
    "city": "台北",
    "category": "甜點",
    "featured": false
  },
  {
    "id": "r005",
    "name": "BURGER OUT",
    "mapUrl": "https://www.google.com/maps/place/BURGER+OUT/data=!4m2!3m1!1s0x3442ab3840592b03:0xc668a05950184f80",
    "rating": 8.5,
    "city": "台北",
    "category": "正餐",
    "featured": true
  },
  {
    "id": "r006",
    "name": "明月堂和菓子",
    "mapUrl": "https://www.google.com/maps/place/%E6%98%8E%E6%9C%88%E5%A0%82%E5%92%8C%E8%8F%93%E5%AD%90/data=!4m2!3m1!1s0x3442a984a6aaadc3:0xb63cc3ce2d9a6bb2",
    "rating": null,
    "city": "台北",
    "category": "甜點",
    "featured": false
  },
  {
    "id": "r007",
    "name": "建新水煎包",
    "mapUrl": "https://www.google.com/maps/place/%E5%BB%BA%E6%96%B0%E6%B0%B4%E7%85%8E%E5%8C%85%EF%BC%88%E6%88%91%E5%80%91%E5%B7%B2%E9%81%B7%E8%87%B3%E5%BB%BA%E6%96%B0%E8%B7%AF2%E8%99%9F%E9%9A%94%E5%A3%81%EF%BC%89/data=!4m2!3m1!1s0x3468375e354e97ad:0x47bd308a245c080e",
    "rating": 7.0,
    "city": "新竹",
    "category": ["正餐", "小吃"],
    "featured": false
  },
  {
    "id": "r008",
    "name": "大鼓涼皮肉夾饃",
    "mapUrl": "https://www.google.com/maps/place/%E5%A4%A7%E9%BC%93%E6%B6%BC%E7%9A%AE%E8%82%89%E5%A4%BE%E9%A5%83/data=!4m2!3m1!1s0x34683672d1b25d07:0xde8bd5211d985466",
    "rating": null,
    "city": "新竹",
    "category": ["正餐", "小吃"],
    "featured": false
  },
  {
    "id": "r009",
    "name": "碰麵麵食館（南京店）",
    "mapUrl": "https://www.google.com/maps/place/%E7%A2%B0%E9%BA%B5%E9%BA%B5%E9%A3%9F%E9%A4%A8%EF%BC%88%E5%8D%97%E4%BA%AC%E5%BA%97%EF%BC%89/data=!4m2!3m1!1s0x3442abfaf5ac5ec3:0xd044d5fc8e031dbb",
    "rating": 7.5,
    "city": "新竹",
    "category": "正餐",
    "featured": false
  },
  {
    "id": "r010",
    "name": "一晚",
    "mapUrl": "https://www.google.com/maps/place/%E4%B8%80%E6%99%9A/data=!4m2!3m1!1s0x3468353722d22b9f:0x1befc36d0548c808",
    "rating": 8.0,
    "city": "新竹",
    "category": ["正餐", "餐酒館"],
    "featured": true
  },
  {
    "id": "r011",
    "name": "Hong Kong Xin Hua Restaurant",
    "mapUrl": "https://www.google.com/maps/place/Hong+Kong+Xin+Hua+Restaurant/data=!4m2!3m1!1s0x3442a98363c3e723:0xe06da9a5893f3509",
    "rating": 8.0,
    "city": "台北",
    "category": "正餐",
    "featured": false
  },
  {
    "id": "r012",
    "name": "小樽洋菓子舖LeTAO 松菸店",
    "mapUrl": "https://www.google.com/maps/place/%E5%B0%8F%E6%A8%BD%E6%B4%8B%E8%8F%93%E5%AD%90%E8%88%96LeTAO+%E6%9D%BE%E8%8F%B8%E5%BA%97/data=!4m2!3m1!1s0x3442abbedec4bc8d:0x3580c338232f346c",
    "rating": 7.5,
    "city": "台北",
    "category": ["正餐", "甜點"],
    "featured": false
  },
  {
    "id": "r013",
    "name": "邑香滷味",
    "mapUrl": "https://www.google.com/maps/place/%E9%82%91%E9%A6%99%E6%BB%B7%E5%91%B3/data=!4m2!3m1!1s0x346835ed375fc74d:0x70307c12b6307ee8",
    "rating": 7.0,
    "city": "新竹",
    "category": ["正餐", "小吃"],
    "featured": false
  },
  {
    "id": "r014",
    "name": "米樂晨食館",
    "mapUrl": "https://www.google.com/maps/place/%E7%B1%B3%E6%A8%82%E6%99%A8%E9%A3%9F%E9%A4%A8/data=!4m2!3m1!1s0x34683655e626d397:0x19bbf1e4a489f88",
    "rating": 6.5,
    "city": "新竹",
    "category": "早午餐",
    "featured": false
  },
  {
    "id": "r015",
    "name": "COMPOSE COFFEE新竹竹北嘉豐店",
    "mapUrl": "https://www.google.com/maps/place/COMPOSE+COFFEE%E6%96%B0%E7%AB%B9%E7%AB%B9%E5%8C%97%E5%98%89%E8%B1%90%E5%BA%97/data=!4m2!3m1!1s0x346837b44e216ef7:0x8efe265838a4af1e",
    "rating": 7.0,
    "city": "新竹",
    "category": "咖啡廳",
    "featured": false
  },
  {
    "id": "r016",
    "name": "老井極上燒肉-竹北店",
    "mapUrl": "https://www.google.com/maps/place/%E8%80%81%E4%BA%95%E6%A5%B5%E4%B8%8A%E7%87%92%E8%82%89-%E7%AB%B9%E5%8C%97%E5%BA%97/data=!4m2!3m1!1s0x346837b1c74c5069:0x9e6d59b0b8f041ea",
    "rating": 9.0,
    "city": "新竹",
    "category": "正餐",
    "featured": false
  },
  {
    "id": "r017",
    "name": "嵩 sung 台中美村",
    "mapUrl": "https://www.google.com/maps/place/%E5%B5%A9+sung+%E5%8F%B0%E4%B8%AD%E7%BE%8E%E6%9D%91/data=!4m2!3m1!1s0x34693dae092806b1:0x8dc1fc543bd89cf5",
    "rating": 7.0,
    "city": "台中",
    "category": "正餐",
    "featured": false
  },
  {
    "id": "r018",
    "name": "旬覓 Xun Mi",
    "mapUrl": "https://www.google.com/maps/place/%E6%97%AC%E8%A6%93+Xun+Mi/data=!4m2!3m1!1s0x34683534187549ef:0x3bb8603bd9451098",
    "rating": 6.5,
    "city": "新竹",
    "category": "早午餐",
    "featured": false
  },
  {
    "id": "r019",
    "name": "TABLE JOE 喬桌子廚房",
    "mapUrl": "https://www.google.com/maps/place/TABLE+JOE+%E5%96%AC%E6%A1%8C%E5%AD%90%E5%BB%9A%E6%88%BF/data=!4m2!3m1!1s0x346835c4c035c913:0xf7d70f99146db316",
    "rating": 7.0,
    "city": "新竹",
    "category": "正餐",
    "featured": false
  },
  {
    "id": "r020",
    "name": "粥粥家",
    "mapUrl": "https://www.google.com/maps/place/%E7%B2%A5%E7%B2%A5%E5%AE%B6/data=!4m2!3m1!1s0x346836f9ae721765:0x51e1de7e6c8ae719",
    "rating": 7.0,
    "city": "新竹",
    "category": "正餐",
    "featured": false
  },
  {
    "id": "r021",
    "name": "小次郎 Kojiro",
    "mapUrl": "https://www.google.com/maps/place/%E5%B0%8F%E6%AC%A1%E9%83%8E+Kojiro%EF%BC%88%E7%84%A1%E8%A8%82%E4%BD%8D%EF%BC%89/data=!4m2!3m1!1s0x346835ee851aeea9:0x312f63de5ea340ef",
    "rating": 8.0,
    "city": "新竹",
    "category": "正餐",
    "featured": true
  },
  {
    "id": "r022",
    "name": "梅花雞蛋糕",
    "mapUrl": "https://www.google.com/maps/place/%E6%A2%85%E8%8A%B1%E9%9B%9E%E8%9B%8B%E7%B3%95/data=!4m2!3m1!1s0x346835c2107e4bb5:0x22b440357d5327bb",
    "rating": 7.0,
    "city": "新竹",
    "category": "甜點",
    "featured": false
  },
  {
    "id": "r023",
    "name": "樂芙雞蛋糕",
    "mapUrl": "https://www.google.com/maps/place/%E6%A8%82%E8%8A%99%E9%9B%9E%E8%9B%8B%E7%B3%95/data=!4m2!3m1!1s0x3468358df0cb1fb3:0x317bafb408ed9614",
    "rating": 5.0,
    "city": "新竹",
    "category": "甜點",
    "featured": false
  },
  {
    "id": "r024",
    "name": "種甜",
    "mapUrl": "https://www.google.com/maps/place/%E7%A8%AE%E7%94%9C%EF%BC%88%E9%80%B1%E4%B8%89%E9%80%B1%E5%9B%9B%E5%85%AC%E4%BC%91%EF%BC%8C%E4%B8%8D%E5%AE%9A%E4%BC%91%E8%AB%8B%E6%9F%A5%E7%9C%8BFB%E6%88%96IG%E8%B2%BC%E6%96%87%E5%85%AC%E5%91%8A%EF%BC%89/data=!4m2!3m1!1s0x346835a1d6173add:0x8f27286c8eb63ab6",
    "rating": 9.0,
    "city": "新竹",
    "category": ["咖啡廳", "甜點"],
    "featured": false
  },
  {
    "id": "r025",
    "name": "PASTA de SHOW パスタでしょう義大利生麵廚房",
    "mapUrl": "https://www.google.com/maps/place/PASTA+de+SHOW+%E3%83%91%E3%82%B9%E3%82%BF%E3%81%A7%E3%81%97%E3%82%87%E3%81%86%E7%BE%A9%E5%A4%A7%E5%88%A9%E7%94%9F%E9%BA%B5%E5%BB%9A%E6%88%BF/data=!4m2!3m1!1s0x3468376d28260b05:0x6b3736d7cc385f1f",
    "rating": 7.5,
    "city": "新竹",
    "category": "正餐",
    "featured": false
  },
  {
    "id": "r026",
    "name": "屋馬燒肉 中港店",
    "mapUrl": "https://www.google.com/maps/place/%E5%B1%8B%E9%A6%AC%E7%87%92%E8%82%89+%E4%B8%AD%E6%B8%AF%E5%BA%97/data=!4m2!3m1!1s0x34693d95983f88e5:0xc3cf16f793df646b",
    "rating": 8.5,
    "city": "台中",
    "category": "甜點",
    "featured": false
  },
  {
    "id": "r027",
    "name": "貳參咖啡二店",
    "mapUrl": "https://www.google.com/maps/place/%E8%B2%B3%E5%8F%83%E5%92%96%E5%95%A1%E4%BA%8C%E5%BA%97/data=!4m2!3m1!1s0x3468359580b85d11:0x5f5190d6fbf646c9",
    "rating": 8.5,
    "city": "新竹",
    "category": ["咖啡廳", "甜點"],
    "featured": true
  },
  {
    "id": "r028",
    "name": "皿富器食 minfood",
    "mapUrl": "https://www.google.com/maps/place/%E7%9A%BF%E5%AF%8C%E5%99%A8%E9%A3%9F+minfood/data=!4m2!3m1!1s0x346835bd3587d5a5:0x3511f4090f4076a8",
    "rating": 7.0,
    "city": "新竹",
    "category": "正餐",
    "featured": false
  },
  {
    "id": "r029",
    "name": "Second Floor 貳樓新竹巨城店",
    "mapUrl": "https://www.google.com/maps/place/Second+Floor+%E8%B2%B3%E6%A8%93%E6%96%B0%E7%AB%B9%E5%B7%A8%E5%9F%8E%E5%BA%97/data=!4m2!3m1!1s0x3468351de764576d:0x5ee1c919f3e6c9e0",
    "rating": 7.0,
    "city": "新竹",
    "category": "正餐",
    "featured": false
  },
  {
    "id": "r030",
    "name": "JAI宅 義大利麵 新竹巨城",
    "mapUrl": "https://www.google.com/maps/place/JAI%E5%AE%85+%E7%BE%A9%E5%A4%A7%E5%88%A9%E9%BA%B5+%E6%96%B0%E7%AB%B9%E5%B7%A8%E5%9F%8E/data=!4m2!3m1!1s0x346835168ba8a1c7:0x2cd36f1167ac4c6",
    "rating": 7.5,
    "city": "新竹",
    "category": "正餐",
    "featured": false
  },
  {
    "id": "r031",
    "name": "豐華小吃",
    "mapUrl": "https://www.google.com/maps/place/%E8%B1%90%E8%8F%AF%E5%B0%8F%E5%90%83/data=!4m2!3m1!1s0x34683586370678c5:0x30d87aa50edbf300",
    "rating": 8.0,
    "city": "新竹",
    "category": "正餐",
    "featured": false
  },
  {
    "id": "r032",
    "name": "墨簡單料理",
    "mapUrl": "https://www.google.com/maps/place/%E5%A2%A8%E7%B0%A1%E5%96%AE%E6%96%99%E7%90%86/data=!4m2!3m1!1s0x346835daafa6849b:0xd77a9bca769ad76f",
    "rating": 6.0,
    "city": "新竹",
    "category": "正餐",
    "featured": false
  },
  {
    "id": "r033",
    "name": "食の天關東煮",
    "mapUrl": "https://www.google.com/maps/place/%E9%A3%9F%E3%81%AE%E5%A4%A9%E9%97%9C%E6%9D%B1%E7%85%AE/data=!4m2!3m1!1s0x34683672b781f5f9:0x128b814398fc6282",
    "rating": 6.5,
    "city": "新竹",
    "category": ["正餐", "小吃"],
    "featured": false
  },
  {
    "id": "r034",
    "name": "磨豆 magic beans",
    "mapUrl": "https://www.google.com/maps/place/%E7%A3%A8%E8%B1%86+magic+beans/data=!4m2!3m1!1s0x346837d3a9042f6b:0x14cbadab8785769b",
    "rating": 7.0,
    "city": "新竹",
    "category": "甜點",
    "featured": false
  },
  {
    "id": "r035",
    "name": "橄欖樹廚房",
    "mapUrl": "https://www.google.com/maps/place/%E6%A9%84%E6%AC%96%E6%A8%B9%E5%BB%9A%E6%88%BF/data=!4m2!3m1!1s0x34683612e3bddd0b:0xb7b39fdc6f8b7b33",
    "rating": 9.0,
    "city": "新竹",
    "category": "正餐",
    "featured": false
  },
  {
    "id": "r036",
    "name": "田野鍋物",
    "mapUrl": "https://www.google.com/maps/place/%E7%94%B0%E9%87%8E%E9%8D%8B%E7%89%A9/data=!4m2!3m1!1s0x3468370021e757bd:0xa68f5241bcc279ec",
    "rating": 7.0,
    "city": "新竹",
    "category": "正餐",
    "featured": false
  },
  {
    "id": "r037",
    "name": "日荃蒸餃",
    "mapUrl": "https://www.google.com/maps/place/%E6%97%A5%E8%8D%83%E8%92%B8%E9%A4%83/data=!4m2!3m1!1s0x34683672e43f6023:0xc99d5eddbd1b793",
    "rating": 6.5,
    "city": "新竹",
    "category": ["正餐", "小吃"],
    "featured": false
  },
  {
    "id": "r039",
    "name": "粉灶・東門米粉攤 - 新竹清大店",
    "mapUrl": "https://www.google.com/maps/place/%E7%B2%89%E7%81%B6%E3%83%BB%E6%9D%B1%E9%96%80%E7%B1%B3%E7%B2%89%E6%94%A4+-+%E6%96%B0%E7%AB%B9%E6%B8%85%E5%A4%A7%E5%BA%97/data=!4m2!3m1!1s0x3468370971fb5f8d:0xdd81c9234003b9b4",
    "rating": 6.5,
    "city": "新竹",
    "category": "正餐",
    "featured": false
  },
  {
    "id": "r040",
    "name": "來來豆漿店",
    "mapUrl": "https://www.google.com/maps/place/%E4%BE%86%E4%BE%86%E8%B1%86%E6%BC%BF%E5%BA%97/data=!4m2!3m1!1s0x34683672a7ff7999:0x34c7542d8f410bb",
    "rating": 6.5,
    "city": "新竹",
    "category": "小吃",
    "featured": false
  },
  {
    "id": "r041",
    "name": "立晉豆花",
    "mapUrl": "https://www.google.com/maps/place/%E7%AB%8B%E6%99%89%E8%B1%86%E8%8A%B1/data=!4m2!3m1!1s0x34683672afe2286b:0xd2052df7818f31d1",
    "rating": 6.0,
    "city": "新竹",
    "category": "甜點",
    "featured": false
  },
  {
    "id": "r042",
    "name": "重慶酸辣粉 新竹清大店",
    "mapUrl": "https://www.google.com/maps/place/%E9%87%8D%E6%85%B6%E9%85%B8%E8%BE%A3%E7%B2%89+%E6%96%B0%E7%AB%B9%E6%B8%85%E5%A4%A7%E5%BA%97/data=!4m2!3m1!1s0x346837b4f5123cb3:0x29ebf8a8bc501769",
    "rating": 6.5,
    "city": "新竹",
    "category": "正餐",
    "featured": false
  },
  {
    "id": "r043",
    "name": "甘泉魚麵-清大店",
    "mapUrl": "https://www.google.com/maps/place/%E7%94%98%E6%B3%89%E9%AD%9A%E9%BA%B5-%E6%B8%85%E5%A4%A7%E5%BA%97+%E4%B8%8D%E5%A6%82%E5%B9%B3%E5%B8%B8%E7%B9%81%E5%BF%99/data=!4m2!3m1!1s0x34683673279249fd:0xa81a0b865238941a",
    "rating": 5.0,
    "city": "新竹",
    "category": "正餐",
    "featured": false
  },
  {
    "id": "r044",
    "name": "創始惡魔雞排 (新竹清大店)",
    "mapUrl": "https://www.google.com/maps/place/%E5%89%B5%E5%A7%8B%E6%83%A1%E9%AD%94%E9%9B%9E%E6%8E%92+(%E6%96%B0%E7%AB%B9%E6%B8%85%E5%A4%A7%E5%BA%97)/data=!4m2!3m1!1s0x34683672b5a4fb99:0x7c64c775f681c416",
    "rating": 10.0,
    "city": "新竹",
    "category": "小吃",
    "featured": false
  },
  {
    "id": "r045",
    "name": "Oya Pizzeria Trattoria",
    "mapUrl": "https://www.google.com/maps/place/Oya+Pizzeria+Trattoria+%7C+%E5%85%A8%E6%97%A5%E7%87%9F%E6%A5%AD+%E7%84%A1%E8%A8%82%E4%BD%8D%E6%9C%8D%E5%8B%99+%7C/data=!4m2!3m1!1s0x346835c0481ced9b:0x44bf8a583c99bb8c",
    "rating": 7.5,
    "city": "新竹",
    "category": "正餐",
    "featured": false
  },
  {
    "id": "r046",
    "name": "如意麵食館 牛肉麵",
    "mapUrl": "https://www.google.com/maps/place/%E5%A6%82%E6%84%8F%E9%BA%B5%E9%A3%9F%E9%A4%A8+%E7%89%9B%E8%82%89%E9%BA%B5/data=!4m2!3m1!1s0x346835e05eb4914d:0xfd9c8ff9144e656",
    "rating": 7.0,
    "city": "新竹",
    "category": "正餐",
    "featured": false
  },
  {
    "id": "r047",
    "name": "麵屋吉光",
    "mapUrl": "https://www.google.com/maps/place/%E9%BA%B5%E5%B1%8B%E5%90%89%E5%85%89%EF%BC%88%E4%B8%8D%E5%AE%9A%E6%9C%9F%E5%85%AC%E4%BC%91%EF%BC%8C%E8%AB%8B%E8%A6%8BFB%2FIG%E7%B2%89%E7%B5%B2%E5%B0%88%E9%A0%81%EF%BC%89/data=!4m2!3m1!1s0x346837e0354949f5:0x6f86092382704541",
    "rating": 6.5,
    "city": "新竹",
    "category": "正餐",
    "featured": false
  },
  {
    "id": "r048",
    "name": "順口小吃店",
    "mapUrl": "https://www.google.com/maps/place/%E9%A0%86%E5%8F%A3%E5%B0%8F%E5%90%83%E5%BA%97/data=!4m2!3m1!1s0x34684894d803bcdb:0xcdb4b47519c8212",
    "rating": 7.0,
    "city": "新竹",
    "category": "正餐",
    "featured": false
  },
  {
    "id": "r049",
    "name": "品豐冰室港式茶餐廳",
    "mapUrl": "https://www.google.com/maps/place/%E5%93%81%E8%B1%90%E5%86%B0%E5%AE%A4%E6%B8%AF%E5%BC%8F%E8%8C%B6%E9%A4%90%E5%BB%B3/data=!4m2!3m1!1s0x346835bfd92a07a1:0x234f0c7e42e368c7",
    "rating": 8.0,
    "city": "新竹",
    "category": "正餐",
    "featured": false
  },
  {
    "id": "r050",
    "name": "若水｜ラーメン麵",
    "mapUrl": "https://www.google.com/maps/place/%E8%8B%A5%E6%B0%B4%EF%BD%9C%E3%83%A9%E3%83%BC%E3%83%A1%E3%83%B3%E9%BA%B5/data=!4m2!3m1!1s0x3468352d54feb0ab:0x64ae8cc735dc22f7",
    "rating": 7.5,
    "city": "新竹",
    "category": "正餐",
    "featured": false
  },
  {
    "id": "r051",
    "name": "L'idée Sweet 時甜（敦化店）",
    "mapUrl": "https://www.google.com/maps/place/L'id%C3%A9e+Sweet+%E6%99%82%E7%94%9C%EF%BC%88%E6%95%A6%E5%8C%96%E5%BA%97%EF%BC%89/data=!4m2!3m1!1s0x3442ab3e30796da3:0xbfbd3f3e12e4cf0",
    "rating": 7.5,
    "city": "台北",
    "category": ["咖啡廳", "甜點"],
    "featured": false
  },
  {
    "id": "r052",
    "name": "TUPA 客廳 coffee",
    "mapUrl": "https://www.google.com/maps/place/TUPA+%E5%AE%A2%E5%BB%B3+coffee/data=!4m2!3m1!1s0x346e7740664782e7:0x8776dae0f985bff5",
    "rating": 8.0,
    "city": "台南",
    "category": ["咖啡廳", "甜點"],
    "featured": false
  },
  {
    "id": "r053",
    "name": "豐收飯桌",
    "mapUrl": "https://www.google.com/maps/place/%E8%B1%90%E6%94%B6%E9%A3%AF%E6%A1%8C/data=!4m2!3m1!1s0x346e772c742fa14d:0x6065acdf63e3ed39",
    "rating": 8.5,
    "city": "台南",
    "category": "正餐",
    "featured": false
  },
  {
    "id": "r054",
    "name": "沉香鍋燒",
    "mapUrl": "https://www.google.com/maps/place/%E6%B2%89%E9%A6%99%E9%8D%8B%E7%87%92/data=!4m2!3m1!1s0x346e77001ce85785:0x797f53b0913fc595",
    "rating": 8.5,
    "city": "台南",
    "category": "正餐",
    "featured": false
  },
  {
    "id": "r055",
    "name": "鬍鬚忠牛肉湯",
    "mapUrl": "https://www.google.com/maps/place/%E9%AC%8D%E9%AC%9A%E5%BF%A0%E7%89%9B%E8%82%89%E6%B9%AF/data=!4m2!3m1!1s0x346e76668e9bffed:0x94bed6f82fb07965",
    "rating": 8.5,
    "city": "台南",
    "category": ["正餐", "小吃"],
    "featured": false
  },
  {
    "id": "r056",
    "name": "阿棠牛肉湯",
    "mapUrl": "https://www.google.com/maps/place/%E9%98%BF%E6%A3%A0%E7%89%9B%E8%82%89%E6%B9%AF/data=!4m2!3m1!1s0x346e767ac5ef0cbd:0x5590c425e1fbb6ab",
    "rating": 9.0,
    "city": "台南",
    "category": ["正餐", "小吃"],
    "featured": false
  },
  {
    "id": "r058",
    "name": "阿文米粿",
    "mapUrl": "https://www.google.com/maps/place/%E9%98%BF%E6%96%87%E7%B1%B3%E7%B2%BF/data=!4m2!3m1!1s0x346e767ae409a251:0x7e2395335721d290",
    "rating": 8.0,
    "city": "台南",
    "category": "小吃",
    "featured": false
  },
  {
    "id": "r059",
    "name": "鼎富發豬油拌飯",
    "mapUrl": "https://www.google.com/maps/place/%E9%BC%8E%E5%AF%8C%E7%99%BC%E8%B1%AC%E6%B2%B9%E6%8B%8C%E9%A3%AF/data=!4m2!3m1!1s0x346e767a5787e2eb:0xf1654c4cccd5968f",
    "rating": 8.0,
    "city": "台南",
    "category": ["正餐", "小吃"],
    "featured": false
  },
  {
    "id": "r060",
    "name": "阿財牛肉湯 西門x保安店",
    "mapUrl": "https://www.google.com/maps/place/%E9%98%BF%E8%B2%A1%E7%89%9B%E8%82%89%E6%B9%AF+%E8%A5%BF%E9%96%80x%E4%BF%9D%E5%AE%89%E5%BA%97/data=!4m2!3m1!1s0x346e7735dade610d:0xda55f05607c53fbd",
    "rating": 8.0,
    "city": "台南",
    "category": ["正餐", "小吃"],
    "featured": false
  },
  {
    "id": "r062",
    "name": "here Kyoto 台南丨開山・清水",
    "mapUrl": "https://www.google.com/maps/place/here+Kyoto+%E5%8F%B0%E5%8D%97%E4%B8%A8%E9%96%8B%E5%B1%B1%E3%83%BB%E6%B8%85%E6%B0%B4/data=!4m2!3m1!1s0x346e77001b33867f:0xea4ac5d720e74138",
    "rating": 8.0,
    "city": "台南",
    "category": "咖啡廳",
    "featured": false
  },
  {
    "id": "r063",
    "name": "祿記（包仔祿）",
    "mapUrl": "https://www.google.com/maps/place/%E7%A5%BF%E8%A8%98%EF%BC%88%E5%8C%85%E4%BB%94%E7%A5%BF%EF%BC%89/data=!4m2!3m1!1s0x346e768838141663:0xd1be06f5c48ff332",
    "rating": 7.5,
    "city": "台南",
    "category": "小吃",
    "featured": false
  },
  {
    "id": "r064",
    "name": "熊記",
    "mapUrl": "https://www.google.com/maps/place/%E7%86%8A%E8%A8%98/data=!4m2!3m1!1s0x346e77c959d57cb5:0xf72b095fc6949daa",
    "rating": 9.5,
    "city": "台南",
    "category": "早午餐",
    "featured": false
  },
  {
    "id": "r065",
    "name": "衛屋茶事",
    "mapUrl": "https://www.google.com/maps/place/%E8%A1%9B%E5%B1%8B%E8%8C%B6%E4%BA%8B/data=!4m2!3m1!1s0x346e768cb3af41a5:0xf2a7bf494c2e0e0c",
    "rating": 6.5,
    "city": "台南",
    "category": ["咖啡廳", "甜點"],
    "featured": false
  },
  {
    "id": "r066",
    "name": "丸南生魚片(河南店)零售部",
    "mapUrl": "https://www.google.com/maps/place/%E4%B8%B8%E5%8D%97%E7%94%9F%E9%AD%9A%E7%89%87(%E6%B2%B3%E5%8D%97%E5%BA%97)%E9%9B%B6%E5%94%AE%E9%83%A8/data=!4m2!3m1!1s0x34693d65f7e12007:0xb78f2690da8ed105",
    "rating": 7.5,
    "city": "台中",
    "category": "其他",
    "featured": false
  },
  {
    "id": "r067",
    "name": "夕 日 裡 的 花 心 鬼",
    "mapUrl": "https://www.google.com/maps/place/%E5%A4%95+%E6%97%A5+%E8%A3%A1+%E7%9A%84+%E8%8A%B1+%E5%BF%83+%E9%AC%BC%EF%BC%88%E7%84%A1%E5%8C%96%E5%A6%9D%E5%AE%A4+%E9%80%B1%E4%B8%80%E5%85%AC%E4%BC%91+%E5%85%B6%E9%A4%98%E4%BC%91%E6%81%AF%E6%97%A5%E8%AB%8B%E5%88%B0IG%E7%A2%BA%E8%AA%8D)/data=!4m2!3m1!1s0x34693db05167b849:0x42b05e15f51b1c7d",
    "rating": 10.0,
    "city": "台中",
    "category": "甜點",
    "featured": false
  },
  {
    "id": "r068",
    "name": "田樂公正小巷店",
    "mapUrl": "https://www.google.com/maps/place/%E7%94%B0%E6%A8%82%E5%85%AC%E6%AD%A3%E5%B0%8F%E5%B7%B7%E5%BA%97/data=!4m2!3m1!1s0x34693d9ee429feab:0x4b86fa0031d9e84e",
    "rating": 8.0,
    "city": "台中",
    "category": ["正餐", "早午餐"],
    "featured": false
  },
  {
    "id": "r069",
    "name": "飽貝 貝果專賣店",
    "mapUrl": "https://www.google.com/maps/place/%E9%A3%BD%E8%B2%9D+%E8%B2%9D%E6%9E%9C%E5%B0%88%E8%B3%A3%E5%BA%97/data=!4m2!3m1!1s0x3442abd65691eebf:0x59368c5ef4e178a5",
    "rating": 6.0,
    "city": "台北",
    "category": "早午餐",
    "featured": false
  },
  {
    "id": "r070",
    "name": "Poke+ 波奇家夏威夷海鮮丼飯 市府大巨蛋店",
    "mapUrl": "https://www.google.com/maps/place/Poke%2B+%E6%B3%A2%E5%A5%87%E5%AE%B6%E5%A4%8F%E5%A8%81%E5%A4%B7%E6%B5%B7%E9%AE%AE%E4%B8%BC%E9%A3%AF+%E5%B8%82%E5%BA%9C%E5%A4%A7%E5%B7%A8%E8%9B%8B%E5%BA%97/data=!4m2!3m1!1s0x3442abcbcbad6c2b:0xb2b1dd5340cb2680",
    "rating": 6.5,
    "city": "台北",
    "category": "正餐",
    "featured": false
  },
  {
    "id": "r071",
    "name": "吐司股長 松菸文創店",
    "mapUrl": "https://www.google.com/maps/place/%E5%90%90%E5%8F%B8%E8%82%A1%E9%95%B7+%E6%9D%BE%E8%8F%B8%E6%96%87%E5%89%B5%E5%BA%97/data=!4m2!3m1!1s0x3442abb92e8289e7:0x866b26c0d45d6dc3",
    "rating": 5.0,
    "city": "台北",
    "category": "早午餐",
    "featured": false
  },
  {
    "id": "r072",
    "name": "楊國福麻辣燙 市府巨蛋店",
    "mapUrl": "https://www.google.com/maps/place/%E6%A5%8A%E5%9C%8B%E7%A6%8F%E9%BA%BB%E8%BE%A3%E7%87%99+%E5%B8%82%E5%BA%9C%E5%B7%A8%E8%9B%8B%E5%BA%97/data=!4m2!3m1!1s0x3442ab022a01805f:0xb149e8a064aa31c6",
    "rating": 6.5,
    "city": "台北",
    "category": ["正餐", "小吃"],
    "featured": false
  },
  {
    "id": "r073",
    "name": "沖繩飯糰",
    "mapUrl": "https://www.google.com/maps/place/%E6%B2%96%E7%B9%A9%E9%A3%AF%E7%B3%B0/data=!4m2!3m1!1s0x3442ab8b37a9b60b:0x46239a3e5d1191db",
    "rating": 5.0,
    "city": "台北",
    "category": ["正餐", "小吃"],
    "featured": false
  },
  {
    "id": "r074",
    "name": "真芳碳烤吐司-信義創始店",
    "mapUrl": "https://www.google.com/maps/place/%E7%9C%9F%E8%8A%B3%E7%A2%B3%E7%83%A4%E5%90%90%E5%8F%B8-%E4%BF%A1%E7%BE%A9%E5%89%B5%E5%A7%8B%E5%BA%97+%E5%8F%B0%E5%8C%97%E6%97%A9%E9%A4%90%E4%B8%89%E6%98%8E%E6%B2%BB/data=!4m2!3m1!1s0x3442abbeb57abfdb:0x60473c1d7ba28966",
    "rating": 5.0,
    "city": "台北",
    "category": "早午餐",
    "featured": false
  },
  {
    "id": "r075",
    "name": "我的小館",
    "mapUrl": "https://www.google.com/maps/place/%E6%88%91%E7%9A%84%E5%B0%8F%E9%A4%A8/data=!4m2!3m1!1s0x3468366d53ceda37:0x879e4020b45a4bcd",
    "rating": 7.0,
    "city": "新竹",
    "category": "正餐",
    "featured": false
  },
  {
    "id": "r076",
    "name": "小小麥新竹關新店",
    "mapUrl": "https://www.google.com/maps/place/%E5%B0%8F%E5%B0%8F%E9%BA%A5%E6%96%B0%E7%AB%B9%E9%97%9C%E6%96%B0%E5%BA%97/data=!4m2!3m1!1s0x3468376c0fc7398d:0x8faa8e9ac39ce984",
    "rating": 7.0,
    "city": "新竹",
    "category": ["正餐", "餐酒館"],
    "featured": false
  },
  {
    "id": "r077",
    "name": "步藏私",
    "mapUrl": "https://www.google.com/maps/place/%E6%AD%A5%E8%97%8F%E7%A7%81/data=!4m2!3m1!1s0x346836396524c197:0x7b30a4e1521d8b5d",
    "rating": 7.5,
    "city": "新竹",
    "category": "正餐",
    "featured": false
  },
  {
    "id": "r078",
    "name": "木木•卷卷甜點mumu pastry｜關新門市",
    "mapUrl": "https://www.google.com/maps/place/%E6%9C%A8%E6%9C%A8%E2%80%A2%E5%8D%B7%E5%8D%B7%E7%94%9C%E9%BB%9Emumu+pastry%EF%BD%9C%E9%97%9C%E6%96%B0%E9%96%80%E5%B8%82/data=!4m2!3m1!1s0x346837004b4ed4b7:0xa77ff6d8afe9ef25",
    "rating": 6.0,
    "city": "新竹",
    "category": "甜點",
    "featured": false
  },
  {
    "id": "r079",
    "name": "光川製麵 - 關新店",
    "mapUrl": "https://www.google.com/maps/place/%E5%85%89%E5%B7%9D%E8%A3%BD%E9%BA%B5+-+%E9%97%9C%E6%96%B0%E5%BA%97/data=!4m2!3m1!1s0x346837003c4708ad:0xd5fa000ca20da733",
    "rating": 7.0,
    "city": "新竹",
    "category": "正餐",
    "featured": false
  },
  {
    "id": "r080",
    "name": "安好食 寶山店",
    "mapUrl": "https://www.google.com/maps/place/%E5%AE%89%E5%A5%BD%E9%A3%9F+%E5%AF%B6%E5%B1%B1%E5%BA%97/data=!4m2!3m1!1s0x346837ab95b30e87:0x4aad83c1a7fb8ccd",
    "rating": 8.5,
    "city": "新竹",
    "category": "早午餐",
    "featured": false
  },
  {
    "id": "r081",
    "name": "硫磺 Sulfur",
    "mapUrl": "https://www.google.com/maps/place/%E7%A1%AB%E7%A3%BA+Sulfur%EF%BD%9C%E5%92%96%E5%95%A1%EF%BD%9C%E5%A5%B6%E6%98%94%EF%BD%9C%E7%BE%8E%E5%BC%8F%E7%99%82%E7%99%92%E9%A3%9F%E7%89%A9%EF%BD%9C%E6%97%A9%E5%8D%88%E9%A4%90%EF%BD%9C%E6%B3%95%E5%9C%8B%E5%90%90%E5%8F%B8%EF%BD%9C%E5%AF%B5%E7%89%A9%E5%8F%8B%E5%96%84/data=!4m2!3m1!1s0x3442abb684db33fb:0x37249fd368f84ac3",
    "rating": 6.5,
    "city": "台北",
    "category": ["咖啡廳", "甜點"],
    "featured": false
  },
  {
    "id": "r082",
    "name": "一番地壽喜燒 開封店",
    "mapUrl": "https://www.google.com/maps/place/%E4%B8%80%E7%95%AA%E5%9C%B0%E5%A3%BD%E5%96%9C%E7%87%92+%E9%96%8B%E5%B0%81%E5%BA%97/data=!4m2!3m1!1s0x3442a90ce55e2e73:0x9bbf8fbad7892791",
    "rating": 6.0,
    "city": "台北",
    "category": "正餐",
    "featured": false
  },
  {
    "id": "r083",
    "name": "MO-MO-PARADISE 台北中山牧場",
    "mapUrl": "https://www.google.com/maps/place/MO-MO-PARADISE+%E5%8F%B0%E5%8C%97%E4%B8%AD%E5%B1%B1%E7%89%A7%E5%A0%B4/data=!4m2!3m1!1s0x3442a96ecc4ae8db:0x90e5e3ae19eb8e64",
    "rating": 6.5,
    "city": "台北",
    "category": "正餐",
    "featured": false
  },
  {
    "id": "r084",
    "name": "世界的山將南京店",
    "mapUrl": "https://www.google.com/maps/place/%E4%B8%96%E7%95%8C%E7%9A%84%E5%B1%B1%E5%B0%87%E5%8D%97%E4%BA%AC%E5%BA%97/data=!4m2!3m1!1s0x3442a916f8c2ca2f:0xdb682260044f7a6a",
    "rating": 8.0,
    "city": "台北",
    "category": "正餐",
    "featured": false
  },
  {
    "id": "r085",
    "name": "聚日式鍋物 台北南京東店",
    "mapUrl": "https://www.google.com/maps/place/%E8%81%9A%E6%97%A5%E5%BC%8F%E9%8D%8B%E7%89%A9+%E5%8F%B0%E5%8C%97%E5%8D%97%E4%BA%AC%E6%9D%B1%E5%BA%97/data=!4m2!3m1!1s0x3442a966c94a6c8f:0x20bb3e3d1c67dbfb",
    "rating": 5.0,
    "city": "台北",
    "category": "正餐",
    "featured": false
  },
  {
    "id": "r086",
    "name": "有有1969",
    "mapUrl": "https://www.google.com/maps/place/%E6%9C%89%E6%9C%891969/data=!4m2!3m1!1s0x3442ab8e93d25751:0xc45b8a397504268d",
    "rating": 9.5,
    "city": "台北",
    "category": "正餐",
    "featured": true
  },
  {
    "id": "r087",
    "name": "Greenriver Roastery．Archive",
    "mapUrl": "https://www.google.com/maps/place/Greenriver+Roastery%EF%BC%8EArchive/data=!4m2!3m1!1s0x3442abbb77331977:0xcbac23176bcaa48",
    "rating": 8.5,
    "city": "台北",
    "category": ["咖啡廳", "甜點"],
    "featured": false
  },
  {
    "id": "r089",
    "name": "Creative Pasta 創義麵 東湖店",
    "mapUrl": "https://www.google.com/maps/place/Creative+Pasta+%E5%89%B5%E7%BE%A9%E9%BA%B5+%E6%9D%B1%E6%B9%96%E5%BA%97/data=!4m2!3m1!1s0x3442adb7fd0a2191:0x1de0156a8855531",
    "rating": 5.5,
    "city": "台北",
    "category": "正餐",
    "featured": false
  },
  {
    "id": "r090",
    "name": "赤丸",
    "mapUrl": "https://www.google.com/maps/place/%E8%B5%A4%E4%B8%B8/data=!4m2!3m1!1s0x3442a965236be8ab:0x3fdd9c683bce6fe7",
    "rating": 8.0,
    "city": "台北",
    "category": ["小吃", "其他"],
    "featured": false
  },
  {
    "id": "r092",
    "name": "甜酸一號店 - Sweet & Sour Life 中山門市",
    "mapUrl": "https://www.google.com/maps/place/%E7%94%9C%E9%85%B8%E4%B8%80%E8%99%9F%E5%BA%97+-+Sweet+%26+Sour+Life+%E4%B8%AD%E5%B1%B1%E9%96%80%E5%B8%82/data=!4m2!3m1!1s0x3442a90aff5480f5:0x3a854ef7be7167da",
    "rating": 8.0,
    "city": "台北",
    "category": ["正餐", "咖啡廳", "甜點"],
    "featured": false
  },
  {
    "id": "r093",
    "name": "PAI PAI CANNOLI",
    "mapUrl": "https://www.google.com/maps/place/PAI+PAI+CANNOLI%EF%BD%9C%E7%BE%A9%E5%A4%A7%E5%88%A9%E5%8D%A1%E8%AB%BE%E9%87%8C%EF%BD%9C%E7%BE%A9%E5%BC%8F%E5%86%B0%E6%B7%87%E6%B7%8B%EF%BD%9C%E7%94%9C%E9%BB%9E%EF%BD%9C%E5%92%96%E5%95%A1%EF%BD%9C%E4%B8%AD%E5%B1%B1%E7%AB%99%E7%BE%8E%E9%A3%9F/data=!4m2!3m1!1s0x3442a941c03f688b:0x59ca33d26d26cd7",
    "rating": 5.5,
    "city": "台北",
    "category": "甜點",
    "featured": false
  },
  {
    "id": "r094",
    "name": "池音 雞白湯ラーメン",
    "mapUrl": "https://www.google.com/maps/place/%E6%B1%A0%E9%9F%B3+%E9%9B%9E%E7%99%BD%E6%B9%AF%E3%83%A9%E3%83%BC%E3%83%A1%E3%83%B3/data=!4m2!3m1!1s0x3442a95e355d7fa7:0x7426381a1b95b9ab",
    "rating": 7.5,
    "city": "台北",
    "category": "正餐",
    "featured": false
  },
  {
    "id": "r095",
    "name": "大師兄銷魂麵舖-中山店",
    "mapUrl": "https://www.google.com/maps/place/%E5%A4%A7%E5%B8%AB%E5%85%84%E9%8A%B7%E9%AD%82%E9%BA%B5%E8%88%96-%E4%B8%AD%E5%B1%B1%E5%BA%97/data=!4m2!3m1!1s0x3442a96971914e63:0x1e35fa60164691fa",
    "rating": 8.0,
    "city": "台北",
    "category": "正餐",
    "featured": false
  },
  {
    "id": "r096",
    "name": "羊毛與花 ‧ 光點 youmoutoohana Coffee",
    "mapUrl": "https://www.google.com/maps/place/%E7%BE%8A%E6%AF%9B%E8%88%87%E8%8A%B1+%E2%80%A7+%E5%85%89%E9%BB%9E+youmoutoohana+Coffee/data=!4m2!3m1!1s0x3442a9999ece268f:0xea9da607d1c6521d",
    "rating": 8.0,
    "city": "台北",
    "category": ["正餐", "咖啡廳", "甜點"],
    "featured": false
  },
  {
    "id": "r097",
    "name": "六松今苑SUKI 誠品南西店",
    "mapUrl": "https://www.google.com/maps/place/%E5%85%AD%E6%9D%BE%E4%BB%8A%E8%8B%91SUKI+%E8%AA%A0%E5%93%81%E5%8D%97%E8%A5%BF%E5%BA%97/data=!4m2!3m1!1s0x3442a90004451bdb:0x18c36a202cadd31d",
    "rating": 6.0,
    "city": "台北",
    "category": "正餐",
    "featured": false
  },
  {
    "id": "r098",
    "name": "食悅 うどん天ぷら",
    "mapUrl": "https://www.google.com/maps/place/%E9%A3%9F%E6%82%85+%E3%81%86%E3%81%A9%E3%82%93%E5%A4%A9%E3%81%B7%E3%82%89/data=!4m2!3m1!1s0x3442a93a31c47f0f:0x93074a2d547fa07d",
    "rating": 6.5,
    "city": "台北",
    "category": "正餐",
    "featured": false
  },
  {
    "id": "r099",
    "name": "Popeyes Chicken 台北101店",
    "mapUrl": "https://www.google.com/maps/place/Popeyes+Chicken+%E5%8F%B0%E5%8C%97101%E5%BA%97/data=!4m2!3m1!1s0x3442ab8681640ac1:0x37f61d6f7984d079",
    "rating": 7.0,
    "city": "台北",
    "category": "小吃",
    "featured": false
  },
  {
    "id": "r100",
    "name": "小器食堂 微風南山店",
    "mapUrl": "https://www.google.com/maps/place/%E5%B0%8F%E5%99%A8%E9%A3%9F%E5%A0%82+%E5%BE%AE%E9%A2%A8%E5%8D%97%E5%B1%B1%E5%BA%97/data=!4m2!3m1!1s0x3442abd37403b3a3:0x8cc5c992b2993f1e",
    "rating": 7.0,
    "city": "台北",
    "category": "正餐",
    "featured": false
  },
  {
    "id": "r101",
    "name": "Standard Bread A11 門市",
    "mapUrl": "https://www.google.com/maps/place/Standard+Bread+A11+%E9%96%80%E5%B8%82/data=!4m2!3m1!1s0x3442ab0002b160af:0xa51eda7b3144280d",
    "rating": 8.0,
    "city": "台北",
    "category": ["正餐", "咖啡廳", "甜點"],
    "featured": false
  },
  {
    "id": "r102",
    "name": "M One Cafe A11",
    "mapUrl": "https://www.google.com/maps/place/M+One+Cafe+A11/data=!4m2!3m1!1s0x3442aba410f40779:0xbeafe8f4c62285ef",
    "rating": 8.0,
    "city": "台北",
    "category": ["正餐", "早午餐", "咖啡廳", "甜點"],
    "featured": false
  },
  {
    "id": "r103",
    "name": "樂野食",
    "mapUrl": "https://www.google.com/maps/place/%E6%A8%82%E9%87%8E%E9%A3%9F/data=!4m2!3m1!1s0x3442abd763564773:0x919ebbd4097513f1",
    "rating": 8.5,
    "city": "台北",
    "category": ["正餐", "早午餐", "咖啡廳", "甜點"],
    "featured": false
  },
  {
    "id": "r104",
    "name": "正豪季水餃專賣店（忠孝西路店)",
    "mapUrl": "https://www.google.com/maps/place/%E6%AD%A3%E8%B1%AA%E5%AD%A3%E6%B0%B4%E9%A4%83%E5%B0%88%E8%B3%A3%E5%BA%97%EF%BC%88%E5%BF%A0%E5%AD%9D%E8%A5%BF%E8%B7%AF%E5%BA%97)/data=!4m2!3m1!1s0x3442a93faaaaaaab:0x78c7498522fb6e21",
    "rating": 8.0,
    "city": "台北",
    "category": ["正餐", "小吃"],
    "featured": false
  },
  {
    "id": "r106",
    "name": "松松咖啡",
    "mapUrl": "https://www.google.com/maps/place/%E6%9D%BE%E6%9D%BE%E5%92%96%E5%95%A1/data=!4m2!3m1!1s0x3442ab2f28945011:0x89bfdc7ecb881455",
    "rating": 9.5,
    "city": "台北",
    "category": ["咖啡廳", "甜點"],
    "featured": false
  },
  {
    "id": "r107",
    "name": "六丁目",
    "mapUrl": "https://www.google.com/maps/place/%E5%85%AD%E4%B8%81%E7%9B%AE/data=!4m2!3m1!1s0x3442ab92bcaea22b:0x4284b6874b7a4cbb",
    "rating": 10.0,
    "city": "台北",
    "category": ["咖啡廳", "甜點"],
    "featured": false
  },
  {
    "id": "r108",
    "name": "八二親食 將軍村",
    "mapUrl": "https://www.google.com/maps/place/%E5%85%AB%E4%BA%8C%E8%A6%AA%E9%A3%9F+%E5%B0%87%E8%BB%8D%E6%9D%91/data=!4m2!3m1!1s0x346837a7f422d2fb:0x1fc0e61208c7c432",
    "rating": 7.0,
    "city": "新竹",
    "category": "正餐",
    "featured": false
  },
  {
    "id": "r109",
    "name": "東京。烟火気（昭和 酒食）",
    "mapUrl": "https://www.google.com/maps/place/%E6%9D%B1%E4%BA%AC%E3%80%82%E7%83%9F%E7%81%AB%E6%B0%97%EF%BC%88%E6%98%AD%E5%92%8C+%E9%85%92%E9%A3%9F%EF%BC%89/data=!4m2!3m1!1s0x3442abbbe4977faf:0x7002cde1826c3baa",
    "rating": 10.0,
    "city": "台北",
    "category": "餐酒館",
    "featured": true
  },
  {
    "id": "r110",
    "name": "東京。酒食製作所",
    "mapUrl": "https://www.google.com/maps/place/%E6%9D%B1%E4%BA%AC%E3%80%82%E9%85%92%E9%A3%9F%E8%A3%BD%E4%BD%9C%E6%89%80/data=!4m2!3m1!1s0x3442abdb083ad261:0xaed39ce27d8f9b6f",
    "rating": 9.5,
    "city": "台北",
    "category": "餐酒館",
    "featured": false
  },
  {
    "id": "r111",
    "name": "Bow Bow Canelé & Scone忠孝敦化店",
    "mapUrl": "https://www.google.com/maps/place/Bow+Bow+Canel%C3%A9+%26+Scone%E5%BF%A0%E5%AD%9D%E6%95%A6%E5%8C%96%E5%BA%97/data=!4m2!3m1!1s0x3442ab209627fb05:0x2ac09d3585e53b4c",
    "rating": 10.0,
    "city": "台北",
    "category": "甜點",
    "featured": false
  },
  {
    "id": "r112",
    "name": "Ariel lee 李氏• Cafe",
    "mapUrl": "https://www.google.com/maps/place/Ariel+lee+%E6%9D%8E%E6%B0%8F%E2%80%A2+Cafe/data=!4m2!3m1!1s0x3442abc445f22f5d:0x791e7f123d0a63fc",
    "rating": 6.5,
    "city": "台北",
    "category": "正餐",
    "featured": false
  },
  {
    "id": "r113",
    "name": "Ariel lee 章邖．Cafe",
    "mapUrl": "https://www.google.com/maps/place/Ariel+lee+%E7%AB%A0%E9%82%96%EF%BC%8ECafe%EF%BC%88%E4%B8%8D%E5%AE%9A%E6%9C%9F%E5%85%AC%E4%BC%91%E8%AB%8B%E5%8F%83%E9%96%B1%E5%AE%98%E6%96%B9IG%EF%BC%89/data=!4m2!3m1!1s0x3442abbe3194a909:0x1ab05f904e4c4c6c",
    "rating": 7.0,
    "city": "台北",
    "category": "正餐",
    "featured": false
  },
  {
    "id": "r114",
    "name": "CRO#FEE 咖啡井 - 敦南店",
    "mapUrl": "https://www.google.com/maps/place/CRO%23FEE+%E5%92%96%E5%95%A1%E4%BA%95+-+%E6%95%A6%E5%8D%97%E5%BA%97/data=!4m2!3m1!1s0x3442ab927f930649:0xd46654dc942b9d51",
    "rating": 6.0,
    "city": "台北",
    "category": ["咖啡廳", "甜點"],
    "featured": false
  },
  {
    "id": "r115",
    "name": "佬法室早午餐Old Brunch 竹北店",
    "mapUrl": "https://www.google.com/maps/place/%E4%BD%AC%E6%B3%95%E5%AE%A4%E6%97%A9%E5%8D%88%E9%A4%90Old+Brunch+%E7%AB%B9%E5%8C%97%E5%BA%97/data=!4m2!3m1!1s0x34683799d914dd9d:0xdffa7fde6d60eb83",
    "rating": null,
    "city": "新竹",
    "category": "早午餐",
    "featured": false
  },
  {
    "id": "r116",
    "name": "屋外關東煮",
    "mapUrl": "https://www.google.com/maps/place/%E5%B1%8B%E5%A4%96%E9%97%9C%E6%9D%B1%E7%85%AE/data=!4m2!3m1!1s0x3468355839b0c135:0xa165ad6d39a5674b",
    "rating": null,
    "city": "新竹",
    "category": "小吃",
    "featured": false
  },
  {
    "id": "r117",
    "name": "刀削麵",
    "mapUrl": "https://www.google.com/maps/place/%E5%88%80%E5%89%8A%E9%BA%B5/data=!4m2!3m1!1s0x346835ebb04bb871:0x1a4b91fdc09ae708",
    "rating": null,
    "city": "新竹",
    "category": ["正餐", "小吃"],
    "featured": false
  },
  {
    "id": "r118",
    "name": "毛一本",
    "mapUrl": "https://www.google.com/maps/place/%E6%AF%9B%E4%B8%80%E6%9C%AC/data=!4m2!3m1!1s0x34683500612ee5c7:0x60dcd4f09629118e",
    "rating": null,
    "city": "新竹",
    "category": "正餐",
    "featured": false
  },
  {
    "id": "r119",
    "name": "貳參咖啡-西門店",
    "mapUrl": "https://www.google.com/maps/place/%E8%B2%B3%E5%8F%83%E5%92%96%E5%95%A1-%E8%A5%BF%E9%96%80%E5%BA%97%E3%80%8C%E7%84%A1%E8%A8%82%E4%BD%8D%E6%9C%8D%E5%8B%99%E3%80%8D/data=!4m2!3m1!1s0x34683594e5995683:0xbfa69249c8f926c6",
    "rating": null,
    "city": "新竹",
    "category": ["咖啡廳", "甜點"],
    "featured": false
  },
  {
    "id": "r120",
    "name": "日和菓室外帶專門店",
    "mapUrl": "https://www.google.com/maps/place/%E6%97%A5%E5%92%8C%E8%8F%93%E5%AE%A4%E5%A4%96%E5%B8%B6%E5%B0%88%E9%96%80%E5%BA%97/data=!4m2!3m1!1s0x3468370fc4409adf:0x54b268840b759319",
    "rating": null,
    "city": "新竹",
    "category": "甜點",
    "featured": false
  },
  {
    "id": "r121",
    "name": "艾比兒甜點-東門三樓",
    "mapUrl": "https://www.google.com/maps/place/%E8%89%BE%E6%AF%94%E5%85%92%E7%94%9C%E9%BB%9E-%E6%9D%B1%E9%96%80%E4%B8%89%E6%A8%93/data=!4m2!3m1!1s0x3468355168b47127:0xb6b835923c15a1f9",
    "rating": 6.5,
    "city": "新竹",
    "category": "甜點",
    "featured": false
  },
  {
    "id": "r122",
    "name": "大角拉麵 (新竹店) ダージャオラーメン",
    "mapUrl": "https://www.google.com/maps/place/%E5%A4%A7%E8%A7%92%E6%8B%89%E9%BA%B5+(%E6%96%B0%E7%AB%B9%E5%BA%97)+%E3%83%80%E3%83%BC%E3%82%B8%E3%83%A3%E3%82%AA%E3%83%A9%E3%83%BC%E3%83%A1%E3%83%B3/data=!4m2!3m1!1s0x34683556156fa04f:0x38f635f3e0f450b7",
    "rating": 7.0,
    "city": "新竹",
    "category": "正餐",
    "featured": false
  },
  {
    "id": "r123",
    "name": "Hidden off",
    "mapUrl": "https://www.google.com/maps/place/Hidden+off/data=!4m2!3m1!1s0x346835b18c4a84ef:0x169d90e5e1609a9a",
    "rating": 7.5,
    "city": "新竹",
    "category": ["正餐", "早午餐", "咖啡廳", "甜點"],
    "featured": false
  },
  {
    "id": "r124",
    "name": "老瀋陽酸菜白肉鍋-竹北店",
    "mapUrl": "https://www.google.com/maps/place/%E8%80%81%E7%80%8B%E9%99%BD%E9%85%B8%E8%8F%9C%E7%99%BD%E8%82%89%E9%8D%8B-%E7%AB%B9%E5%8C%97%E5%BA%97/data=!4m2!3m1!1s0x3468376f47ac48cb:0x12862c6312afd8d8",
    "rating": 8.0,
    "city": "新竹",
    "category": "正餐",
    "featured": false
  },
  {
    "id": "r125",
    "name": "TGI FRIDAYS 星期五美式餐廳 竹北餐廳",
    "mapUrl": "https://www.google.com/maps/place/TGI+FRIDAYS+%E6%98%9F%E6%9C%9F%E4%BA%94%E7%BE%8E%E5%BC%8F%E9%A4%90%E5%BB%B3+%E7%AB%B9%E5%8C%97%E9%A4%90%E5%BB%B3/data=!4m2!3m1!1s0x34683723489fd52f:0x6a7352927f857d65",
    "rating": 7.0,
    "city": "新竹",
    "category": "正餐",
    "featured": false
  },
  {
    "id": "r126",
    "name": "路菓·if",
    "mapUrl": "https://www.google.com/maps/place/%E8%B7%AF%E8%8F%93%C2%B7if/data=!4m2!3m1!1s0x3468311bb8625177:0xde1c2a4e2cc8571f",
    "rating": 5.5,
    "city": "新竹",
    "category": ["咖啡廳", "甜點"],
    "featured": false
  },
  {
    "id": "r127",
    "name": "正兄弟當歸鴨（大甲總店）",
    "mapUrl": "https://www.google.com/maps/place/%E6%AD%A3%E5%85%84%E5%BC%9F%E7%95%B6%E6%AD%B8%E9%B4%A8%EF%BC%88%E5%A4%A7%E7%94%B2%E7%B8%BD%E5%BA%97%EF%BC%89/data=!4m2!3m1!1s0x346911ffc6cbc353:0x23b12266fc0018dd",
    "rating": 7.5,
    "city": "台中",
    "category": ["正餐", "小吃"],
    "featured": false
  },
  {
    "id": "r128",
    "name": "純粹綿綿冰",
    "mapUrl": "https://www.google.com/maps/place/%E7%B4%94%E7%B2%B9%E7%B6%BF%E7%B6%BF%E5%86%B0/data=!4m2!3m1!1s0x346911801193753b:0xfd193c4fef4110af",
    "rating": 6.0,
    "city": "台中",
    "category": "甜點",
    "featured": false
  },
  {
    "id": "r129",
    "name": "丹丹漢堡 成功店",
    "mapUrl": "https://www.google.com/maps/place/%E4%B8%B9%E4%B8%B9%E6%BC%A2%E5%A0%A1+%E6%88%90%E5%8A%9F%E5%BA%97/data=!4m2!3m1!1s0x346e7660c516affb:0xf8e499ee591033fa",
    "rating": 7.5,
    "city": "台南",
    "category": ["正餐", "早午餐", "小吃"],
    "featured": false
  },
  {
    "id": "r130",
    "name": "豪牛牛肉湯",
    "mapUrl": "https://www.google.com/maps/place/%E8%B1%AA%E7%89%9B%E7%89%9B%E8%82%89%E6%B9%AF/data=!4m2!3m1!1s0x346e7791b6427fcb:0x969fbfb56763cb73",
    "rating": 7.0,
    "city": "台南",
    "category": ["正餐", "小吃"],
    "featured": false
  },
  {
    "id": "r131",
    "name": "千森製菓",
    "mapUrl": "https://www.google.com/maps/place/%E5%8D%83%E6%A3%AE%E8%A3%BD%E8%8F%93/data=!4m2!3m1!1s0x346e7733063936ef:0x57c02800bb366cf4",
    "rating": 8.5,
    "city": "台南",
    "category": ["咖啡廳", "甜點"],
    "featured": false
  },
  {
    "id": "r132",
    "name": "814冰棒大同冰店",
    "mapUrl": "https://www.google.com/maps/place/814%E5%86%B0%E6%A3%92%E5%A4%A7%E5%90%8C%E5%86%B0%E5%BA%97/data=!4m2!3m1!1s0x346835c1a62aab55:0x41d8b4faf2fd00bf",
    "rating": 6.0,
    "city": "新竹",
    "category": "甜點",
    "featured": false
  },
  {
    "id": "r133",
    "name": "玩點名",
    "mapUrl": "https://www.google.com/maps/place/%E7%8E%A9%E9%BB%9E%E5%90%8D%EF%BC%88%E9%A3%9F%E6%9D%90%E5%94%AE%E5%AE%8C%E6%9C%83%E6%8F%90%E6%97%A9%E6%89%93%E7%83%8A%EF%BC%89/data=!4m2!3m1!1s0x346835059406cd9f:0xbe6cc81fa9d7c2ed",
    "rating": 6.5,
    "city": "新竹",
    "category": ["正餐", "小吃"],
    "featured": false
  },
  {
    "id": "r135",
    "name": "沐嵐 · Moonlight",
    "mapUrl": "https://www.google.com/maps/place/%E6%B2%90%E5%B5%90+%C2%B7+Moonlight/data=!4m2!3m1!1s0x346835e096495ca1:0xcfd3c6c7ab78e1d",
    "rating": 6.0,
    "city": "新竹",
    "category": "正餐",
    "featured": false
  },
  {
    "id": "r136",
    "name": "Bebu春嬌粄條",
    "mapUrl": "https://www.google.com/maps/place/Bebu%E6%98%A5%E5%AC%8C%E7%B2%84%E6%A2%9D/data=!4m2!3m1!1s0x34684933c1376f6d:0xbdaad717756a3e84",
    "rating": 5.5,
    "city": "新竹",
    "category": "正餐",
    "featured": false
  },
  {
    "id": "r138",
    "name": "老港陳",
    "mapUrl": "https://www.google.com/maps/place/%E8%80%81%E6%B8%AF%E9%99%B3/data=!4m2!3m1!1s0x346835eaf1c670e1:0xb9c32be2fbcbe0df",
    "rating": 7.0,
    "city": "新竹",
    "category": ["正餐", "小吃"],
    "featured": false
  },
  {
    "id": "r139",
    "name": "宅米 丼飯·咖哩·定食-竹北店",
    "mapUrl": "https://www.google.com/maps/place/%E5%AE%85%E7%B1%B3+%E4%B8%BC%E9%A3%AF%C2%B7%E5%92%96%E5%93%A9%C2%B7%E5%AE%9A%E9%A3%9F-%E7%AB%B9%E5%8C%97%E5%BA%97/data=!4m2!3m1!1s0x34683760eaf35345:0x523318bf44a4dc0c",
    "rating": 7.0,
    "city": "新竹",
    "category": "正餐",
    "featured": false
  },
  {
    "id": "r140",
    "name": "十一街",
    "mapUrl": "https://www.google.com/maps/place/%E5%8D%81%E4%B8%80%E8%A1%97/data=!4m2!3m1!1s0x346836949320f693:0x8e3a17356cdc8c62",
    "rating": 8.5,
    "city": "新竹",
    "category": ["正餐", "小吃"],
    "featured": false
  },
  {
    "id": "r141",
    "name": "路易奇電力公司 竹北電廠",
    "mapUrl": "https://www.google.com/maps/place/%E8%B7%AF%E6%98%93%E5%A5%87%E9%9B%BB%E5%8A%9B%E5%85%AC%E5%8F%B8+%E7%AB%B9%E5%8C%97%E9%9B%BB%E5%BB%A0/data=!4m2!3m1!1s0x346837fe8c45bc2f:0x952499bcedc47069",
    "rating": 7.0,
    "city": "新竹",
    "category": "正餐",
    "featured": false
  },
  {
    "id": "r142",
    "name": "姥夥房-竹北鹿場店",
    "mapUrl": "https://www.google.com/maps/place/%E5%A7%A5%E5%A4%A5%E6%88%BF-%E7%AB%B9%E5%8C%97%E9%B9%BF%E5%A0%B4%E5%BA%97/data=!4m2!3m1!1s0x3468373600205f17:0xc1625eb46dd88dcf",
    "rating": 7.0,
    "city": "新竹",
    "category": "正餐",
    "featured": false
  },
  {
    "id": "r143",
    "name": "認真拌麵",
    "mapUrl": "https://www.google.com/maps/place/%E8%AA%8D%E7%9C%9F%E6%8B%8C%E9%BA%B5%EF%BC%88%E8%AA%8D%E7%9C%9F%E6%8B%8C%E9%BA%B5%EF%BC%88%E5%A4%96%E5%B8%B6%E8%87%AA%E5%8F%96%E7%9A%84%E6%9C%8B%E5%8F%8B%E8%AB%8B%E5%A4%9A%E5%88%A9%E7%94%A8%E4%B8%8B%E6%96%B9Line%E9%BB%9E%E9%A4%90%E9%80%A3%E7%B5%90%E5%96%94%EF%BC%8C%E8%AC%9D%E8%AC%9D%F0%9F%99%8F%EF%BC%89%EF%BC%89/data=!4m2!3m1!1s0x3468370070000f5f:0x63e8aa122db42759",
    "rating": 7.0,
    "city": "新竹",
    "category": ["正餐", "小吃"],
    "featured": false
  },
  {
    "id": "r144",
    "name": "石工夫日麵 台灣地雞沖繩麵",
    "mapUrl": "https://www.google.com/maps/place/%E7%9F%B3%E5%B7%A5%E5%A4%AB%E6%97%A5%E9%BA%B5+%E5%8F%B0%E7%81%A3%E5%9C%B0%E9%9B%9E%E6%B2%96%E7%B9%A9%E9%BA%B5/data=!4m2!3m1!1s0x3468378d7a04a4cd:0x419ac4dbd004df5",
    "rating": 7.0,
    "city": "新竹",
    "category": "正餐",
    "featured": false
  },
  {
    "id": "r145",
    "name": "福城雞肉飯",
    "mapUrl": "https://www.google.com/maps/place/%E7%A6%8F%E5%9F%8E%E9%9B%9E%E8%82%89%E9%A3%AF(%E5%85%A7%E7%94%A8%E6%9C%80%E5%BE%8C%E9%80%B2%E5%A0%B4%E6%99%82%E9%96%9321:30%EF%BC%89/data=!4m2!3m1!1s0x346835333aa2decf:0xcf73bd3afbb5300b",
    "rating": 6.5,
    "city": "新竹",
    "category": ["正餐", "小吃"],
    "featured": false
  },
  {
    "id": "r146",
    "name": "沐府",
    "mapUrl": "https://www.google.com/maps/place/%E6%B2%90%E5%BA%9C/data=!4m2!3m1!1s0x346836564f76f085:0xd587b93072631973",
    "rating": 7.5,
    "city": "新竹",
    "category": "正餐",
    "featured": false
  },
  {
    "id": "r147",
    "name": "Basement cafe hsinchu",
    "mapUrl": "https://www.google.com/maps/place/Basement+cafe+hsinchu/data=!4m2!3m1!1s0x34683519657a8527:0xb7b169ebdf840aeb",
    "rating": 7.5,
    "city": "新竹",
    "category": ["正餐", "早午餐", "咖啡廳", "甜點"],
    "featured": false
  },
  {
    "id": "r148",
    "name": "桃司廚鐵板早午餐 竹北店",
    "mapUrl": "https://www.google.com/maps/place/%E6%A1%83%E5%8F%B8%E5%BB%9A%E9%90%B5%E6%9D%BF%E6%97%A9%E5%8D%88%E9%A4%90+%E7%AB%B9%E5%8C%97%E5%BA%97%E4%B8%A8%E6%8A%93%E5%91%A8%E6%B4%BB%E5%8B%95%E4%B8%A8%E6%80%A7%E5%88%A5%E6%B4%BE%E5%B0%8D%E4%B8%A8%E6%B4%BB%E5%8B%95%E5%8C%85%E5%A0%B4%E4%B8%A8%E8%A6%AA%E5%8F%8B%E8%81%9A%E9%A4%90%E4%B8%A8%E6%97%A9%E9%A4%90%E4%B8%A8%E6%97%A9%E5%8D%88%E9%A4%90%E4%B8%A8%E9%81%A0%E7%99%BE%E7%BE%8E%E9%A3%9F/data=!4m2!3m1!1s0x34683760ed7bd855:0x2a9648a30b5a7757",
    "rating": 7.0,
    "city": "新竹",
    "category": "早午餐",
    "featured": false
  },
  {
    "id": "r149",
    "name": "竹東邱記排骨酥麵-竹北店",
    "mapUrl": "https://www.google.com/maps/place/%E7%AB%B9%E6%9D%B1%E9%82%B1%E8%A8%98%E6%8E%92%E9%AA%A8%E9%85%A5%E9%BA%B5-%E7%AB%B9%E5%8C%97%E5%BA%97/data=!4m2!3m1!1s0x346836581ff2ba69:0x247ddd4c9f2e1def",
    "rating": 8.0,
    "city": "新竹",
    "category": ["正餐", "小吃"],
    "featured": false
  },
  {
    "id": "r150",
    "name": "清滿魯肉飯",
    "mapUrl": "https://www.google.com/maps/place/%E6%B8%85%E6%BB%BF%E9%AD%AF%E8%82%89%E9%A3%AF/data=!4m2!3m1!1s0x346836e5ae8696c5:0x73197eb28a0d9e26",
    "rating": 6.0,
    "city": "新竹",
    "category": ["正餐", "小吃"],
    "featured": false
  },
  {
    "id": "r151",
    "name": "Yumsem宴先韓式紫菜包飯.얌샘김밥- 竹北六家店",
    "mapUrl": "https://www.google.com/maps/place/Yumsem%E5%AE%B4%E5%85%88%E9%9F%93%E5%BC%8F%E7%B4%AB%E8%8F%9C%E5%8C%85%E9%A3%AF.%EC%96%8C%EC%83%98%EA%B9%80%EB%B0%A5-+%E7%AB%B9%E5%8C%97%E5%85%AD%E5%AE%B6%E5%BA%97/data=!4m2!3m1!1s0x346837002d36bd89:0x6e11b814ce9916db",
    "rating": 6.0,
    "city": "新竹",
    "category": ["正餐", "小吃"],
    "featured": false
  },
  {
    "id": "r152",
    "name": "六家橋頭早餐",
    "mapUrl": "https://www.google.com/maps/place/%E5%85%AD%E5%AE%B6%E6%A9%8B%E9%A0%AD%E6%97%A9%E9%A4%90/data=!4m2!3m1!1s0x34683657f97fb64f:0x5879c6796d1cef70",
    "rating": 7.5,
    "city": "新竹",
    "category": "小吃",
    "featured": false
  }
];

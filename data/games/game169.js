// ⚠️编剧信息未完善
// ℹ️未官中，官中发售后需要修改：游戏名、发售年份、汉化厂商、封面图、info图、角色名
const gameData = {
    id: "game169", // 全局唯一ID，不可重复，如 game001
    name: "遙かなる時空の中で4",
    year: "2010",
    publisher: ["KOEI"],
    cnStudio: "暂无",
    writer: [
        {name:"未知", lang:"zh"}
    ],
    art: [
        {name:"水野十子", lang:"zh"}
    ],
    cover: "game/169.png", // 相对路径，游戏封面
    charList: [
        // 葦原千尋
        {
            id: "g169_f01",
            name: "葦原千尋",
            gender: "female",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/169/Chihiro2.jpg",
                            "char/169/Chihiro.jpg"], type: "base" }
            ]
        },
        // アシュヴィン
        {
            id: "g169_m01",
            name: "アシュヴィン",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/169/Asvin2.jpg",
                            "char/169/Asvin.jpg"], type: "base" }
            ]
        },
        // 布都彦
        {
            id: "g169_m02",
            name: "布都彦",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/169/Futsuhiko2.jpg",
                            "char/169/Futsuhiko.jpg"], type: "base" }
            ]
        },
        // 柊
        {
            id: "g169_m03",
            name: "柊",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/169/Hiiragi2.jpg",
                            "char/169/Hiiragi.jpg"], type: "base" }
            ]
        },
        // 風早
        {
            id: "g169_m04",
            name: "風早",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/169/Kazahaya2.jpg",
                            "char/169/Kazahaya.jpg"], type: "base" }
            ]
        },
        // 那岐
        {
            id: "g169_m05",
            name: "那岐",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/169/Nagi2.jpg",
                            "char/169/Nagi.jpg"], type: "base" }
            ]
        },
        // 葛城忍人
        {
            id: "g169_m06",
            name: "葛城忍人",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/169/Oshihito2.jpg",
                            "char/169/Oshihito.jpg"], type: "base" }
            ]
        },
        // サザキ
        {
            id: "g169_m07",
            name: "サザキ",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/169/Sazaki2.jpg",
                            "char/169/Sazaki.jpg"], type: "base" }
            ]
        },
        // 遠夜
        {
            id: "g169_m08",
            name: "遠夜",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/169/Tooya2.jpg",
                            "char/169/Tooya.jpg"], type: "base" }
            ]
        },
        // 足往
        {
            id: "g169_s01",
            name: "足往",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/169/Ashiyuki.jpg"], type: "base" }
            ]
        },
        // 大伴道臣
        {
            id: "g169_s02",
            name: "大伴道臣",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/169/Doushin.jpg"], type: "base" }
            ]
        },
        // エイカ
        {
            id: "g169_s03",
            name: "エイカ",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/169/Eiga.jpg"], type: "base" }
            ]
        },
        // 一ノ姫
        {
            id: "g169_s04",
            name: "一ノ姫",
            gender: "female",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/169/Ino.jpg"], type: "base" }
            ]
        },
        // 狭井君
        {
            id: "g169_s05",
            name: "狭井君",
            gender: "female",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/169/Itsuki.jpg"], type: "base" }
            ]
        },
        // 岩長姬
        {
            id: "g169_s06",
            name: "岩長姬",
            gender: "female",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/169/Iwanaga.jpg"], type: "base" }
            ]
        },
        // カニガネ
        {
            id: "g169_s07",
            name: "カニガネ",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/169/Kanigane.jpg"], type: "base" }
            ]
        },
        // 皇
        {
            id: "g169_s08",
            name: "皇",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/169/Kou.jpg"], type: "base" }
            ]
        },
        // ムドガラ
        {
            id: "g169_s09",
            name: "ムドガラ",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/169/Mudogara.jpg"], type: "base" }
            ]
        },
        // ナーサティヤ
        {
            id: "g169_s10",
            name: "ナーサティヤ",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/169/Nasateya.jpg"], type: "base" }
            ]
        },
        // レヴァンタ
        {
            id: "g169_s11",
            name: "レヴァンタ",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/169/Rewanta.jpg"], type: "base" }
            ]
        },
        // リブ
        {
            id: "g169_s12",
            name: "リブ",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/169/Ribu.jpg"], type: "base" }
            ]
        },
        // シャニ
        {
            id: "g169_s13",
            name: "シャニ",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/169/Shani.jpg"], type: "base" }
            ]
        },
        // 夕霧
        {
            id: "g169_s14",
            name: "夕霧",
            gender: "female",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/169/Yuugiri.jpg"], type: "base" }
            ]
        }
    ]
};

// ESModule导出
export { gameData };

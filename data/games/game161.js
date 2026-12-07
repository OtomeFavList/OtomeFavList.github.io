// ✅已核对信息
// ℹ️配角名未校对/续作内容未汉化/未官中，官中发售后需要修改：游戏名、发售年份、汉化厂商、封面图、info图、角色名
const gameData = {
    id: "game161", // 全局唯一ID，不可重复，如 game001
    name: "Un:BIRTHDAY SONG~愛を唄う死神~another record",
    year: "2017",
    publisher: ["honeybee"],
    cnStudio: "暂无",
    writer: [
        {name:"水井としえ", lang:"zh"},
        {name:"依田いち", lang:"zh"},
        {name:"乙月ありさ", lang:"zh"},
        {name:"株式会社エッジワークス", lang:"zh"}
    ],
    art: [
        {name:"さとい", lang:"ja"}
    ],
    cover: "game/161.png", // 相对路径，游戏封面
    charList: [
        // 神乃ほとり
        {
            id: "g161_f01",
            name: "神乃ほとり",
            gender: "female",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/161/Hotori.png",
                            "char/161/Hotori2.png"], type: "base" },
            ]
        },
        // リッカ
        {
            id: "g161_m01",
            name: "リッカ",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/161/Rikka.png",
                            "char/161/Rikka2.png"], type: "base" }
            ]
        },
        // 早坂静流
        {
            id: "g161_m02",
            name: "早坂静流",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/161/Shizuru.png",
                            "char/161/Shizuru2.png"], type: "base" }
            ]
        },
        // ソラ
        {
            id: "g161_m03",
            name: "ソラ",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/161/Sora.png"], type: "base" }
            ]
        },
        // ゼン
        {
            id: "g161_m04",
            name: "ゼン",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/161/Zen.png",
                            "char/161/Zen2.png"], type: "base" }
            ]
        },
        // アイラ
        {
            id: "g161_s01",
            name: "アイラ",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/161/Aira.png"], type: "base" }
            ]
        }
    ]
};

// ESModule导出
export { gameData };

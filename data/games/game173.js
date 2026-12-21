// ✅已核对信息
// ℹ️配角名未校对/续作内容未汉化/未官中，官中发售后需要修改：游戏名、发售年份、汉化厂商、封面图、info图、角色名
const gameData = {
    id: "game173", // 全局唯一ID，不可重复，如 game001
    name: "幻想旋转木马",
    year: "2027",
    publisher: ["LOVE&ART","MAGES."],
    cnStudio: "JOYOLAND",
    writer: [
        {name:"雨宮うた", lang:"zh"},
        {name:"藤谷燈子", lang:"zh"},
        {name:"田山奈美", lang:"zh"},
        {name:"末廣彩乃", lang:"zh"},
        {name:"ササキムリ", lang:"ja"}
    ],
    art: [
        {name:"Meij", lang:"en"}
    ],
    cover: "game/173.jpg", // 相对路径，游戏封面
    charList: [
        // エマ
        {
            id: "g173_f01",
            name: "エマ",
            gender: "female",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/173/Emma.png",
                            "char/173/Emma2.png"], type: "base" }
            ]
        },
        // クリエ
        {
            id: "g173_m01",
            name: "クリエ",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/173/Crier.png"], type: "base" }
            ]
        },
        // アルノー
        {
            id: "g173_m02",
            name: "アルノー",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/173/Bttf.png"], type: "base" }
            ]
        },
        // リヨン
        {
            id: "g173_m03",
            name: "リヨン",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/173/Diehard.png",
                            "char/173/Diehard2.png"], type: "base" }
            ]
        },
        // セルジュ
        {
            id: "g173_m04",
            name: "セルジュ",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/173/Queen.png"], type: "base" }
            ]
        },
        // ルシオール
        {
            id: "g173_m05",
            name: "ルシオール",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/173/Taken.png"], type: "base" }
            ]
        },
        // ヒューゴ
        {
            id: "g173_m06",
            name: "ヒューゴ",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/173/Yamada.png"], type: "base" }
            ]
        },
        // アリス
        {
            id: "g173_s01",
            name: "アリス",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/173/Alice.png"], type: "base" }
            ]
        },
        // クララ
        {
            id: "g173_s02",
            name: "クララ",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/173/Clara.png"], type: "base" }
            ]
        },
        // ダニエル
        {
            id: "g173_s03",
            name: "ダニエル",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/173/Daniel.png"], type: "base" }
            ]
        },
        // ジル
        {
            id: "g173_s04",
            name: "ジル",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/173/Gilles.png"], type: "base" }
            ]
        }
    ]
};

// ESModule导出
export { gameData };

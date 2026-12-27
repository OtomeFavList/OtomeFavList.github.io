// data/games/game025.js
// ✅已核对信息
// ℹ️部分配角名未校对
const gameData = {
    id: "game025", // 全局唯一ID，不可重复
    name: "花之女王",
    year: "2023",
    publisher: ["Otomate"],
    cnStudio: "JSD",
    writer: [
        {name:"小縞なお", lang:"zh"},
        {name:"有野幸", lang:"zh"},
        {name:"長野和泉", lang:"zh"},
        {name:"中山智美", lang:"zh"},
        {name:"いわた志信", lang:"ja"}
    ],
    art: [
        {name:"薄葉カゲロー", lang:"zh"}
    ],
    cover: "game/025.jpg",
    charList: [
        // 薇欧蕾特
        {
            id: "g025_f01",
            name: "薇欧蕾特",
            gender: "female",
            isHidden: false,
            isFD: false,
            images: [
                { srcList: ["char/025/Violette.jpg"], type: "base" }
            ]
        },
        // 吉斯兰
        {
            id: "g025_m01",
            name: "吉斯兰",
            gender: "male",
            isHidden: false,
            isFD: false,
            images: [
                { srcList: ["char/025/Ghislain.jpg"], type: "base" }
            ]
        },
        // 尤贝尔
        {
            id: "g025_m02",
            name: "尤贝尔",
            gender: "male",
            isHidden: false,
            isFD: false,
            images: [
                { srcList: ["char/025/Hubert.jpg"], type: "base" }
            ]
        },
        // 雷欧
        {
            id: "g025_m03",
            name: "雷欧",
            gender: "male",
            isHidden: false,
            isFD: false,
            images: [
                { srcList: ["char/025/Leon.jpg"], type: "base" }
            ]
        },
        // 路易
        {
            id: "g025_m04",
            name: "路易",
            gender: "male",
            isHidden: false,
            isFD: false,
            images: [
                { srcList: ["char/025/Louis.jpg"], type: "base" }
            ]
        },
        // 奥菲
        {
            id: "g025_m05",
            name: "奥菲",
            gender: "male",
            isHidden: false,
            isFD: false,
            images: [
                { srcList: ["char/025/Orpheus.jpg"], type: "base" }
            ]
        },
        // 扬羽
        {
            id: "g025_s01",
            name: "扬羽",
            gender: "female",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/025/Ageha.jpg"], type: "base" }
            ]
        },
        // 茜
        {
            id: "g025_s02",
            name: "茜",
            gender: "female",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/025/Akane.jpg"], type: "base" }
            ]
        },
        // 浅葱
        {
            id: "g025_s03",
            name: "浅葱",
            gender: "female",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/025/Asagi.jpg"], type: "base" }
            ]
        },
        // 邦·博纳尔
        {
            id: "g025_s04",
            name: "邦·博纳尔",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/025/Bon.jpg"], type: "base" }
            ]
        },
        // 恩玖夫人
        {
            id: "g025_s05",
            name: "恩玖夫人",
            gender: "female",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/025/Enge.jpg"], type: "base" }
            ]
        },
        // 米蕾娜
        {
            id: "g025_s06",
            name: "米蕾娜",
            gender: "female",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/025/Milene.jpg"], type: "base" }
            ]
        },
        // 瑠璃
        {
            id: "g025_s07",
            name: "瑠璃",
            gender: "female",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/025/Ruri.jpg"], type: "base" }
            ]
        },
        // 褄红
        {
            id: "g025_s08",
            name: "褄红",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/025/Tsumabeni.jpg"], type: "base" }
            ]
        },
        // 里波
        {
            id: "g025_s09",
            name: "里波",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/025/Uranami.jpg"], type: "base" }
            ]
        }
    ]
};

// ESModule导出
export { gameData };

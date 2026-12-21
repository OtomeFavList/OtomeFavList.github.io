// ✅已核对信息
const gameData = {
    id: "game175", // 全局唯一ID，不可重复，如 game001
    name: "自杀同好会 完全版",
    year: "2025",
    publisher: ["MORPATH"],
    cnStudio: "未知",
    writer: [
        {name:"上杉伶児", lang:"zh"}
    ],
    art: [
        {name:"上杉伶児", lang:"zh"}
    ],
    cover: "game/175.jpg", // 相对路径，游戏封面
    charList: [
        // 新堂林檎
        {
            id: "g175_f01",
            name: "新堂林檎",
            gender: "female",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/175/Ringo.png"], type: "base" }
            ]
        },
        // 财膳绘马
        {
            id: "g175_m01",
            name: "财膳绘马",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/175/Eba.png"], type: "base" }
            ]
        },
        // 右睡真咲也
        {
            id: "g175_m02",
            name: "右睡真咲也",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/175/Masaya.png"], type: "base" }
            ]
        },
        // 舞渊明阳
        {
            id: "g175_m03",
            name: "舞渊明阳",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/175/Meiyou.png"], type: "base" }
            ]
        },
        // 喰岛蜜木
        {
            id: "g175_m04",
            name: "喰岛蜜木",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/175/Mitsuki.png"], type: "base" }
            ]
        },
        // 枢姫色
        {
            id: "g175_m05",
            name: "枢姫色",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/175/Shiki.png"], type: "base" }
            ]
        },
        // 字读缀
        {
            id: "g175_m06",
            name: "字读缀",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/175/Tsuzuri.jpg"], type: "base" }
            ]
        }
    ]
};

// ESModule导出
export { gameData };

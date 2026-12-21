// ✅已核对信息
// ℹ️配角名未校对/续作内容未汉化/未官中，官中发售后需要修改：游戏名、发售年份、汉化厂商、封面图、info图、角色名
const gameData = {
    id: "game171", // 全局唯一ID，不可重复，如 game001
    name: "遙かなる時空の中で2",
    year: "2006",
    publisher: ["KOEI"],
    cnStudio: "暂无",
    writer: [
        {name:"加藤正人", lang:"zh"}
    ],
    art: [
        {name:"水野十子", lang:"zh"}
    ],
    cover: "game/171.png", // 相对路径，游戏封面
    charList: [
        // 高倉花梨
        {
            id: "g171_f01",
            name: "高倉花梨",
            gender: "female",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/171/Karin.png"], type: "base" }
            ]
        },
        // 彰紋
        {
            id: "g171_m01",
            name: "彰紋",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/171/Akifumi.png"], type: "base" }
            ]
        },
        // アクラム
        {
            id: "g171_m02",
            name: "アクラム",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/171/Akram.png"], type: "base" }
            ]
        },
        // 翡翠
        {
            id: "g171_m03",
            name: "翡翠",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/171/Hisu.png"], type: "base" }
            ]
        },
        // イサト
        {
            id: "g171_m04",
            name: "イサト",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/171/Isato.png"], type: "base" }
            ]
        },
        // 平勝真
        {
            id: "g171_m05",
            name: "平勝真",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/171/Katsuzane.png"], type: "base" }
            ]
        },
        // 源泉水
        {
            id: "g171_m06",
            name: "源泉水",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/171/Motomi.png"], type: "base" }
            ]
        },
        // 安倍泰継
        {
            id: "g171_m07",
            name: "安倍泰継",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/171/Yasutsugu..png"], type: "base" }
            ]
        },
        // 源頼忠
        {
            id: "g171_m08",
            name: "源頼忠",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/171/Yoritada.png"], type: "base" }
            ]
        },
        // 藤原幸鷹
        {
            id: "g171_m09",
            name: "藤原幸鷹",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/171/Yukitaka.png"], type: "base" }
            ]
        },
        // 平千歳
        {
            id: "g171_s01",
            name: "平千歳",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/171/Chitose.png"], type: "base" }
            ]
        },
        // 和仁
        {
            id: "g171_s02",
            name: "和仁",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/171/Kazuhito.png"], type: "base" }
            ]
        },
        // 藤原深苑
        {
            id: "g171_s03",
            name: "藤原深苑",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/171/Misono.png"], type: "base" }
            ]
        },
        // シリン
        {
            id: "g171_s04",
            name: "シリン",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/171/Shirin.png"], type: "base" }
            ]
        },
        // 源時朝
        {
            id: "g171_s05",
            name: "源時朝",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/171/Tokitomo.png"], type: "base" }
            ]
        },
        // 藤原紫
        {
            id: "g171_s06",
            name: "藤原紫",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/171/Yukari.png"], type: "base" }
            ]
        }
    ]
};

// ESModule导出
export { gameData };

// ⚠️编剧信息不确切
// ℹ️未官中，官中发售后需要修改：游戏名、发售年份、汉化厂商、封面图、info图、角色名
const gameData = {
    id: "game172", // 全局唯一ID，不可重复，如 game001
    name: "遙かなる時空の中で Ultimate",
    year: "2018",
    publisher: ["KOEI"],
    cnStudio: "暂无",
    writer: [
        {name:"平詩野", lang:"zh"}
    ],
    art: [
        {name:"水野十子", lang:"zh"}
    ],
    cover: "game/172.png", // 相对路径，游戏封面
    charList: [
        // 元宮あかね
        {
            id: "g172_f01",
            name: "元宮あかね",
            gender: "female",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/172/Akane.jpg"], type: "base" }
            ]
        },
        // アクラム
        {
            id: "g172_m01",
            name: "アクラム",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/172/Akram.png"], type: "base" }
            ]
        },
        // 永泉
        {
            id: "g172_m02",
            name: "永泉",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/172/Eisen.png",
                            "char/172/Eisen2.png"], type: "base" }
            ]
        },
        // イノリ
        {
            id: "g172_m03",
            name: "イノリ",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/172/Inori.png",
                            "char/172/Inori2.png"], type: "base" }
            ]
        },
        // 流山詩紋
        {
            id: "g172_m04",
            name: "流山詩紋",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/172/Shimon.png",
                            "char/172/Shimon2.png"], type: "base" }
            ]
        },
        // 藤原鷹通
        {
            id: "g172_m05",
            name: "藤原鷹通",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/172/Takamichi.png",
                            "char/172/Takamichi2.png"], type: "base" }
            ]
        },
        // 森村天真
        {
            id: "g172_m06",
            name: "森村天真",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/172/Tenma.png",
                            "char/172/Tenma2.png"], type: "base" }
            ]
        },
        // 橘友雅
        {
            id: "g172_m07",
            name: "橘友雅",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/172/Tomomasa.png",
                            "char/172/Tomomasa2.png"], type: "base" }
            ]
        },
        // 安倍泰明
        {
            id: "g172_m08",
            name: "安倍泰明",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/172/Yasuaki.png",
                            "char/172/Yasuaki2.png"], type: "base" }
            ]
        },
        // 源頼久
        {
            id: "g172_m09",
            name: "源頼久",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/172/Yoritada.png",
                            "char/172/Yoritada2.png"], type: "base" }
            ]
        },
        // 多季史
        {
            id: "g172_fd01",
            name: "多季史",
            gender: "male",
            isHidden: false,
            isFD: true,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/172/Suefumi.png"], type: "base" }
            ]
        },
        // 藤姫
        {
            id: "g172_s01",
            name: "藤姫",
            gender: "female",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/172/Fujihime.png"], type: "base" }
            ]
        },
        // イクティダール
        {
            id: "g172_s02",
            name: "イクティダール",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/172/Ikutidaal.png"], type: "base" }
            ]
        },
        // ラン
        {
            id: "g172_s03",
            name: "ラン",
            gender: "female",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/172/Ran.png"], type: "base" }
            ]
        },
        // セフル
        {
            id: "g172_s04",
            name: "セフル",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/172/Sefuru.png"], type: "base" }
            ]
        },
        // シリン
        {
            id: "g172_s05",
            name: "シリン",
            gender: "female",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/172/Shirin.png"], type: "base" }
            ]
        }
    ]
};

// ESModule导出
export { gameData };

// ⚠️编剧信息未完善
// ℹ️未官中，官中发售后需要修改：游戏名、发售年份、汉化厂商、封面图、info图、角色名
const gameData = {
    id: "game162", // 全局唯一ID，不可重复，如 game001
    name: "魔界王子と魅惑のナイトメア ~誘惑の口づけ~",
    year: "2025",
    publisher: ["Voltage"],
    cnStudio: "暂无",
    writer: [
        {name:"未知", lang:"zh"}
    ],
    art: [
        {name:"双葉はづき", lang:"zh"}
    ],
    cover: "game/162.png", // 相对路径，游戏封面
    charList: [
        // 関口マユ
        {
            id: "g162_f01",
            name: "関口マユ",
            gender: "female",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/162/Mayu.jpg",
                            "char/162/Mayu2.jpg"], type: "base" }
            ]
        },
        // アキア·モーナス
        {
            id: "g162_m01",
            name: "アキア·モーナス",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/162/Aquia.png"], type: "base" }
            ]
        },
        // ディア·ベルフェ
        {
            id: "g162_m02",
            name: "ディア·ベルフェ",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/162/Dia.png"], type: "base" }
            ]
        },
        // フェン·モデア
        {
            id: "g162_m03",
            name: "フェン·モデア",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/162/Fenn.png"], type: "base" }
            ]
        },
        // グラス·ホッズ
        {
            id: "g162_m04",
            name: "グラス·ホッズ",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/162/Grasse.png"], type: "base" }
            ]
        },
        // ガイ·モーナス
        {
            id: "g162_m05",
            name: "ガイ·モーナス",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/162/Guy.png"], type: "base" }
            ]
        },
        // ジャスパー·レーン
        {
            id: "g162_m06",
            name: "ジャスパー·レーン",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/162/Jasper.png"], type: "base" }
            ]
        },
        // ナイト
        {
            id: "g162_m07",
            name: "ナイト",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/162/Knight.png"], type: "base" }
            ]
        },
        // ランス·サータ
        {
            id: "g162_m08",
            name: "ランス·サータ",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/162/Lance.png"], type: "base" }
            ]
        },
        // ルウ
        {
            id: "g162_m09",
            name: "ルウ",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/162/Leu.png"], type: "base" }
            ]
        },
        // リント·ベルフェ
        {
            id: "g162_m10",
            name: "リント·ベルフェ",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/162/Lint.png"], type: "base" }
            ]
        },
        // リオ·ルゼル
        {
            id: "g162_m11",
            name: "リオ·ルゼル",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/162/Rio.png"], type: "base" }
            ]
        },
        // ロイ·レヴィア
        {
            id: "g162_m12",
            name: "ロイ·レヴィア",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/162/Roy.png"], type: "base" }
            ]
        },
        // ティーノ·メイズ
        {
            id: "g162_m13",
            name: "ティーノ·メイズ",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/162/Tino.png"], type: "base" }
            ]
        },
        // トア·キフェル
        {
            id: "g162_m14",
            name: "トア·キフェル",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/162/Toa.png"], type: "base" }
            ]
        }
    ]
};

// ESModule导出
export { gameData };

// ⚠️已核对信息，FD内容未添加
// ℹ️未官中，官中发售后需要修改：游戏名、发售年份、汉化厂商、封面图、info图、角色名
const gameData = {
    id: "game114", // 全局唯一ID，不可重复，如 game001
    name: "OZMAFIA!!-vivace-",
    year: "2020",
    publisher: ["Poni-Pachet"],
    cnStudio: "暂无",
    writer: [
        {name:"ゆーます", lang:"ja"}
    ],
    art: [
        {name:"さとい", lang:"ja"}
    ],
    cover: "game/114.jpg", // 相对路径，游戏封面
    charList: [
        // フーカ
        {
            id: "g114_f01",
            name: "フーカ",
            gender: "female",
            isHidden: false,    // true=隐藏角色，开关控制是否展示该角色
            isFD: false,    // true=续作/FD专属角色，开关控制是否展示该角色
            isSub: false,    // true=配角，开关控制是否展示该角色
            images: [
                { srcList: ["char/114/Fuka.jpg",
                            "char/114/Fuka2.jpg",
                            "char/114/Fuka3.jpg"], type: "base" },      // 默认基础图，始终加载
            ]
        },
        // パシェ
        {
            id: "g114_cf01",
            name: "パシェ",
            gender: "female",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            cpOnlyFemale: true,
            images: [
                { srcList: ["char/114/Pashet.jpg",
                            "char/114/Pashet2.jpg"], type: "base" }
            ]
        },
        // アルファーニ
        {
            id: "g114_m01",
            name: "アルファーニ",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            images: [
                { srcList: ["char/114/Alfani.jpg",
                            "char/114/Alfani2.jpg"], type: "base" },      // 默认基础图，始终加载
            ]
        },
        // アクセル
        {
            id: "g114_m02",
            name: "アクセル",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            images: [
                { srcList: ["char/114/Axel.jpg",
                            "char/114/Axel2.jpg",
                            "char/114/Axel3.jpg"], type: "base" },
            ]
        },
        // シーザー
        {
            id: "g114_m03",
            name: "シーザー",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            images: [
                { srcList: ["char/114/Caesar.jpg",
                            "char/114/Caesar2.jpg",
                            "char/114/Caesar3.jpg"], type: "base" },
            ]
        },
        // カラミア
        {
            id: "g114_m04",
            name: "カラミア",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            images: [
                { srcList: ["char/114/Caramia.jpg",
                            "char/114/Caramia2.jpg"], type: "base" },
            ]
        },
        // ドリアン·グレイ
        {
            id: "g114_m05",
            name: "ドリアン·グレイ",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            images: [
                { srcList: ["char/114/Dorian.jpg",
                            "char/114/Dorian2.jpg"], type: "base" },
            ]
        },
        // ハーメルン
        {
            id: "g114_m06",
            name: "ハーメルン",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            images: [
                { srcList: ["char/114/Hameln.jpg",
                            "char/114/Hameln2.jpg"], type: "base" },
            ]
        },
        // キリエ
        {
            id: "g114_m07",
            name: "キリエ",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            images: [
                { srcList: ["char/114/Kyrie.jpg",
                            "char/114/Kyrie2.jpg",
                            "char/114/Kyrie3.jpg"], type: "base" },
            ]
        },
        // マンボイ
        {
            id: "g114_m08",
            name: "マンボイ",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            images: [
                { srcList: ["char/114/Manboy.jpg",
                            "char/114/Manboy2.jpg"], type: "base" },
            ]
        },
        // パシェ
        {
            id: "g114_m09",
            name: "パシェ",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            images: [
                { srcList: ["char/114/Pashet.jpg",
                            "char/114/Pashet2.jpg"], type: "base" },
            ]
        },
        // ロビン·フッド
        {
            id: "g114_m10",
            name: "ロビン·フッド",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            images: [
                { srcList: ["char/114/Robin.jpg"], type: "base" },
            ]
        },
        // スカーレット
        {
            id: "g114_m11",
            name: "スカーレット",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            images: [
                { srcList: ["char/114/Scarlet.jpg",
                            "char/114/Scarlet2.jpg",
                            "char/114/Scarlet3.jpg"], type: "base" },
            ]
        },
        // ソウ
        {
            id: "g114_m12",
            name: "ソウ",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            images: [
                { srcList: ["char/114/So.jpg",
                            "char/114/So2.jpg",
                            "char/114/So3.jpg"], type: "base" },
            ]
        },
        // アンデ
        {
            id: "g114_s01",
            name: "アンデ",
            gender: "female",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/114/Andy.jpg",
                            "char/114/Andy2.jpg"], type: "base" }
            ]
        },
        // エーリング
        {
            id: "g114_s02",
            name: "エーリング",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/114/Eric‌.jpg"], type: "base" }
            ]
        },
        // グレーテル
        {
            id: "g114_s03",
            name: "グレーテル",
            gender: "female",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/114/Gretel.jpg",
                            "char/114/Gretel2.jpg"], type: "base" }
            ]
        },
        // ヘンゼル
        {
            id: "g114_s04",
            name: "ヘンゼル",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/114/Hansel.jpg",
                            "char/114/Hansel2.jpg"], type: "base" }
            ]
        },
        // ハイディ
        {
            id: "g114_s05",
            name: "ハイディ",
            gender: "female",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/114/Heidi.jpg",
                            "char/114/Heidi2.jpg"], type: "base" }
            ]
        },
        // メリサス
        {
            id: "g114_s06",
            name: "メリサス",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/114/Melisus.jpg"], type: "base" }
            ]
        }
    ]
};

// ESModule导出
export { gameData };

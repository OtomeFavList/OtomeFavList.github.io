// ✅已核对信息
// ℹ️配角名未校对/续作内容未汉化/未官中，官中发售后需要修改：游戏名、发售年份、汉化厂商、封面图、info图、角色名
const gameData = {
    id: "game160", // 全局唯一ID，不可重复，如 game001
    name: "Re:BIRTHDAY SONG ~恋を唄う死~ Another record",
    year: "2016",
    publisher: ["honeybee"],
    cnStudio: "暂无",
    writer: [
        {name:"浅生柚子", lang:"zh"},
        {name:"泉りお", lang:"zh"},
        {name:"雨宮うた", lang:"zh"},
        {name:"衣南かのん", lang:"zh"},
        {name:"樹所恵", lang:"zh"},
        {name:"伊原恵", lang:"zh"},
        {name:"日野光里", lang:"zh"},
        {name:"狐塚冬里", lang:"zh"},
        {name:"水井としえ", lang:"zh"},
        {name:"株式会社エッジワークス", lang:"zh"},
        {name:"もち大福", lang:"ja"},
        {name:"ミヤノニワ", lang:"ja"}
    ],
    art: [
        {name:"さとい", lang:"ja"}
    ],
    cover: "game/160.png",
    charList: [
        // ココロ
        {
            id: "g160_f01",
            name: "ココロ",
            gender: "female",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/160/Cocoro.png",
                            "char/160/Cocoro2.png"], type: "base" },
            ]
        },
        // アメ
        {
            id: "g160_m01",
            name: "アメ",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/160/Ame.png",
                            "char/160/Ame2.png"], type: "base" }
            ]
        },
        // カイリ
        {
            id: "g160_m02",
            name: "カイリ",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/160/Kairi.png",
                            "char/160/Kairi2.png"], type: "base" }
            ]
        },
        // ナミ
        {
            id: "g160_m03",
            name: "ナミ",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/160/Nami.png",
                            "char/160/Nami2.png"], type: "base" }
            ]
        },
        // シュン
        {
            id: "g160_m04",
            name: "シュン",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/160/Syun.png",
                            "char/160/Syun2.png"], type: "base" }
            ]
        },
        // ヨル
        {
            id: "g160_m05",
            name: "ヨル",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/160/Yoru.png",
                            "char/160/Yoru2.png"], type: "base" }
            ]
        },
        // ヒイロ
        {
            id: "g160_s01",
            name: "ヒイロ",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/160/Hiiro.png"], type: "base" }
            ]
        },
        // 天里ケイゴ
        {
            id: "g160_s02",
            name: "天里ケイゴ",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/160/Keigo.png"], type: "base" }
            ]
        },
        // 司馬ケイナ
        {
            id: "g160_s03",
            name: "司馬ケイナ",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/160/Keina.png"], type: "base" }
            ]
        },
        // 校長先生
        {
            id: "g160_s04",
            name: "校長先生",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/160/Kouchou.png"], type: "base" }
            ]
        },
        // 御崎メイ
        {
            id: "g160_s05",
            name: "御崎メイ",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/160/Mei.png"], type: "base" }
            ]
        },
        // リッカ
        {
            id: "g160_s06",
            name: "リッカ",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/160/Rikka.png"], type: "base" }
            ]
        },
        // ユユ
        {
            id: "g160_s07",
            name: "ユユ",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/160/Yuyu.png"], type: "base" }
            ]
        },
        // 相宮ユズ
        {
            id: "g160_s08",
            name: "相宮ユズ",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/160/Yuzu.png"], type: "base" }
            ]
        },
        // ゼン
        {
            id: "g160_s09",
            name: "ゼン",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/160/Zen.png"], type: "base" }
            ]
        }
    ]
};

// ESModule导出
export { gameData };

// ✅已核对信息
// ℹ️未官中，官中发售后需要修改：游戏名、发售年份、汉化厂商、封面图、info图、角色名
const gameData = {
    id: "game170", // 全局唯一ID，不可重复，如 game001
    name: "遙かなる時空の中で3 Ultimate",
    year: "2017",
    publisher: ["KOEI"],
    cnStudio: "暂无",
    writer: [
        {name:"加藤正人", lang:"zh"}
    ],
    art: [
        {name:"水野十子", lang:"zh"}
    ],
    cover: "game/170.png", // 相对路径，游戏封面
    charList: [
        // 春日望美
        {
            id: "g170_f01",
            name: "春日望美",
            gender: "female",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/170/Nozomi.jpg",
                            "char/170/Nozomi2.png"], type: "base" },
            ]
        },
        // 梶原朔
        {
            id: "g170_cf01",
            name: "梶原朔",
            gender: "female",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            cpOnlyFemale: true,
            images: [
                { srcList: ["char/170/Saku.jpg",
                            "char/170/Saku2.png"], type: "base" }
            ]
        },
        // 平敦盛
        {
            id: "g170_m01",
            name: "平敦盛",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/170/Atsumori.jpg",
                            "char/170/Atsumori.png"], type: "base" }
            ]
        },
        // 武蔵坊弁慶
        {
            id: "g170_m02",
            name: "武蔵坊弁慶",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/170/Benkei.jpg",
                            "char/170/Benkei2.png"], type: "base" }
            ]
        },
        // 白龍
        {
            id: "g170_m03",
            name: "白龍",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/170/Hakuryuu.jpg",
                            "char/170/Hakuryuu2.jpg",
                            "char/170/Hakuryuu3.png"], type: "base" }
            ]
        },
        // ヒノエ
        {
            id: "g170_m04",
            name: "ヒノエ",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/170/Hinoe.jpg",
                            "char/170/Hinoe2.png"], type: "base" }
            ]
        },
        // 梶原景時
        {
            id: "g170_m05",
            name: "梶原景時",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/170/Kagetoki.jpg",
                            "char/170/Kagetoki2.png"], type: "base" }
            ]
        },
        // 有川将臣
        {
            id: "g170_m06",
            name: "有川将臣",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/170/Masaomi.jpg",
                            "char/170/Masaomi2.png"], type: "base" }
            ]
        },
        // リズヴァーン
        {
            id: "g170_m07",
            name: "リズヴァーン",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/170/Ridvan.jpg",
                            "char/170/Ridvan2.png"], type: "base" }
            ]
        },
        // 梶原朔
        {
            id: "g170_m08",
            name: "梶原朔",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/170/Saku.jpg",
                            "char/170/Saku2.png"], type: "base" }
            ]
        },
        // 銀
        {
            id: "g170_m09",
            name: "銀",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/170/Shirogane.jpg",
                            "char/170/Shirogane2.png"], type: "base" }
            ]
        },
        // 平知盛
        {
            id: "g170_m10",
            name: "平知盛",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/170/Tomomori.jpg",
                            "char/170/Tomomori2.png"], type: "base" }
            ]
        },
        // 藤原泰衡
        {
            id: "g170_m11",
            name: "藤原泰衡",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/170/Yasuhira.jpg"], type: "base" }
            ]
        },
        // 源九郎義経
        {
            id: "g170_m12",
            name: "源九郎義経",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/170/Yoshitsune.jpg",
                            "char/170/Yoshitsune2.png"], type: "base" }
            ]
        },
        // 有川譲
        {
            id: "g170_m13",
            name: "有川譲",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/170/Yuzuru.jpg",
                            "char/170/Yuzuru2.png"], type: "base" }
            ]
        },
        // 二位ノ尼
        {
            id: "g170_s01",
            name: "二位ノ尼",
            gender: "female",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/170/Ama.jpg"], type: "base" }
            ]
        },
        // 安徳天皇
        {
            id: "g170_s02",
            name: "安徳天皇",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/170/Antoku.jpg"], type: "base" }
            ]
        },
        // 平清盛
        {
            id: "g170_s03",
            name: "平清盛",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/170/Kiyomori.jpg"], type: "base" }
            ]
        },
        // 平維盛
        {
            id: "g170_s04",
            name: "平維盛",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/170/Koremori.jpg"], type: "base" }
            ]
        },
        // 北条政子
        {
            id: "g170_s05",
            name: "北条政子",
            gender: "female",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/170/Masako.jpg"], type: "base" }
            ]
        },
        // 藤原秀衡
        {
            id: "g170_s06",
            name: "藤原秀衡",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/170/Hidehira.png"], type: "base" }
            ]
        },
        // 平の六代
        {
            id: "g170_s07",
            name: "平の六代",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/170/Rokudai.jpg"], type: "base" }
            ]
        },
        // 平忠度
        {
            id: "g170_s08",
            name: "平忠度",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/170/Tadanori.jpg"], type: "base" }
            ]
        },
        // 平経正
        {
            id: "g170_s09",
            name: "平経正",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/170/Tsunemasa.jpg"], type: "base" }
            ]
        },
        // 那須与一
        {
            id: "g170_s10",
            name: "那須与一",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/170/Yoichi.jpg"], type: "base" }
            ]
        },
        // 源頼朝
        {
            id: "g170_s11",
            name: "源頼朝",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/170/Yoritomo.jpg"], type: "base" }
            ]
        },
        // 幻影
        {
            id: "g170_fs01",
            name: "幻影",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: true,
            images: [
                { srcList: ["char/170/Phantom.jpg"], type: "base" }
            ]
        }
    ]
};

// ESModule导出
export { gameData };

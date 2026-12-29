// ⚠️已核对信息，立绘差分未制作
// ℹ️未官中，官中发售后需要修改：游戏名、发售年份、汉化厂商、封面图、info图、角色名
const gameData = {
    id: "game110", // 全局唯一ID，不可重复，如 game001
    name: "うたの☆プリンスさまっ♪Repeat LOVE",
    year: "2019",
    publisher: ["BROCCOLI"],
    cnStudio: "暂无",
    writer: [
        {name:"武口碧", lang:"zh"},
        {name:"神城咲弥", lang:"zh"},
        {name:"クレイ·シーゴット", lang:"ja"}
    ],
    art: [
        {name:"工画堂スタジオ", lang:"zh"},
        {name:"倉花千夏", lang:"zh"}
    ],
    cover: "game/110.jpg", // 相对路径，游戏封面
    charList: [
        // 七海春歌
        {
            id: "g110_f01",
            name: "七海春歌",
            gender: "female",
            isHidden: false,    // true=隐藏角色，开关控制是否展示该角色
            isFD: false,    // true=续作/FD专属角色，开关控制是否展示该角色
            isSub: false,    // true=配角，开关控制是否展示该角色
            images: [
                { srcList: ["char/110/Haruka.jpg",
                            "char/110/Haruka2.jpg"], type: "base" },      // 默认基础图，始终加载
            ]
        },
        // 愛島セシル
        {
            id: "g110_m01",
            name: "愛島セシル",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            images: [
                { srcList: ["char/110/Cecil.jpg",
                            "char/110/Cecil2.jpg",
                            "char/110/Cecil3.jpg",
                            "char/110/Cecil4.jpg",
                            "char/110/Cecil5.jpg",
                            "char/110/Cecil6.png",
                            "char/110/Cecil7.jpg",
                            "char/110/Cecil8.jpg"], type: "base" },      // 默认基础图，始终加载
            ]
        },
        // 一ノ瀬トキヤ
        {
            id: "g110_m02",
            name: "一ノ瀬トキヤ",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            images: [
                { srcList: ["char/110/Ichinose.jpg",
                            "char/110/Ichinose2.jpg",
                            "char/110/Ichinose3.jpg",
                            "char/110/Ichinose4.jpg",
                            "char/110/Ichinose5.jpg",
                            "char/110/Ichinose6.png",
                            "char/110/Ichinose7.jpg",
                            "char/110/Ichinose8.jpg"], type: "base" },
            ]
        },
        // 聖川真斗
        {
            id: "g110_m03",
            name: "聖川真斗",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            images: [
                { srcList: ["char/110/Masato.jpg",
                            "char/110/Masato2.jpg",
                            "char/110/Masato3.jpg",
                            "char/110/Masato4.jpg",
                            "char/110/Masato5.jpg",
                            "char/110/Masato6.png",
                            "char/110/Masato7.jpg",
                            "char/110/Masato8.jpg"], type: "base" },
            ]
        },
        // 四ノ宮那月
        {
            id: "g110_m04",
            name: "四ノ宮那月",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            images: [
                { srcList: ["char/110/Natsuki.jpg",
                            "char/110/Natsuki2.jpg",
                            "char/110/Natsuki3.jpg",
                            "char/110/Natsuki4.jpg",
                            "char/110/Natsuki5.jpg",
                            "char/110/Natsuki6.png",
                            "char/110/Natsuki7.jpg",
                            "char/110/Natsuki8.jpg"], type: "base" },
            ]
        },
        // 一十木音也
        {
            id: "g110_m05",
            name: "一十木音也",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            images: [
                { srcList: ["char/110/Otoya.jpg",
                            "char/110/Otoya2.jpg",
                            "char/110/Otoya3.jpg",
                            "char/110/Otoya4.jpg",
                            "char/110/Otoya5.jpg",
                            "char/110/Otoya6.png",
                            "char/110/Otoya7.jpg",
                            "char/110/Otoya8.jpg"], type: "base" },
            ]
        },
        // 神宮寺レン
        {
            id: "g110_m06",
            name: "神宮寺レン",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            images: [
                { srcList: ["char/110/Ren.jpg",
                            "char/110/Ren2.jpg",
                            "char/110/Ren3.jpg",
                            "char/110/Ren4.jpg",
                            "char/110/Ren5.jpg",
                            "char/110/Ren6.png",
                            "char/110/Ren7.jpg",
                            "char/110/Ren8.jpg"], type: "base" },
            ]
        },
        // 来栖翔
        {
            id: "g110_m07",
            name: "来栖翔",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            images: [
                { srcList: ["char/110/Shou.jpg",
                            "char/110/Shou2.jpg",
                            "char/110/Shou3.jpg",
                            "char/110/Shou4.jpg",
                            "char/110/Shou5.jpg",
                            "char/110/Shou6.png",
                            "char/110/Shou7.jpg",
                            "char/110/Shou8.jpg"], type: "base" },
            ]
        },
        // 美風藍
        {
            id: "g110_fd01",
            name: "美風藍",
            gender: "male",
            isHidden: false,
            isFD: true,
            isSub: false,
            images: [
                { srcList: ["char/110/Ai.jpg",
                            "char/110/Ai2.jpg",
                            "char/110/Ai3.jpg",
                            "char/110/Ai4.jpg",
                            "char/110/Ai5.jpg"], type: "base" }
            ]
        },
        // カミュ
        {
            id: "g110_fd02",
            name: "カミュ",
            gender: "male",
            isHidden: false,
            isFD: true,
            isSub: false,
            images: [
                { srcList: ["char/110/Camus.jpg",
                            "char/110/Camus2.jpg",
                            "char/110/Camus3.jpg",
                            "char/110/Camus4.jpg",
                            "char/110/Camus5.jpg"], type: "base" }
            ]
        },
        // 黒崎蘭丸
        {
            id: "g110_fd03",
            name: "黒崎蘭丸",
            gender: "male",
            isHidden: false,
            isFD: true,
            isSub: false,
            images: [
                { srcList: ["char/110/Kurosaki.jpg",
                            "char/110/Kurosaki2.jpg",
                            "char/110/Kurosaki3.jpg",
                            "char/110/Kurosaki4.jpg",
                            "char/110/Kurosaki5.jpg"], type: "base" }
            ]
        },
        // 早乙女光男
        {
            id: "g110_fd04",
            name: "早乙女光男",
            gender: "male",
            isHidden: false,
            isFD: true,
            isSub: false,
            images: [
                { srcList: ["char/110/Mitsuo.jpg",
                            "char/110/Mitsuo2.jpg"], type: "base" }
            ]
        },
        // 寿嶺二
        {
            id: "g110_fd05",
            name: "寿嶺二",
            gender: "male",
            isHidden: false,
            isFD: true,
            isSub: false,
            images: [
                { srcList: ["char/110/Reiji.jpg",
                            "char/110/Reiji2.jpg",
                            "char/110/Reiji3.jpg",
                            "char/110/Reiji4.jpg",
                            "char/110/Reiji5.jpg"], type: "base" }
            ]
        },
        // 月宮林檎
        {
            id: "g110_fd06",
            name: "月宮林檎",
            gender: "male",
            isHidden: false,
            isFD: true,
            isSub: false,
            images: [
                { srcList: ["char/110/Ringo.jpg",
                            "char/110/Ringo2.jpg",
                            "char/110/Ringo3.jpg",
                            "char/110/Ringo4.jpg"], type: "base" }
            ]
        },
        // 日向龍也
        {
            id: "g110_fd07",
            name: "日向龍也",
            gender: "male",
            isHidden: false,
            isFD: true,
            isSub: false,
            images: [
                { srcList: ["char/110/Ryuuya.jpg",
                            "char/110/Ryuuya2.jpg",
                            "char/110/Ryuuya3.jpg",
                            "char/110/Ryuuya4.jpg"], type: "base" }
            ]
        },
        // 来栖薫
        {
            id: "g110_s01",
            name: "来栖薫",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/110/Kaoru.jpg",
                            "char/110/Kaoru2.jpg"], type: "base" }
            ]
        },
        // 渋谷友千香
        {
            id: "g110_s02",
            name: "渋谷友千香",
            gender: "female",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/110/Tomochika.jpg",
                            "char/110/Tomochika2.jpg"], type: "base" }
            ]
        }
    ]
};

// ESModule导出
export { gameData };

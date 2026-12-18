// ✅已核对信息
// ℹ️未官中，官中发售后需要修改：游戏名、发售年份、汉化厂商、封面图、info图、角色名
const gameData = {
    id: "game159",
    name: "DIG-ROCK -Documentary of Youthful Sounds-",
    year: "2025",
    publisher: ["MintLip"],
    cnStudio: "暂无",
    writer: [
        {name:"関涼子", lang:"zh"},
        {name:"星野彼方", lang:"zh"},
        {name:"鵜森はだし", lang:"zh"},
        {name:"春野せり", lang:"zh"},
        {name:"合同会社Re,AER", lang:"zh"},
        {name:"はぎわらひかる", lang:"ja"},
        {name:"Salala", lang:"en"},
    ],
    art: [
        {name:"猫井アユ", lang:"zh"},
        {name:"六月ロク", lang:"zh"}
    ],
    cover: "game/159.jpg", // 相对路径，游戏封面
    charList: [
        // 日暮茜
        {
            id: "g159_m01",
            name: "日暮茜",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/159/Akane.png",
                            "char/159/Akane2.png"], type: "base" }
                ]
        },
        // 墨染妃志
        {
            id: "g159_m02",
            name: "墨染妃志",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/159/Haiji.png",
                            "char/159/Haiji2.png"], type: "base" }
            ]
        },
        // 柴咲雲雀
        {
            id: "g159_m03",
            name: "柴咲雲雀",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/159/Hibari.png",
                            "char/159/Hibari2.png"], type: "base" }
            ]
        },
        // 時任黒乃
        {
            id: "g159_m04",
            name: "時任黒乃",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/159/Kurono.png",
                            "char/159/Kurono2.png"], type: "base" }
            ]
        },
        // 冬木真白
        {
            id: "g159_m05",
            name: "冬木真白",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/159/Mashiro.png",
                            "char/159/Mashiro2.png"], type: "base" }
            ]
        },
        // 葉山充弦
        {
            id: "g159_m06",
            name: "葉山充弦",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/159/Mitsuru.png",
                            "char/159/Mitsuru2.png"], type: "base" }
            ]
        },
        // 巌原獅紀
        {
            id: "g159_m07",
            name: "巌原獅紀",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/159/Shiki.png"], type: "base" }
            ]
        },
        // 飛倉奏空
        {
            id: "g159_m08",
            name: "飛倉奏空",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/159/Sora.png"], type: "base" }
            ]
        },
        // 水川叶希
        {
            id: "g159_m09",
            name: "水川叶希",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/159/Toki.png",
                            "char/159/Toki2.png"], type: "base" }
            ]
        },
        // 野中つぐみ
        {
            id: "g159_m10",
            name: "野中つぐみ",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/159/Tsugumi.png",
                            "char/159/Tsugumi2.png"], type: "base" }
            ]
        }
    ]
};

// ESModule导出
export { gameData };

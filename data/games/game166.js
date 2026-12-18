// ✅已核对信息
const gameData = {
    id: "game166", // 全局唯一ID，不可重复，如 game001
    name: "Folie Fatale 致命至爱",
    year: "2024",
    publisher: ["神海処"],
    cnStudio: "Squad Tiramisù",
    writer: [
        {name:"神凪ると", lang:"zh"},
        {name:"深海千住", lang:"zh"}
    ],
    art: [
        {name:"神凪ると", lang:"zh"},
        {name:"深海千住", lang:"zh"}
    ],
    cover: "game/166.jpg", // 相对路径，游戏封面
    charList: [
        // 樱叶夏纪
        {
            id: "g166_f01",
            name: "樱叶夏纪",
            gender: "female",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/166/Natsuki.png",
                            "char/166/Natsuki2.jpg"], type: "base" }
            ]
        },
        // 牛込春树
        {
            id: "g166_m01",
            name: "牛込春树",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/166/Haruki.png",
                            "char/166/Haruki2.jpg",
                            "char/166/Haruki3.jpeg"], type: "base" }
            ]
        },
        // 真白叶依
        {
            id: "g166_m02",
            name: "真白叶依",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/166/Knoe.png",
                            "char/166/Knoe2.jpg",
                            "char/166/Knoe3.jpeg"], type: "base" }
            ]
        },
        // 神田莲
        {
            id: "g166_m03",
            name: "神田莲",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/166/Ren.png",
                            "char/166/Ren2.jpg",
                            "char/166/Ren3.jpeg"], type: "base" }
            ]
        },
        // 日比谷理翔
        {
            id: "g166_m04",
            name: "日比谷理翔",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/166/Rito.png",
                            "char/166/Rito2.jpg",
                            "char/166/Rito3.jpeg"], type: "base" }
            ]
        },
        // 樱叶冬理
        {
            id: "g166_m05",
            name: "樱叶冬理",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/166/Touri.png",
                            "char/166/Touri2.jpg",
                            "char/166/Touri3.jpeg"], type: "base" }
            ]
        },
        // 乌枉灯
        {
            id: "g166_h01",
            name: "？？？",
            hiddenName: ["乌枉灯"],
            gender: "male",
            isHidden: true,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/166/Secret.png",
                            "char/166/Secret2.jpg",
                            "char/166/Secret3.jpeg"], type: "base" }
            ]
        },
        // 三鹰秋奈
        {
            id: "g166_s01",
            name: "三鹰秋奈",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/166/Akina.png",
                            "char/166/Akina2.jpg"], type: "base" }
            ]
        }
    ]
};

// ESModule导出
export { gameData };

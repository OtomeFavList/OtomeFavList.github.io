// data/games/game056.js
// ✅已核对信息
const gameData = {
    id: "game056", // 全局唯一ID，不可重复
    name: "红铃的恸哭",
    year: "2026",
    publisher: ["AmuLit"],
    cnStudio: "JOYOLAND",
    writer: [
        {name:"夕月", lang:"zh"}
    ],
    art: [
        {name:"のりた", lang:"ja"}
    ],
    cover: "game/056.jpg",
    charList: [
        // 朱丽叶·露斯
        {
            id: "g056_f01",
            name: "朱丽叶·露斯",
            gender: "female",
            isHidden: false,
            isFD: false,
            images: [
                { srcList: ["char/056/Juliet.jpg"], type: "base" }
            ]
        },
        // 亚设·汤普森
        {
            id: "g056_m01",
            name: "亚设·汤普森",
            gender: "male",
            isHidden: false,
            isFD: false,
            images: [
                { srcList: ["char/056/Asher.jpg",
                            "char/056/Asher2.jpg"], type: "base" }
            ]
        },
        // 奇兰·洛厄尔
        {
            id: "g056_m02",
            name: "奇兰·洛厄尔",
            gender: "male",
            isHidden: false,
            isFD: false,
            images: [
                { srcList: ["char/056/Ciaran.jpg",
                            "char/056/Ciaran2.jpg"], type: "base" }
            ]
        },
        // 加勒特·威尔金
        {
            id: "g056_m03",
            name: "加勒特·威尔金",
            gender: "male",
            isHidden: false,
            isFD: false,
            images: [
                { srcList: ["char/056/Garrett.jpg",
                            "char/056/Garrett2.jpg"], type: "base" }
            ]
        },
        // 罗德斯·哈特菲尔德
        {
            id: "g056_m04",
            name: "罗德斯·哈特菲尔德",
            gender: "male",
            isHidden: false,
            isFD: false,
            images: [
                { srcList: ["char/056/Rhodes.jpg",
                            "char/056/Rhodes2.jpg"], type: "base" }
            ]
        },
        // 埃尔伯特·兰卡斯特
        {
            id: "g056_s01",
            name: "埃尔伯特·兰卡斯特",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/056/Albert.jpg"], type: "base" }
            ]
        },
        // 巴伦·费希尔
        {
            id: "g056_s02",
            name: "巴伦·费希尔",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/056/Baron.jpg"], type: "base" }
            ]
        },
        // 克里斯托夫·朗费罗
        {
            id: "g056_s03",
            name: "克里斯托夫·朗费罗",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/056/Christoph.jpg"], type: "base" }
            ]
        },
        // 艾琳·温德姆
        {
            id: "g056_s04",
            name: "艾琳·温德姆",
            gender: "female",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/056/Eileen.jpg"], type: "base" }
            ]
        },
        // 弗林·索尔兹伯里
        {
            id: "g056_s05",
            name: "弗林·索尔兹伯里",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/056/Flynn.jpg"], type: "base" }
            ]
        },
        // 杰克·格雷斯通
        {
            id: "g056_s06",
            name: "杰克·格雷斯通",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/056/Jack.jpg"], type: "base" }
            ]
        },
        // 里娜莉亚·伦威克
        {
            id: "g056_s07",
            name: "里娜莉亚·伦威克",
            gender: "female",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/056/Lynaria.jpg"], type: "base" }
            ]
        },
        // 马修·特纳
        {
            id: "g056_s08",
            name: "马修·特纳",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/056/Matthew.jpg"], type: "base" }
            ]
        },
        // 玛尔贝利·格里姆维奇
        {
            id: "g056_s09",
            name: "玛尔贝利·格里姆维奇",
            gender: "female",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/056/Mulberry.jpg"], type: "base" }
            ]
        },
        // 妮古拉·卡莱尔
        {
            id: "g056_s10",
            name: "妮古拉·卡莱尔",
            gender: "female",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/056/Nicola.jpg"], type: "base" }
            ]
        },
        // 奥利安德·伦威克
        {
            id: "g056_s11",
            name: "奥利安德·伦威克",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/056/Oleander.jpg"], type: "base" }
            ]
        },
        // 罗德里克·兰卡斯特
        {
            id: "g056_s12",
            name: "罗德里克·兰卡斯特",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/056/Roderick.jpg"], type: "base" }
            ]
        },
        // 弗拉德·哈罗韦尔
        {
            id: "g056_s13",
            name: "弗拉德·哈罗韦尔",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/056/Vlad.jpg"], type: "base" }
            ]
        },
        // ？？？
        {
            id: "g056_s14",
            name: "？？？",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/056/？？？.jpg"], type: "base" }
            ]
        }
    ]
};

// ESModule导出
export { gameData };

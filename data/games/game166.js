// ✅已核对信息
const gameData = {
    id: "game1", // 全局唯一ID，不可重复，如 game001
    name: "Folie Fatale 致命至爱",
    year: "2024",
    publisher: ["神海処"],
    cnStudio: "汉化厂商",
    writer: [
        {name:"神凪ると", lang:"zh"},
        {name:"深海千住", lang:"zh"}
    ],
    art: [
        {name:"神凪ると", lang:"zh"},
        {name:"深海千住", lang:"zh"}
    ],
    cover: "game/1.jpg", // 相对路径，游戏封面
    charList: [
        // 櫻葉夏紀
        {
            id: "g1_f01",
            name: "女主A",
            gender: "female",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/1/.png",
                            "char/1/2.png"], type: "base" }
            ]
        },
        // 普通可攻略男主 male
        {
            id: "g1_m01",
            name: "男主1",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/1/.png",
                            "char/1/2.png"], type: "base" }
            ]
        },
        // 普通可攻略男主 male
        {
            id: "g1_m02",
            name: "男主2",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/1/.png",
                            "char/1/2.png"], type: "base" }
            ]
        },
        // 普通可攻略男主 male
        {
            id: "g1_m03",
            name: "男主3",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/1/.png",
                            "char/1/2.png"], type: "base" }
            ]
        },
        // 普通可攻略男主 male
        {
            id: "g1_m04",
            name: "男主4",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/1/.png",
                            "char/1/2.png"], type: "base" }
            ]
        },
        // 普通可攻略男主 male
        {
            id: "g1_m05",
            name: "男主5",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/1/.png",
                            "char/1/2.png"], type: "base" }
            ]
        },
        // 隐藏角色（isHidden=true → 开关开启才显示整个角色卡片）
        {
            id: "g1_h01",
            name: "隐藏攻略角色",
            gender: "male",
            isHidden: true,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/1/.png"], type: "base" }
            ]
        },
        // 次要角色（isSub=true → 开关开启才显示整个角色卡片）
        {
            id: "g1_s01",
            name: "配角",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/1/.png"], type: "base" }
            ]
        }
    ]
};

// ESModule导出
export { gameData };

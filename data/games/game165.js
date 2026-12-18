// ✅已核对信息
const gameData = {
    id: "game165", // 全局唯一ID，不可重复，如 game001
    name: "迂回落幕的终章-蝶与花的鸟笼-",
    year: "2027",
    publisher: ["神海処"],
    cnStudio: "无瑟、连锁",
    writer: [
        {name:"深海千住", lang:"zh"}
    ],
    art: [
        {name:"神凪ると", lang:"zh"}
    ],
    cover: "game/165.jpg", // 相对路径，游戏封面
    charList: [
        // 九重花纯
        {
            id: "g165_f01",
            name: "九重花纯",
            gender: "female",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/165/Kasumi.jpg"], type: "base" }
            ]
        },
        // 京子
        {
            id: "g165_m01",
            name: "京子",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/165/Kyouko.jpeg"], type: "base" }
            ]
        },
        // 平井镜太郎
        {
            id: "g165_m02",
            name: "平井镜太郎",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/165/Kyoutaro.jpeg"], type: "base" }
            ]
        },
        // 雅乐代帐
        {
            id: "g165_m03",
            name: "雅乐代帐",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/165/Tobari.jpeg"], type: "base" }
            ]
        },
        // 橘八寻
        {
            id: "g165_m04",
            name: "橘八寻",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/165/Yahiro.jpeg"], type: "base" }
            ]
        },
        // ？？？
        {
            id: "g165_s01",
            name: "配角",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/165/？？？.jpg"], type: "base" }
            ]
        },
        // 待宫壮一郎
        {
            id: "g165_s02",
            name: "待宫壮一郎",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/165/Machimiya.jpg"], type: "base" }
            ]
        },
        // 小百合
        {
            id: "g165_s03",
            name: "小百合",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/165/Sayuri.jpg"], type: "base" }
            ]
        }
    ]
};

// ESModule导出
export { gameData };

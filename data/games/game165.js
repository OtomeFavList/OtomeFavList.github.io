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
        // 九重花純
        {
            id: "g165_f01",
            name: "九重花純",
            gender: "female",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/165/.png"], type: "base" }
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
                { srcList: ["char/165/.png"], type: "base" }
            ]
        },
        // 平井鏡太郎
        {
            id: "g165_m02",
            name: "平井鏡太郎",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/165/.png"], type: "base" }
            ]
        },
        // 雅楽代帳
        {
            id: "g165_m03",
            name: "雅楽代帳",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/165/.png"], type: "base" }
            ]
        },
        // 橘八尋
        {
            id: "g165_m04",
            name: "橘八尋",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/165/.png"], type: "base" }
            ]
        }
    ]
};

// ESModule导出
export { gameData };

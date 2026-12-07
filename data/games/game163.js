// ✅已核对信息
// ℹ️配角名未校对/续作内容未汉化/未官中，官中发售后需要修改：游戏名、发售年份、汉化厂商、封面图、info图、角色名
const gameData = {
    id: "game163", // 全局唯一ID，不可重复，如 game001
    name: "越えざるは紅い花~花の記憶~",
    year: "2026",
    publisher: ["Operetta Due"],
    cnStudio: "暂无",
    writer: [
        {name:"松竹梅琉騎", lang:"zh"}
    ],
    art: [
        {name:"つきのおまめ", lang:"ja"}
    ],
    cover: "game/163.jpg", // 相对路径，游戏封面
    charList: [
        // ナァラ
        {
            id: "g163_f01",
            name: "ナァラ",
            gender: "female",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/020/Naala.jpg"], type: "base" }
            ]
        },
        // オーリ
        {
            id: "g163_m01",
            name: "オーリ",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/163/Oori.png"], type: "base" }
            ]
        }
    ]
};

// ESModule导出
export { gameData };

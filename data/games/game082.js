// ✅已核对信息
// ℹ️配角名未校对
const gameData = {
    id: "game082", // 全局唯一ID，不可重复，如 game001
    name: "Cendrillon palikA 灰姑娘的玻璃鞋",
    year: "2026",
    publisher: ["Otomate"],
    cnStudio: "JOYOLAND",
    writer: [
        {name:"佐々木麿", lang:"zh"}
    ],
    art: [
        {name:"清白かりん", lang:"zh"}
    ],
    cover: "game/082.jpg",
    charList: [
        // 玻璃
        {
            id: "g082_f01",
            name: "玻璃",
            gender: "female",
            isHidden: false,
            isFD: false,
            images: [
                { srcList: ["char/082/Lalique.jpg",
                            "char/082/Lalique2.jpg",
                            "char/082/Lalique3.jpg"], type: "base" },
            ]
        },
        // 迴螺
        {
            id: "g082_m01",
            name: "迴螺",
            gender: "male",
            isHidden: false,
            isFD: false,
            images: [
                { srcList: ["char/082/Ela.jpg",
                            "char/082/Ela2.jpg"], type: "base" },      // 默认基础图，始终加载
            ]
        },
        // 歌紫歌
        {
            id: "g082_m02",
            name: "歌紫歌",
            gender: "male",
            isHidden: false,
            isFD: false,
            images: [
                { srcList: ["char/082/Kashika.jpg",
                            "char/082/Kashika2.jpg"], type: "base" },
            ]
        },
        // 黑祢
        {
            id: "g082_m03",
            name: "黑祢",
            gender: "male",
            isHidden: false,
            isFD: false,
            images: [
                { srcList: ["char/082/Klone.jpg",
                            "char/082/Klone2.jpg"], type: "base" },
            ]
        },
        // 泣虎
        {
            id: "g082_m04",
            name: "泣虎",
            gender: "male",
            isHidden: false,
            isFD: false,
            images: [
                { srcList: ["char/082/Natra.jpg",
                            "char/082/Natra2.jpg",
                            "char/082/Natra3.jpg"], type: "base" },
            ]
        },
        // 纶灯
        {
            id: "g082_m05",
            name: "纶灯",
            gender: "male",
            isHidden: false,
            isFD: false,
            images: [
                { srcList: ["char/082/Rindo.jpg",
                            "char/082/Rindo2.jpg",
                            "char/082/Rindo3.jpg"], type: "base" },
            ]
        },
        // 紫鸢
        {
            id: "g082_m06",
            name: "紫鸢",
            gender: "male",
            isHidden: false,
            isFD: false,
            images: [
                { srcList: ["char/082/Shien.jpg",
                            "char/082/Shien2.jpg"], type: "base" },
            ]
        },
        // 忧涟
        {
            id: "g082_m07",
            name: "忧涟",
            gender: "male",
            isHidden: false,
            isFD: false,
            images: [
                { srcList: ["char/082/Ulen.jpg",
                            "char/082/Ulen2.jpg"], type: "base" },
            ]
        },
        // 衿栖
        {
            id: "g082_s01",
            name: "衿栖",
            gender: "female",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/082/Elisu.jpg"], type: "base" }
            ]
        },
        // 糸远
        {
            id: "g082_s02",
            name: "糸远",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/082/Shion.jpg"], type: "base" }
            ]
        }
    ]
};

// ESModule导出
export { gameData };

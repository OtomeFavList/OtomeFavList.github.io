// ✅已核对信息
// ℹ️未官中，官中发售后需要修改：游戏名、发售年份、汉化厂商、封面图、info图、角色名
const gameData = {
    id: "game174", // 全局唯一ID，不可重复，如 game001
    name: "陰キャラブコメ",
    year: "2025",
    publisher: ["じょせふ","Phoenixx Inc."],
    cnStudio: "暂无",
    writer: [
        {name:"じょせふ", lang:"ja"}
    ],
    art: [
        {name:"じょせふ", lang:"ja"},
        {name:"mynd3", lang:"en"}
    ],
    cover: "game/174.jpg", // 相对路径，游戏封面
    charList: [
        // 加賀美とおる
        {
            id: "g174_f01",
            name: "加賀美とおる",
            gender: "female",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/174/Tooru.png"], type: "base" }
            ]
        },
        // ash
        {
            id: "g174_m01",
            name: "ash",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/174/Ash.png"], type: "base" }
            ]
        },
        // だいだい
        {
            id: "g174_m02",
            name: "だいだい",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/174/Daidai.png"], type: "base" }
            ]
        },
        // 西村陽日
        {
            id: "g174_m03",
            name: "西村陽日",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/174/Haruhi.png"], type: "base" }
            ]
        },
        // 番井孝人
        {
            id: "g174_m04",
            name: "番井孝人",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/174/Kouto.png"], type: "base" }
            ]
        },
        // タカヒト
        {
            id: "g174_s01",
            name: "タカヒト",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/174/Takahito.png"], type: "base" }
            ]
        }
    ]
};

// ESModule导出
export { gameData };

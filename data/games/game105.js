// ✅已核对信息
// ℹ️未官中，官中发售后需要修改：游戏名、发售年份、汉化厂商、封面图、info图、角色名
const gameData = {
    id: "game105", // 全局唯一ID，不可重复，如 game001
    name: "ときめきメモリアル Girl's Side 1st Love",
    year: "2024",
    publisher: ["KONAMI"],
    cnStudio: "暂无",
    writer: [
        {name:"内田明理", lang:"zh"},
        {name:"子安秀明", lang:"zh"},
        {name:"山田桜丸", lang:"zh"},
        {name:"成田伸子", lang:"zh"},
        {name:"春日直登", lang:"zh"},
        {name:"栗原秀和", lang:"zh"},
        {name:"芳野未来", lang:"zh"},
    ],
    art: [
        {name:"小松原里枝子", lang:"zh"}
    ],
    cover: "game/105.jpg", // 相对路径，游戏封面
    charList: [
        // 鈴鹿和馬
        {
            id: "g105_m01",
            name: "鈴鹿和馬",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            images: [
                { srcList: ["char/105/Kazuma3.jpg",
                            "char/105/Kazuma.jpg",
                            "char/105/Kazuma2.jpg"], type: "base" },
            ]
        },
        // 葉月珪
        {
            id: "g105_m02",
            name: "葉月珪",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            images: [
                { srcList: ["char/105/Kei3.jpg",
                            "char/105/Kei.jpg",
                            "char/105/Kei2.jpg"], type: "base" },
            ]
        },
        // 姫条まどか
        {
            id: "g105_m03",
            name: "姫条まどか",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            images: [
                { srcList: ["char/105/Madoka3.jpg",
                            "char/105/Madoka.jpg",
                            "char/105/Madoka2.jpg"], type: "base" },
            ]
        },
        // 氷室零一
        {
            id: "g105_m04",
            name: "氷室零一",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            images: [
                { srcList: ["char/105/Reiichi3.jpg",
                            "char/105/Reiichi.jpg",
                            "char/105/Reiichi2.jpg"], type: "base" },
            ]
        },
        // 守村桜弥
        {
            id: "g105_m05",
            name: "守村桜弥",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            images: [
                { srcList: ["char/105/Sakuya4.jpg",
                            "char/105/Sakuya.jpg",
                            "char/105/Sakuya2.jpg",
                            "char/105/Sakuya3.jpg"], type: "base" },
            ]
        },
        // 三原色
        {
            id: "g105_m06",
            name: "三原色",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            images: [
                { srcList: ["char/105/Shiki3.jpg",
                            "char/105/Shiki.jpg",
                            "char/105/Shiki2.jpg"], type: "base" },
            ]
        },
        // 日比谷渉
        {
            id: "g105_m07",
            name: "日比谷渉",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            images: [
                { srcList: ["char/105/Wataru3.jpg",
                            "char/105/Wataru.jpg",
                            "char/105/Wataru2.jpg"], type: "base" },
            ]
        },
        // 蒼樹千晴
        {
            id: "g105_h01",
            name: "蒼樹千晴",
            gender: "male",
            isHidden: true,
            isFD: false,
            isSub: false,
            images: [
                { srcList: ["char/105/Chiharu4.jpg",
                            "char/105/Chiharu.jpg",
                            "char/105/Chiharu2.jpg",
                            "char/105/Chiharu3.jpg"], type: "base" },      // 默认基础图，始终加载
            ]
        },
        // 天之橋一鶴
        {
            id: "g105_h02",
            name: "天之橋一鶴",
            gender: "male",
            isHidden: true,
            isFD: false,
            isSub: false,
            images: [
                { srcList: ["char/105/Ikkaku2.jpg",
                            "char/105/Ikkaku.jpg"], type: "base" },
            ]
        },
        // 天童壬
        {
            id: "g105_h03",
            name: "天童壬",
            gender: "male",
            isHidden: true,
            isFD: false,
            isSub: false,
            images: [
                { srcList: ["char/105/Jin3.jpg",
                            "char/105/Jin.jpg",
                            "char/105/Jin2.jpg"], type: "base" },
            ]
        },
        // 花椿吾郎
        {
            id: "g105_s01",
            name: "花椿吾郎",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/105/Goro3.jpg",
                            "char/105/Goro2.jpg"], type: "base" }
            ]
        },
        // 須藤瑞希
        {
            id: "g105_s02",
            name: "須藤瑞希",
            gender: "female",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/105/Mizuki3.jpg",
                            "char/105/Mizuki2.jpg"], type: "base" },
            ]
        },
        // 藤井奈津実
        {
            id: "g105_s03",
            name: "藤井奈津実",
            gender: "female",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/105/Natsumi3.jpg",
                            "char/105/Natsumi2.jpg"], type: "base" },
            ]
        },
        // 有沢志穂
        {
            id: "g105_s04",
            name: "有沢志穂",
            gender: "female",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/105/Shiho3.jpg",
                            "char/105/Shiho2.jpg"], type: "base" },
            ]
        },
        // 紺野珠美
        {
            id: "g105_s05",
            name: "紺野珠美",
            gender: "female",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/105/Tamami3.jpg",
                            "char/105/Tamami2.jpg"], type: "base" },
            ]
        },
        // 尽
        {
            id: "g105_s06",
            name: "尽",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/105/Tsukushi3.jpg"], type: "base" },
            ]
        }
    ]
};

// ESModule导出
export { gameData };

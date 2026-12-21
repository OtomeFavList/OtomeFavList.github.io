// ✅已核对信息
// ℹ️配角名未校对/续作内容未汉化/未官中，官中发售后需要修改：游戏名、发售年份、汉化厂商、封面图、info图、角色名
const gameData = {
    id: "game167", // 全局唯一ID，不可重复，如 game001
    name: "遙かなる時空の中で6 DX",
    year: "2019",
    publisher: ["KOEI"],
    cnStudio: "暂无",
    writer: [
        {name:"雨宮うた", lang:"zh"},
        {name:"杉原希", lang:"zh"},
        {name:"仲野うさこ", lang:"zh"},
        {name:"タテマキコ", lang:"ja"}
    ],
    art: [
        {name:"水野十子", lang:"zh"}
    ],
    cover: "game/167.jpg", // 相对路径，游戏封面
    charList: [
        // 高塚梓
        {
            id: "g167_f01",
            name: "高塚梓",
            gender: "female",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/167/Azusa.png"], type: "base" }
            ]
        },
        // ダリウス
        {
            id: "g167_m01",
            name: "ダリウス",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/167/Darius.png"], type: "base" }
            ]
        },
        // 有馬一
        {
            id: "g167_m02",
            name: "有馬一",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/167/Hajime.png"], type: "base" }
            ]
        },
        // コハク
        {
            id: "g167_m03",
            name: "コハク",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/167/Kohaku.png"], type: "base" }
            ]
        },
        // 萩尾九段
        {
            id: "g167_m04",
            name: "萩尾九段",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/167/Kudan.png"], type: "base" }
            ]
        },
        // 本条政虎
        {
            id: "g167_m05",
            name: "本条政虎",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/167/Masatora.png"], type: "base" }
            ]
        },
        // 里谷村雨
        {
            id: "g167_m06",
            name: "里谷村雨",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/167/Murasame.png"], type: "base" }
            ]
        },
        // ルードハーネ
        {
            id: "g167_m07",
            name: "ルードハーネ",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/167/Rudkhane.png"], type: "base" }
            ]
        },
        // 片霧秋兵
        {
            id: "g167_m08",
            name: "片霧秋兵",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/167/Shuuhei.png"], type: "base" }
            ]
        },
        // 萬
        {
            id: "g167_fd01",
            name: "萬",
            gender: "male",
            isHidden: false,
            isFD: true,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/167/Man.png"], type: "base" }
            
        },
        // 藤堂尚哉
        {
            id: "g167_fd02",
            name: "藤堂尚哉",
            gender: "male",
            isHidden: false,
            isFD: true,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/167/Naoya.png"], type: "base" }
            
        },
        // 駒野千代
        {
            id: "g167_s01",
            name: "駒野千代",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/167/Chiyo.png"], type: "base" }
            ]
        },
        // 片霧清四郎
        {
            id: "g167_s02",
            name: "片霧清四郎",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/167/Seishirou.png"], type: "base" }
            ]
        }
    ]
};

// ESModule导出
export { gameData };

// data/games/game040.js
// ✅已核对信息
const gameData = {
    id: "game040", // 全局唯一ID，不可重复
    name: "时钟机关默示录",
    year: "2024",
    publisher: ["Otomate"],
    cnStudio: "JOYOLAND",
    writer: [
        {name:"雨宮うた", lang:"zh"},
        {name:"笹川チエ", lang:"zh"}
    ],
    art: [
        {name:"花羽彩", lang:"zh"}
    ],
    cover: "game/040.jpg",
    charList: [
        // 拉奇娅·菲利茨
        {
            id: "g040_f01",
            name: "拉奇娅·菲利茨",
            gender: "female",
            isHidden: false,
            isFD: false,
            images: [
                { srcList: ["char/040/Latchia.jpg",
                            "char/040/Latchia2.jpg",
                            "char/040/Latchia3.jpg"], type: "base" }
            ]
        },
        // 利亚姆·耶布兰
        {
            id: "g040_m01",
            name: "利亚姆·耶布兰",
            gender: "male",
            isHidden: false,
            isFD: false,
            images: [
                { srcList: ["char/040/Liam.jpg",
                            "char/040/Liam2.jpg",
                            "char/040/Liam3.jpg"], type: "base" }
            ]
        },
        // 库厄特·赫尔特林
        {
            id: "g040_m02",
            name: "库厄特·赫尔特林",
            gender: "male",
            isHidden: false,
            isFD: false,
            images: [
                { srcList: ["char/040/Quat.jpg",
                            "char/040/Quat2.jpg",
                            "char/040/Quat3.jpg"], type: "base" }
            ]
        },
        // 鲁德尔·克洛伊兹
        {
            id: "g040_m03",
            name: "鲁德尔·克洛伊兹",
            gender: "male",
            isHidden: false,
            isFD: false,
            images: [
                { srcList: ["char/040/Rudel.jpg",
                            "char/040/Rudel2.jpg",
                            "char/040/Rudel3.jpg"], type: "base" }
            ]
        },
        // 尤纳卡·基斯贝尔特
        {
            id: "g040_m04",
            name: "尤纳卡·基斯贝尔特",
            gender: "male",
            isHidden: false,
            isFD: false,
            images: [
                { srcList: ["char/040/Unka.jpg",
                            "char/040/Unka2.jpg",
                            "char/040/Unka3.jpg"], type: "base" }
            ]
        },
        // 吉尔·哈尼什
        {
            id: "g040_m05",
            name: "吉尔·哈尼什",
            gender: "male",
            isHidden: false,
            isFD: false,
            images: [
                { srcList: ["char/040/Zir.jpg",
                            "char/040/Zir2.jpg",
                            "char/040/Zir3.jpg"], type: "base" }
            ]
        },
        // 加奈特
        {
            id: "g040_h01",
            name: "加奈特",
            gender: "male",
            isHidden: true,
            isFD: false,
            isSub: true,
            images: [
                { srcList: ["char/040/Gannet.jpg"], type: "base" }
            ]
        },
        // 安柏·克洛伊兹
        {
            id: "g040_s01",
            name: "安柏·克洛伊兹",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/040/Ambeu.jpg"], type: "base" }
            ]
        },
        // 卡尔塞德·赫尔特林
        {
            id: "g040_s02",
            name: "卡尔塞德·赫尔特林",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/040/Chelced.jpg"], type: "base" }
            ]
        },
        // 小啾
        {
            id: "g040_s03",
            name: "小啾",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/040/Cue.jpg"], type: "base" }
            ]
        },
        // 可莉诺·基斯贝尔特
        {
            id: "g040_s04",
            name: "可莉诺·基斯贝尔特",
            gender: "female",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/040/Elina.jpg"], type: "base" }
            ]
        },
        // 奥利文·克洛伊兹
        {
            id: "g040_s05",
            name: "奥利文·克洛伊兹",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/040/Oliuine.jpg"], type: "base" }
            ]
        }
    ]
};

// ESModule导出
export { gameData };

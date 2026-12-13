// ✅已核对信息
// ℹ️未官中，官中发售后需要修改：游戏名、发售年份、汉化厂商、封面图、info图、角色名
const gameData = {
    id: "game154", // 全局唯一ID，不可重复，如 game001
    name: "MIX DUNK -KING OF BASKETBALL-",
    year: "2026",
    publisher: ["Otomate"],
    cnStudio: "暂无",
    writer: [
        {name:"山根敬洋", lang:"zh"},
        {name:"高山莉奈", lang:"zh"},
        {name:"亀山来海", lang:"zh"},
        {name:"株式会社テンダゲームス", lang:"zh"},
        {name:"シナリオチーム", lang:"ja"},
    ],
    art: [
        {name:"中村龍徳", lang:"zh"}
    ],
    cover: "game/154.jpg", // 相对路径，游戏封面
    charList: [
        // 志ノ原青空
        {
            id: "g154_f01",
            name: "志ノ原青空",
            gender: "female",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/154/Sora.png",
                            "char/154/Sora2.png",
                            "char/154/Sora3.jpg",
                            "char/154/Sora4.jpg",
                            "char/154/Sora5.png",
                            "char/154/Sora6.png"], type: "base" }
            ]
        },
        // 倉野グレン
        {
            id: "g154_m01",
            name: "倉野グレン",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/154/Glen.png",
                            "char/154/Glen2.png",
                            "char/154/Glen3.jpg",
                            "char/154/Glen4.jpg",
                            "char/154/Glen5.png",
                            "char/154/Glen6.png",
                            "char/154/Glen7.jpg",
                            "char/154/Glen8.jpg"], type: "base" }
            ]
        },
        // 新起生絃
        {
            id: "g154_m02",
            name: "新起生絃",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/154/Izuru.png",
                            "char/154/Izuru2.png",
                            "char/154/Izuru3.jpg",
                            "char/154/Izuru4.jpg",
                            "char/154/Izuru5.png",
                            "char/154/Izuru6.png",
                            "char/154/Izuru7.jpg",
                            "char/154/Izuru8.jpg"], type: "base" }
            ]
        },
        // 神郷圭碁
        {
            id: "g154_m03",
            name: "神郷圭碁",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/154/Keigo.png",
                            "char/154/Keigo2.png",
                            "char/154/Keigo3.jpg",
                            "char/154/Keigo4.jpg",
                            "char/154/Keigo5.png",
                            "char/154/Keigo6.png",
                            "char/154/Keigo7.jpg",
                            "char/154/Keigo8.jpg"], type: "base" }
            ]
        },
        // 玖保田樹
        {
            id: "g154_m04",
            name: "玖保田樹",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/154/Miki.png",
                            "char/154/Miki2.png",
                            "char/154/Miki3.jpg",
                            "char/154/Miki4.jpg",
                            "char/154/Miki5.png",
                            "char/154/Miki6.png",
                            "char/154/Miki7.jpg",
                            "char/154/Miki8.jpg"], type: "base" }
            ]
        },
        // 中衣遊哉
        {
            id: "g154_m05",
            name: "中衣遊哉",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/154/Yuya.png",
                            "char/154/Yuya2.png",
                            "char/154/Yuya3.jpg",
                            "char/154/Yuya4.jpg",
                            "char/154/Yuya5.png",
                            "char/154/Yuya6.png",
                            "char/154/Yuya7.jpg",
                            "char/154/Yuya8.jpg"], type: "base" }
            ]
        },
        // 藍元グラディス
        {
            id: "g154_s01",
            name: "藍元グラディス",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/154/Gladys.png"], type: "base" }
            ]
        },
        // 諏藤克旗
        {
            id: "g154_s02",
            name: "諏藤克旗",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/154/Katsuki.png"], type: "base" }
            ]
        },
        // 惣澄諒人
        {
            id: "g154_s03",
            name: "惣澄諒人",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/154/Makoto.png"], type: "base" }
            ]
        },
        // 染河夏実
        {
            id: "g154_s04",
            name: "染河夏実",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/154/Natsumi.png"], type: "base" }
            ]
        },
        // ロウル
        {
            id: "g154_s05",
            name: "ロウル",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/154/Raul.jpg",
                            "char/154/Raul2.jpg"], type: "base" }
            ]
        },
        // 竹盛紗栄子
        {
            id: "g154_s06",
            name: "竹盛紗栄子",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/154/Saeko.png"], type: "base" }
            ]
        },
        // 相羽星花
        {
            id: "g154_s07",
            name: "相羽星花",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/154/Seika.png"], type: "base" }
            ]
        },
        // 桜谷俊輔
        {
            id: "g154_s08",
            name: "桜谷俊輔",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/154/Shunsuke.png"], type: "base" }
            ]
        },
        // 室詠辰
        {
            id: "g154_s09",
            name: "室詠辰",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/154/Tatsu.png"], type: "base" }
            ]
        },
        // 綿瀬朋世
        {
            id: "g154_s10",
            name: "綿瀬朋世",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/154/Tomohisa.png"], type: "base" }
            ]
        },
        // 玖保田悠時
        {
            id: "g154_s11",
            name: "玖保田悠時",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/154/Yuji.png"], type: "base" }
            ]
        }
    ]
};

// ESModule导出
export { gameData };

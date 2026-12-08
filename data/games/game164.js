// ✅已核对信息
// ℹ️未官中，官中发售后需要修改：游戏名、发售年份、汉化厂商、封面图、info图、角色名
const gameData = {
    id: "game164", // 全局唯一ID，不可重复，如 game001
    name: "源狼 GENROH",
    year: "2012",
    publisher: ["Otomate"],
    cnStudio: "暂无",
    writer: [
        {name:"高瀬美恵", lang:"zh"},
        {name:"吉野貴環", lang:"zh"}
    ],
    art: [
        {name:"中村龍徳", lang:"zh"}
    ],
    cover: "game/164.jpg", // 相对路径，游戏封面
    charList: [
        // 沙耶
        {
            id: "g164_f01",
            name: "沙耶",
            gender: "female",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/164/Saya.png",
                            "char/164/Saya2.png"], type: "base" }
            ]
        },
        // 武蔵坊弁慶
        {
            id: "g164_m01",
            name: "武蔵坊弁慶",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/164/Benkei.png"], type: "base" }
            ]
        },
        // 琥太郎
        {
            id: "g164_m02",
            name: "琥太郎",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/164/Kotarou.png"], type: "base" }
            ]
        },
        // 御影
        {
            id: "g164_m03",
            name: "御影",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/164/Mikage.png"], type: "base" }
            ]
        },
        // 佐藤忠信
        {
            id: "g164_m04",
            name: "佐藤忠信",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/164/Tadanobu.png"], type: "base" }
            ]
        },
        // 佐藤継信
        {
            id: "g164_m05",
            name: "佐藤継信",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/164/Tsugunobu.png"], type: "base" }
            ]
        },
        // 源義経
        {
            id: "g164_m06",
            name: "源義経",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/164/Yoshitsune.png"], type: "base" }
            ]
        },
        // 平敦盛
        {
            id: "g164_s01",
            name: "平敦盛",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/164/Atsumori.png"], type: "base" }
            ]
        },
        // 千鳥
        {
            id: "g164_s02",
            name: "千鳥",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/164/Chidori.png"], type: "base" }
            ]
        },
        // 白雲
        {
            id: "g164_s03",
            name: "白雲",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/164/Hakuen.png"], type: "base" }
            ]
        },
        // 藤原秀衡
        {
            id: "g164_s04",
            name: "藤原秀衡",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/164/Hidehira.png"], type: "base" }
            ]
        },
        // 後白河法皇
        {
            id: "g164_s05",
            name: "後白河法皇",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/164/Houou.png"], type: "base" }
            ]
        },
        // 平清盛
        {
            id: "g164_s06",
            name: "平清盛",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/164/Kiyomori.png"], type: "base" }
            ]
        },
        // 藤原国衡
        {
            id: "g164_s07",
            name: "藤原国衡",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/164/Kunihara.png"], type: "base" }
            ]
        },
        // 吉次信高
        {
            id: "g164_s08",
            name: "吉次信高",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/164/Nobutaka.png"], type: "base" }
            ]
        },
        // 平教経
        {
            id: "g164_s09",
            name: "平教経",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/164/Noritsune.png"], type: "base" }
            ]
        },
        // 平知盛
        {
            id: "g164_s10",
            name: "平知盛",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/164/Tomomori.png"], type: "base" }
            ]
        },
        // 八重
        {
            id: "g164_s11",
            name: "八重",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/164/Yae.png"], type: "base" }
            ]
        },
        // 藤原泰衡
        {
            id: "g164_s12",
            name: "藤原泰衡",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/164/Yasuhira.png"], type: "base" }
            ]
        },
        // 源頼朝
        {
            id: "g164_s13",
            name: "源頼朝",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/164/Yoritomo.png"], type: "base" }
            ]
        }
    ]
};

// ESModule导出
export { gameData };

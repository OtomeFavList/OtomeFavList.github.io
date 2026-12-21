// ✅已核对信息
// ℹ️配角名未校对/续作内容未汉化/未官中，官中发售后需要修改：游戏名、发售年份、汉化厂商、封面图、info图、角色名
const gameData = {
    id: "game168", // 全局唯一ID，不可重复，如 game001
    name: "遙かなる時空の中で5",
    year: "2011",
    publisher: ["KOEI"],
    cnStudio: "暂无",
    writer: [
        {name:"上田聡子", lang:"zh"},
        {name:"筒井麻海", lang:"zh"},
        {name:"杉原希", lang:"zh"},
        {name:"中村美沙", lang:"zh"},
        {name:"下村恭子", lang:"zh"},
        {name:"亀井美幸", lang:"zh"},
        {name:"中村怜子", lang:"zh"},
        {name:"前野翔", lang:"zh"},
        {name:"千田愛美", lang:"zh"},
    ],
    art: [
        {name:"水野十子", lang:"zh"}
    ],
    cover: "game/168.png", // 相对路径，游戏封面
    charList: [
        // 蓮水ゆき
        {
            id: "g168_f01",
            name: "蓮水ゆき",
            gender: "female",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/168/Yuki.jpg",
                            "char/168/Yuki2.jpg"], type: "base" },
            ]
        },
        // 天海
        {
            id: "g168_m01",
            name: "天海",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/168/Amami.jpg"], type: "base" }
            ]
        },
        // チナミ
        {
            id: "g168_m02",
            name: "チナミ",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/168/Chinami.jpg",
                            "char/168/Chinami2.jpg"], type: "base" }
            ]
        },
        // アーネスト·サトウ
        {
            id: "g168_m03",
            name: "アーネスト·サトウ",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/168/Ernest.jpg",
                            "char/168/Ernest2.jpg"], type: "base" }
            ]
        },
        // 福地桜智
        {
            id: "g168_m04",
            name: "福地桜智",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/168/Ouchi.jpg",
                            "char/168/Ouchi2.jpg"], type: "base" }
            ]
        },
        // 坂本龍馬
        {
            id: "g168_m05",
            name: "坂本龍馬",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/168/Ryouma.jpg",
                            "char/168/Ryouma2.jpg"], type: "base" }
            ]
        },
        // 高杉晋作
        {
            id: "g168_m06",
            name: "高杉晋作",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/168/Shinsaku.jpg",
                            "char/168/Shinsaku2.jpg"], type: "base" }
            ]
        },
        // 桐生瞬
        {
            id: "g168_m07",
            name: "桐生瞬",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/168/Shun.jpg",
                            "char/168/Shun2.jpg"], type: "base" }
            ]
        },
        // 沖田総司
        {
            id: "g168_m08",
            name: "沖田総司",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/168/Souji.jpg",
                            "char/168/Souji2.jpg"], type: "base" }
            ]
        },
        // 小松帯刀
        {
            id: "g168_m09",
            name: "小松帯刀",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/168/Tatewaki.jpg",
                            "char/168/Tatewaki2.jpg"], type: "base" }
            ]
        },
        // リンドウ
        {
            id: "g168_fd01",
            name: "リンドウ",
            gender: "male",
            isHidden: false,
            isFD: true,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/168/Rindou.jpg"], type: "base" }
            
        },
        // 桐生祟
        {
            id: "g168_fd02",
            name: "桐生祟",
            gender: "male",
            isHidden: false,
            isFD: true,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/168/Sou.jpg"], type: "base" }
            
        },
        // 白虎
        {
            id: "g168_s01",
            name: "白虎",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/168/Byakko.jpg"], type: "base" }
            ]
        },
        // 玄武
        {
            id: "g168_s02",
            name: "玄武",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/168/Genbu.jpg"], type: "base" }
            ]
        },
        // 近藤勇
        {
            id: "g168_s03",
            name: "近藤勇",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/168/Isami.jpg"], type: "base" }
            ]
        },
        // 勝海舟
        {
            id: "g168_s04",
            name: "勝海舟",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/168/Kaishu.jpg"], type: "base" }
            ]
        },
        // 桂小五郎
        {
            id: "g168_s05",
            name: "桂小五郎",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/168/Kogorou.jpg"], type: "base" }
            ]
        },
        // マコト
        {
            id: "g168_s06",
            name: "マコト",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/168/Makodo.jpg"], type: "base" }
            ]
        },
        // 八雲都
        {
            id: "g168_s07",
            name: "八雲都",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/168/Miyako.jpg"], type: "base" }
            ]
        },
        // 西鄉隆盛
        {
            id: "g168_s08",
            name: "西鄉隆盛",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/168/Ryusei.jpg"], type: "base" }
            ]
        },
        // 青龍
        {
            id: "g168_s09",
            name: "青龍",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/168/Seiryuu.jpg"], type: "base" }
            ]
        },
        // 中岡慎太郎
        {
            id: "g168_s10",
            name: "中岡慎太郎",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/168/Shintaro.jpg"], type: "base" }
            ]
        },
        // 朱雀
        {
            id: "g168_s11",
            name: "朱雀",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/168/Suzaku.jpg"], type: "base" }
            ]
        },
        // 土方歲三
        {
            id: "g168_s12",
            name: "土方歲三",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/168/Toshizo.jpg"], type: "base" }
            ]
        }
    ]
};

// ESModule导出
export { gameData };

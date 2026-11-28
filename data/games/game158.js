// ✅已核对信息
// ℹ️配角名未校对/续作内容未汉化/未官中，官中发售后需要修改：游戏名、发售年份、汉化厂商、封面图、info图、角色名
const gameData = {
    id: "game158", // 全局唯一ID，不可重复，如 game001
    name: "プリンス·オブ·ストライド",
    year: "2015",
    publisher: ["電撃Girl's Style","角川ゲームス"],
    cnStudio: "暂无",
    writer: [
        {name:"神城咲弥", lang:"zh"},
        {name:"株式会社エレファンテ", lang:"zh"}
    ],
    art: [
        {name:"FiFS", lang:"ja"}
    ],
    cover: "game/158.jpg", // 相对路径，游戏封面
    charList: [
        // 桜井菜々
        {
            id: "g158_f01",
            name: "桜井菜々",
            gender: "female",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/158/Nana.png",
                            "char/158/Nana2.png",
                            "char/158/Nana3.png"], type: "base" },
            ]
        },
        // 藤原尊
        {
            id: "g158_m01",
            name: "藤原尊",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/158/Takeru.png",
                            "char/158/Takeru2.png",
                            "char/158/Takeru3.png"], type: "base" }
            ]
        },
        // 支倉ヘース
        {
            id: "g158_m02",
            name: "支倉ヘース",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/158/Heath.png",
                            "char/158/Heath2.png",
                            "char/158/Heath3.png"], type: "base" }
            ]
        },
        // 小日向穂積
        {
            id: "g158_m03",
            name: "小日向穂積",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/158/Hozumi.png",
                            "char/158/Hozumi2.png",
                            "char/158/Hozumi3.png"], type: "base" }
            ]
        },
        // 久我恭介
        {
            id: "g158_m04",
            name: "久我恭介",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/158/Kyosuke.png",
                            "char/158/Kyosuke2.png",
                            "char/158/Kyosuke3.png"], type: "base" }
            ]
        },
        // 諏訪怜治
        {
            id: "g158_m05",
            name: "諏訪怜治",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/158/Reiji.png",
                            "char/158/Reiji2.png",
                            "char/158/Reiji3.png",
                            "char/158/Reiji4.png"], type: "base" }
            ]
        },
        // 八神陸
        {
            id: "g158_m06",
            name: "八神陸",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/158/Riku.png",
                            "char/158/Riku2.png",
                            "char/158/Riku3.png"], type: "base" }
            ]
        },
        // 此村朱己
        {
            id: "g158_s01",
            name: "此村朱己",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/158/Akemi.png"], type: "base" }
            ]
        },
        // 間瀨暁嗣
        {
            id: "g158_s02",
            name: "間瀨暁嗣",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/158/Akitsugu.png"], type: "base" }
            ]
        },
        // 維田天
        {
            id: "g158_s03",
            name: "維田天",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/158/Amatsu.png"], type: "base" }
            ]
        },
        // 嶋葵
        {
            id: "g158_s04",
            name: "嶋葵",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/158/Aoi.png"], type: "base" }
            ]
        },
        // 鮫島改
        {
            id: "g158_s05",
            name: "鮫島改",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/158/Arata.png"], type: "base" }
            ]
        },
        // 黛遊馬
        {
            id: "g158_s06",
            name: "黛遊馬",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/158/Asuma.png",
                            "char/158/Asuma2.png",
                            "char/158/Asuma3.png",
                            "char/158/Asuma4.png"], type: "base" }
            ]
        },
        // 門脇歩
        {
            id: "g158_s07",
            name: "門脇歩",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/158/Ayumu.png",
                            "char/158/Ayumu2.png",
                            "char/158/Ayumu3.png"], type: "base" }
            ]
        },
        // 千代松万太郎
        {
            id: "g158_s08",
            name: "千代松万太郎",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/158/Bantarou.png",
                            "char/158/Bantarou2.png",
                            "char/158/Bantarou3.png",
                            "char/158/Bantarou4.png"], type: "base" }
            ]
        },
        // 逢沢睦史
        {
            id: "g158_s09",
            name: "逢沢睦史",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/158/Chikashi.png"], type: "base" }
            ]
        },
        // 壇悠次郎
        {
            id: "g158_s10",
            name: "壇悠次郎",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/158/Dan.png"], type: "base" }
            ]
        },
        // 宇都宮博
        {
            id: "g158_s11",
            name: "宇都宮博",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/158/Den.png"], type: "base" }
            ]
        },
        // 支倉ダイアン
        {
            id: "g158_s12",
            name: "支倉ダイアン",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/158/Diane.png"], type: "base" }
            ]
        },
        // 五関豪人
        {
            id: "g158_s13",
            name: "五関豪人",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/158/Gouto.png"], type: "base" }
            ]
        },
        // 五十公野哉
        {
            id: "g158_s14",
            name: "五十公野哉",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/158/Hajime.png"], type: "base" }
            ]
        },
        // 針ヶ谷久人
        {
            id: "g158_s15",
            name: "針ヶ谷久人",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/158/Hisato.png"], type: "base" }
            ]
        },
        // 益成一騎
        {
            id: "g158_s16",
            name: "益成一騎",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/158/Ikki.png"], type: "base" }
            ]
        },
        // 桜井譲
        {
            id: "g158_s17",
            name: "桜井譲",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/158/Joe.png"], type: "base" }
            ]
        },
        // 奥村楓
        {
            id: "g158_s18",
            name: "奥村楓",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/158/Kaede.png",
                            "char/158/Kaede2.png",
                            "char/158/Kaede3.png",
                            "char/158/Kaede4.png"], type: "base" }
            ]
        },
        // 黒部加紋
        {
            id: "g158_s19",
            name: "黒部加紋",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/158/Kamon.png"], type: "base" }
            ]
        },
        // 戶丸寬助
        {
            id: "g158_s20",
            name: "戶丸寬助",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/158/Kansuke.png"], type: "base" }
            ]
        },
        // 獅子原馨
        {
            id: "g158_s21",
            name: "獅子原馨",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/158/Kaoru.png"], type: "base" }
            ]
        },
        // 山根勝司
        {
            id: "g158_s22",
            name: "山根勝司",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/158/Katsuji.png"], type: "base" }
            ]
        },
        // 颯田佳月
        {
            id: "g158_s23",
            name: "颯田佳月",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/158/Kazuki.png"], type: "base" }
            ]
        },
        // 鴨田慶
        {
            id: "g158_s24",
            name: "鴨田慶",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/158/Kei.png"], type: "base" }
            ]
        },
        // 柿倉健吾
        {
            id: "g158_s25",
            name: "柿倉健吾",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/158/Kengo.png"], type: "base" }
            ]
        },
        // 相良潔
        {
            id: "g158_s26",
            name: "相良潔",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/158/Kiyoshi.png"], type: "base" }
            ]
        },
        // 鷲見紀世斗
        {
            id: "g158_s27",
            name: "鷲見紀世斗",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/158/Kiyoto.png"], type: "base" }
            ]
        },
        // 小日向光
        {
            id: "g158_s28",
            name: "小日向光",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/158/Kohinata.png"], type: "base" }
            ]
        },
        // 高原耕一
        {
            id: "g158_s29",
            name: "高原耕一",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/158/Koichi.png"], type: "base" }
            ]
        },
        // 小日向心
        {
            id: "g158_s30",
            name: "小日向心",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/158/Kokoro.png"], type: "base" }
            ]
        },
        // 安堂久仁雄
        {
            id: "g158_s31",
            name: "安堂久仁雄",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/158/Kunio.png"], type: "base" }
            ]
        },
        // 閑野誠
        {
            id: "g158_s32",
            name: "閑野誠",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/158/Makato.png"], type: "base" }
            ]
        },
        // 青葉南平
        {
            id: "g158_s33",
            name: "青葉南平",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/158/Nampei.png"], type: "base" }
            ]
        },
        // 長塚乃彦
        {
            id: "g158_s34",
            name: "長塚乃彦",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/158/Nobuhiko.png"], type: "base" }
            ]
        },
        // 雨森蓮侍
        {
            id: "g158_s35",
            name: "雨森蓮侍",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/158/Renji.png"], type: "base" }
            ]
        },
        // 河原崎莉子
        {
            id: "g158_s36",
            name: "河原崎莉子",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/158/Riko.png"], type: "base" }
            ]
        },
        // 五十公野了
        {
            id: "g158_s37",
            name: "五十公野了",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/158/Ryo.png"], type: "base" }
            ]
        },
        // さくらちゃん
        {
            id: "g158_s38",
            name: "さくらちゃん",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/158/Sakura.png"], type: "base" }
            ]
        },
        // 支倉ショーナ
        {
            id: "g158_s39",
            name: "支倉ショーナ",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/158/Shauna.png"], type: "base" }
            ]
        },
        // 堂園志貴
        {
            id: "g158_s40",
            name: "堂園志貴",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/158/Shiki.png"], type: "base" }
            ]
        },
        // 伊泉忍
        {
            id: "g158_s40",
            name: "伊泉忍",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/158/Shinobu.png"], type: "base" }
            ]
        },
        // 湊柊護
        {
            id: "g158_s41",
            name: "湊柊護",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/158/Shugo.png"], type: "base" }
            ]
        },
        // 真島竣
        {
            id: "g158_s42",
            name: "真島竣",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/158/Shun.png"], type: "base" }
            ]
        },
        // 黛静馬
        {
            id: "g158_s43",
            name: "黛静馬",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/158/Sizuma.png",
                            "char/158/Sizuma2.png",
                            "char/158/Sizuma3.png",
                            "char/158/Sizuma4.png"], type: "base" }
            ]
        },
        // 永福武志
        {
            id: "g158_s44",
            name: "永福武志",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/158/Takeshi.png"], type: "base" }
            ]
        },
        // 妹尾匡
        {
            id: "g158_s45",
            name: "妹尾匡",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/158/Tasuku.png",
                            "char/158/Tasuku2.png",
                            "char/158/Tasuku3.png",
                            "char/158/Tasuku4.png"], type: "base" }
            ]
        },
        // 新飯田輝実
        {
            id: "g158_s46",
            name: "新飯田輝実",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/158/Terumi.png"], type: "base" }
            ]
        },
        // 蜂屋鉄
        {
            id: "g158_s47",
            name: "蜂屋鉄",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/158/Tetsu.png"], type: "base" }
            ]
        },
        // 八神巴
        {
            id: "g158_s48",
            name: "八神巴",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/158/Tomoe.png"], type: "base" }
            ]
        },
        // 夏凪瞳弥
        {
            id: "g158_s49",
            name: "夏凪瞳弥",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/158/Toya.png"], type: "base" }
            ]
        },
        // 鴨田侑
        {
            id: "g158_s50",
            name: "鴨田侑",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/158/Yu.png"], type: "base" }
            ]
        },
        // 小日向勇気
        {
            id: "g158_s51",
            name: "小日向勇気",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/158/Yuki.png"], type: "base" }
            ]
        },
        // 姫宮悠李
        {
            id: "g158_s52",
            name: "姫宮悠李",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/158/Yuri.png"], type: "base" }
            ]
        },
        // 碓氷光
        {
            id: "g158_s53",
            name: "碓氷光",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/158/Hikari.png"], type: "base" }
            ]
        }
    ]
};

// ESModule导出
export { gameData };

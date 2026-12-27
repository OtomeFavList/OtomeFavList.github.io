// data/games/game022.js
// ⚠️已核对信息，立绘未重置
const gameData = {
    id: "game022", // 全局唯一ID，不可重复
    name: "CharadeManiacs 异世界配信：谎言与真实",
    year: "2023",
    publisher: ["Otomate"],
    cnStudio: "JSD",
    writer: [
        {name:"雨宮うた", lang:"zh"},
        {name:"織原あやの", lang:"zh"}
    ],
    art: [
        {name:"悌太", lang:"zh"}
    ],
    cover: "game/022.jpg",
    charList: [
        // 濑名阳爱
        {
            id: "g022_f01",
            name: "濑名阳爱",
            gender: "female",
            isHidden: false,
            isFD: false,
            images: [
                { srcList: ["char/022/Hiyori.jpg",
                            "char/022/Hiyori2.jpg",
                            "char/022/Hiyori3.jpg"], type: "base" }
            ]
        },
        // 陀宰明
        {
            id: "g022_m01",
            name: "陀宰明",
            gender: "male",
            isHidden: false,
            isFD: false,
            images: [
                { srcList: ["char/022/Dazai.jpg",
                            "char/022/Dazai2.jpg",
                            "char/022/Dazai3.jpg",
                            "char/022/Dazai4.jpg"], type: "base" }
            ]
        },
        // 获端圭人
        {
            id: "g022_m02",
            name: "获端圭人",
            gender: "male",
            isHidden: false,
            isFD: false,
            images: [
                { srcList: ["char/022/Ebana.jpg",
                            "char/022/Ebana2.jpg",
                            "char/022/Ebana3.jpg",
                            "char/022/Ebana4.jpg"], type: "base" }
            ]
        },
        // 双巳椋一
        {
            id: "g022_m03",
            name: "双巳椋一",
            gender: "male",
            isHidden: false,
            isFD: false,
            images: [
                { srcList: ["char/022/Futami.jpg",
                            "char/022/Futami2.jpg",
                            "char/022/Futami3.jpg",
                            "char/022/Futami4.jpg"], type: "base" }
            ]
        },
        // 废寺拓海
        {
            id: "g022_m04",
            name: "废寺拓海",
            gender: "male",
            isHidden: false,
            isFD: false,
            images: [
                { srcList: ["char/022/Haiji.jpg",
                            "char/022/Haiji2.jpg",
                            "char/022/Haiji3.jpg",
                            "char/022/Haiji4.jpg"], type: "base" }
            ]
        },
        // 射落水树
        {
            id: "g022_m05",
            name: "射落水树",
            gender: "male",
            isHidden: false,
            isFD: false,
            images: [
                { srcList: ["char/022/Iochi.jpg",
                            "char/022/Iochi2.jpg",
                            "char/022/Iochi3.jpg",
                            "char/022/Iochi4.jpg"], type: "base" }
            ]
        },
        // 明濑境也
        {
            id: "g022_m06",
            name: "明濑境也",
            gender: "male",
            isHidden: false,
            isFD: false,
            images: [
                { srcList: ["char/022/Kyouya.jpg",
                            "char/022/Kyouya2.jpg",
                            "char/022/Kyouya3.jpg",
                            "char/022/Kyouya4.jpg"], type: "base" }
            ]
        },
        // 茅裂镇
        {
            id: "g022_m07",
            name: "茅裂镇",
            gender: "male",
            isHidden: false,
            isFD: false,
            images: [
                { srcList: ["char/022/Mamoru.jpg",
                            "char/022/Mamoru2.jpg",
                            "char/022/Mamoru3.jpg",
                            "char/022/Mamoru4.jpg"], type: "base" }
            ]
        },
        // 凝部奏汰
        {
            id: "g022_m08",
            name: "凝部奏汰",
            gender: "male",
            isHidden: false,
            isFD: false,
            images: [
                { srcList: ["char/022/Souta.jpg",
                            "char/022/Souta2.jpg",
                            "char/022/Souta3.jpg",
                            "char/022/Souta4.jpg"], type: "base" }
            ]
        },
        // 万城灯星
        {
            id: "g022_m09",
            name: "万城灯星",
            gender: "male",
            isHidden: false,
            isFD: false,
            images: [
                { srcList: ["char/022/Tomose.jpg",
                            "char/022/Tomose2.jpg",
                            "char/022/Tomose3.jpg",
                            "char/022/Tomose4.jpg"], type: "base" }
            ]
        },
        // 导演
        {
            id: "g022_s01",
            name: "导演",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/022/Director.jpg"], type: "base" }
            ]
        }
    ]
};

// ESModule导出
export { gameData };

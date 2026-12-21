// 单个游戏独立数据模板，新版ESModule
// 图片路径采用相对路径格式，网页渲染时由 main.js 的 getWebImageUrl 拼接为 R2 完整 URL
// Canvas 导出时由 export-canvas-render.js 的 convertR2ToJsDelivr 拼接为 jsDelivr URL
// ✅已核对信息
// ⚠️已核对信息/未发售官网信息未完善/编剧、原画信息不确切/未完善，FD内容未添加/FD官网差分未制作/续作官网差分未制作/立绘差分未制作/立绘未重置/配角未添加/封面不清晰
// ℹ️配角名未校对/续作内容未汉化/未官中，官中发售后需要修改：游戏名、发售年份、汉化厂商、封面图、info图、角色名
const gameData = {
    id: "game1", // 全局唯一ID，不可重复，如 game001
    name: "示例乙女游戏",
    year: "20",
    publisher: ["原发行商/品牌"],
    cnStudio: "汉化厂商",
    writer: [
        {name:"中文编剧", lang:"zh"},
        {name:"日文编剧", lang:"ja"},
        {name:"英文编剧", lang:"en"}
    ],
    art: [
        {name:"中文原画", lang:"zh"},
        {name:"日文原画", lang:"ja"},
        {name:"英文原画", lang:"en"}
    ],
    cover: "game/1.jpg", // 相对路径，游戏封面
    charList: [
        // 女主模板 female
        {
            id: "g1_f01",
            name: "女主A",
            hiddenName: ["隐藏真名1","隐藏真名2"],    // 补丁新增：可选，不写则无隐藏名
            fdName: ["FD新增名1","FD新增名2"],    // 补丁新增：可选，不写则无FD名
            gender: "female",
            isHidden: false,    // true=隐藏角色，开关控制是否展示该角色
            isFD: false,    // true=续作/FD新增角色，开关控制是否展示该角色
            isSub: false,    // true=配角，开关控制是否展示该角色
            isFdSub: false,    // true=续作/FD新增配角，开关控制是否展示该角色
            images: [
                { srcList: ["char/1/.png",
                            "char/1/2.png"], type: "base" },      // 默认基础图，始终加载
                { srcList: ["char/1/3.png"], type: "hidden" },     // 需要开启隐藏角色开关才展示的图片
                { srcList: ["char/1/4.png"], type: "fd" },          // 需要开启FD开关才展示的图片
                { srcList: ["char/1/5.png"], type: "hidden-fd" }   // 开启隐藏开关或FD开关展示的图片
            ]
        },
        // CP女主模板 female
        {
            id: "g1_f01",
            name: "女主A",
            hiddenName: ["隐藏真名1","隐藏真名2"],    // 补丁新增：可选，不写则无隐藏名
            fdName: ["FD新增名1","FD新增名2"],    // 补丁新增：可选，不写则无FD名
            gender: "female",
            isHidden: false,    // true=隐藏角色，开关控制是否展示该角色
            isFD: false,    // true=续作/FD新增角色，开关控制是否展示该角色
            isSub: false,    // true=配角，开关控制是否展示该角色
            isFdSub: false,    // true=续作/FD新增配角，开关控制是否展示该角色
            cpOnlyFemale: true,  // 仅在CP模式作为女主出现，普通模式不显示
            images: [
                { srcList: ["char/1/.png",
                            "char/1/2.png"], type: "base" },      // 默认基础图，始终加载
                { srcList: ["char/1/3.png"], type: "hidden" },     // 需要开启隐藏角色开关才展示的图片
                { srcList: ["char/1/4.png"], type: "fd" },          // 需要开启FD开关才展示的图片
                { srcList: ["char/1/5.png"], type: "hidden-fd" }   // 开启隐藏开关或FD开关展示的图片
            ]
        },
        // 普通可攻略男主 male
        {
            id: "g1_m01",
            name: "男主1",
            hiddenName: ["隐藏真名1","隐藏真名2"],    // 补丁新增：可选，不写则无隐藏名
            fdName: ["FD新增名1","FD新增名2"],    // 补丁新增：可选，不写则无FD名
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/1/.png",
                            "char/1/2.png"], type: "base" },
                { srcList: ["char/1/3.png"], type: "hidden" },
                { srcList: ["char/1/4.png"], type: "fd" },
                { srcList: ["char/1/5.png"], type: "hidden-fd" }
            ]
        },
        // 普通可攻略男主 male
        {
            id: "g1_m02",
            name: "男主2",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/1/.png",
                            "char/1/2.png"], type: "base" },
                { srcList: ["char/1/3.png"], type: "hidden" },
                { srcList: ["char/1/4.png"], type: "fd" },
                { srcList: ["char/1/5.png"], type: "hidden-fd" }
            ]
        },
        // 普通可攻略男主 male
        {
            id: "g1_m03",
            name: "男主3",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/1/.png",
                            "char/1/2.png"], type: "base" },
                { srcList: ["char/1/3.png"], type: "hidden" },
                { srcList: ["char/1/4.png"], type: "fd" },
                { srcList: ["char/1/5.png"], type: "hidden-fd" }
            ]
        },
        // 普通可攻略男主 male
        {
            id: "g1_m04",
            name: "男主4",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/1/.png",
                            "char/1/2.png"], type: "base" },
                { srcList: ["char/1/3.png"], type: "hidden" },
                { srcList: ["char/1/4.png"], type: "fd" },
                { srcList: ["char/1/5.png"], type: "hidden-fd" }
            ]
        },
        // 普通可攻略男主 male
        {
            id: "g1_m05",
            name: "男主5",
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/1/.png",
                            "char/1/2.png"], type: "base" },
                { srcList: ["char/1/3.png"], type: "hidden" },
                { srcList: ["char/1/4.png"], type: "fd" },
                { srcList: ["char/1/5.png"], type: "hidden-fd" }
            ]
        },
        // 隐藏角色（isHidden=true → 开关开启才显示整个角色卡片）
        {
            id: "g1_h01",
            name: "隐藏攻略角色",
            hiddenName: ["隐藏真名1","隐藏真名2"],    // 补丁新增：可选，不写则无隐藏名
            fdName: ["FD新增名1","FD新增名2"],    // 补丁新增：可选，不写则无FD名
            gender: "male",
            isHidden: true,
            isFD: false,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/1/.png"], type: "base" }
            ]
        },
        // 续作FD限定角色（isFD=true → FD开关开启才显示整个角色卡片）
        {
            id: "g1_fd01",
            name: "续作FD新增角色",
            hiddenName: ["隐藏真名1","隐藏真名2"],    // 补丁新增：可选，不写则无隐藏名
            fdName: ["FD新增名1","FD新增名2"],    // 补丁新增：可选，不写则无FD名
            gender: "male",
            isHidden: false,
            isFD: true,
            isSub: false,
            isFdSub: false,
            images: [
                { srcList: ["char/1/.png"], type: "base" }
            ]
        },
        // 次要角色（isSub=true → 开关开启才显示整个角色卡片）
        {
            id: "g1_s01",
            name: "配角",
            hiddenName: ["隐藏真名1","隐藏真名2"],    // 补丁新增：可选，不写则无隐藏名
            fdName: ["FD新增名1","FD新增名2"],    // 补丁新增：可选，不写则无FD名
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: true,
            isFdSub: false,
            images: [
                { srcList: ["char/1/.png"], type: "base" }
            ]
        },
        // 续作/FD次要角色（isFdSub=true → 开关开启才显示整个角色卡片）
        {
            id: "g1_fs01",
            name: "配角",
            hiddenName: ["隐藏真名1","隐藏真名2"],    // 补丁新增：可选，不写则无隐藏名
            fdName: ["FD新增名1","FD新增名2"],    // 补丁新增：可选，不写则无FD名
            gender: "male",
            isHidden: false,
            isFD: false,
            isSub: false,
            isFdSub: true,
            images: [
                { srcList: ["char/1/.png"], type: "base" }
            ]
        }
    ]
};

// ESModule导出
export { gameData };

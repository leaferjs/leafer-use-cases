import { defineAdditionalConfig } from 'vitepress'


export default defineAdditionalConfig({
    description: "LeaferJS 应用场景",
    lang: 'zh-CN',

    themeConfig: {
        nav: [],
        sidebar: [
            {
                text: 'AI无限画布',
                link: 'infinite-canvas.md',
                items: [
                    { text: 'AI无限画布', link: 'infinite-canvas.md#ai无限画布' },
                    { text: '类 Lovart 设计画布', link: 'infinite-canvas.md#类-lovart-设计画布' },
                    { text: 'AI生图工作流', link: 'infinite-canvas.md#ai生图工作流' },
                    { text: 'AI改图版本树', link: 'infinite-canvas.md#ai改图版本树' },
                    { text: 'AI局部重绘工具', link: 'infinite-canvas.md#ai局部重绘工具' },
                    { text: 'AI素材管理白板', link: 'infinite-canvas.md#ai素材管理白板' },
                    { text: '画布智能助手', link: 'infinite-canvas.md#画布智能助手' },
                    { text: '多人协作白板', link: 'infinite-canvas.md#多人协作白板' },
                    { text: 'AI视频创意画布', link: 'infinite-canvas.md#ai视频创意画布' },
                    { text: '多模态研究画布', link: 'infinite-canvas.md#多模态研究画布' },
                    { text: 'AI界面原型画布', link: 'infinite-canvas.md#ai界面原型画布' },
                    { text: 'AI品牌灵感板', link: 'infinite-canvas.md#ai品牌灵感板' },
                ],
            },
            {
                text: '工业可视化',
                link: 'industrial.md',
                items: [
                    { text: 'Web工业组态平台', link: 'industrial.md#web工业组态平台' },
                    { text: 'SCADA图元库', link: 'industrial.md#scada图元库' },
                    { text: '工艺管道流程图', link: 'industrial.md#工艺管道流程图' },
                    { text: '工厂设备监控大屏', link: 'industrial.md#工厂设备监控大屏' },
                    { text: 'AGV调度地图', link: 'industrial.md#agv调度地图' },
                    { text: '电力一次接线图', link: 'industrial.md#电力一次接线图' },
                    { text: '楼宇自控平面图', link: 'industrial.md#楼宇自控平面图' },
                    { text: '光伏组件监控', link: 'industrial.md#光伏组件监控' },
                    { text: '智慧水务管网', link: 'industrial.md#智慧水务管网' },
                    { text: '污水处理监控', link: 'industrial.md#污水处理监控' },
                    { text: '储能电站监控', link: 'industrial.md#储能电站监控' },
                    { text: '数据中心机柜图', link: 'industrial.md#数据中心机柜图' },
                    { text: '生产线二维孪生', link: 'industrial.md#生产线二维孪生' },
                    { text: '风电场监控', link: 'industrial.md#风电场监控' },
                    { text: '暖通空调组态', link: 'industrial.md#暖通空调组态' },
                ],
            },
            {
                text: 'AI设计与排版',
                link: 'design.md',
                items: [
                    { text: 'AI海报生成器', link: 'design.md#ai海报生成器' },
                    { text: '类 Canva 在线设计工具', link: 'design.md#类-canva-在线设计工具' },
                    { text: 'AI演示文稿编辑器', link: 'design.md#ai演示文稿编辑器' },
                    { text: '电商主图生成器', link: 'design.md#电商主图生成器' },
                    { text: '在线矢量编辑器', link: 'design.md#在线矢量编辑器' },
                    { text: 'AI商品摄影工作台', link: 'design.md#ai商品摄影工作台' },
                    { text: '响应式海报工具', link: 'design.md#响应式海报工具' },
                    { text: '小程序海报编辑器', link: 'design.md#小程序海报编辑器' },
                    { text: 'AI长图排版工具', link: 'design.md#ai长图排版工具' },
                    { text: '在线Logo设计器', link: 'design.md#在线logo设计器' },
                    { text: 'AI漫画排版台', link: 'design.md#ai漫画排版台' },
                    { text: '在线证书设计器', link: 'design.md#在线证书设计器' },
                ],
            },
            {
                text: 'AI动画与视频',
                link: 'animation.md',
                items: [
                    { text: 'AI二维动画工具', link: 'animation.md#ai二维动画工具' },
                    { text: 'AI短剧分镜台', link: 'animation.md#ai短剧分镜台' },
                    { text: '网页动画时间轴', link: 'animation.md#网页动画时间轴' },
                    { text: '二维运镜编辑器', link: 'animation.md#二维运镜编辑器' },
                    { text: '动态字幕编辑器', link: 'animation.md#动态字幕编辑器' },
                    { text: '精灵动画制作器', link: 'animation.md#精灵动画制作器' },
                    { text: '视频粗剪工作台', link: 'animation.md#视频粗剪工作台' },
                    { text: '互动广告制作工具', link: 'animation.md#互动广告制作工具' },
                    { text: 'AI口播角色编辑器', link: 'animation.md#ai口播角色编辑器' },
                ],
            },
            {
                text: '工作流与知识图谱',
                link: 'workflows.md',
                items: [
                    { text: 'AI Agent编排器', link: 'workflows.md#ai-agent编排器' },
                    { text: 'AI流程图生成器', link: 'workflows.md#ai流程图生成器' },
                    { text: 'AI思维导图', link: 'workflows.md#ai思维导图' },
                    { text: '知识图谱浏览器', link: 'workflows.md#知识图谱浏览器' },
                    { text: '数据库ER图工具', link: 'workflows.md#数据库er图工具' },
                    { text: '多智能体协作看板', link: 'workflows.md#多智能体协作看板' },
                    { text: 'RAG文档调试台', link: 'workflows.md#rag文档调试台' },
                    { text: '审批流程设计器', link: 'workflows.md#审批流程设计器' },
                    { text: '软件架构绘图工具', link: 'workflows.md#软件架构绘图工具' },
                    { text: '数据血缘分析台', link: 'workflows.md#数据血缘分析台' },
                ],
            },
            {
                text: '企业协作与数据展示',
                link: 'business.md',
                items: [
                    { text: '低代码大屏设计器', link: 'business.md#低代码大屏设计器' },
                    { text: '网络拓扑监控', link: 'business.md#网络拓扑监控' },
                    { text: '项目甘特图', link: 'business.md#项目甘特图' },
                    { text: '组织架构编辑器', link: 'business.md#组织架构编辑器' },
                    { text: '多人任务看板', link: 'business.md#多人任务看板' },
                    { text: '可视化表单设计器', link: 'business.md#可视化表单设计器' },
                    { text: '数据故事编辑器', link: 'business.md#数据故事编辑器' },
                    { text: '在线会议白板', link: 'business.md#在线会议白板' },
                ],
            },
            {
                text: '空间规划与交通',
                link: 'spatial.md',
                items: [
                    { text: '二维户型图编辑器', link: 'spatial.md#二维户型图编辑器' },
                    { text: '在线选座系统', link: 'spatial.md#在线选座系统' },
                    { text: '展会展位规划图', link: 'spatial.md#展会展位规划图' },
                    { text: '仓库货位可视化', link: 'spatial.md#仓库货位可视化' },
                    { text: '物流配送地图', link: 'spatial.md#物流配送地图' },
                    { text: '停车场平面图', link: 'spatial.md#停车场平面图' },
                    { text: '轨道交通线路图', link: 'spatial.md#轨道交通线路图' },
                ],
            },
            {
                text: '商品定制与印刷',
                link: 'printing.md',
                items: [
                    { text: 'T恤印花设计器', link: 'printing.md#t恤印花设计器' },
                    { text: '手机壳定制工具', link: 'printing.md#手机壳定制工具' },
                    { text: '标签打印设计器', link: 'printing.md#标签打印设计器' },
                    { text: '包装盒展开图编辑器', link: 'printing.md#包装盒展开图编辑器' },
                    { text: '在线相册制作工具', link: 'printing.md#在线相册制作工具' },
                    { text: '名片在线设计器', link: 'printing.md#名片在线设计器' },
                    { text: '个性化日历编辑器', link: 'printing.md#个性化日历编辑器' },
                ],
            },
            {
                text: '数据标注与工程审阅',
                link: 'annotation.md',
                items: [
                    { text: '目标检测标注平台', link: 'annotation.md#目标检测标注平台' },
                    { text: '图像分割标注器', link: 'annotation.md#图像分割标注器' },
                    { text: '视频跟踪标注台', link: 'annotation.md#视频跟踪标注台' },
                    { text: 'OCR文档校对台', link: 'annotation.md#ocr文档校对台' },
                    { text: '工程图纸审阅器', link: 'annotation.md#工程图纸审阅器' },
                    { text: 'PCB图纸查看器', link: 'annotation.md#pcb图纸查看器' },
                ],
            },
            {
                text: '教育与科学图解',
                link: 'education.md',
                items: [
                    { text: '在线教学白板', link: 'education.md#在线教学白板' },
                    { text: '动态几何画板', link: 'education.md#动态几何画板' },
                    { text: '物理实验演示台', link: 'education.md#物理实验演示台' },
                    { text: '儿童互动绘本', link: 'education.md#儿童互动绘本' },
                    { text: '互动测验编辑器', link: 'education.md#互动测验编辑器' },
                    { text: '科学图解制作工具', link: 'education.md#科学图解制作工具' },
                ],
            },
            {
                text: '游戏与互动叙事',
                link: 'games.md',
                items: [
                    { text: '二维游戏关卡编辑器', link: 'games.md#二维游戏关卡编辑器' },
                    { text: '在线拼图游戏', link: 'games.md#在线拼图游戏' },
                    { text: '塔防地图工具', link: 'games.md#塔防地图工具' },
                    { text: '互动叙事游戏编辑器', link: 'games.md#互动叙事游戏编辑器' },
                ],
            },
            {
                text: '个人创意工具',
                link: 'creative.md',
                items: [
                    { text: '拼豆图纸工具', link: 'creative.md#拼豆图纸工具' },
                    { text: '珠串DIY设计器', link: 'creative.md#珠串diy设计器' },
                    { text: '旅行手账地图', link: 'creative.md#旅行手账地图' },
                    { text: '数字手账编辑器', link: 'creative.md#数字手账编辑器' },
                ],
            },
        ],

        outlineTitle: '导航',

        lastUpdatedText: '更新于',

        docFooter: {
            prev: '上一页',
            next: '下一页'
        },

        editLink: {
            pattern: 'https://github.com/leaferjs/leafer-use-cases/edit/main/:path',
            text: '在 GitHub 上编辑此页'
        },
    }
})
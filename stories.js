'use strict';
function projects(t) {
  return [
    {
      id:"mango",type:["film","social"], brand:"Mango TV",
      title:t("芒果 TV · 嘻游芒芒团","Mango TV · Xiyou Mangmang Tuan"),
      label:t("互动影游 / AIGC 编导实习","Interactive film / AI production internship"),
      year:"2026.01 – 04",role:t("拓展服务部 · AIGC 编导实习生","AI video production intern"),
      summary:t("从分镜到剪辑，我参与把师徒四人的新年故事做成了一段互动影游。","I helped take a Lunar New Year adventure from storyboards to the final edit for Mango TV’s interactive series."),
      cover:["p90"],heroCaption:t("《嘻游芒芒团》新年篇第三集片段，团队作品。","An excerpt from episode three of the Lunar New Year story. Team production."),
      video:"mango",
      brief:t("师徒四人来到龙宫拜年。同一个角色要出现在剧情镜头和不同的互动反馈里，换了表情、景别和动作，观众还要一眼认出他。","Four familiar travelers visit the Dragon Palace for Lunar New Year. The challenge was keeping each character recognizable across story scenes, camera angles and interactive responses."),
      contribution:t("我跟进选题、分镜脚本、角色设定、AI 生成和剪辑包装。用 ChatGPT 和 Gemini 拆解世界观与剧情，反复调整角色和场景提示词，并和编导、设计、后期同事核对素材版本。","I worked on story development, boards, character references, AI generation and editing. I used ChatGPT and Gemini to break down the script, iterated on prompts, and coordinated asset versions with directors, designers and editors."),
      outcome:t("参与完成互动影游的内容制作，页面选录新年篇第三集及角色素材。实习期间还参与了《竹音行者》策划和《名学动物园》系列短片制作。","The team produced the interactive story. This selection includes an episode excerpt and character studies. I also worked on planning for Zhuyin Xingzhe and production for the Mingxue Zoo shorts."),
      parts:[
        {heading:t("先让角色站稳，再让他动起来","A recognizable silhouette"),
         body:t("以小孙为例，先在平面稿里看清发型、额饰和衣领，再把这些特征放回立体造型。正、侧、背三张图放在一起，换镜头时就有了共同的参照。","For Xiao Sun, the spiky hair, headband and collar anchor the design. Comparing a flat drawing with a dimensional model and a turnaround gave the team shared references for each new camera angle."),
         images:[[56,t("小孙的平面形象，先确定人物比例和服饰。","Xiao Sun in 2D, with proportions and clothing established.")],[61,t("立体造型测试，保留发型和红色服饰。","A dimensional study keeps his hair and red outfit.")],[67,t("新年造型三视图，检查不同角度的细节。","The New Year costume seen from three angles.")]],format:"designs"},
        {heading:t("这一次，小朱赢了吗？","Did Xiao Zhu win this round?"),
         body:t("同一套衣服、同一个角色，眉眼和手势一变，观众马上就能读出输赢。可以切换状态，对照平面稿和立体稿。","The outfit stays the same. A shift in his eyebrows and hands tells you the outcome. Switch between the two reactions to compare the drawn and dimensional versions."), widget:"characters"},
        {heading:t("让师徒四人走进同一场戏","A cast that belongs together"),
         images:[[68,t("小朱的红色新年装。","Xiao Zhu and his red brocade.")],[79,t("小沙的节日造型与配饰。","Xiao Sha’s festive costume.")],[81,t("老唐的长袍与侧面轮廓。","Lao Tang’s robe and silhouette.")]],format:"designs"}
      ]
    },
    {
      id:"hbn",type:["brand","social"], brand:"HBN",
      title:t("HBN · 慢慢来，自有「白」法","HBN · A Glow of Your Own"),
      label:t("整合营销 / 品牌策划","Integrated marketing / Brand strategy"),
      year:"2026.06",role:t("课程团队项目 · 营销策划与统筹","Campaign planning lead · Course project"),
      summary:t("我和团队为 HBN 策划了一个从护肤到生活都能「慢慢来」的主题活动。","Our campaign connects gradual skincare results with the pressure young adults feel to keep up."),
      cover:["plan"],category:"strategy",tone:"toffee",
      posters:[[118,t("慢一点 · 沙漏","Slow down · Hourglass")],[119,t("稳一点 · 土壤","Stay grounded · Soil")],[120,t("远一点 · 年轮","Look ahead · Growth rings")]],
      heroCaption:t("「慢一点、稳一点、远一点」系列提案海报，用沙漏、土壤和年轮来讲时间。","Campaign poster concepts use an hourglass, soil and growth rings to tell a story about time."),
      brief:t("为 HBN 原白精华水乳套组做整合营销提案。功效护肤常常讨论多久能见效，我们想从另一个问题出发，人为什么这么着急？","Our class brief was to propose a campaign for HBN’s brightening skincare duo. Skincare conversations often revolve around the speed of results. We wanted to ask why people feel so rushed."),
      contribution:t("我统筹团队策划，参与梳理竞品和消费者需求，规划社媒内容、达人合作分工、预算和效果预估。","I coordinated the team, worked through competitor research and audience needs, and planned social content, creator roles, budgets and measurement targets."),
      outcome:t("团队完成 30 页整合营销策划案及系列视觉。传播排期、达人合作和效果预估均为课程提案内容，未实际投放。","The team delivered a 30-page proposal and a visual series. The calendar, creator partnerships and forecasts were planning exercises. The campaign did not run."),
      parts:[
        {heading:t("把护肤的时间，和自己的时间放到一起","Skincare on your own clock"),
         body:t("我们关注 22 至 28 岁、刚开始探索职业和生活的人。短片的主人公是一名初入行的创作者，她追着爆款跑，却越来越找不到自己的表达。让她重新找到节奏，是这支片子的转折。","We focused on people aged 22–28 finding their footing in work and life. Our proposed film follows a young creator chasing viral hits until she starts to lose her own voice. Finding her rhythm again is the turning point."),
         images:[["h9",t("消费者画像，找出生活节奏与护肤期待的交点。","Audience profiles show where life pressures meet skincare expectations.")],["h15",t("主题片脚本，从创作者的「爆款焦虑」切入。","The film outline opens with the pressure to go viral.")]]},
        {heading:t("从看到故事，到亲手试一次","From watching to trying"),
         body:t("先用主题片和专家内容讲清「慢科研」，再用快闪体验让人试用产品，最后邀请用户参加 56 天无滤镜打卡。专家解释依据，创作者分享过程，用户记录自己的变化。","The proposal opens with a film and expert explainers on the time behind research. A pop-up offers a chance to try the product. A 56-day, filter-free diary invites participants to record their own experience."),
         images:[["h14",t("三阶段传播安排，把每个阶段交给合适的内容创作者。","Three campaign phases with distinct creator roles.")],["h17",t("线下体验方案，把产品试用放进快闪空间。","Pop-up concept built around sampling.")],["h24",t("手机互动原型，承接活动参与和分享。","A mobile prototype for participation and sharing.")],["h25",t("包装与手提袋提案，延续统一的色彩和语气。","Packaging and bags carry the same visual language.")]],links:[[t("阅读完整课程提案 · 30 页 PDF","See the full proposal · 30-page PDF, Chinese"),"assets/doc/HBN-Plan.pdf"]]},
        {heading:t("如果这条内容发在英文社媒","Writing for an English feed"),widget:"adapt",
        body:t("这里为作品集补充了两版英文开场。一版从刷手机的心情写起，一版直接邀请读者参与。两版都是自主改写练习。","These two English openings were developed for this portfolio. One starts with a familiar feeling while scrolling. The other invites readers to take part. Both are writing samples.")}
      ]
    },
    {
      id:"campus",type:["social"],brand:"HNU",
      title:t("湖南师范大学星网 · 校园编辑室","Inside HNU’s Campus Newsroom"),
      label:t("公众号运营 / 人物采写","WeChat / Features"),
      year:"2025.09 – 2026.06",role:t("校级融媒体 · 新媒体部部长","Head of New Media · Student media"),
      summary:t("我和编辑部一起，把备考、毕业和校园里遇见的人，写进同学们每天刷到的推文里。","I led a student editorial team covering exam season, graduation and the people behind everyday campus life."),
      cover:["IMG_3266","IMG_3257","IMG_3267"],heroCaption:t("从星网的考研推文，到毕业特刊与年度人物，三种校园内容的开篇。","Three openings from campus media, spanning exam season, graduation and a student profile."),
      brief:t("学生常常先从手机上看到学校里的事。做校级公众号，要兼顾准时、准确，也要找到同学愿意停下来看的一句话。","Students often meet a campus story on their phones first. Our job was to publish accurately and on time, with an opening worth stopping for."),
      contribution:t("在星网，我统筹选题策划和发布排期，跟进三审三校、部员培训与大型活动报道。另在校级纸媒《致远》担任数据新闻版责编，参与采写、组稿和可视化。","At Xingwang I coordinated pitches, scheduling, editorial review, training and event coverage. As a data editor at the student paper Zhiyuan I also reported, commissioned stories and worked on visualizations."),
      outcome:t("星网考研主题推文截图记录了 163 次分享。下方另选两篇有我个人署名的校媒报道，分别展示人物采访和毕业专题编辑。","The exam feature recorded 163 shares at the time of the screenshot. Two separate student media pieces below credit me for reporting and editing."),
      parts:[
        {heading:t("把一句祝福，做成可以听的推文","A good-luck message you can hear"),
         body:t("备考季，读者可能刚结束一天的复习。推文从他们熟悉的日常写起，穿插校园照片和音频，让读者能边翻边听。","During exam season, readers may have just finished a long day of study. The post starts with a routine they recognize, then pairs campus photographs with audio they can play as they scroll."),
         images:[["IMG_3257",t("团队推文的开头和分享数，截于发布后。","The team post’s opening and share count.")],["IMG_3258",t("正文一屏，用校园里的实景承接文字。","A campus photograph breaks up the copy.")],["IMG_3259",t("嵌入音频《考研人，祝你一路生花》。","An embedded recording wishes students well.")]],format:"phones"},
        {heading:t("从小组约稿，到自己拿起话筒","Editing a feature, reporting a life"),
         body:t("组织稿件和自己做采访，关注点很不一样。前者要看一组稿件放在一起有没有重复，后者要从一段长谈里，听出一个人最想保留的细节。","When editing a collection I look for overlap between stories. In an interview I listen for the one detail a person wants to hold on to."),
         images:[["IMG_3267",t("年度人物李琛专访，署名记者、组稿。","Profile of Li Chen, credited for reporting and story coordination.")],["IMG_3268",t("专访内页，通过一段阅读经历展开人物。","Inside the profile, a reading memory leads the story.")],["IMG_3266",t("《2022 级毕业特刊》，署名采写、责编。","The Class of 2022 graduation issue, credited as writer and editor.")]],format:"phones"}
      ]
    },
    {
      id:"fire",type:["film","brand"],brand:"Angry Molly",
      title:t("心火不熄 · Angry Molly","The Fire Within · Angry Molly"),
      label:t("IP 概念广告 / AIGC 影像","Spec commercial / AI film"),
      year:t("30 秒短片","30-second film"),role:t("概念短片 · 参与创作","Creative contributor · Spec film"),
      summary:t("一颗小火星穿过灰色的城市，把 Molly 的坏脾气变成看得见的生命力。","A tiny spark crosses a grey city, turning Molly’s temper into a burst of life."),
      cover:["fire-title"],category:"advertising",tone:"vermilion",video:"fire",heroCaption:t("《心火不熄》完整概念短片，非 POP MART 官方委托。","The complete spec film. An independent concept, unaffiliated with POP MART."),
      brief:t("围绕 MOLLY 20 周年做一支概念短片。角色最让人记住的是那张噘着嘴的脸，我们从这个表情出发，想象愤怒还可以是什么颜色。","An anniversary film concept for 20 years of MOLLY. We started with the character’s signature pout and asked what other colors anger could take."),
      contribution:t("我参与这支 AIGC 短片的创作。这里选出方案里的角色设定、场景测试和成片镜头，展示一个情绪如何贯穿全片。","I contributed to the AI-assisted short. These character studies, environment tests and final shots show how one emotion connects the film."),
      outcome:t("完成约 30 秒的概念广告及角色、场景设定。片中一粒火星逐渐长成一场色彩的变化。","The project produced a 30-second concept film, character references and scene studies. A spark grows into a change in the whole palette."),
      parts:[
        {heading:t("让她跑过不同的画面","One character across many shots"),
         body:t("方案里反复出现的贝雷帽、金色卷发、蓝眼睛和噘嘴，是辨认角色的线索。厚涂笔触则把灰城与奇幻空间放进同一个世界。","The beret, blond curls, blue eyes and pout recur in the visual brief. Thick painted textures bind the grey streets and the imaginary world together."),
         images:[[112,t("角色参考板，比较表情、动作与轮廓。","Character sheet comparing expressions, poses and silhouettes.")],[113,t("场景参考板，比较色温与构图。","Environment tests for composition and color.")]]},
        {heading:t("火星出现的三个瞬间","Following the spark"),
        images:[["m4.7",t("起点，灰暗里刚亮起来的一点暖色。","A first warm note in the grey.")],["m15.8",t("转折，火星把人物带入另一种色彩。","A transition into a different palette.")],["m26.9",t("尾声，色彩从角色蔓延到周围。","Color spreads beyond the character.")]],format:"frames"}
      ]
    },
    {
      id:"whisky",category:"advertising",tone:"amber",brand:"Blender",
      title:t("百利得威士忌 · 一杯四味","Blender Whisky · Four Ways"),
      label:t("产品广告 / 实拍短片","Product advertising / Live action"),
      summary:t("同一杯威士忌能调出几种味道？四种搭配在一个杯口里同时出现。","Four mixers share the rim of a single glass in this split-screen whisky ad."),
      cover:["mix"],
      role:t("拍摄 · 剪辑","Cinematography & editing"),year:"00:30",
      brief:t("这支百利得威士忌广告要在半分钟里讲清四种调饮搭配。难点在于，让观众看出每一杯的区别，同时记住它们用的是同一款基酒。","This 30-second spot introduces four ways to mix Blender whisky. The challenge was to make each drink distinct while keeping the same bottle at the center of the story."),
      contribution:t("我负责实拍和剪辑。拍摄时抓住拧瓶盖、拉开拉环和倒入配饮的动作。剪辑时用小窗并置这些动作，再把四个杯口拼成一个圆。","I shot and edited the spot. I filmed the turns of bottle caps, the pull of a can tab and the pours, then cut these actions together in small windows and aligned four overhead shots into one glass."),
      outcome:t("完成一支 30 秒实拍广告。开盖镜头交代调饮步骤，四分屏把美年达、可乐、葡萄汁和水溶 C 四种搭配放到同一画面里。","I delivered a 30-second live-action ad. A sequence of opening shots introduces the ingredients, followed by a four-way comparison of orange soda, cola, grape juice and a vitamin C drink."),
      parts:[
       {heading:t("用开盖动作串起配饮","Cutting on the twist of a cap"),body:t("画面中央留给威士忌，周围的小窗只截取手与瓶口。几种饮料几乎同时打开，视线最后落回正中的酒瓶。","The whisky stays in the main frame. Smaller windows isolate hands and lids, so each opening echoes the motion in the center without drawing attention away from the bottle."),
        images:[["blender",t("步骤镜头 · 旋盖和拉环的动作在三个小窗里呼应。","Preparation · Three inserts echo the opening of the whisky bottle.")]],format:"solo stills"},
       {heading:t("让四种口味共用一个杯口","Four pours, one rim"),body:t("俯拍能把差别留在杯子里。对齐杯沿后，左下角葡萄汁的深红、右上角可乐的泡沫，都成了辨认口味的线索。","From overhead, the drinks share a silhouette. The deep red of grape juice at bottom left and the foam on the cola at top right tell the flavors apart."),
        images:[["mix",t("四分屏成片帧 · 每个扇形都是一种搭配。","Final split screen · Each quarter shows a different mix.")]],format:"solo stills"}
      ]
    },
    {
      id:"orchestra",category:"animation",tone:"cornflower",
      title:t("驼背上的乐团","The Camelback Orchestra"),
      label:t("华灿奖参赛作品 / AIGC 动画","Huacan Design Awards entry / AI animation"),
      summary:t("一支小乐团骑着骆驼，沿着一条金色的丝带走上丝绸之路。","A camel carries a band of musicians along a golden ribbon that traces the Silk Road."),
      cover:["silk"],
      role:t("角色设计 · 分镜 · AI 生成 · 剪辑","Character design, storyboarding, AI generation & editing"),year:"04:40",
      brief:t("这是一支为华灿奖创作的丝路主题动画。灵感来自唐三彩载乐骆驼俑。我们想象俑上的乐手收到一封来自古罗马的邀请函，从长安到大秦，会在路上听到什么、遇见谁。","For this Silk Road animation for the Huacan Design Awards, I started with a Tang dynasty ceramic camel carrying musicians. What would they hear, and whom would they meet, after leaving Chang’an?"),
      contribution:t("我负责从角色设计到成片剪辑的全过程。先确定乐手和骆驼的形象，再用分镜安排旅途中的景别与动作，生成 AI 画面，最后剪成连续的故事。","I designed the musicians and their camel, storyboarded the journey, generated the shots with AI and edited them into the finished short."),
      outcome:t("完成一部 4 分 40 秒的 AIGC 动画短片《驼背上的乐团》。从人物表情到丝路远景，观众跟随同一支乐团一路向西。","The result is a 4-minute, 40-second animated short, The Camelback Orchestra. The film moves between intimate character moments and wide landscapes as the band travels west."),
      parts:[
       {heading:t("先让观众认出乐团","A cast you can recognize at a distance"),body:t("我用乐器、轮廓和表情区分角色。老琵抱着琵琶，小笛吹着笛子，阿音站立唱歌，老骆靠细长的四肢和侧眼的神情显出脾气。远景里看轮廓，镜头推近后再看表情。","I used instruments, silhouettes and expressions to distinguish the cast. One player cradles a pipa, another lifts a flute. Long legs make the camel easy to spot in a wide shot, while a sideways glance gives away his temperament up close.")},
       {heading:t("从长安到大漠，镜头跟着谁走？","Following the band out of Chang’an"),body:t("分镜从长安街头的热闹切入，再把视野放宽，留出山谷、沙丘和天空。生成不同场景时，我用同一套角色设定核对造型，再在剪辑中交替使用人物近景和环境空镜，给旅途留出停顿。","I opened the storyboard on the busy streets of Chang’an, then widened the frame to take in valleys, dunes and sky. I checked generated shots against the character designs and cut from close-ups to quiet landscapes to give the journey room to breathe.")},
       {heading:t("把丝路藏进片名","A road woven into the title"),body:t("金绸的起伏像一路走过的沙丘。小小的驼队沿着它走进片名，横笛则藏在笔画之间，让音乐和旅行在这一帧相遇。","A ribbon of gold rises and falls like a line of dunes. The tiny caravan follows it into the lettering, where a flute takes the place of a brushstroke."),
        images:[["silk",t("片名定帧 · 驼队走在金绸上，横笛嵌在字间。","Title frame · The caravan crosses a silk ribbon beneath a flute.")]],format:"solo stills"}
      ]
    },
    {
      id:"report",type:["social","brand"],brand:"Liling",
      title:t("醴陵 · 在窑火旁做采访","Liling · Stories from the Kiln"),
      label:t("田野采访 / 融媒体报道","Field reporting / Multimedia"),
      year:"2026.07 & 10",role:t("暑期实践团队成员 · 校企合作实习记者","Field researcher & student reporter"),
      summary:t("从釉下五彩瓷的作坊到陶博会现场，我跟着做瓷的人，记录一件瓷器背后的故事。","From workshops to a ceramics expo, I followed the people behind Liling’s underglaze porcelain."),
      cover:[40],heroCaption:t("陶博会媒体工作区，整理现场素材。","Reviewing material at the expo’s media workspace."),
      brief:t("暑期社会实践调研聚焦醴陵釉下五彩瓷。到了十月，我又参与了 2026 醴陵国际陶瓷博览会校企合作报道。两次走进同一座城市，采访对象和读者都发生了变化。","Our summer fieldwork focused on Liling’s underglaze porcelain. In October I returned for a university–media collaboration covering the Liling International Ceramics Expo. Same city, different people and readers."),
      contribution:t("我参与拟定采访提纲、走访非遗传承人、采集图文和视频素材、撰写报道。到了陶博会现场，也记录展商和观众如何谈论一件瓷器。","I worked on interview guides, visited heritage practitioners, gathered images and footage, and wrote copy. At the expo I also listened to how exhibitors and visitors described a piece of porcelain."),
      outcome:t("暑期调研报道刊于光明日报客户端，我以通讯员身份署名。同期团队稿件登上新华网客户端，截图显示 44.4 万浏览，属于整篇团队报道。","Guangming Daily’s app credited me as a correspondent on the summer field report. A separate team article on the Xinhua app had 444,000 views at the time of capture, a figure for the full team story."),
      parts:[
        {heading:t("醴陵影像","Two films from Liling"),format:"film-pair",
         images:[
           ["kiln",t("《醴·记》｜醴陵釉下五彩瓷口述史","Memories of Liling · An oral history of underglaze polychrome porcelain"),"rust",t("口述史","Oral history")],
           ["workshop",t("《向世界开窑》｜一座窑厂里的醴陵","Opening the Kilns to the World · Inside a Liling workshop"),"slate",t("纪实影像","Documentary")]
         ]},
        {heading:t("从一双手，写到一座城","From a pair of hands to a city"),
        body:t("写工艺时，最有用的问题常常很具体。哪一步最容易出错？年轻人是怎么学会的？从传承人的一次示范开始，读者更容易看懂「传承」两个字。","Specific questions make a craft tangible. Which step is easiest to get wrong? How do younger artists learn it? Starting with a demonstration gives readers a way into a story about continuity."),
        images:[["IMG_3260",t("光明日报客户端，文中署名通讯员孙颖。","Guangming Daily app, correspondent credit for Sun Ying.")],["IMG_3262",t("新华网客户端，团队报道《看千年窑火 听时代新声》。","Team report on the Xinhua app.")],["IMG_3263",t("团队报道内页，记录调研现场。","On location, from the team feature.")]],format:"phones",
        links:[[t("光明日报客户端 · 阅读原文","Read on Guangming Daily"),"https://app.gmdaily.cn/as/opened/n/291eee7235af4b849cb79cc4c80f8718"],[t("新华网客户端 · 阅读原文","Read on Xinhua"),"https://my-h5news.app.xinhuanet.com/h5/article.html?articleId=2026070882eeb06c2da24da2a220c59cfc9fbea8"]]}
      ]
    }
  ];
}
function collection(t) {
 return [
 {heading:t("字间她语","Her Script"),body:t("用三张信息图读懂江永女书，字形、书信和传承各占一页。","Three infographics trace Jiangyong Nüshu through its letterforms, correspondence and transmission."),
 images:[[90,t("识字 · 笔画与字形","Reading · The shape of a character")],[91,t("传情 · 女性之间的书写","Correspondence · Writing to one another")],[92,t("续声 · 女书的今天","Continuity · Nüshu today")]],format:"prints"},
 {heading:t("桥上侗乡","Bridges of the Dong"),body:t("从风雨桥的环境、纹饰和结构，拆解一座桥的美。","An illustrated study of the landscape, ornament and structure of a traditional covered bridge."),
 images:[[94,t("天地之桥 · 环境","Landscape")],[95,t("纹饰之桥 · 图案","Ornament")],[96,t("骨骼之桥 · 结构","Structure")]],format:"prints"},
 {heading:t("请轻放","Handle with Care"),body:t("把包装箱上的一句提醒，变成三张瓷器主题海报。","A line on a shipping box becomes the starting point for a porcelain poster series."),
 images:[[100,t("一份瓷礼","A porcelain gift")],[101,t("一份匠心","A maker’s care")],[102,t("一份东方情意","A gesture of affection")]],format:"prints"},
 {heading:t("橙里有乾坤","Inside an Orange"),body:t("把宜章的山水、果园和采摘现场，装进一颗剥开的脐橙。","An orange opens to reveal Yizhang’s hills, orchards and harvest in three illustrated posters."),
 images:[[97,t("橙瓣成了山，橙汁汇成河。","Orange segments form hills above a river of juice.")],[98,t("沿着根系，看一棵橙树如何长成。","The roots of an orange tree reach into the fruit.")],[99,t("从枝头到果篮，再到送货的小车。","From the branch to a basket and a delivery truck.")]],format:"prints"},
 {heading:t("手言集","Hands in Conversation"),body:t("挑战杯团队项目，为手语学习和日常交流设计的移动端原型。","A student team’s mobile prototype for learning sign language and practicing everyday communication."),
 images:[[29,t("跟着示范学习手语。","Learning from an example.")],[37,t("练习页面，按主题巩固内容。","Practice organized by topic.")],[39,t("翻译功能的界面探索。","An interface study for translation.")]],format:"designs",widget:"sign"}
 ];
}
function moments(t){return [
  ["2025.09 – 2026.06",t("湖南师范大学星网","Xingwang, Hunan Normal University"),t("新媒体部部长","Head of New Media"),t("和编辑们开选题会、排推送、审稿。最喜欢的时刻，是在同学的日常里找到一个值得被写下来的细节。","I led pitches, scheduling and reviews. My favorite part was finding a detail worth telling in a student’s ordinary day."),"campus"],
  ["2026.01 – 04",t("芒果 TV","Mango TV"),t("拓展服务部 · AIGC 编导实习","AI video production intern"),t("从纸面分镜到屏幕上的表情，我和编导、设计、后期同事一起，把《嘻游芒芒团》里的角色带进故事。","I worked with directors, designers and editors to take characters from a storyboard into an interactive adventure."),"mango"],
  ["2026.07 & 10",t("湖南醴陵","Liling, Hunan"),t("暑期非遗调研 · 陶博会实习记者","Field research & expo reporting"),t("走进瓷都的作坊，也走进人声鼎沸的陶博会。两次出发，让我有机会从不同角度写同一座城市。","Between a quiet workshop and a crowded expo, I found two very different ways to write about the same city."),"report"]
]}

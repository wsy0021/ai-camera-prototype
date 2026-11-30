/* Function configurations are prototype proposals, not connected model capabilities. */
const commerceFunctions=[
 {id:'store-video',title:'探店视频',media:'video',image:true,upload:'上传门店图片',hint:'选择门店环境或特色商品的清晰图片',description:'探店描述',placeholder:'介绍门店特色、环境，以及想展示的探店路线。',examples:[['街角咖啡店','coffee.jpg','从门店外观切入，展示店内环境与咖啡制作，整体轻松自然。'],['午后茶饮','tea.jpg','从街景走进茶饮店，展示吧台与特色饮品。']]},
 {id:'text-video',title:'文生视频',media:'video',image:false,description:'画面描述',placeholder:'描述场景、主体动作、镜头变化和画面风格。',examples:[['午后光影','chair.jpg','午后的阳光透过窗户，镜头缓慢掠过安静的房间。'],['雨夜故事','novel.svg','雨夜街头，两位久别重逢的朋友在路灯下相遇，电影质感。']]},
 {id:'product-detail',title:'电商详情页',media:'photo',image:true,upload:'上传商品图',hint:'选择主体清晰、包装完整的图片',description:'详情页描述',placeholder:'描述商品特点、要展示的信息和页面风格。',examples:[['护肤品详情','skincare.jpg','白色简洁背景，展示瓶身、质地和包装细节，预留商品信息排版区域。'],['通勤包详情','bag.jpg','分区展示包袋外观、收纳空间和材质细节，简洁电商风格。']]},
 {id:'creative-poster',title:'创意海报',media:'photo',image:true,upload:'上传参考图片',hint:'选择要放进海报的主体图片',description:'海报描述',placeholder:'描述海报主题、文案、画面风格与构图。',examples:[['香氛海报','perfume.jpg','以香水瓶为主角，柔和光影，留白构图，主题文案：留住这一刻。'],['茶饮上新','tea.jpg','清新明快的茶饮新品海报，突出杯身，主题文案：喝点新鲜的。']]},
 {id:'novel-video',title:'小说推文',media:'video',image:false,description:'小说内容与要求',placeholder:'输入小说片段或故事梗概，描述想要的视频画风和旁白。',examples:[['雨夜重逢','novel.svg','多年未见的两人在雨夜重逢，用悬念开场和旁白推进故事。'],['下班后的故事','story.svg','下班后的一次偶遇改变了主角的日常，都市故事风格。']]},
 {id:'image-video',title:'图生视频',media:'video',image:true,upload:'上传图片',hint:'选择你想让它动起来的图片',description:'动态描述',placeholder:'描述主体动作、镜头运动以及想保持不变的内容。',examples:[['香氛光影','perfume.jpg','保持瓶身外观不变，镜头缓慢推进，光影轻轻移动。'],['静物运镜','chair.jpg','保持家具外形和空间结构，镜头从左向右缓慢移动。']]},
 {id:'ai-comic',title:'AI漫剧',media:'video',image:false,description:'剧情与画风',placeholder:'描述故事梗概、角色、对白与漫画画风。',examples:[['都市日常','story.svg','一位年轻人在便利店遇到久别重逢的朋友，清新漫画画风，对白轻松。'],['雨夜奇遇','novel.svg','主角在雨夜收到一封神秘来信，以悬念收尾，日式漫画画风。']]},
 {id:'sing-dance',title:'唱歌跳舞',media:'video',image:true,upload:'上传人物照片',hint:'选择人物主体清晰、无遮挡的照片',description:'表演描述',placeholder:'描述希望人物演唱或跳舞的风格、动作与场景。',examples:[['轻快舞步','story.svg','人物在简洁背景中跟随轻快节奏跳舞，动作自然，镜头稳定。'],['舞台演唱','novel.svg','人物在柔和舞台灯光下演唱，保持人物外貌和服装一致。']]}
];

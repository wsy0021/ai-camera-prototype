const commerceCategories=[['recommend','推荐'],['selling','视频带货'],['drama','剧情带货'],['store','探店视频'],['montage','创意混剪'],['detail','电商详图'],['short','AI短剧'],['novel','小说推文'],['text-video','文生视频'],['image-video','图生视频'],['fun','趣味视频'],['dance','唱歌跳舞'],['portrait','写真大片'],['idphoto','证件照']];
const commerceItems=[
 ['c-skin','一瓶精华的晨间出场','skincare.jpg','selling','护肤好物'],
 ['c-coffee','打工人的第一杯咖啡','coffee.jpg','drama','生活剧情'],
 ['c-perfume','把香气拍成一段故事','perfume.jpg','selling','香氛展示'],
 ['c-shoe','出门前的最后一秒','shoes.jpg','drama','反转剧情'],
 ['c-chair','一把椅子的居家时光','chair.jpg','selling','家居场景'],
 ['c-beauty','化妆包里有什么','cosmetics.jpg','montage','好物混剪'],
 ['c-tea','藏在街角的一杯茶','tea.jpg','store','茶饮探店'],
 ['c-bag','通勤包的收纳秘密','bag.jpg','detail','细节展示'],
 ['c-short','下班后的便利店','story.svg','short','生活短剧'],
 ['c-novel','重逢在雨夜','novel.svg','novel','故事推文'],
 ['c-text','写一句话，拍一段日常','tea.jpg','text-video','文字创意'],
 ['c-image','让静物有了镜头感','perfume.jpg','image-video','静物运镜'],
 ['c-fun','今天的主角是咖啡','coffee.jpg','fun','趣味创意'],
 ['c-dance','让照片跟上节拍','dance.svg','dance','动态创意'],
 ['c-portrait','周末的光','portrait.svg','portrait','写真灵感'],
 ['c-id','新的开始','idphoto.svg','idphoto','简洁人像']
].map(([id,title,file,group,sub])=>({id,title,img:'../assets/commerce/'+file,group,sub,type:'video'}));

// 模板自带的制作配置；功能入口使用独立默认值。
const commerceTemplateDescriptions={
 'c-skin':'柔和晨光下展示精华瓶身，镜头缓慢推进，特写滴管与包装细节，再切换到晨间护肤场景。',
 'c-coffee':'从忙碌的通勤早晨切入，展示咖啡冲泡与杯中细节，以拿起第一杯咖啡的轻松片刻收尾。',
 'c-perfume':'以光影呈现香水瓶身与包装，特写瓶盖和喷洒动作，最后切换到出门前的日常场景。',
 'c-shoe':'以出门前挑选鞋子的生活情节开场，展示鞋面、鞋底与上脚细节，最后以出门的动作收尾。',
 'c-chair':'先展示椅子在居家空间中的全貌，再特写材质与结构，以坐下阅读的生活场景收尾。'
};
commerceItems.forEach(t=>{t.creationConfig={name:t.title,image:t.img,selling:(commerceTemplateDescriptions[t.id]||`围绕「${t.title}」呈现场景与主体细节，保持参考图的主体外观与画面风格。`)+' 保持商品外观、颜色与包装一致。',model:'Seedance 2.0',duration:5,resolution:'720P',ratio:'9:16',voice:'温柔女声',subtitle:true,shots:[]};});

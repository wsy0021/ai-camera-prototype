/* Review tools remain outside the product canvas. */
(() => {
const aside=document.querySelector('aside.review');if(!aside)return;
const panel=document.createElement('section');panel.className='product-state-review';panel.innerHTML='<h2>带货创作原型</h2><p>创作页：视频卖货、剧情带货、探店视频三个功能入口。探店入口直达对应生成页。当前为本地流程演示，未接入真实AI。</p><button id="commerce-review-create">打开创作助手</button><p>历史对话和草稿仅保存在当前浏览器；发送需求不会直接创建视频任务。</p>';
const entryPanel=document.createElement('section');
entryPanel.innerHTML='<h2>带货输入区状态</h2><label>切换查看<select id="selling-entry-state"><option value="empty">默认 · 未填写</option><option value="focus">输入框聚焦</option><option value="text">仅填写想法 · 可发送</option><option value="image">仅上传商品图 · 不可发送</option><option value="ready">图片＋想法 · 可发送</option><option value="drama">剧情带货 · 已填写</option><option value="settings">视频设置弹窗</option><option value="error">图片读取失败</option></select></label><p>选择后直接切换到带货页对应状态。可继续点击输入、替换图片、修改设置或发送进入会话。示例图片仅供评审；未发送前不创建会话或任务。</p>';
aside.prepend(entryPanel);
entryPanel.querySelector('select').onchange=e=>{
 document.querySelector('.agent-settings-close')?.click();
 document.querySelector('.agent-overlay')?.remove();
 go('templates');
 const state=e.target.value;
 window.CommerceSellingEntryReview?.({mode:state==='drama'?'drama':'selling',text:['text','ready','drama'].includes(state)?'拍一条突出商品质感的展示视频':'',image:['image','ready','drama'].includes(state)?'../assets/commerce/coffee.jpg':'',settings:state==='settings',error:state==='error'});
 if(state==='focus')document.querySelector('.agent-composer textarea')?.focus();
};
aside.prepend(panel);[...aside.children].filter(n=>n!==panel&&n.tagName==='P'&&!n.id).forEach(n=>n.remove());aside.querySelector(':scope>h1')?.remove();panel.querySelector('button').onclick=()=>go('create');
})();

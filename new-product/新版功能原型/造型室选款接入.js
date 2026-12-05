/* Selection owns input and presets; generation lives in a separate document. */
if(tool==='hairstyle'){
 const legacy=q.get('task')||q.get('previewState');
 if(legacy)location.replace('造型室生成页_v0.1.html?'+q);
 $('#generate').onclick=async()=>{
 if(!photo||loading||$('#generate').disabled)return;
 const pending=CameraPhotoTasks.visible().find(t=>['queued','generating','timeout'].includes(t.status));
 if(pending){notify('A request is still in progress. Open Me to check it.');return}
 $('#generate').disabled=true;
 const intent=Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);
 location.href='造型室生成页_v0.1.html?'+new URLSearchParams({tool:'hairstyle',entry:origin,photo:photo.id,preset:c.items[selected][1],intent});
 };
}

let saved=0;const $=s=>document.querySelector(s), modal=$('#player'), movie=$('video'), speed=$('select'), articles=[...document.querySelectorAll('article')];
function update(){const a=articles.find(a=>a.getBoundingClientRect().top<130&&a.getBoundingClientRect().bottom>100);$('#current').textContent=a?a.querySelector('h3').lastChild.textContent:'AI 与人力资源管理'}
addEventListener('scroll',update,{passive:true});update();
function full(){if(document.fullscreenElement){document.exitFullscreen();return}if(movie.requestFullscreen)movie.requestFullscreen().catch(()=>modal.classList.toggle('expand'));else if(movie.webkitEnterFullscreen&&movie.readyState)movie.webkitEnterFullscreen();else modal.classList.toggle('expand')}
$('#full').onclick=full;speed.onchange=()=>movie.playbackRate=+speed.value;
for(const button of document.querySelectorAll('.play'))button.onclick=()=>{
 $('#name').textContent=button.closest('article').querySelector('h3').lastChild.textContent;$('#error').textContent='';movie.poster=button.querySelector('img').src;movie.src=button.dataset.src;saved=scrollY;modal.showModal();movie.playbackRate=+speed.value;movie.play().catch(e=>{if(modal.open&&e.name==='NotAllowedError')$('#error').textContent='请轻触视频中的播放按钮。'});
 if(matchMedia('(max-width:720px) and (pointer:coarse)').matches && movie.requestFullscreen)movie.requestFullscreen().catch(()=>{});
};
movie.onerror=()=>{if(modal.open)$('#error').textContent='视频加载失败，请检查网络后重新打开。'};
$('#close').onclick=()=>modal.close();modal.onclick=e=>{if(e.target===modal)modal.close()};modal.onclose=()=>{movie.pause();movie.removeAttribute('src');movie.load();modal.classList.remove('expand');window.scrollTo({top:saved,behavior:'instant'})};

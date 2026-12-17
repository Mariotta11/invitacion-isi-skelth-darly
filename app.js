(() => {
 const cfg=window.INVITE_CONFIG||{};
 function setInviteViewportHeight(){if(window.matchMedia('(max-width: 600px)').matches){document.documentElement.style.setProperty('--invite-viewport-height',window.innerHeight+'px')}}
 setInviteViewportHeight();
 window.addEventListener('orientationchange',()=>setTimeout(setInviteViewportHeight,150));
 const cover=document.getElementById('portada'); const invitation=document.getElementById('invitation'); const openBtn=document.getElementById('openSeal'); const toast=document.getElementById('toast'); let toastTimer; let audioCtx=null, musicTimer=null, musicOn=false, gainNode=null, storyMode=false, songAudio=null;
 const params=new URLSearchParams(location.search); const pastor=params.get('tipo')==='pastores';
 function showToast(text){toast.textContent=text;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),3500)}
 if(pastor){document.getElementById('specialNote').hidden=false;document.getElementById('specialNote').innerHTML='<strong>Pastor Jhon Freddy Castillo, hermana Alba Lucía Salazar y Sofía Castillo Salazar:</strong> con mucho cariño y gratitud queremos invitarles a acompañarnos en este día tan especial. Su guía, sus oraciones y su afecto son muy importantes para nosotros.';document.getElementById('familyName').value='Familia pastoral Castillo Salazar';document.title='Una invitación especial · Familia pastoral';}
 openBtn.addEventListener('click',()=>{cover.classList.add('opening');cover.setAttribute('aria-busy','true');setTimeout(()=>{cover.classList.add('exit');setTimeout(()=>{cover.hidden=true;invitation.hidden=false;window.scrollTo(0,0);},750)},720)});
 document.getElementById('closeInvitation').addEventListener('click',()=>{invitation.hidden=true;cover.hidden=false;cover.classList.remove('opening','exit');window.scrollTo(0,0)});
 const video=document.getElementById('weddingVideo');
 const instagramProposal=document.getElementById('instagramProposal');if(cfg.instagramProposalUrl){instagramProposal.href=cfg.instagramProposalUrl;instagramProposal.target='_blank';instagramProposal.rel='noopener noreferrer';instagramProposal.removeAttribute('aria-disabled')}else{instagramProposal.addEventListener('click',e=>{e.preventDefault();showToast('Pega el enlace del video de Instagram en config.js para activar este botón.')})}
 function startMusic(){
  if(musicOn)return;
  if(cfg.musicSrc){
   songAudio=songAudio||new Audio(cfg.musicSrc);
   songAudio.loop=true;
   songAudio.preload='auto';
   songAudio.volume=Number(document.getElementById('volume').value);
   musicOn=true;
   document.getElementById('musicToggle').textContent='♫';
   document.getElementById('musicToggle').setAttribute('aria-label','Pausar música');
   document.getElementById('audioControls').hidden=false;
   document.getElementById('audioControls').style.display='flex';
   songAudio.play().catch(()=>{musicOn=false;document.getElementById('musicToggle').setAttribute('aria-label','Reproducir música');document.getElementById('audioControls').hidden=true;showToast('No se pudo reproducir la canción. Revisa que el MP3 esté en assets.')});
   return;
  }
  try{audioCtx=audioCtx||new(window.AudioContext||window.webkitAudioContext)();if(audioCtx.state==='suspended')audioCtx.resume();gainNode=audioCtx.createGain();gainNode.gain.value=Number(document.getElementById('volume').value);gainNode.connect(audioCtx.destination);musicOn=true;document.getElementById('musicToggle').textContent='♫';document.getElementById('musicToggle').setAttribute('aria-label','Pausar música');document.getElementById('audioControls').hidden=false;document.getElementById('audioControls').style.display='flex';playPattern();musicTimer=setInterval(playPattern,3600)}catch(e){showToast('Este navegador no pudo reproducir el audio.')}}
 function playPattern(){if(!audioCtx||!musicOn)return;const notes=storyMode?[392,493.88,587.33,493.88]:[329.63,392,493.88,392];notes.forEach((freq,i)=>{const osc=audioCtx.createOscillator(),g=audioCtx.createGain();osc.type='sine';osc.frequency.value=freq;g.gain.setValueAtTime(0,audioCtx.currentTime+i*.42);g.gain.linearRampToValueAtTime(.12,audioCtx.currentTime+i*.42+.08);g.gain.exponentialRampToValueAtTime(.001,audioCtx.currentTime+i*.42+.72);osc.connect(g);g.connect(gainNode);osc.start(audioCtx.currentTime+i*.42);osc.stop(audioCtx.currentTime+i*.42+.75)})}
 function stopMusic(){musicOn=false;clearInterval(musicTimer);if(songAudio){songAudio.pause();songAudio.currentTime=0}else if(gainNode&&audioCtx){gainNode.gain.setTargetAtTime(0,audioCtx.currentTime,.18);setTimeout(()=>{try{gainNode.disconnect()}catch(e){}},900)}document.getElementById('musicToggle').setAttribute('aria-label','Reproducir música');document.getElementById('audioControls').hidden=true}
 document.getElementById('playButton').addEventListener('click',async()=>{startMusic();if(cfg.videoSrc){video.src=cfg.videoSrc;video.muted=true;video.hidden=false;document.getElementById('videoStage').hidden=true;video.closest('.invite-card-media').classList.add('is-video-playing');try{await video.play()}catch(e){video.hidden=true;document.getElementById('videoStage').hidden=false;video.closest('.invite-card-media').classList.remove('is-video-playing');showToast('Toca reproducir en el video para iniciar.')}}else{showToast('Música instrumental de muestra activada. Añade el video en config.js cuando esté listo.')}});
 document.getElementById('closeVideo').addEventListener('click',()=>{video.pause();video.currentTime=0;video.hidden=true;document.getElementById('videoStage').hidden=false;video.closest('.invite-card-media').classList.remove('is-video-playing')});
 const arrivalVideo=document.getElementById('arrivalVideo');const arrivalCover=document.getElementById('arrivalVideoCover');const closeArrivalVideo=document.getElementById('closeArrivalVideo');const arrivalCard=arrivalVideo.closest('.detail-card');function resetArrivalVideo(){arrivalVideo.pause();arrivalVideo.currentTime=0;arrivalVideo.hidden=true;arrivalCover.hidden=false;closeArrivalVideo.hidden=true;arrivalCard.classList.remove('is-arrival-playing')}arrivalCover.addEventListener('click',async()=>{arrivalCover.hidden=true;arrivalVideo.hidden=false;closeArrivalVideo.hidden=false;arrivalCard.classList.add('is-arrival-playing');arrivalVideo.currentTime=0;try{await arrivalVideo.play()}catch(e){resetArrivalVideo();showToast('No se pudo reproducir el video. Intenta tocar reproducir otra vez.')}});arrivalVideo.addEventListener('ended',resetArrivalVideo);closeArrivalVideo.addEventListener('click',resetArrivalVideo);arrivalVideo.addEventListener('error',()=>{resetArrivalVideo();showToast('No se pudo cargar el video de cómo llegar. Intenta de nuevo.')});
 video.addEventListener('ended',async()=>{try{await video.animate([{opacity:1},{opacity:0}],{duration:320,easing:'ease-in'}).finished}catch(e){}video.pause();video.currentTime=0;video.hidden=true;video.style.opacity='';const stage=document.getElementById('videoStage');stage.hidden=false;video.closest('.invite-card-media').classList.remove('is-video-playing');try{stage.animate([{opacity:0},{opacity:1}],{duration:420,easing:'ease-out'})}catch(e){}});
 document.getElementById('musicToggle').addEventListener('click',()=>musicOn?stopMusic():startMusic());document.getElementById('pauseMusic').addEventListener('click',stopMusic);document.getElementById('volume').addEventListener('input',e=>{if(songAudio)songAudio.volume=Number(e.target.value);else if(gainNode&&audioCtx)gainNode.gain.setTargetAtTime(Number(e.target.value),audioCtx.currentTime,.08)});
 const observer=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){const isStory=entry.target.id==='resena';if(isStory!==storyMode){storyMode=isStory;if(musicOn&&!songAudio){clearInterval(musicTimer);playPattern();musicTimer=setInterval(playPattern,3600)}}}}},{threshold:.25});observer.observe(document.getElementById('resena'));
 document.querySelectorAll('.story-photo-slot img').forEach(img=>{const showImage=()=>img.classList.add('story-image-loaded');if(img.complete&&img.naturalWidth>0)showImage();else img.addEventListener('load',showImage,{once:true})});
 const storyContent=document.getElementById('storyContent');const storyTeaser=document.getElementById('storyTeaser');const storyDisclosure=document.getElementById('storyDisclosure');
 storyDisclosure.addEventListener('toggle',()=>{if(storyDisclosure.open){storyContent.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'translateY(0)'}],{duration:600,easing:'ease-out'})}});
 document.getElementById('closeStory').addEventListener('click',async()=>{try{await storyContent.animate([{opacity:1,transform:'translateY(0)'},{opacity:0,transform:'translateY(-10px)'}],{duration:350,easing:'ease-in'}).finished}catch(e){}storyDisclosure.open=false;storyTeaser.scrollIntoView({behavior:'smooth',block:'center'})});
 const rsvpForm=document.getElementById('rsvpForm');
 const rsvpRoot=document.documentElement;
 let rsvpFocusTimer=null;
 let rsvpViewportHandler=null;
 let rsvpFocusTimers=[];
 function clearRsvpEditing(){
  clearTimeout(rsvpFocusTimer);
  rsvpFocusTimers.forEach(clearTimeout);rsvpFocusTimers=[];
  if(rsvpViewportHandler&&window.visualViewport){window.visualViewport.removeEventListener('resize',rsvpViewportHandler);rsvpViewportHandler=null}
  rsvpRoot.classList.remove('rsvp-editing');
  delete rsvpRoot.dataset.rsvpField;
 }
 function keepRsvpFieldVisible(field){
  if(document.activeElement!==field)return;
  const viewport=window.visualViewport;
  const visibleTop=viewport?viewport.offsetTop:0;
  let visibleBottom=visibleTop+(viewport?viewport.height:window.innerHeight);
  const stickyFooter=document.querySelector('#confirmacion>.rsvp-card>.page-foot');
  if(field.name==='mensaje'&&stickyFooter&&getComputedStyle(stickyFooter).position==='sticky'){
   const footerTop=stickyFooter.getBoundingClientRect().top;
   if(footerTop<visibleBottom)visibleBottom=footerTop;
  }
  const rect=field.getBoundingClientRect();
  let delta=0;
  if(rect.bottom>visibleBottom-18)delta=rect.bottom-(visibleBottom-18);
  else if(rect.top<visibleTop+12)delta=rect.top-(visibleTop+12);
  if(delta)window.scrollTo({top:window.scrollY+delta,behavior:'auto'});
 }
 function scheduleRsvpFieldCheck(field,delays=[120,360,680]){
  delays.forEach(delay=>rsvpFocusTimers.push(setTimeout(()=>keepRsvpFieldVisible(field),delay)));
 }
 rsvpForm.addEventListener('focusin',event=>{
  const field=event.target;
  if(!field.matches('input,select,textarea'))return;
  rsvpRoot.classList.add('rsvp-editing');
  rsvpRoot.dataset.rsvpField=field.name||'';
  clearTimeout(rsvpFocusTimer);
  rsvpFocusTimers.forEach(clearTimeout);rsvpFocusTimers=[];
  if(rsvpViewportHandler&&window.visualViewport){window.visualViewport.removeEventListener('resize',rsvpViewportHandler)}
  rsvpViewportHandler=()=>scheduleRsvpFieldCheck(field,[120,320]);
  if(window.visualViewport){window.visualViewport.addEventListener('resize',rsvpViewportHandler)}
  rsvpFocusTimer=setTimeout(()=>scheduleRsvpFieldCheck(field,[0,220,520]),120);
 });
 rsvpForm.addEventListener('focusout',()=>{
  setTimeout(()=>{
   const active=document.activeElement;
   if(!rsvpForm.contains(active)||!active.matches('input,select,textarea'))clearRsvpEditing();
  },100);
 });
 const donationPopover=document.getElementById('donationPopover');const donationToggle=document.getElementById('donationToggle');const nequiDisplay=document.getElementById('nequiDisplay');
 const nequiFlip=document.getElementById('nequiFlip');const revealNequi=document.getElementById('revealNequi');revealNequi.addEventListener('click',()=>{nequiFlip.classList.add('is-revealed');revealNequi.setAttribute('aria-expanded','true')});
 if(cfg.nequiKey){nequiDisplay.textContent=cfg.nequiKey.replace(/(\d{3})(\d{3})(\d{4})/,'$1 · $2 · $3')}
 donationToggle.addEventListener('click',()=>{donationPopover.hidden=!donationPopover.hidden;donationToggle.setAttribute('aria-expanded',String(!donationPopover.hidden))});
 document.getElementById('closeDonation').addEventListener('click',()=>{donationPopover.hidden=true;donationToggle.setAttribute('aria-expanded','false')});
 document.getElementById('copyNequi').addEventListener('click',async()=>{if(!cfg.nequiKey){showToast('La llave de Nequi se agregará cuando esté disponible.');return}try{await navigator.clipboard.writeText(cfg.nequiKey);document.getElementById('donationAfterCopy').hidden=false;showToast('¡Gracias por tu cariño y por considerar apoyarnos!')}catch(e){showToast('Llave Nequi: '+cfg.nequiKey)}});
 document.getElementById('rsvpForm').addEventListener('submit',async e=>{e.preventDefault();const form=e.currentTarget;const data=Object.fromEntries(new FormData(form).entries());data.fechaEvento='2027-02-07';data.version=pastor?'pastores':'general';data.enviadoEn=new Date().toISOString();const status=document.getElementById('formStatus');if(!cfg.rsvpEndpoint){status.textContent='Formulario de muestra: aún no está conectado a la hoja de respuestas. Al conectarlo recibirás cada confirmación en Google Sheets y por correo.';showToast('Demo: confirma el envío al conectar la hoja de respuestas.');return}try{await fetch(cfg.rsvpEndpoint,{method:'POST',mode:'no-cors',headers:{'Content-Type':'application/x-www-form-urlencoded;charset=UTF-8'},body:new URLSearchParams(data)});status.textContent='¡Gracias! Registramos tu respuesta. Si no recibes confirmación, contáctanos directamente.';form.reset();if(pastor)document.getElementById('familyName').value='Familia pastoral Castillo Salazar'}catch(err){status.textContent='No se pudo enviar en este momento. Intenta de nuevo o avísanos por WhatsApp.'}});
 function stopMusicWhenPageHidden(){
  musicOn=false;
  clearInterval(musicTimer);
  if(songAudio){songAudio.pause();songAudio.currentTime=0}
  if(audioCtx&&audioCtx.state==='running')audioCtx.suspend();
  document.getElementById('musicToggle').setAttribute('aria-label','Reproducir música');
  document.getElementById('audioControls').hidden=true;
 }
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')stopMusicWhenPageHidden()});
 window.addEventListener('pagehide',stopMusicWhenPageHidden);
})();

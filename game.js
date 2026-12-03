'use strict';
const $=id=>document.getElementById(id),canvas=$('room'),ctx=canvas.getContext('2d');
const rooms=new Image(),hero=new Image(),actions=new Image();
rooms.src='room.png';hero.src='pink-hero.png';actions.src='hero-actions.png';
const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const HOTEL='https://www.j-hotel.or.jp/hotel-review/feature/hr753-01/',NEUTRAL='https://www.neutralworks.jp/journal/20221118people/';
const questions=[
 {
  "id": "meal",
  "x": 125,
  "label": "夕食のテーブル",
  "topic": "夕食は寝る何時間前までにとる？",
  "title": "夕食は寝る何時間前までにとる？",
  "desc": "いつもの夕食の時間を選ぼう。",
  "answers": [
   {
    "label": "寝る直前～2時間前",
    "points": 0,
    "action": "寝る前の夕食。いただきます！"
   },
   {
    "label": "寝る3時間～4時間前",
    "points": 20,
    "action": "早めの夕食。いただきます！"
   }
  ],
  "tipTitle": "眠るまでの間に、食べたものをしっかり消化させましょう。",
  "tip": "実はよく噛んで食べることも睡眠には大事なんです。",
  "source": "https://www.pokemonsleep.net/science/aticles01/#article02"
 },
 {
  "id": "coffee",
  "x": 175,
  "label": "食後の飲み物",
  "topic": "寝る前の一杯。どっちを飲む？",
  "title": "寝る前の一杯。どっちを飲む？",
  "desc": "テーブルでひと休み。飲み物を選ぼう。",
  "answers": [
   {
    "label": "カフェイン入りのコーヒー",
    "points": 0,
    "action": "カップを持ち上げて、ひと口。"
   },
   {
    "label": "カフェインのない飲み物",
    "points": 20,
    "action": "今夜はカフェインのない一杯に。"
   }
  ],
  "tipTitle": "寝る前のカフェインを見直そう。",
  "tip": "就寝前はカフェインを含む飲み物を控えて、眠りを妨げる要因を減らしましょう。",
  "source": "https://www.j-hotel.or.jp/hotel-review/feature/hr753-01/"
 },
 {
  "id": "light",
  "x": 330,
  "label": "部屋の明かり",
  "topic": "寝る前に過ごす部屋の明かりは？",
  "title": "寝る前に過ごす部屋の明かりは？",
  "desc": "寝室だけでなく、寝る前にいる部屋も。",
  "answers": [
   {
    "label": "昼間と同じくらいの明るさ",
    "points": 0,
    "action": "明かりはそのまま。部屋はまだ明るい。"
   },
   {
    "label": "少し暗めの落ち着いた明るさ",
    "points": 20,
    "action": "明るさを落とす。部屋が、やさしい夜の色に。"
   }
  ],
  "tipTitle": "寝る前から、部屋の明るさを少し落としましょう。",
  "tip": "寝室だけでなく、夕方以降は明るすぎる照明を避けて、眠る準備をしていきましょう。",
  "source": "https://www.j-hotel.or.jp/hotel-review/feature/hr753-01/"
 },
 {
  "id": "phone",
  "x": 440,
  "label": "ベッドのそば",
  "topic": "寝る時間になったけど、スマホやゲームをもう少し続けたい。どうする？",
  "title": "寝る時間になったけど、スマホやゲームをもう少し続けたい。どうする？",
  "desc": "通知が届いた。いつもの自分なら？",
  "answers": [
   {
    "label": "時間を気にせず続ける",
    "points": 0,
    "action": "画面が光る。スクロールしているうちに、30分…。"
   },
   {
    "label": "時間を決めて切り上げる",
    "points": 20,
    "action": "画面を消して、スマホを置いた。"
   }
  ],
  "tipTitle": "寝る前のスマホやゲームは早めに切り上げよう。",
  "tip": " つい夜更かしして睡眠時間を削らないよう、寝る時間を確保することを心がけましょう。",
  "source": "https://www.j-hotel.or.jp/hotel-review/feature/hr753-01/"
 },
 {
  "id": "temperature",
  "x": 555,
  "label": "寝室の温度",
  "topic": "夜中に暑さ・寒さが気になる季節。\n部屋の温度はどうする？",
  "title": "夜中に暑さ・寒さが気になる季節。\n部屋の温度はどうする？",
  "desc": "今夜の空調や寝具は、どうしよう。",
  "answers": [
   {
    "label": "気になるけれど、そのまま寝る",
    "points": 0,
    "action": "室温はそのまま。少し落ち着かない…。"
   },
   {
    "label": "朝まで快適になるよう空調を調整する",
    "points": 20,
    "action": "空調と寝具を調整。朝まで快適な部屋に。"
   }
  ],
  "tipTitle": "暑さ・寒さを我慢しない寝室に。",
  "tip": "寝具と空調を調整して、自分にとって快適な室温を朝まで保ちましょう。",
  "source": "https://www.neutralworks.jp/journal/20221118people/"
 }
];
const finalComment="睡眠は原則として、「減点法」です。\n 「よく眠るために何をしよう？」と考えるだけでなく、「睡眠を邪魔しているものはないかな？」と振り返ってみてください。\n 寝る前の過ごし方や寝室の環境など、意外と身近なところに見直せるポイントがあります。まずは今日から、一つ変えてみることから始めてみましょう。";
let W=360,H=310,last=0,ready=false,state;
const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
function resize(){const r=canvas.getBoundingClientRect();H=Math.max(170,Math.round(r.height*W/r.width));canvas.width=W;canvas.height=H;ctx.imageSmoothingEnabled=false;}
new ResizeObserver(resize).observe(canvas);
function closeDialog(){if($('overlay').open)$('overlay').close();state.paused=false;}
function reset(){
 if($('overlay').open)$('overlay').close();
 Sound.reset();
 state={mode:'enter',step:0,hp:0,revealedHP:0,recoveryChimes:0,answers:[],playerX:55,playerY:370,targetX:125,camera:0,timer:0,anim:0,paused:false,dim:0,dimTarget:0,done:false,activeAction:null,minutes:1320,tvOn:false,temperatureSet:false,facing:1,moving:true};
 $('effect').textContent='';$('time-passed').textContent='';$('clock').textContent='22:00';$('phase').textContent='おかえり';$('scene-label').textContent='あなたの部屋';$('caption').textContent='おかえりなさい。今日は、どんな夜にする？';$('question-label').textContent='今夜の冒険';$('question').textContent='まずは、お部屋へ。';$('description').textContent='５つの質問に答えると、最後に回復HPがわかります。';$('choices').innerHTML='<div class="waiting">お部屋に入っています…</div>';$('honesty').textContent='いい答えより、いつもの答えを。';hud();
}
function hud(){
 const revealed=['recover','result'].includes(state.mode),displayHP=state.mode==='result'?state.hp:state.revealedHP;
 $('hp').textContent=revealed?displayHP:'?';$('hp-bar').style.width=(revealed?displayHP:0)+'%';$('hp-status').textContent='回復HP';$('meter').classList.toggle('pending',!revealed);$('meter').setAttribute('aria-label',revealed?`回復HP ${displayHP} / 100`:'回復HPは、５問のあとに発表');
 $('steps').innerHTML=questions.map((_,i)=>`<i class="${i<state.answers.length?'done':i===state.step?'current':''}" aria-label="${i+1}問目${i<state.answers.length?'回答済み':''}"></i>`).join('');
}
function clockText(){const m=Math.floor(state.minutes);return String(Math.floor(m/60)%24).padStart(2,'0')+':'+String(m%60).padStart(2,'0');}
function showQuestion(){
 state.mode='question';state.activeAction=null;state.moving=false;state.facing=1;const q=questions[state.step];
 $('question-label').textContent=`${state.step+1} / 5　いつものあなたなら？`;$('question').textContent=q.title;$('description').textContent=q.desc;$('scene-label').textContent=q.label;$('phase').textContent='あなたの夜';$('clock').textContent=clockText();$('caption').textContent='いつもの自分に近い方を、タップ。';$('honesty').textContent='いい答えより、いつもの答えを。';
 $('choices').innerHTML=q.answers.map((a,i)=>`<button class="choice" data-answer="${i}">${a.label}</button>`).join('');document.querySelectorAll('[data-answer]').forEach(b=>b.onclick=()=>answer(Number(b.dataset.answer)));hud();
}
function answer(index){
 if(!ready||state.mode!=='question'||state.paused||![0,1].includes(index))throw Error('今は回答できません。');
 const q=questions[state.step],a=q.answers[index];
 state.answers.push({id:q.id,title:q.title,topic:q.topic,label:a.label,points:a.points,tipTitle:q.tipTitle,tip:q.tip,source:q.source});
 // Derive the total from the answer ledger, never from an animation or timer.
 state.hp=state.answers.reduce((sum,entry)=>sum+entry.points,0);state.mode='act';state.timer=0;
 $('effect').textContent='';
 state.activeAction={id:q.id,index,startX:state.playerX,startMinutes:state.minutes,extraMinutes:index===0?(q.id==='phone'?30:q.id==='tv'?45:0):0};
 if(q.id==='light')state.dimTarget=index===1?.58:0;if(q.id==='temperature')state.temperatureSet=index===1;if(q.id==='tv')state.tvOn=index===0;
 $('caption').textContent=a.action;$('honesty').textContent='回復HPは、５問のあとに発表。';document.querySelectorAll('[data-answer]').forEach(b=>{b.disabled=true;b.classList.toggle('selected',Number(b.dataset.answer)===index);});hud();return snapshot();
}
function actionDuration(){if(state.activeAction?.id==='meal')return 6.3;return state.activeAction?.id==='tv'&&state.activeAction.index===0?4.8:state.activeAction?.id==='phone'&&state.activeAction.index===0?4:2.8;}
function next(){
 state.minutes=Math.round(state.minutes)+5;state.step++;state.activeAction=null;state.timer=0;$('effect').textContent='';$('time-passed').textContent='';state.moving=true;
 if(state.step>=questions.length){state.mode='finishwalk';state.targetX=535;state.tvOn=false;$('choices').innerHTML='<div class="waiting">ベッドへ…</div>';$('caption').textContent='そろそろ、おやすみなさい。';}
 else{state.targetX=questions[state.step].x;state.mode='walk';$('caption').textContent='次の場面へ、てくてく。';$('choices').innerHTML='<div class="waiting">次の場面へ…</div>';}
 $('clock').textContent=clockText();
}
function startRecovery(){
 state.mode='recover';state.timer=0;state.revealedHP=0;state.recoveryChimes=0;state.dimTarget=.68;
 $('honesty').textContent='今日も一日、おつかれさまでした。';$('phase').textContent='結果発表';$('question-label').textContent='今夜の回復HP';$('question').textContent='0 / 100 HP';$('description').textContent='あなたの夜を、振り返ろう。';$('effect').textContent='';$('choices').innerHTML='<div class="waiting">回復HPを発表中…</div>';hud();
}

function finish(){
 $('honesty').textContent='できそうなことから、少しずつ。';
 $('effect').textContent='';state.done=true;state.mode='result';$('phase').textContent='結果発表';$('clock').textContent='07:00';$('caption').textContent=state.hp===100?'５つの習慣で、100 HP回復！':'今夜から、できそうなことをひとつ。';$('question').textContent='おつかれさまでした。';$('description').textContent='５つの睡眠習慣を振り返りました。';$('choices').innerHTML='<button class="choice" id="view-result">結果をもう一度見る</button><button class="choice" id="replay">もう一度あそぶ</button>';$('view-result').onclick=showResult;$('replay').onclick=reset;hud();showResult();
}
function showResult(){
 const tips=state.answers.filter(a=>a.points===0),perfect=tips.length===0;
 openDialog(`<div class="dialog-banner">柳沢先生と振り返ろう</div><img class="portrait" src="yanagisawa.jpg" alt="柳沢正史氏の写真"><div class="dialog-body"><p class="photo-credit">写真：筑波大学 IIIS</p><h2 id="dialog-title">${perfect?'よい睡眠習慣を選べましたね。':'今夜から、できることをひとつ。'}</h2><p class="authored-note">ゲーム用メッセージ（ご本人の発言ではありません）</p><div class="result-score">${state.hp}<span> / 100 回復HP</span></div><p>${perfect?'５つすべてで、睡眠を大切にする選択ができました。この調子で続けていきましょう。':'心地よく眠るために、今夜から試してみましょう。'}</p>${tips.length?`<ol class="advice-list">${tips.map(a=>`<li><h3>${a.tipTitle}</h3><p>${a.tip}</p></li>`).join('')}</ol>`:''}<div class="result-tip final-comment"><h3>睡眠を振り返るヒント</h3><p>${finalComment}</p></div><button id="again">もう一度あそぶ</button><button id="share" class="secondary">結果をコピー</button><button id="close-result" class="text-button">部屋に戻る</button><p id="copy-note" class="share-note" aria-live="polite"></p><small>回復HPは、睡眠習慣を振り返るためのゲーム内スコアです。実際の睡眠の質や回復量を示すものではありません。<br>質問・助言は公開インタビューをもとにした改編です。柳沢氏ご本人・所属機関の監修や推薦ではありません。</small><details class="sources"><summary>参考にしたインタビュー</summary><p><a href="https://www.pokemonsleep.net/science/aticles01/#article02" target="_blank" rel="noopener">Pokémon Sleep 睡眠の研究</a><br><a href="${HOTEL}" target="_blank" rel="noopener">日本ホテル協会 HOTEL REVIEW 753</a><br><a href="${NEUTRAL}" target="_blank" rel="noopener">NEUTRALWORKS. 柳沢正史インタビュー</a></p></details></div>`);
 $('again').onclick=reset;$('close-result').onclick=closeDialog;$('share').onclick=async()=>{const text=`おやすみクエスト：今回の回復HP ${state.hp}/100。５つの睡眠習慣を振り返りました。ゲーム内スコアです。\nhttps://scarlettmind.github.io/oyasumi-quest/`;try{await navigator.clipboard.writeText(text);$('copy-note').textContent='コピーしました。';}catch{$('copy-note').textContent=text;}};
}
function openDialog(html){state.paused=true;$('dialog-content').innerHTML=html;if(!$('overlay').open)$('overlay').showModal();$('overlay').scrollTop=0;}
function update(dt){
 if(!ready||state.paused)return;state.anim+=dt;state.dim+=(state.dimTarget-state.dim)*Math.min(1,dt*3);
 if(['enter','walk','finishwalk'].includes(state.mode)){
  // First leave the couch into the foreground aisle; then walk horizontally.
  if(state.playerY<369.5){state.playerY=Math.min(370,state.playerY+dt*95);state.moving=true;}
  else{state.playerY=370;const diff=state.targetX-state.playerX;state.moving=Math.abs(diff)>.5;if(state.moving)state.facing=Math.sign(diff);state.playerX+=Math.sign(diff)*Math.min(Math.abs(diff),dt*110);
   if(Math.abs(state.targetX-state.playerX)<.5){state.playerX=state.targetX;state.moving=false;if(state.mode==='finishwalk'){state.mode='climb';state.timer=0;$('caption').textContent='ベッドに入って、おやすみなさい。';}else showQuestion();}
  }
 }
 else if(state.mode==='act'){
  state.timer+=dt;const a=state.activeAction,duration=actionDuration();if(a.id==='tv'&&a.index===0){state.playerY=370-44*clamp(state.timer,0,1);state.moving=state.timer<1;}
  const progress=clamp((state.timer-(a.id==='tv'?1:.4))/(duration-1),0,1);state.minutes=a.startMinutes+Math.floor(a.extraMinutes*progress);$('clock').textContent=clockText();if(a.extraMinutes)$('time-passed').textContent=`${Math.floor(a.extraMinutes*progress)} 分 経過`;
  if(state.timer>=duration){state.minutes=a.startMinutes+a.extraMinutes;next();}
 }else if(state.mode==='climb'){state.timer+=dt;const p=clamp(state.timer/.9,0,1);state.playerX=535+15*p;state.playerY=370-73*p;state.moving=false;if(p===1){state.mode='sleep';state.timer=0;}}
 else if(state.mode==='sleep'){state.timer+=dt;if(state.timer>1.1)startRecovery();}
 else if(state.mode==='recover'){
  state.timer+=dt;
  const progress=reducedMotion?1:clamp(state.timer/2.4,0,1);
  state.revealedHP=Math.round(state.hp*(1-Math.pow(1-progress,2)));
  const chimes=Math.floor(state.revealedHP/20);
  if(chimes>state.recoveryChimes){state.recoveryChimes=chimes;Sound.answer(true);}
  $('question').textContent=`${state.revealedHP} / 100 HP`;hud();
  if(state.timer>(reducedMotion?1.2:3.4))finish();
 }
 state.playerX=clamp(state.playerX,40,610);state.camera+=(clamp(state.playerX-180,0,360)-state.camera)*Math.min(1,dt*6);
}
// Source rectangles isolate each generated pose. Clipping removes adjacent poses
// where the remote and sleeping frames overlap horizontally in the sprite sheet.
const actionRects=[[14,196,320,450],[351,196,320,450],[688,196,311,450],[1003,290,355,356],[1357,196,380,450],[1690,420,482,247]];
function sprite(pose,x,bottom,flip=false,height=79){
 let image=hero,rect;if(typeof pose==='number'){image=actions;rect=actionRects[pose];}else{const cell=hero.naturalWidth/3;rect=pose==='walk'?[cell+95,140,450,610]:[110,140,440,610];}
 const scale=height/rect[3],width=rect[2]*scale;ctx.save();ctx.translate(x,bottom);if(flip)ctx.scale(-1,1);ctx.translate(-width/2,-height);ctx.scale(scale,scale);
 if(pose===4){ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(380,0);ctx.lineTo(380,280);ctx.lineTo(320,280);ctx.lineTo(320,450);ctx.lineTo(0,450);ctx.closePath();ctx.clip();}
 if(pose===5){ctx.beginPath();ctx.moveTo(60,0);ctx.lineTo(482,0);ctx.lineTo(482,247);ctx.lineTo(0,247);ctx.lineTo(0,75);ctx.lineTo(60,75);ctx.closePath();ctx.clip();}
 ctx.drawImage(image,...rect,0,0,rect[2],rect[3]);ctx.restore();
}
function drawRiceBowl(x,y,tilt=0){
 ctx.save();ctx.translate(x,y);ctx.rotate(tilt);
 // Small ceramic bowl with a tall, stepped mound of white rice.
 ctx.fillStyle='#d9dce7';ctx.fillRect(-13,-3,26,7);ctx.fillRect(-10,4,20,6);ctx.fillRect(-6,10,12,3);
 ctx.fillStyle='#fff';ctx.fillRect(-12,-8,24,5);ctx.fillRect(-9,-13,18,5);ctx.fillRect(-6,-18,12,5);ctx.fillRect(-3,-21,6,3);
 ctx.fillStyle='#e9e6de';ctx.fillRect(-8,-8,2,3);ctx.fillRect(2,-15,2,3);ctx.fillRect(6,-6,3,2);
 ctx.fillStyle='#8b9bb8';ctx.fillRect(-9,5,18,3);ctx.restore();
}
function drawMeal(x,bottom,t){
 const lift=clamp((t-.6)/.7,0,1)*clamp((5.6-t)/.7,0,1),eating=lift>.95;
 const pulse=reducedMotion?0:Math.sin(t*13)*1.2;
 // Feet and torso stay planted; only the head tilts upward at the neck.
 ctx.save();ctx.beginPath();ctx.rect(x-35,bottom-39,70,40);ctx.clip();sprite('stand',x,bottom);ctx.restore();
 ctx.save();ctx.translate(x+2,bottom-40);ctx.rotate(-.65*lift);
 ctx.drawImage(actions,351,196,265,221,-29,-39,47,39);ctx.restore();
 const bx=x+26-10*lift,by=bottom-34-11*lift+pulse*lift;
 // Connected sleeves and hands follow the raised bowl.
 ctx.strokeStyle='#6d354f';ctx.lineWidth=10;ctx.beginPath();ctx.moveTo(x+1,bottom-31);ctx.lineTo(x+17,bottom-27-20*lift);ctx.lineTo(bx+3,by+9);ctx.stroke();
 ctx.strokeStyle='#ef9ab9';ctx.lineWidth=6;ctx.stroke();ctx.fillStyle='#ffd9bb';ctx.fillRect(bx-1,by+5,7,7);
 drawRiceBowl(bx,by,-.08*lift);
 // The right hand carries a pair of chopsticks from the rice mound to the mouth.
 const bite=eating?(reducedMotion?.65:(1-Math.cos(t*6))/2):0;
 const tipX=bx-2-10*bite,tipY=by-17-3*bite;
 const handX=tipX+29,handY=tipY+7;
 ctx.strokeStyle='#6d354f';ctx.lineWidth=9;ctx.beginPath();ctx.moveTo(x+9,bottom-30);ctx.lineTo(x+35,bottom-24);ctx.lineTo(handX,handY);ctx.stroke();
 ctx.strokeStyle='#ef9ab9';ctx.lineWidth=5;ctx.stroke();
 ctx.strokeStyle='#70492f';ctx.lineWidth=3;
 for(let i=0;i<2;i++){ctx.beginPath();ctx.moveTo(tipX,tipY+i*3);ctx.lineTo(handX+10,handY+i*4);ctx.stroke();}
 ctx.strokeStyle='#e8be7e';ctx.lineWidth=1;
 for(let i=0;i<2;i++){ctx.beginPath();ctx.moveTo(tipX,tipY+i*3);ctx.lineTo(handX+10,handY+i*4);ctx.stroke();}
 ctx.fillStyle='#ffd9bb';ctx.fillRect(handX-3,handY-2,7,8);
 if(eating){ctx.fillStyle='#fff';ctx.fillRect(tipX-2,tipY-2,5,4);}

 if(eating&&!reducedMotion)for(let i=0;i<18;i++){
  const age=((t-1.3)*.85+i/18)%1,rx=bx+(i%7-3)*15*age,ry=by-15-100*age+115*age*age;
  ctx.save();ctx.translate(Math.round(rx),Math.round(ry));ctx.rotate(age*6+i);ctx.fillStyle='#fff';ctx.fillRect(-1,-2,2,5);ctx.restore();
 }
 ctx.fillStyle='#ffe8b5';ctx.font='bold 15px "DotGothic16",sans-serif';ctx.textAlign='center';ctx.fillText(eating?'もぐもぐ！':'いただきます！',x,bottom-150);ctx.textAlign='left';
}
function draw(){
 ctx.clearRect(0,0,W,H);ctx.fillStyle='#302946';ctx.fillRect(0,0,W,H);if(!ready)return;
 const top=H-400,floor=top+state.playerY,cam=state.camera,px=state.playerX-cam;ctx.drawImage(rooms,0,0,rooms.naturalWidth,rooms.naturalHeight*.88,-cam,top,720,422);
 const a=state.activeAction,t=state.timer;
 // A stitched name label on the bed foot, moving with the room camera.
 ctx.fillStyle='#f3ecdf';ctx.fillRect(529-cam,top+300,66,14);ctx.fillStyle='#303b53';ctx.font='italic bold 12px Georgia,serif';ctx.textAlign='center';ctx.fillText('airweave',562-cam,top+311);ctx.textAlign='left';
 if(state.step===0){ctx.fillStyle='#39293d';ctx.fillRect(70-cam,top+322,97,8);ctx.fillRect(78-cam,top+330,8,43);ctx.fillRect(151-cam,top+330,8,43);ctx.fillStyle='#b07d66';ctx.fillRect(70-cam,top+318,97,6);ctx.fillStyle='#f7ebd3';ctx.fillRect(86-cam,top+309,24,9);ctx.fillStyle='#e8a2b6';ctx.fillRect(89-cam,top+314,18,6);ctx.fillStyle='#f5edcf';ctx.fillRect(126-cam,top+311,27,5);ctx.fillStyle='#b4784e';ctx.fillRect(131-cam,top+308,17,5);}

 if(state.tvOn){ctx.fillStyle='#abc5ec';ctx.fillRect(390-cam,top+269,32,21);ctx.fillStyle='#657eaf';ctx.fillRect(390-cam,top+279+Math.sin(state.anim*2)*3,32,7);ctx.fillStyle='rgba(158,186,244,.10)';ctx.fillRect(240-cam,top+265,185,62);}
 let pose='stand',bottom=floor,flip=state.facing<0,height=79;const walking=state.moving;
 if(walking){pose=Math.floor(state.anim*7)%2?'walk':'stand';if(!reducedMotion)bottom+=Math.sin(state.anim*14)*1.3;}
 else if(a?.id==='coffee'){pose=t>.65&&t<1.9?1:0;}
 else if(a?.id==='phone'){pose=a.index===0||t<1?2:'stand';}
 else if(a?.id==='tv'&&a.index===0){pose=3;height=63;bottom=top+326;}
 else if(a?.id==='tv'||a?.id==='temperature'&&a.index===1||a?.id==='light'&&a.index===1){pose=4;}
 else if(['sleep','recover','result'].includes(state.mode)){pose=5;height=38;bottom=top+297;}
 if(a?.id==='meal')drawMeal(px,bottom,t);else sprite(pose,px,bottom,flip,height);
 if(a?.id==='phone'&&a.index===0){ctx.fillStyle='#b9dfff25';ctx.fillRect(px-23,bottom-68,49,54);ctx.fillStyle='#e0eeff';ctx.font='10px monospace';ctx.fillText('スクロール',px-24,bottom-86);ctx.fillStyle='#d2edff';ctx.fillRect(px+11,bottom-42,7,9);ctx.fillStyle='#6a98c9';ctx.fillRect(px+12,bottom-40+(Math.floor(state.anim*3)%3),5,2);}
 if(a?.id==='temperature'){ctx.font='12px "DotGothic16",sans-serif';ctx.fillStyle='#fff0d5';ctx.textAlign='center';ctx.fillText(a.index===1?'快適に調整':'そのまま',px,bottom-95);ctx.textAlign='left';}
 if(state.dim>.01){ctx.fillStyle=`rgba(12,13,44,${state.dim})`;ctx.fillRect(0,0,W,H);}
 if(['sleep','recover','result'].includes(state.mode)){ctx.fillStyle='#ffe7e8';ctx.font='13px "DotGothic16",sans-serif';ctx.fillText('Z z',px+37,bottom-38-(reducedMotion?0:Math.sin(state.anim*2)*3));}
}
function loop(t){const dt=Math.min((t-last)/1000||0,.04);last=t;Sound.tick(state.step);update(dt);draw();requestAnimationFrame(loop);}
function snapshot(){return {mode:state.mode,step:state.step,hp:state.hp,answers:state.answers,paused:state.paused,done:state.done,ready,minutes:state.minutes,dim:state.dim,activeAction:state.activeAction,playerX:state.playerX,playerY:state.playerY,camera:state.camera,moving:state.moving,soundEnabled:Sound.enabled};}
$('restart').onclick=reset;
$('sound').onclick=()=>Sound.toggle();Sound.label();
$('info').onclick=()=>openDialog(`<div class="dialog-body"><h2 id="dialog-title">あそびかた</h2><p>部屋の５つの場面で、いつもの自分に近い答えを選んでください。選択に合わせて主人公が動きます。</p><p>睡眠を大切にする選択で20 HP回復。それ以外の選択は0 HPで、加点されません。合計は最大100 HPです。答えている間はHPを隠し、５問のあとにまとめて発表します。見直せる習慣には、それぞれのアドバイスが届きます。</p><p>HPはゲーム内のスコアで、実際の睡眠の質や回復量ではありません。同じ配点でも、各習慣の影響が同じという意味ではありません。</p><button id="close-info">ゲームに戻る</button><small>BGMと効果音は、ON／OFFボタンで切り替えられます。<br>本作は非公式コンセプト。質問・助言は公開インタビューをもとにした改編です。柳沢氏ご本人・所属機関の監修や推薦ではありません。<br><a href="https://www.pokemonsleep.net/science/aticles01/#article02" target="_blank" rel="noopener">参考：Pokémon Sleep 睡眠の研究</a><br><a href="${HOTEL}" target="_blank" rel="noopener">参考：HOTEL REVIEW 753</a><br><a href="${NEUTRAL}" target="_blank" rel="noopener">参考：NEUTRALWORKS.</a><br><a href="https://wpi-iiis.tsukuba.ac.jp/japanese/research/member/detail/masashiyanagisawa/" target="_blank" rel="noopener">写真出典：筑波大学 IIIS</a><br><a href="https://airweave.jp/labo/sleep_diagnosis/light.shtml" target="_blank" rel="noopener">着想元：エアウィーヴ睡眠診断</a></small></div>`);
$('dialog-content').addEventListener('click',e=>{if(e.target.id==='close-info')closeDialog();});
$('overlay').addEventListener('cancel',e=>{e.preventDefault();closeDialog();});
function assetsReady(){if([rooms,hero,actions].every(im=>im.complete&&im.naturalWidth)){ready=true;$('loading').style.display='none';}}
for(const im of [rooms,hero,actions]){im.onload=assetsReady;im.onerror=()=>{$('loading').textContent='読み込めませんでした。再読み込みしてください。';};}
resize();reset();assetsReady();requestAnimationFrame(loop);
if(document.modelContext?.registerTool){const definitions=[
 {name:'read_sleep_game',description:'Read the sleep habit game state',inputSchema:{type:'object',properties:{},additionalProperties:false},annotations:{readOnlyHint:true},execute:snapshot},
 {name:'answer_sleep_question',description:'Answer current sleep habit question, option 0 or 1. Available only in question mode.',inputSchema:{type:'object',properties:{option:{type:'integer',enum:[0,1]}},required:['option'],additionalProperties:false},execute:({option})=>answer(option)},
 {name:'restart_sleep_game',description:'Reset the game and all answers',inputSchema:{type:'object',properties:{},additionalProperties:false},execute:()=>{reset();return snapshot();}}
 ];for(const tool of definitions){try{Promise.resolve(document.modelContext.registerTool(tool)).catch(()=>{});}catch{}}}

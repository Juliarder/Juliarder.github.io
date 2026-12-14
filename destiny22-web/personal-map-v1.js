'use strict';
window.D22PersonalMap=(()=>{
 const ns='http://www.w3.org/2000/svg';
 // The 22 indexed positions keep their existing web/Android reading IDs.
 const base=[
  [11.4,49,'Характер','main'],[50,9.8,'Ценности','main'],[88.6,49,'Опыт','main'],[50,87.8,'Путь','main'],[50,49,'Зона комфорта','main'],
  [28.5,26.8,'Вклад в семью','family'],[32.1,30.5,'Семейные уроки','family'],[27.9,71.1,'Связь с родителями','family'],
  [57,49,'Деньги: что получается создавать','money'],[67.1,58.9,'Денежные привычки','money'],[81.7,49,'Рост дохода','money'],
  [61.6,60.7,'Вход в отношения','relationships'],[59.9,65.8,'Как строится связь','relationships'],[68.2,67,'Основа совместной жизни','relationships'],
  [22.9,21.2,'Рабочий стиль','work'],[77.1,21.2,'Ресурсы в работе','work'],[72.4,26.8,'Направления','work'],[68.7,30.5,'Зона внимания в работе','work'],
  [22.9,76.3,'Вектор самореализации','self'],[77.1,76.3,'Потенциал','self'],[32.2,66.9,'Препятствия','self'],[72.3,71.1,'Практический ориентир','self']
 ];
 const turns=[[6.6,49],[19.3,17.7],[50,5],[80.7,17.7],[93.4,49],[80.7,79.7],[50,92.7],[19.3,79.7]]
  .map(([x,y])=>[50+(x-50)*1.065,49+(y-49)*1.065]);
 const themes=[['','Все точки'],['main','Основа'],['family','Семья'],['money','Деньги'],['relationships','Отношения'],['work','Работа'],['self','Самореализация'],['chakra','Чакры']];
 const colors=['#97328e','#97328e','#bd342c','#bd342c','#f2ce51'];
 const axisColors=['#465caa','#465caa','#177893','#177893','#227247','#227247','#ad562b','#ad562b'];
 const male='#7044ad',female='#b04372';
 function ageScale(v,reduce){
  const [a,b,c,d]=v,r=(x,y)=>reduce(x+y),ends=[a,r(a,b),b,r(b,c),c,r(c,d),d,r(d,a),a];
  return turns.map((point,i)=>{
   const l=ends[i],k=ends[i+1],m=r(l,k),q=r(l,m),t=r(m,k),age=i*10;
   return {point,age,periods:[[1,2,r(l,q)],[2,3,q],[3,4,r(q,m)],[5,5,m],[6,7,r(m,t)],[7,8,t],[8,9,r(t,k)]].map(([a,b,n])=>[age+a,age+b,n])};
  });
 }
 function points(v,reduce){
  const [a,b,c,d,e]=v,r=(x,y)=>reduce(x+y),al=r(a,e),at=r(b,e);
  return [
   ...base.map(([x,y,title,zone],i)=>({x,y,title,zone,value:v[i],index:i})),
   ...[[18.5,49,'Аджна · физика',r(a,al)],[50,17.2,'Аджна · энергия',r(b,at)],
       [24.3,49,'Вишудха · физика',al],[50,22.8,'Вишудха · энергия',at],
       [36.6,49,'Анахата · физика',r(al,e)],[50,35,'Анахата · энергия',r(at,e)],
       [75.7,49,'Свадхистхана · физика',r(e,c)],[50,74.4,'Свадхистхана · энергия',r(e,d)]]
     .map(([x,y,title,value],axis)=>({x,y,title,value,zone:'chakra',axis}))
  ];
 }
 function svg(tag,attrs={},text){
  const out=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))out.setAttribute(k,v);
  if(text!==undefined)out.textContent=text;return out;
 }
 function paint(scale){
  const root=svg('svg',{viewBox:'0 0 100 100','aria-hidden':'true'});
  const trace=(d,stroke,w=.37)=>svg('path',{d,stroke,'stroke-width':w,fill:'none'});
  const text=(x,y,caption,opt={})=>svg('text',{x,y,fill:'#463253','font-size':2.25,'text-anchor':'middle','dominant-baseline':'central',...opt},caption);
  root.append(svg('polygon',{points:turns.map(([x,y])=>x+','+y).join(' '),fill:'none',stroke:'#4c4154','stroke-width':'.32'}),
   trace('M25 23H75V74.4H25Z M50 9.8 88.6 49 50 87.8 11.4 49Z','#302837',.36),
   trace('M50 9.8V87.8 M11.4 49H88.6','#75698a',.23),
   svg('circle',{cx:50,cy:49,r:23.8,stroke:'#827787','stroke-width':.22,fill:'none'}),
   trace('M33.9 32.2 66.6 65.2 M35.1 34.8 33.9 32.2 36.6 33.2 M63.8 64.4 66.6 65.2 65.3 62.7',male,.34),
   trace('M33.5 65.8 66.7 32.2 M64 33.3 66.7 32.2 65.5 34.9 M34.5 63.2 33.5 65.8 36.2 64.8',female,.34),
   text(42.6,37.7,'Мужской род',{fill:male,transform:'rotate(45 42.6 37.7)','font-weight':700}),
   text(57.5,37.7,'Женский род',{fill:female,transform:'rotate(-45 57.5 37.7)','font-weight':700}),
   text(50,54.8,'Зона комфорта',{'font-size':2.1}),
   svg('path',{d:'M50 74.4 75.7 49',stroke:'#9d8ca6','stroke-width':.3,'stroke-dasharray':'1.1 1.05',fill:'none'}),
   text(65.2,54.3,'$',{fill:'#397a2b','font-size':4.8}),text(54.5,63.5,'♥',{fill:'#bf2943','font-size':4.6}));
  addAgeScale(root,scale,trace,text);
  return root;
 }
 function addAgeScale(root,scale,trace,text){
  for(let i=0;i<8;i++){
   const {point:[x,y],age,periods}=scale[i],[x2,y2]=turns[(i+1)%8];
   const [dx,dy]=[x2-x,y2-y],l=Math.hypot(dx,dy),nx=dy/l,ny=-dx/l;
   let angle=Math.atan2(dy,dx)*180/Math.PI;if(angle>90)angle-=180;if(angle< -90)angle+=180;
   const radial=Math.hypot(x-50,y-49),lx=Math.max(2.4,Math.min(97.6,x+(x-50)*2.65/radial)),ly=Math.max(2.2,Math.min(97.8,y+(y-49)*2.65/radial));
   const marker=text(lx,ly,age,{'font-weight':700,'font-size':2.05});marker.dataset.decade=age;root.append(marker);
   periods.forEach(([s,e,n],j)=>{
    const a=x+dx*(j+1)/8,b=y+dy*(j+1)/8;
    const group=svg('g',{transform:'translate('+a+' '+b+') rotate('+angle+')'});
    group.dataset.age=s;group.dataset.arcana=n;
    const sign=(nx*-Math.sin(angle*Math.PI/180)+ny*Math.cos(angle*Math.PI/180))>=0?1:-1;
    group.append(trace('M0 -.60V.60','#6d6474',.16),
     text(0,sign*1.52,n,{'font-size':2.18,'font-weight':780,fill:'#702dac'}),
     text(0,-sign*1.25,s===e?s:s+'–'+e,{'font-size':1.4}));
    root.append(group);
   });
  }
 }
 function perimeter(values,reduce){
  const root=svg("svg",{viewBox:"0 0 100 100","aria-hidden":"true"});
  root.append(svg("polygon",{points:turns.map(([x,y])=>x+","+y).join(" "),fill:"none",stroke:"#4c4154","stroke-width":".32"}));
  addAgeScale(root,ageScale(values,reduce),(d,stroke,w)=>svg("path",{d,stroke,"stroke-width":w,fill:"none"}),(x,y,caption,opt)=>svg("text",{x,y,fill:"#463253","text-anchor":"middle","dominant-baseline":"central",...opt},caption));
  return root;
 }
 function render(map,panel,v,reduce,catalog,node,openReading){
  const entries=points(v,reduce),scale=ageScale(v,reduce);
  const controls=node('div','');controls.className='full-map-controls';
  const label=node('label','Тема карты'),choice=node('select','');
  choice.id='matrix-theme';
  for(const [id,title] of themes){const o=node('option',title);o.value=id;choice.append(o)}
  label.append(choice);controls.append(label);
  const note=node('div','');note.className='insight full-map-note';note.hidden=true;note.tabIndex=-1;
  const legend=node('div','');legend.className='full-map-legend';
  for(const [title,copy,color] of [['Мужской род','отцовская ветвь',male],['Женский род','материнская ветвь',female],['Зона комфорта','центральный аркан','#ad790b']]){
   const line=node('p','');line.style.borderColor=color;line.append(node('strong',title+' · '),document.createTextNode(copy));legend.append(line);
  }
  legend.append(node('p','Арканы вынесены наружу, возрастные интервалы подписаны с другой стороны линии.'));
  const help=node('details','');help.className='full-map-list';
  const grid=node('div','');grid.className='pair-point-buttons';
  help.append(node('summary','Все точки списком'),grid);
  const ages=node('details','');ages.className='full-map-list';
  const ageGrid=node('div','');ageGrid.className='full-map-age-list';ages.append(node('summary','Возрастная шкала списком'),ageGrid);
  for(const edge of scale){
   const block=node('section','');block.append(node('h4',edge.age+'–'+(edge.age+10)+' лет'));
   for(const [a,b,n] of edge.periods)block.append(node('p',(a===b?a:a+'–'+b)+' · аркан '+n));ageGrid.append(block);
  }
  map.classList.add('full-personal-map');
  map.replaceChildren(paint(scale));
  const buttons=[];
  for(const pt of entries){
   const btn=node('button',pt.value);btn.type='button';btn.className='full-map-point';
   btn.style.left=pt.x+'%';btn.style.top=pt.y+'%';btn.dataset.zone=pt.zone;btn.dataset.matrixNode=pt.index??('axis-'+pt.axis);
   btn.setAttribute('aria-label',pt.title+': аркан '+pt.value);
   if(pt.index!==undefined){btn.dataset.position=pt.index;btn.setAttribute('aria-controls','matrix-reading-'+pt.index);}
   btn.setAttribute('aria-pressed','false');
   if(pt.zone==='main'){btn.style.setProperty('--arcana-color',colors[pt.index]);if(pt.index===4)btn.classList.add('full-map-center');}
   if(pt.zone==='chakra')btn.style.setProperty('--arcana-color',axisColors[pt.axis]);
   if([14,15,18,19].includes(pt.index))btn.classList.add('full-map-corner');
   const select=()=>{
    note.hidden=true;
    for(const x of buttons)if(x.pt.zone==='chakra')x.btn.setAttribute('aria-pressed','false');
    if(pt.index!==undefined){openReading(pt.index);return}
    const [name,theme,practice]=catalog[pt.value-1];
    btn.setAttribute('aria-pressed','true');
    note.replaceChildren(node('h3',pt.title+' · '+pt.value+' «'+name+'»'),
     node('p',theme+'. '+practice),node('p','Это символическая трактовка, не оценка здоровья.'));
    note.hidden=false;note.focus({preventScroll:true});note.scrollIntoView({block:'nearest'});
   };
   btn.addEventListener('click',select);map.append(btn);
   const item=node('button',pt.title+' · '+pt.value);item.type='button';item.addEventListener('click',select);grid.append(item);
   buttons.push({btn,pt,item});
  }
  choice.addEventListener('change',()=>{
   note.hidden=true;for(const {pt,btn,item} of buttons)btn.hidden=item.hidden=!!choice.value&&choice.value!==pt.zone;
  });
  const title=node('h3','Карта матрицы');
  const hint=node('p','Нажмите на аркан, чтобы открыть его трактовку.');hint.className='small';
  panel.replaceChildren(title,controls,map,hint,legend,note,help,ages);
 }
 return {render,points,ageScale,perimeter};
})();

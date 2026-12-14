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
 function paint(scale,reference=false){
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
   text(reference?70:65.2,reference?52.8:54.3,'$',{fill:'#397a2b','font-size':4.8}),text(54.5,63.5,'♥',{fill:'#bf2943','font-size':4.6}));
  addAgeScale(root,scale,trace,text);
  return root;
 }
 function addAgeScale(root,scale,trace,text){
  for(let i=0;i<8;i++){
   const {point:[x,y],age,periods}=scale[i],[x2,y2]=turns[(i+1)%8];
   const [dx,dy]=[x2-x,y2-y],l=Math.hypot(dx,dy),nx=dy/l,ny=-dx/l;
   let angle=Math.atan2(dy,dx)*180/Math.PI;if(angle>90)angle-=180;if(angle< -90)angle+=180;
   const radial=Math.hypot(x-50,y-49),lx=Math.max(2.4,Math.min(97.6,x+(x-50)*2.65/radial)),ly=Math.max(2.2,Math.min(97.8,y+(y-49)*2.65/radial));
   const marker=text(lx,ly,age,{'font-weight':700,'font-size':2.05,stroke:'#fff','stroke-width':'.55','paint-order':'stroke fill'});marker.dataset.decade=age;root.append(marker);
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

 // Personal positions verified against the public reference. Existing Destiny readings remain available separately.
 const positionCards=[["A",44,360,"Визитная карточка","Какой вы кажетесь при первой встрече и как реагируете, когда нужно быстро освоиться.","Вы можете действовать в своём темпе и не играть чужую роль.","Под давлением первое впечатление застывает в маске: будто всегда нужно быть сильным или удобным.","Спросите знакомого, что он заметил в вас раньше всего; сравните с тем, что вы хотели показать.",0],["B",360,44,"Дар с рождения","Что получается естественно и потому не всегда воспринимается вами как способность.","Вы применяете этот дар по делу и признаёте его ценность.","То, что вам легко, обесценивается: «так умеют все».","Вспомните, с какой задачей к вам обращались хотя бы дважды.",1],["C",676,360,"Задачи до 40 лет","Какие повторяющиеся трудности помогают наработать навык. Возраст здесь не срок и не прогноз.","Вы узнаёте знакомую задачу и выбираете более зрелый способ действовать.","Можно сменить обстоятельства, но снова решать ту же проблему по старой привычке.","Запишите две похожие ситуации и один ответ, который ещё не пробовали.",2],["D",360,676,"Кармический хвост","Символическая точка повторяющихся уроков: старая реакция может и защищать, и мешать.","Вы оставляете полезное в привычке и перестаёте применять её везде.","Действие включается автоматически, хотя ситуация уже другая.","Выберите одну типичную сцену и придумайте другой первый шаг.",3],["E",360,360,"Зона комфорта","Что возвращает ощущение опоры, когда несколько дел или людей одновременно требуют внимания.","Вы знаете, в каком состоянии вам легче думать и принимать решения.","Привычный уклад становится способом откладывать даже нужные перемены.","Назовите одно условие, после которого сложное дело идёт спокойнее.",4],["F",132,132,"Род отца: что передали в дар","Поддерживающая черта мужской линии, которую можно узнать по семейным историям.","Вы развиваете унаследованный навык и выбираете, когда применять его.","Из уважения к семье можно пытаться повторить чужой путь целиком.","Вспомните не должность родственника, а способ, которым он справлялся со сложным."],["G",588,132,"Род матери: что передали в дар","Ресурс женской линии: семейный способ замечать, создавать, заботиться или договариваться.","Вам удаётся использовать качество без обязанности всем его доказывать.","Сильная сторона превращается в работу за других, если не замечать своих границ.","Найдите один способ применять этот ресурс и для себя."],["H",588,588,"Род отца: что передали как задачу","Повторяющийся мужской семейный сценарий, который необязательно продолжать.","Вы можете сохранить полезную часть традиции, не воспроизводя её цену.","Правило «у нас иначе не принято» подменяет собственное решение.","Проверьте, где семейное правило помогает сегодня, а где уже мешает."],["I",132,588,"Род матери: что передали как задачу","Повторяющаяся реакция в женской линии, особенно заметная в близких отношениях.","Вы замечаете автоматическую роль и можете отказаться от неё без обвинений.","Молчаливое согласие принимается за норму, пока не накапливается раздражение.","Выберите одну ситуацию, где можно попросить о помощи вместо того, чтобы терпеть."],["J",172,360,"Связь с родителями","Что вы переняли от родителей и как это проявляется в ваших разговорах и решениях.","Вы можете ценить полученное и сохранять право жить иначе.","Чужие ожидания звучат как ваше собственное решение.","Закончите две фразы: «Мне пригодилось…» и «Я хочу делать иначе…».",7],["K",360,172,"Талант от Бога","Глубинный дар, который раскрывается в практике и не обязательно виден с детства.","Попытки постепенно превращаются в способность, на которую можно опираться.","Скрытый талант остаётся идеей, если ждать подходящего момента.","Выберите маленькую задачу, где этот способ мог бы оказаться полезен."],["L",548,360,"Денежный канал","Способ создавать результат, за который другим людям понятно, почему стоит платить.","Вы можете назвать свой вклад и показать, что он меняет для клиента.","Есть занятость, но нет ясности, какой результат вы предлагаете.","Опишите один завершённый проект: запрос, ваше решение, эффект.",8],["M",360,548,"Вход в отношения","Какой сигнал вы подаёте в начале знакомства и в каком темпе вам важно сближаться.","Вы проявляете интерес и не нарушаете границы ни свои, ни другого.","Легко принять догадку о человеке за факт и действовать исходя из неё.","Один раз уточните намерение собеседника вместо того, чтобы угадывать.",11],["O",108,360,"Что передаётся дальше","Привычки общения, которые следующее поколение может перенять, наблюдая за вами.","Вы замечаете, какой пример дают ваши действия, а не только советы.","От других требуют нового поведения, но сами повторяют старое.","Вспомните, чему мог бы научить ребёнка ваш последний спор."],["P",360,108,"Второй талант","Дополнительная способность, которая делает основной дар полезным в новых задачах.","Сочетание двух навыков даёт результат, который раньше не получался.","Второй талант откладывается как «несерьёзный», хотя уже помогает.","Соедините два привычных навыка в одной небольшой задаче."],["Q",612,360,"Финансовый потенциал","Как вы расширяете возможности заработать. Эта точка не обещает размер дохода.","Вы называете цену, видите ограничения и проверяете спрос небольшими шагами.","Можно либо постоянно занижать цену, либо гнаться за ростом без расчёта затрат.","Проверьте на реальной задаче, что ограничивает доход: время, цена или объём заказов."],["N",360,612,"Глубинный кармический хвост","Менее заметный слой повторяющейся реакции: что срабатывает ещё до того, как вы понимаете почему.","Вы начинаете замечать первые сигналы и успеваете сделать паузу.","Разные ситуации переживаются одинаково и заканчиваются знакомым образом.","После похожих эпизодов запишите, что произошло прямо перед первой сильной реакцией."],["S",295,360,"Страхи и блоки","Символическая подсказка о том, какую ситуацию вы склонны обходить и чего пытаетесь избежать.","Тревога становится сигналом проверить риск, а не единственной причиной отказаться.","Вы заранее решаете, что попытка провалится, хотя ещё не проверяли это.","Назовите один безопасный, обратимый шаг. Эта трактовка не диаг­ноз."],["T",360,268,"Планета удовольствий","Что радует и помогает восстановиться. Фокус не на мгновенном отвлечении, а на том, после чего сил на самом деле больше.","Вы планируете небольшие радости, после которых хочется вернуться к обычным делам.","Занятие снимает напряжение на минуту, но потом оставляет ту же усталость или чувство вины.","Попробуйте одно небольшое занятие и сравните своё состояние до и через полчаса после."],["F2",206,206,"Талант мужской линии","Более конкретное умение, в котором можно узнать вклад мужской ветви семьи: ремесло, мышление или способ действовать.","Вы берёте из семейного опыта навык, а форму применения выбираете сами.","Верность семейному делу принимают за единственный способ сохранить связь.","Вспомните приём, который переняли у родственника, и примените его вне привычной задачи."],["G2",514,206,"Талант женской линии","Практический навык женской ветви, который мог передаваться примером, а не прямым обучением.","Вы узнаёте в обычном семейном деле способность, полезную и вне семьи.","Навык используется только для чужих нужд или остаётся незамеченным.","Вспомните, чему научились наблюдая, и где это вам уже пригодилось."],["H2",514,514,"Хранитель баланса","Точка между темой денег и отношений: как распределять внимание, время и обязательства между ними.","Рабочие и личные договорённости не противоречат друг другу.","Одна часть жизни поглощает время другой, а решение остаётся невысказанным.","Согласуйте одно правило на неделю: время без работы или предел необязательных расходов."],["I2",206,514,"Родовой узел","Место, где привычки двух ветвей семьи поддерживают друг друга или вступают в конфликт.","Вы понимаете, откуда взялись разные подходы, и собираете собственный.","В споре приходится выбирать «чью сторону держать», хотя можно искать третий вариант.","Возьмите один бытовой вопрос и сравните, как его решали в обеих семьях."],["F1",170,170,"Мужской род","Повседневные детали мужской ветви: как выражали помощь, обсуждали ошибки и брали ответственность.","Вы замечаете установки, которые можно продолжить без лишнего давления.","Негласное правило действует даже там, где никто его не требует.","Запишите одну семейную фразу и разберите, когда она полезна, а когда ограничивает."],["G1",550,170,"Женский род","Повседневные детали женской ветви: как просили о помощи, отдыхали и реагировали на перегрузку.","Семейный опыт помогает заметить свои потребности раньше, чем накопится усталость.","Можно повторять чужой ритм, хотя он не подходит вашей жизни.","Выберите одну привычку из дома и проверьте, помогает ли она в нынешнем расписании."],["L2",428,360,"Центр рода","Общий мотив семейной системы, который заметен в историях с обеих сторон.","Вам проще отделить настоящую поддержку семьи от правил, принятых по инерции.","Любой личный выбор начинает выглядеть как предательство родных.","Назовите одну общую семейную ценность, которую можно сохранить в новой форме."],["L1",462,360,"Мост личного и родового","Как ваши решения продолжают или меняют то, что пришло из семьи.","Вы можете уважать опыт близких и не повторять его дословно.","Из страха конфликта личные решения откладываются на неопределённое время.","Для одной традиции придумайте современную версию, которая вам подходит."],["R",448,460,"Где обычно ломается","Момент, где в отношениях чаще всего теряется контакт: ожидания, избегание разговора, несогласованный темп.","Вы замечаете перелом раньше и возвращаетесь к разговору без обвинения.","Недовольство копится и появляется в разговоре только после срыва.","Разберите последний сбой: в какой момент ещё можно было коротко сказать, что вас тревожит?"],["R1",401,507,"Динамика пары","Что удерживает близость не только на первых эмоциях, но и в обычных делах и после разногласий.","Оба понимают, на какие поступки и договорённости можно рассчитывать.","Легко принять привычку быть вместе за взаимную поддержку.","Выберите один регулярно повторяющийся поступок, который помогает вам оставаться командой."],["R2",495,413,"Предназначение","Символический ориентир для применения сильных сторон в реальных делах. Это не готовый список профессий.","Вы понимаете, какую пользу хотите приносить, и проверяете её на деле.","Поиск единственного «правильного» пути не даёт начать с простого проекта.","Выберите одно маленькое дело, которое покажет, нравится ли вам приносить пользу таким способом."]];
 const positionInputs=[
  ['J','AE'],['K','BE'],['L','CE'],['M','DE'],['O','AJ'],['P','BK'],['Q','LC'],['N','MD'],
  ['S','JE'],['T','KE'],['F','AB'],['G','BC'],['H','CD'],['I','DA'],
  ['L2','F G H I'],['L1','E L2'],['F2','F L2'],['G2','G L2'],['H2','H L2'],['I2','I L2'],
  ['F1','F F2'],['G1','G G2'],['R','ML'],['R1','R M'],['R2','R L']
 ];
 function referenceValues([A,B,C,D,E],reduce){
  const values={A,B,C,D,E};
  for(const [key,input] of positionInputs){
   const parts=input.includes(' ')?input.split(' '):[...input];
   values[key]=reduce(parts.reduce((sum,k)=>sum+values[k],0));
  }
  return values;
 }
 function positionMap(panel,scale,values,reduce,catalog,node,openReading,onSharePoint){
  const legacy=node('section','');legacy.hidden=true;legacy.append(...panel.childNodes);
  const scope=node('section','');scope.className='reference-matrix';
  const switcher=node('div','');switcher.className='reference-matrix-switch';
  const standard=node('button','Все позиции'),alternate=node('button','Темы и чакры');
  for(const b of [standard,alternate]){b.type='button';b.className='secondary';switcher.append(b);}
  const activate=show=>{
   scope.hidden=!show;legacy.hidden=show;
   standard.setAttribute('aria-pressed',String(show));alternate.setAttribute('aria-pressed',String(!show));
  };
  standard.addEventListener('click',()=>activate(true));alternate.addEventListener('click',()=>activate(false));
  const chart=node('div','');chart.id='reference-personal-map';chart.className='matrix-map full-personal-map';
  chart.setAttribute('role','group');chart.setAttribute('aria-label','Карта личной матрицы: 30 позиций');
  chart.append(paint(scale,true));
  const intro=node('p','Нажмите на число: откроется значение его места на схеме и вашего аркана.');intro.className='small';
  const note=node('div','');note.className='insight full-map-note reference-position-note';note.hidden=true;note.tabIndex=-1;
  const list=node('details','');list.className='full-map-list';
  const grid=node('div','');grid.className='pair-point-buttons';list.append(node('summary','Все 30 позиций списком'),grid);
  const data=referenceValues(values,reduce);
  const controls=[];
  const primary={A:0,B:1,C:2,D:3,E:4};
  for(const [key,rx,ry,title,meaning,plus,minus,step,link] of positionCards){
   const number=data[key], arcana=catalog[number-1], b=node('button',number);b.type='button';
   b.className='full-map-point';
   b.style.left=(50+(rx-360)*(38.6/316))+'%';b.style.top=(49+(ry-360)*(39/316))+'%';
   b.dataset.refKey=key;b.setAttribute('aria-label',title+': аркан '+number);b.title=title+': '+number;
   b.setAttribute('aria-pressed','false');
   if(Object.hasOwn(primary,key)){
    b.dataset.zone='main';b.style.setProperty('--arcana-color',colors[primary[key]]);
    if(key==='E')b.classList.add('full-map-center');
   }
   if(key==='T'||key==='S'){b.dataset.zone='chakra';b.style.setProperty('--arcana-color',key==='T'?'#227247':'#6f488f');}
   if(['F','G','H','I'].includes(key))b.classList.add('full-map-corner');
   const reveal=()=>{
    onSharePoint?.(title,number,meaning);
    for(const c of controls)c.setAttribute('aria-pressed',String(c===b));
    const textLine=(heading,copy)=>{const p=node('p','');p.append(node('strong',heading+' '),document.createTextNode(copy));return p};
    note.replaceChildren(node('h3',title+' · '+number+' «'+arcana[0]+'»'),
      textLine('Что означает точка:',meaning),textLine('Тема вашего аркана:',arcana[1]+'.'),
      textLine('В плюсе:',plus),textLine('В минусе:',minus),textLine('Что попробовать:',step),
      textLine('Подсказка для аркана '+number+':',arcana[2]));
    if(typeof link==='number'){
     const more=node('button','Открыть подробный разбор');more.className='secondary';more.type='button';
     more.addEventListener('click',()=>openReading(link));note.append(more);
    }
    note.hidden=false;note.focus({preventScroll:true});note.scrollIntoView({block:'nearest'});
   };
   b.addEventListener('click',reveal);chart.append(b);controls.push(b);
   const item=node('button',title+' · '+number);item.type='button';item.addEventListener('click',reveal);grid.append(item);
  }
  const quick=node('button','Планета удовольствий · '+data.T);quick.className='secondary';quick.type='button';
  quick.addEventListener('click',()=>chart.querySelector('[data-ref-key="T"]').click());
  const ages=legacy.querySelector('.full-map-age-list')?.parentElement;
  scope.append(chart,intro,quick,note,list);
  if(ages)scope.append(ages);
  panel.append(node('h3','Карта позиций'),switcher,scope,legacy);activate(true);
 }

 function render(map,panel,v,reduce,catalog,node,openReading,onSharePoint){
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
    onSharePoint?.(pt.title,pt.value,theme);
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
  positionMap(panel,scale,v,reduce,catalog,node,openReading,onSharePoint);
 }
 return {render,points,ageScale,perimeter,referenceValues};
})();

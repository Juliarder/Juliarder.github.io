'use strict';
// Pair nodes follow Android MatrixDiagram / CoupleMatrix: sum matching nodes, not the merged anchors.
window.D22Pair=(()=>{
 const pos={A:[11.4,49],B:[50,9.8],C:[88.6,49],D:[50,87.8],E:[50,49],
 A2:[18.5,49],A1:[24.3,49],A3:[36.6,49],B2:[50,17.2],B1:[50,22.8],B3:[50,35],
 C2:[81.7,49],C1:[75.7,49],L2:[63,49],L1:[57,49],D2:[50,81],D1:[50,74.4],
 R2:[56.3,68.2],R:[62.9,61.7],R1:[69.4,55.3]};
 const diag=[['F',22.9,21.2,32.1,30.5],['G',77.1,21.2,67.9,30.5],
  ['H',77.1,76.3,67.9,67.2],['I',22.9,76.3,32.1,67.2]];
 for(const [id,x,y,nx,ny] of diag){pos[id]=[x,y];pos[id+'1']=[x+(nx-x)*.47,y+(ny-y)*.47];pos[id+'2']=[nx,ny]}
 const labels={A:'Встреча',B:'Ценности',C:'Вклад в общее дело',D:'Общий путь',E:'Ресурс и зона комфорта',
 A1:'Личная инициатива',A2:'Опыт отношений',A3:'Обратная связь',B1:'Внутренние опоры',B2:'Привычки и принципы',B3:'Ценности в быту',
 C1:'Рабочие таланты',C2:'Материальный вклад',L1:'Общее пространство',L2:'Семейные сценарии',D1:'Вход в отношения',D2:'Повторяющийся урок',
 R:'Баланс близости и денег',R1:'Денежная линия',R2:'Линия отношений',
 F:'Мужская родовая линия',G:'Женская родовая линия',H:'Мужская линия: развитие',I:'Женская линия: развитие'};
 function diagram([a,b,c,d,e],reduce){
  const s=(a,b)=>reduce(a+b),f=s(a,b),g=s(b,c),h=s(c,d),i=s(d,a),l2=reduce(f+g+h+i);
  const a1=s(a,e),b1=s(b,e),c1=s(c,e),d1=s(d,e),r=s(c1,d1);
  const out={A:a,B:b,C:c,D:d,E:e,A2:s(a,a1),A1:a1,A3:s(a1,e),B2:s(b,b1),B1:b1,B3:s(b1,e),
   C2:s(c,c1),C1:c1,L2:l2,L1:s(e,l2),D2:s(d,d1),D1:d1,R2:s(d1,r),R:r,R1:s(c1,r)};
  for(const [id,n] of [['F',f],['G',g],['H',h],['I',i]]){out[id]=n;out[id+'2']=s(n,e);out[id+'1']=s(n,out[id+'2'])}
  return out;
 }
 function summary(n,reduce){
  const s=(a,b)=>reduce(a+b),sky=s(n.B,n.D),earth=s(n.A,n.C),male=s(n.F,n.H),female=s(n.G,n.I);
  const search=s(sky,earth),social=s(male,female);
  return {search,social,male,female,spirit:s(search,social)};
 }
 const sections=[
 ['Для чего вы встретились',['A'],'В этой точке ищите не «предназначенного» партнёра, а тему, которую встреча сделала заметной. Вспомните первые недели: что вас сблизило и что вы стали делать иначе рядом друг с другом?','Назовите по одной вещи, которой научились друг у друга.'],
 ['Цели и задачи внутри пары',['spirit','D','search'],'Здесь три разные задачи: о чём вы договариваетесь в принципе, куда движетесь вместе и как делите ответственность. Общее желание ещё не план, пока не ясно, кто делает первый шаг.','Выберите одну общую цель на месяц. Запишите первый шаг, срок и вклад каждого.'],
 ['Ресурсы пары',['E'],'Ищите то, что уже помогает вам справляться: кто замечает усталость, как вы просите помощи и что помогает не переносить раздражение из других сфер в отношения.','Вспомните трудную неделю и назовите конкретное действие партнёра, которое тогда поддержало.'],
 ['От чего пара наполняется',['search'],'Не всякое совместное время восстанавливает. Разделите то, что делаете из долга, и то, после чего обоим действительно легче или интереснее.','Выберите одно небольшое занятие без телефонов и обязанностей; после проверьте, как оно подействовало на каждого.'],
 ['Предназначение пары для социума',['social'],'Это про вклад за пределами отношений: друзья, семья, общее дело или окружение. Вклад ценен, если вы оба его выбираете, а не отрабатываете чужие ожидания.','Найдите один способ помочь или поделиться навыком, который посилен обоим.'],
 ['Как ведёт себя мужчина в паре',['male'],'Мужская линия в этой методике описывает символический сценарий, а не характер человека и не его обязанности. Посмотрите, как проявляются инициатива и ответственность в спокойной обстановке и под нагрузкой.','Вместо догадки о мотивах спросите, какую поддержку партнёр ждёт, когда берёт инициативу.'],
 ['Как ведёт себя женщина в паре',['female'],'Женская линия описывает символический сценарий и не задаёт человеку роль. Сравните, как партнёр говорит о потребностях наедине и когда приходится договариваться с другими.','Предложите по очереди назвать одну потребность без оправданий; второй только пересказывает услышанное.'],
 ['Возможная причина расставания на уровне души',['D2'],'Это не прогноз расставания. Смысл раздела в том, чтобы заметить повторяющийся сценарий отдаления: молчание, накопленные уступки или спор, к которому вы возвращаетесь без новых решений.','Выберите недавний эпизод. Назовите первый признак отдаления и договоритесь, как будете замечать его раньше.'],
 ['Духовные цели, планы и быт пары',['spirit','B'],'Ценности проверяются в календаре и быту. Посмотрите, где планы действительно согласованы, а где один считает договорённость очевидной, хотя второй о ней не знает.','Выберите одну бытовую договорённость и проверьте через неделю, стало ли легче обоим.'],
 ['Деньги в паре',['R1','R'],'Разделите разговор об обязательных расходах, личной свободе и накоплениях. Разница в привычках сама по себе не проблема, пока правила понятны и устраивают обоих.','Договоритесь, какие покупки обсуждаете заранее и какая сумма остаётся личной у каждого.'],
 ['Отношения в паре',['R2','D1'],'Сравните, как вы выражаете близость и как хотите её получать. То, что одному кажется заботой, второй может воспринимать как давление или как помощь не в тот момент.','Каждый приводит по одному примеру заботы, которую ценит, и одной просьбе, которую хочет научиться произносить прямо.'],
 ['Кармические уроки',['D2','L2'],'В этой трактовке «кармический урок» означает повод заметить повторение, а не приговор или долг. Разберите, из-за чего начинается привычный круг и какое своё действие можно изменить.','Найдите самую раннюю точку, где можно ответить иначе. Договоритесь об одной фразе, чтобы остановиться и начать разговор заново.']
 ];
 const svg=(tag,attrs)=>{const n=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);return n};
 function render(root,first,second,reduce,catalog,node){
  const p=diagram(first,reduce),q=diagram(second,reduce);
  const joint=Object.fromEntries(Object.keys(p).map(k=>[k,reduce(p[k]+q[k])]));
  const s1=summary(p,reduce),s2=summary(q,reduce);
  const keys={...joint,...Object.fromEntries(Object.keys(s1).map(k=>[k,reduce(s1[k]+s2[k])]))};
  root.replaceChildren();
  function map(title,m,id){
   const card=node('section','');card.className='pair-map-card';card.dataset.pairMap=id;
   const chart=node('div','');chart.className='pair-diagram';chart.setAttribute('role','group');chart.setAttribute('aria-label',title);
   const img=svg('svg',{viewBox:'0 0 100 100','aria-hidden':'true'});
   for(const [d,stroke,w] of [
    ['M11.4 49 22.9 21.2 50 9.8 77.1 21.2 88.6 49 77.1 76.3 50 87.8 22.9 76.3Z','#b9accc',.38],
    ['M50 9.8 88.6 49 50 87.8 11.4 49Z M22.9 21.2H77.1V76.3H22.9Z M50 9.8V87.8 M11.4 49H88.6','#75698a',.42],
    ['M22.9 21.2 77.1 76.3','#7044ad',.48],['M22.9 76.3 77.1 21.2','#b04372',.48],
    ['M50 74.4 75.7 49','#9b7fa8',.36]])img.append(svg('path',{d,stroke,'stroke-width':w,fill:'none'}));
   const mark=(x,y,copy,fill,size,transform='')=>{
    const label=svg('text',{x,y,fill,'font-size':size,'font-weight':700,'text-anchor':'middle','dominant-baseline':'central',transform});
    label.textContent=copy;img.append(label);
   };
   mark(42,38.5,'Мужской род','#7044ad',2.45,'rotate(45 42 38.5)');
   mark(58.5,38.5,'Женский род','#b04372',2.45,'rotate(-45 58.5 38.5)');
   mark(50,56,'Зона комфорта','#463253',2.3);
   mark(69,52.6,String.fromCharCode(36),'#397a2b',3.65);
   mark(55.8,61.1,'♥','#bf2943',3.65);
   chart.append(img);
   if(id!=='shared')chart.append(window.D22PersonalMap.perimeter(id==='first'?first:second,reduce));
   const hint=node('p','Нажмите на любой аркан, чтобы увидеть короткое описание.');hint.className='small';
   const note=node('div','');note.className='pair-point-note';note.setAttribute('role','status');note.hidden=true;
   const list=node('details','');list.className='pair-point-list';
   const buttons=node('div','');buttons.className='pair-point-buttons';
   const labelFor=k=>labels[k]||labels[k[0]]+(k.endsWith('1')?' · внешний аркан':' · внутренний аркан');
   for(const [k,[x,y]] of Object.entries(pos)){
    const value=m[k],[name,theme,,relation]=catalog[value-1],label=labelFor(k);
    const b=node('button',value); b.type='button'; b.className='pair-arcana';b.dataset.arcana=k;
    b.dataset.kind=k.length===1&&'ABCDE'.includes(k)?k:k.length===1&&'FGHI'.includes(k)?'corner':'inner';
    b.style.left=x+'%';b.style.top=y+'%'; b.setAttribute('aria-label',label+': '+value+' '+name);
    b.setAttribute('aria-pressed','false');
    const activate=()=>{chart.querySelector('[aria-pressed="true"]')?.setAttribute('aria-pressed','false');b.setAttribute('aria-pressed','true');
     note.replaceChildren(node('strong',label+' · '+value+' «'+name+'»'),node('p',theme+'. '+relation));
     note.hidden=false;note.scrollIntoView({block:'nearest'});
    };
    b.addEventListener('click',activate);chart.append(b);
    const alt=node('button',label+' · '+value);alt.type='button';alt.addEventListener('click',activate);buttons.append(alt);
   }
   list.append(node('summary','Все точки списком'),buttons);
   card.append(node('h3',title),chart,hint,note,list);root.append(card);
  }
  map('Карта первого партнёра',p,'first');map('Карта второго партнёра',q,'second');map('Матрица совместимости',joint,'shared');
  const reading=node('section','');reading.className='pair-deep';reading.append(node('h3','Разбор совместимости'));
  for(const [title,ids,body,step] of sections){
   const panel=node('details',''); panel.className='pair-deep-topic';
   const meanings=ids.map(id=>{const n=keys[id],[name,theme,,relation]=catalog[n-1];const p=node('p','');p.append(node('strong',n+' «'+name+'». '),document.createTextNode(theme+'. '+relation));return p});
   const action=node('p','');action.append(node('strong','Попробуйте вместе: '),document.createTextNode(step));
   panel.append(node('summary',title),...meanings,node('p',body),action);reading.append(panel);
  }
  root.append(reading);
 }
 return {render,diagram,summary};
})();

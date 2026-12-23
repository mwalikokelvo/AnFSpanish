/* Describe it: a small original, text-only circumlocution practice.
   Ordinary targets, supported A1–A2 descriptions, no correctness grade.
   The timer is a voluntary prompt; revealing/advancing never depends on it.
   No recording, storage, network, or progress integration. */
(function(root){
  'use strict';
  var FRAMES=['Es como…','Sirve para…','Es una cosa que…'];
  var OBJECTS=[
    {id:'llave',target:'la llave',en:'key',banned:['llave','llaves'],
      model:'Sirve para abrir una puerta. Es una cosa pequeña de metal.'},
    {id:'vaso',target:'el vaso',en:'drinking glass',banned:['vaso','vasos'],
      model:'Es una cosa que usas para beber agua. Puede ser de cristal.'},
    {id:'paraguas',target:'el paraguas',en:'umbrella',banned:['paraguas'],
      model:'Es una cosa que abres cuando llueve. Es como un techo pequeño.'},
    {id:'cuchara',target:'la cuchara',en:'spoon',banned:['cuchara','cucharas'],
      model:'Sirve para comer sopa. Es pequeña y suele ser de metal.'},
    {id:'espejo',target:'el espejo',en:'mirror',banned:['espejo','espejos'],
      model:'Sirve para ver tu cara antes de salir. Puede estar en la pared.'},
    {id:'mochila',target:'la mochila',en:'backpack',banned:['mochila','mochilas'],
      model:'Sirve para llevar libros. Es una cosa que llevas en la espalda.'},
    {id:'botella',target:'la botella',en:'bottle',banned:['botella','botellas'],
      model:'Es una cosa que tiene una tapa. Sirve para llevar agua.'},
    {id:'reloj',target:'el reloj',en:'clock or watch',banned:['reloj','relojes'],
      model:'Es una cosa que te dice la hora. Puede estar en tu muñeca.'}
  ];
  var DURATION=30;
  function words(text){
    return String(text||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().match(/[a-z]+/g)||[];
  }
  function hasTarget(text,item){
    var tokens=words(text);
    return item.banned.some(function(word){return tokens.indexOf(word)!==-1;});
  }
  function secondsLeft(deadline,now){return Math.max(0,Math.ceil((deadline-now)/1000));}
  function nextIndex(index){return (index+1)%OBJECTS.length;}
  var api={FRAMES:FRAMES,OBJECTS:OBJECTS,DURATION:DURATION,hasTarget:hasTarget,secondsLeft:secondsLeft,nextIndex:nextIndex};
  root.ANF_DESCRIBE_IT=api;
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
  if(typeof document==='undefined')return;
  function el(tag,cls,text){
    var n=document.createElement(tag);
    if(cls)n.className=cls;
    if(text)n.textContent=text;
    return n;
  }
  function btn(text,cls){
    var n=el('button',cls||'btn',text);
    n.type='button';n.style.minHeight='44px';
    return n;
  }
  function mount(){
    var view=document.getElementById('view-learn');
    if(!view||document.getElementById('describe-it-card'))return;
    var index=0,timer=null,deadline=0;
    var card=el('details','card');card.id='describe-it-card';
    var heading=el('summary','', 'Describe it · Describe sin decirlo');
    heading.style.minHeight='44px';heading.style.cursor='pointer';
    heading.style.display='list-item';heading.style.padding='10px 0';
    card.appendChild(heading);
    card.appendChild(el('p','muted small','A1–A2 practice · Describe an everyday object in Spanish without using its name. One simple sentence is enough. No grade, recording or saved answer.'));
    var target=el('p','gloss');target.id='describe-it-target';
    var frames=el('p','muted small','Try: '+FRAMES.join('  ·  '));frames.id='describe-it-frames';
    var input=el('textarea');input.id='describe-it-input';input.rows=3;input.maxLength=400;
    input.style.width='100%';input.placeholder='Escribe una descripción…';
    input.setAttribute('aria-label','Your Spanish description');
    input.setAttribute('aria-describedby','describe-it-target describe-it-frames');
    input.setAttribute('autocomplete','off');input.setAttribute('autocorrect','off');input.spellcheck=false;
    var cue=el('p','muted small');cue.setAttribute('role','status');cue.id='describe-it-cue';
    var clock=el('p','muted small','');clock.id='describe-it-clock';clock.setAttribute('aria-live','off');
    var result=el('div','');result.id='describe-it-model';result.hidden=true;
    var row=el('div','drill-field');
    var reveal=btn('Reveal a model','btn primary'),another=btn('Next object'),start=btn('Optional 30s timer');
    row.append(reveal,another,start);
    [target,frames,input,cue,clock,row,result].forEach(function(n){card.appendChild(n);});
    view.insertBefore(card,document.getElementById('levels'));
    function stopTimer(){
      if(timer!==null){clearInterval(timer);timer=null;}
      start.textContent='Optional 30s timer';
      clock.textContent='';
    }
    function tick(){
      var left=secondsLeft(deadline,Date.now());
      if(!left){stopTimer();clock.textContent='Time is up. Keep going, or reveal when ready.';return;}
      clock.textContent=left+'s — take the time you need.';
    }
    function reset(){
      stopTimer();input.value='';cue.textContent='';result.replaceChildren();result.hidden=true;
      reveal.textContent='Reveal a model';
      var item=OBJECTS[index];
      target.textContent='Target to avoid: '+item.target+' ('+item.en+').';
    }
    input.addEventListener('input',function(){
      cue.textContent=hasTarget(input.value,OBJECTS[index])
        ? 'Try a description without the highlighted target word. Use what it looks like or what it does.' : '';
    });
    start.addEventListener('click',function(){
      if(timer!==null){stopTimer();return;}
      deadline=Date.now()+DURATION*1000;start.textContent='Stop timer';tick();
      timer=setInterval(tick,250);
    });
    reveal.addEventListener('click',function(){
      stopTimer();
      if(!result.hidden){result.replaceChildren();result.hidden=true;reveal.textContent='Reveal a model';return;}
      result.append(el('p','kicker','One possible description — not the only answer'),el('p','gloss',OBJECTS[index].model));
      result.hidden=false;reveal.textContent='Hide model';
    });
    another.addEventListener('click',function(){index=nextIndex(index);reset();input.focus();});
    card.addEventListener('toggle',function(){if(!card.open)reset();});
    // Drafts are transient even when a learner leaves Learn or the page.
    new MutationObserver(function(){if(!view.classList.contains('active'))reset();})
      .observe(view,{attributes:true,attributeFilter:['class']});
    root.addEventListener('pagehide',reset);
    reset();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount);
  else mount();
})(typeof window!=='undefined'?window:globalThis);

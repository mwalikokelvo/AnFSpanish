/* Original schematic and factual vocabulary; no audio, persistence or network. */
(function (root) {
  'use strict';
  var groups = [
    {name:'Head', outline:'<ellipse cx="140" cy="126" rx="70" ry="94"/><path d="M70 103 Q65 26 140 25 Q215 26 210 103 M72 118 Q50 102 54 133 Q60 151 73 145 M207 118 Q230 102 226 133 Q220 151 207 145 M100 109 h20 M160 109 h20 M140 115 l-8 30 h15 M112 171 q28 13 56 0 M140 145 L162 135 M140 176 L116 190"/>', terms:[
      ['la cabeza','head',140,47],['el pelo','hair',82,55,['el cabello']],['el ojo','eye',111,109],['la oreja','outer ear',224,134],['la nariz','nose',162,135],['la boca','mouth',116,190]]},
    {name:'Torso', outline:'<circle cx="140" cy="36" r="24"/><path d="M128 60 v20 L62 100 78 225 Q140 249 202 225 L218 100 152 80 V60 Z M100 144 h80 M101 195 q39 12 78 0"/>', terms:[
      ['el cuello','neck',140,73],['el hombro','shoulder',70,100],['el pecho','chest',140,129],['la barriga','belly',140,198,['el vientre','el abdomen']]]},
    {name:'Limbs · arms', outline:'<path d="M60 34 Q80 17 105 40 L140 104 177 153 207 161 229 151 239 159 224 185 240 204 232 215 212 202 200 225 188 222 197 198 173 203 166 189 187 176 164 178 122 142 83 87 Z M135 116 L120 116 M204 184 L239 185 M210 220 L246 245"/>', terms:[
      ['el brazo','arm',92,62],['el codo','elbow',120,116],['la muñeca','wrist',178,169],['la mano','hand',239,185],['el dedo','finger',246,245]]},
    {name:'Limbs · legs', outline:'<path d="M108 24 Q143 14 168 31 L161 113 156 190 Q166 213 200 220 L218 226 Q227 247 197 252 L122 252 Q104 246 113 210 L112 151 96 97 Z M114 114 q25 15 47 0"/>', terms:[
      ['la pierna','leg',130,58],['la rodilla','knee',130,112],['el pie','foot',151,229],['los dedos del pie','toes',214,235,['los dedos de los pies']]]}
  ];
  function norm(s){return String(s).trim().toLowerCase().normalize('NFC').replace(/\s+/g,' ');}
  function matches(term,answer){return [term[0]].concat(term[4]||[]).some(function(s){return norm(answer)===s;});}
  var api={groups:groups,matches:matches};
  root.ANF_BODY_DIAGRAM=api;
  if(typeof module!=='undefined'&&module.exports){module.exports=api;return;}
  function mount(){
    var host=document.getElementById('body-diagram');if(!host)return;
    var group=0,mode='study',target=0,score=0,attempts=0,answered=false;
    function el(tag,cls,txt){var n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n;}
    function btn(txt,fn){var b=el('button','btn',txt);b.type='button';b.addEventListener('click',fn);return b;}
    var tabs=el('div','body-choice'),modes=el('div','body-choice'),area=el('div'),note=el('p','muted small');note.setAttribute('role','status');
    host.appendChild(tabs);host.appendChild(modes);host.appendChild(note);host.appendChild(area);
    function reset(){target=0;score=0;attempts=0;answered=false;render();}
    groups.forEach(function(g,i){tabs.appendChild(btn(g.name,function(){group=i;reset();}));});
    [['study','Explore'],['point','Word → region'],['type','Region → word']].forEach(function(pair){modes.appendChild(btn(pair[1],function(){mode=pair[0];reset();}));});
    function advance(){target=(target+1)%groups[group].terms.length;answered=false;render();}
    function render(){
      Array.from(tabs.children).forEach(function(b,i){b.setAttribute('aria-pressed',String(i===group));});
      Array.from(modes.children).forEach(function(b,i){b.setAttribute('aria-pressed',String(['study','point','type'][i]===mode));});
      area.replaceChildren();note.textContent='';
      var g=groups[group],t=g.terms[target],prompt=el('p','gloss',mode==='study'?'Tap a numbered point or its label.':mode==='point'?'Find: '+t[0]:'Name the marked region (include its article).');
      area.appendChild(prompt);
      var stage=el('div','body-stage');
      var drawing=el('div','body-drawing');drawing.innerHTML='<svg viewBox="0 0 280 280" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">'+g.outline+'</svg>';stage.appendChild(drawing);
      var list=el('div','body-labels');
      function result(ok){
        if(answered)return;answered=true;attempts++;if(ok)score++;
        note.textContent=(ok?'Yes: ':'Compare: ')+t[0]+' — '+t[1]+'. '+score+' / '+attempts+' this round.';
        next.disabled=false;
      }
      function pick(i){
        if(mode==='study'){
          var w=g.terms[i];note.textContent=w[0]+' — '+w[1]+(w[0]==='la mano'?' (feminine despite -o).':w[0]==='la oreja'?' (outer ear; el oído is hearing or the hearing organ).':'.');
        }else if(mode==='point')result(i===target);
      }
      g.terms.forEach(function(w,i){
        var marker=btn(String(i+1),function(){pick(i);});marker.classList.add('body-marker');
        marker.style.left=(w[2]/280*100)+'%';marker.style.top=(w[3]/280*100)+'%';
        marker.setAttribute('aria-label','Point '+(i+1)+': '+w[1]);marker.hidden=mode==='type'&&i!==target;
        if(mode==='type'){marker.disabled=true;marker.setAttribute('aria-label','Marked region: '+w[1]);}
        drawing.appendChild(marker);
        if(mode!=='type'){var label=btn((i+1)+'. '+(mode==='study'?w[0]+' · '+w[1]:w[1]),function(){pick(i);});list.appendChild(label);}
      });
      if(mode==='type'){var label=el('label',null,'Marked region: '+t[1]);label.htmlFor='body-answer';list.appendChild(label);var input=el('input');input.id='body-answer';input.autocomplete='off';input.type='text';list.appendChild(input);
        function check(){if(!norm(input.value))return;result(matches(t,input.value));}
        list.appendChild(btn('Check spelling',check));input.addEventListener('keydown',function(e){if(e.key==='Enter'&&!e.isComposing)check();});
      }
      stage.appendChild(list);area.appendChild(stage);
      var next=btn('Next region',advance);next.disabled=true;if(mode!=='study')area.appendChild(next);
    }
    render();
    // Answers and scores are memory-only and clear on leaving Learn.
    var view=document.getElementById('view-learn');
    if(view&&typeof MutationObserver!=='undefined')new MutationObserver(function(){if(!view.classList.contains('active')){host.open=false;mode='study';reset();}}).observe(view,{attributes:true,attributeFilter:['class']});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount);else mount();
})(typeof window!=='undefined'?window:globalThis);

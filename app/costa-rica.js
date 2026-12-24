/* Optional Costa Rican text practice; voice and progress preferences are untouched. */
(function (root) {
  'use strict';
  var treatment = 'Universidad de Costa Rica, INIL: https://inil.ucr.ac.cr/linguistica/espanol-de-costa-rica/';
  var forms = 'RAE/ASALE, DPD: https://www.rae.es/dpd/voseo';
  var items = [
    {id:'vos', prompt:'With a friend who uses vos, complete: «Vos ___ una mochila azul, ¿verdad?»', options:['tienes','tenés','tiene'], answer:1, why:'Vos tenés matches the requested form; tú tienes and usted tiene are also Spanish, with different pronouns.', source:treatment+' · '+forms},
    {id:'usted', prompt:'A visitor prefers usted. Complete: «¿Usted ___ ayudarme con este mapa?»', options:['puede','podés','puedes'], answer:0, why:'Usted puede uses the third-person singular. In Costa Rica usted can express warmth as well as respect.', source:treatment+' · '+forms},
    {id:'greeting', prompt:'At a bus stop, a neighbor greets you: «¡Buenas! ¿Cómo va todo?» Which local reply fits?', options:['La pulpería','Hasta ayer','¡Pura vida!'], answer:2, why:'Pura vida can be a greeting or a friendly answer to one in Costa Rica.', source:'ASALE, Diccionario de americanismos: https://www.asale.org/damer/vida'},
    {id:'shop', prompt:'«Voy a la pulpería del pueblo por arroz y jabón». Where is the speaker going?', options:['A pharmacy','A local general store','A bus terminal'], answer:1, why:'Pulpería describes a small shop selling food and other goods; this word is used in Costa Rica and several other countries.', source:'ASALE, Diccionario de americanismos: https://www.asale.org/damer/pulper%C3%ADa'}
  ];
  function check(id, index) {
    var item = items.find(function (x) { return x.id === id; });
    if (!item || !Number.isInteger(index) || index < 0 || index >= item.options.length) return null;
    return {matches:index === item.answer, why:item.why};
  }
  if (typeof module !== 'undefined') module.exports = {items:items,check:check};
  if (!root.document) return;
  function mount() {
    var doc=root.document, view=doc.getElementById('view-grammar'), groups=doc.getElementById('grammar-groups');
    if (!view || !groups || doc.getElementById('costa-rica-practice')) return;
    function node(tag,text,cls) { var n=doc.createElement(tag); if(text)n.textContent=text; if(cls)n.className=cls; return n; }
    var card=node('section','','card'); card.id='costa-rica-practice'; card.setAttribute('aria-label','Regional practice');
    var body=node('div'), launch=node('button','Costa Rica · text only','btn primary'); launch.type='button';
    var generation=0, session='';
    function privacy() { try { var h=root.AnFSpanishSafe; return h && typeof h.privateSessionGeneration==='function' ? String(h.privateSessionGeneration()) : h && typeof h.isPrivateSession==='function' ? String(h.isPrivateSession()) : 'unknown'; } catch (_) { return 'unknown'; } }
    function active(){return view.classList.contains('active')&&!doc.hidden;}
    function reset(){generation++;body.replaceChildren();body.hidden=true;launch.hidden=false;session=privacy();}
    function button(parent,text,action,primary){var b=node('button',text,'btn'+(primary?' primary':'')),g=generation;b.type='button';b.addEventListener('click',function(){if(g!==generation||!b.isConnected||!card.contains(b))return;if(!active()||session!==privacy()){reset();return;}action(b);});parent.appendChild(b);return b;}
    function show(i){generation++;body.replaceChildren();body.hidden=false;launch.hidden=true;
      if(i===items.length){body.appendChild(node('p','Practice finished. Nothing was saved or graded.'));button(body,'Practice again',function(){show(0);},true);button(body,'Close',reset);return;}
      var q=items[i], choices=node('div','','reader-tools'), result=node('p'), source=node('p',q.source,'muted small');
      result.setAttribute('aria-live','polite');source.style.overflowWrap='anywhere';
      body.append(node('p','Costa Rica · A2 · '+(i+1)+' of '+items.length,'kicker'),node('p',q.prompt),choices,result,source);
      q.options.forEach(function(option,j){var b=button(choices,option,function(trigger){var feedback=check(q.id,j);choices.querySelectorAll('button').forEach(function(other){other.setAttribute('aria-pressed',String(other===trigger));});result.textContent=(feedback.matches?'Fits this example. ':'This example uses '+q.options[q.answer]+'. ')+feedback.why;});b.setAttribute('aria-pressed','false');});
      button(body,i===items.length-1?'Finish':'Next example',function(){show(i+1);},true);button(body,'Close',reset);
    }
    card.append(node('p','Regional practice · A2','kicker'),node('h3','Costa Rican Spanish'),node('p','Usage varies by person and region. Vos and usted are both used; tú also occurs, especially in writing. This separate text practice does not change your chosen speech country or voice. Nothing is saved.','muted small'),launch,body);
    groups.before(card);reset();
    launch.addEventListener('click',function(){if(!active()||!launch.isConnected)return;session=privacy();show(0);});
    new root.MutationObserver(function(records){if(!active()||records.some(function(r){return (r.oldValue||'').split(/\s+/).includes('active');}))reset();}).observe(view,{attributes:true,attributeOldValue:true,attributeFilter:['class']});
    root.addEventListener('anf-private-session-change',reset);root.addEventListener('pagehide',reset);doc.addEventListener('visibilitychange',function(){if(doc.hidden)reset();});
  }
  if(root.document.readyState==='loading')root.document.addEventListener('DOMContentLoaded',mount);else mount();
})(typeof window!=='undefined'?window:globalThis);

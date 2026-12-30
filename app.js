const texts={
fr:{
 project:"Le projet",diagnostic:"Diagnostic",faq:"FAQ",sim:"Simulation 3D",tag:"Pompage solaire",h1:"Où se perd",h2:"l’énergie",h3:"solaire ?",
 intro:"SolarTrace Pro compare la puissance en trois points du câble pour guider le technicien vers la section à vérifier entre les panneaux et la pompe.",
 cta:"Tester le diagnostic",start:"Départ",end:"Pompe",middle:"Milieu",region:"Souss-Massa, Maroc",simulated:"Mesures simulées",
 interactive:"Démo interactive",test:"Suivez la puissance",normal:"Normal",fault:"Panne",fixed:"Réparé",
 normalResult:["Ligne normale","La pompe reçoit 29 W sur les 30 W de départ. Chaque moitié du câble perd 0,5 W. Cette valeur sert de référence."],
 faultResult:["Perte sur la seconde moitié","La puissance chute de 29,5 W à 24 W après le milieu du câble. Vérifiez d’abord les connexions entre ce point et la pompe."],
 fixedResult:["5 W de plus à la pompe","Après la réparation simulée, la pompe reçoit 29 W au lieu de 24 W. La perte totale revient de 6 W à 1 W."],
 note:"Exemple simulé sur une ligne de 12 V à courant continu.",full:"Ouvrir la simulation 3D",answers:"Questions fréquentes",
 q1:"Le système indique-t-il la panne exacte ?",a1:"Il repère la section où la perte est anormale. Si un point de mesure intermédiaire est accessible, le technicien peut réduire la zone à inspecter avec SmartProbe.",
 q2:"Le dispositif a-t-il été testé en ferme ?",a2:"Pas encore. Cette démo utilise des données simulées. La prochaine étape consiste à étalonner les capteurs sur une maquette, puis à tester le dispositif en ferme.",
 foot:"Projet de diagnostic pour le pompage solaire",guide:"Choisissez « Simuler la panne », puis « SmartProbe » pour affiner le diagnostic.",close:"Fermer",language:"Choisir la langue",menu:"Menu"
},
en:{
 project:"The project",diagnostic:"Diagnostics",faq:"FAQ",sim:"3D simulation",tag:"Solar pumping",h1:"Where does",h2:"solar energy",h3:"go?",
 intro:"SolarTrace Pro compares power at three points along the cable to show technicians which section to check between the solar panels and the pump.",
 cta:"Try the diagnostic",start:"Input",end:"Pump",middle:"Midpoint",region:"Souss-Massa, Morocco",simulated:"Simulated readings",
 interactive:"Interactive demo",test:"Follow the power",normal:"Normal",fault:"Fault",fixed:"Repaired",
 normalResult:["Normal operation","The pump receives 29 W of the original 30 W. Each half of the cable loses 0.5 W. This is the baseline for comparison."],
 faultResult:["Loss in the second half","Power drops from 29.5 W to 24 W after the midpoint. Check the connections between the midpoint and the pump first."],
 fixedResult:["5 W more at the pump","After the simulated repair, the pump receives 29 W instead of 24 W. The total power loss drops from 6 W to 1 W."],
 note:"Simulated example on a 12 V DC line.",full:"Open 3D simulation",answers:"Common questions",
 q1:"Does the system pinpoint the exact fault?",a1:"It identifies the section with an unusual power loss. If another test point is accessible, the technician can use SmartProbe to narrow the search.",
 q2:"Has the device been tested on a farm?",a2:"Not yet. This demo uses simulated data. The next step is to calibrate the sensors on a test rig before field trials.",
 foot:"Diagnostics for solar pumping systems",guide:"In the French simulator, select “Simuler la panne” to trigger a fault, then “SmartProbe” to narrow the search.",close:"Close",language:"Choose language",menu:"Menu"
},
ar:{
 project:"المشروع",diagnostic:"التشخيص",faq:"الأسئلة",sim:"محاكاة ثلاثية الأبعاد",tag:"الضخ بالطاقة الشمسية",h1:"أين تُفقد",h2:"الطاقة",h3:"الشمسية؟",
 intro:"يقارن سولار تريس برو القدرة الكهربائية في ثلاث نقاط على طول الكابل ليرشد التقني إلى الجزء الذي يحتاج إلى الفحص بين الألواح والمضخة.",
 cta:"جرّب التشخيص",start:"بداية الخط",end:"المضخة",middle:"منتصف الخط",region:"سوس ماسة، المغرب",simulated:"قياسات افتراضية",
 interactive:"تجربة تفاعلية",test:"تتبّع القدرة الكهربائية",normal:"عادي",fault:"عطل",fixed:"بعد الإصلاح",
 normalResult:["الخط يعمل بشكل طبيعي","تصل إلى المضخة قدرة قدرها ٢٩ واط من أصل ٣٠ واط. يفقد كل نصف من الكابل نصف واط، وهي القيمة المرجعية للمقارنة."],
 faultResult:["فقد في النصف الثاني","تنخفض القدرة من ٢٩٫٥ واط في منتصف الكابل إلى ٢٤ واط عند المضخة. ابدأ بفحص الوصلات بين هاتين النقطتين."],
 fixedResult:["٥ واط إضافية عند المضخة","بعد محاكاة الإصلاح، تصل إلى المضخة قدرة قدرها ٢٩ واط بدلًا من ٢٤ واط. تراجع الفقد الإجمالي من ٦ واط إلى واط واحد."],
 note:"تجربة افتراضية على خط تيار مستمر بجهد ١٢ فولت.",full:"افتح المحاكاة ثلاثية الأبعاد",answers:"أسئلة شائعة",
 q1:"هل يحدّد النظام مكان العطل بدقّة؟",a1:"يحدّد الجزء الذي يتجاوز فيه الفقد المعدّل الطبيعي. وإذا توفّرت نقطة قياس إضافية، يستطيع التقني استخدام المسبار المتنقل لتضييق نطاق البحث.",
 q2:"هل اختُبر الجهاز في مزرعة؟",a2:"لم يُختبر ميدانيًا بعد. تعتمد التجربة على بيانات افتراضية. والخطوة المقبلة هي معايرة المستشعرات على نموذج مصغّر قبل الاختبار في المزرعة.",
 foot:"مشروع لتشخيص أعطال الضخ بالطاقة الشمسية",guide:"في المحاكاة الفرنسية، اختر «Simuler la panne» لمحاكاة عطل، ثم «SmartProbe» لتضييق نطاق البحث.",close:"إغلاق",language:"تغيير اللغة",menu:"القائمة"
}};
const $=q=>document.querySelector(q), all=q=>document.querySelectorAll(q);
let language='fr',mode='fault';
function renderState(s){
 mode=s;
 const [title,body]=texts[language][s+'Result'];
 $('.bench').classList.toggle('fault',s==='fault');
 $('#mid').textContent=language==='fr'?'29,5 W':'29.5 W';
 $('#out').textContent=s==='fault'?'24 W':'29 W';
 $('#status').setAttribute('href',s==='fault'?'#alert':s==='normal'?'#wave':'#done');
 $('#verdict').textContent=title;
 $('#explain').textContent=body;
 all('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===s));
}
function changeLang(l){
 language=l;
 const t=texts[l];
 document.documentElement.lang=l;document.documentElement.dir=l==='ar'?'rtl':'ltr';
 document.title='SolarTrace Pro · '+t.tag;
 document.querySelector('meta[name=description]').content=t.intro;
 all('[data-t]').forEach(x=>x.textContent=t[x.dataset.t]);
 $('#code').textContent=l==='ar'?'عربي':l.toUpperCase();
 $('#choose').setAttribute('aria-label',t.language);
 $('#toggle').setAttribute('aria-label',t.menu);
 $('#close').setAttribute('aria-label',t.close);
 $('.switches').setAttribute('aria-label',t.test);
 all('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===l));
 renderState(mode);
}
const menu=$('#navigation'),choose=$('#choose'),langs=$('#languages'),toggle=$('#toggle'),full=$('#full');
function langMenu(isOpen){langs.hidden=!isOpen;choose.setAttribute('aria-expanded',isOpen)}
function mobileMenu(on){menu.classList.toggle('visible',on);toggle.setAttribute('aria-expanded',on);$('#toggle use').setAttribute('href',on?'#cross':'#menu')}
choose.onclick=()=>langMenu(langs.hidden);
toggle.onclick=()=>mobileMenu(!menu.classList.contains('visible'));
all('[data-lang]').forEach(b=>b.onclick=()=>{
 const l=b.dataset.lang;
 changeLang(l);langMenu(false);choose.focus({preventScroll:true});
 try{localStorage.setItem('solar-language',l)}catch{}
});
document.addEventListener('click',e=>{
 if(!e.target.closest('.lang'))langMenu(false);
 if(!toggle.contains(e.target))mobileMenu(false)
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){if(!langs.hidden){langMenu(false);choose.focus()}if(menu.classList.contains('visible')){mobileMenu(false);toggle.focus()}}
});
all('[data-mode]').forEach(b=>b.onclick=()=>renderState(b.dataset.mode));
all('.open').forEach(b=>b.onclick=()=>{
 if(!supports3D()){tour();full.showModal();return;}
 full.classList.remove("fallback");
 const frame=document.createElement('iframe');frame.src='simulation.html';frame.title=texts[language].sim;
 $('#frame').replaceChildren(frame);full.showModal();
});
$('#close').onclick=()=>full.close();
full.onclose=()=>$('#frame').replaceChildren();
full.addEventListener('click',e=>{if(e.target===full)full.close()});
try{let l=localStorage.getItem('solar-language');if(['ar','fr','en'].includes(l))language=l}catch{}
changeLang(language);
function supports3D(){
 try{
 const gl=document.createElement('canvas').getContext('webgl2',{antialias:true,powerPreference:'high-performance'});
 if(!gl)return false;
 gl.getExtension('WEBGL_lose_context')?.loseContext();
 return true
 }catch{return false}
}
const captions={
 fr:["WebGL indisponible. Parcourez les captures de la simulation 3D.","Ferme","Panne","Sonde C","Réparation",
 "Au départ, 30 W alimentent la ligne et 29 W arrivent à la pompe.",
 "La pompe ne reçoit plus que 24 W. Le défaut se situe entre le milieu M et la pompe B.",
 "La sonde C affiche 29,25 W. Il reste à inspecter le dernier quart du câble, entre C et B.",
 "Après intervention, 29 W arrivent à la pompe. Le rendement simulé de la ligne remonte à 96,7 %."],
 en:["WebGL is unavailable. Explore these stills from the 3D simulation.","Farm","Fault","Probe C","Repair",
 "The line starts at 30 W and delivers 29 W to the pump.",
 "Only 24 W reach the pump. The loss occurs between the midpoint M and the pump B.",
 "Probe C reads 29.25 W. Check the final quarter of the cable between C and B.",
 "After the repair, the pump receives 29 W. Simulated line efficiency returns to 96.7%."],
 ar:["لا يتوفر WebGL. استعرض لقطات من المحاكاة ثلاثية الأبعاد.","المزرعة","العطل","المسبار C","الإصلاح",
 "تبلغ القدرة في بداية الخط ٣٠ واط، ويصل إلى المضخة ٢٩ واط.",
 "لا يصل إلى المضخة سوى ٢٤ واط. يقع الخلل بين منتصف الكابل M والمضخة B.",
 "تبلغ قراءة المسبار C نحو ٢٩٫٢٥ واط. افحص الربع الأخير من الكابل بين C وB.",
 "بعد الإصلاح، تصل إلى المضخة قدرة قدرها ٢٩ واط وتعود كفاءة الخط في المحاكاة إلى ٩٦٫٧٪."]
};
function tour(){
 const txt=captions[language], box=$('#frame');
 full.classList.add('fallback');
 $('.modalbar span').textContent=txt[0];
 box.innerHTML='<div class="steps"></div><div class="still"><img alt=""></div><p aria-live="polite"></p>';
 const pics=['farm','fault','probe','meter'];
 function show(i){
  const im=box.querySelector('img');
  im.src=pics[i]+'.jpg';im.alt=txt[1+i];
  box.querySelector('p').textContent=txt[5+i];
  box.querySelectorAll('button').forEach((b,n)=>b.setAttribute('aria-pressed',n===i))
 }
 pics.forEach((_,i)=>{
  const b=document.createElement('button');
  b.textContent=txt[1+i];b.onclick=()=>show(i);
  box.querySelector('.steps').append(b);
 });
 show(0)
}
full.addEventListener('close',()=>$('.modalbar span').textContent=texts[language].guide)

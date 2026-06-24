const groupColors={merkez:'#ff4fa3',kategori:'#28e7ff',frontend:'#8cff9b',backend:'#ffd166',hobi:'#9b7cff',film:'#ff7a90'};
const imageFor={brain:'img/brain.png',frontend:'img/frontend.png',js:'img/js.png',html:'img/html.png',css:'img/css.png',backend:'img/backend.png',csharp:'img/csharp.jpg',python:'img/python.jpg',java:'img/java.jpg',valorant:'img/valorant.jpg',sports:'img/spor.jpg',boks:'img/boks.jpg',fitnes:'img/fitnes.png',bilardo:'img/bilardo.jpeg',dog:'img/dog.jpeg',film:'img/movies.png',music:'img/music.jpeg',hobiler:'img/hobiler.jpg'};
const graphData={nodes:[
{id:'Brain',name:'Beynim',val:46,group:'merkez',img:imageFor.brain,panelImgs:['img/ayxan1.jpeg','img/ayxan2.jpeg','img/ayxan3.jpeg','img/ayxan4.jpeg'],desc:'Ben, Aykhan Khanjigazov. 17 Mayıs 2007 tarihinde Azerbaycanın başkenti Baküde doğdum. Eğitim hayatımı tamamladıktan sonra Balıkesir Üniversitesi Bilgisayar Mühendisliği Bölümüne kabul alarak üniversite eğitimime başladım.Çocukluk yıllarımdan itibaren bilgisayarlara ve teknolojiye büyük ilgi duydum. Teknolojinin insan hayatını nasıl kolaylaştırdığını ve sürekli gelişen yapısını her zaman merak ettim. Bu merakım zamanla yazılım geliştirme, programlama ve bilgisayar mühendisliği alanlarına yönelmemi sağladı. Yeni teknolojileri araştırmak, yazılım geliştirme alanında kendimi geliştirmek ve farklı projeler üzerinde çalışmak ilgi duyduğum konular arasındadır.Boş zamanlarımda teknoloji ve yazılım alanındaki yenilikleri takip etmeyi, bilgisayar ile ilgili araştırmalar yapmayı ve kişisel gelişimime katkı sağlayacak kaynaklar okumayı severim. Ayrıca farklı kültürleri tanımaktan, yeni bilgiler öğrenmekten ve problem çözme becerilerimi geliştirecek faaliyetlerle ilgilenmekten hoşlanırım.Hedefim, bilgisayar mühendisliği alanında kendimi sürekli geliştirerek başarılı bir yazılım geliştirici olmak ve teknoloji dünyasına faydalı projeler kazandırmaktır. Öğrenmeye açık, azimli ve gelişime önem veren bir kişi olarak hem akademik hem de kişisel hayatımda kendimi ileri taşımak için çalışmaya devam ediyorum.'},
{id:'Frontend',name:'Frontend',val:24,group:'kategori',img:imageFor.frontend,desc:'Gorunen tarafi kurdugum alan. HTML ile iskelet, CSS ile stil, JavaScript ile hareket ve etkilesim veriyorum.'},
{id:'Backend',name:'Backend',val:24,group:'kategori',img:imageFor.backend,desc:'Sistemin arka tarafini anlamayi seviyorum. C#, Python ve Java ile mantik, veri, otomasyon ve programlama temeli kuruyorum.'},
{id:'Hobiler',name:'Hobiler',val:24,group:'kategori',img:imageFor.hobiler,desc:'Oyun, bilardo, spor ve film/dizi tarafinda kafami dagitan ama ayni zamanda bana enerji veren seyler.'},
{id:'CSS',name:'CSS',val:13,group:'frontend',img:imageFor.css,desc:'Sayfaya karakter veren kisim. Renk, derinlik, animasyon ve atmosfer burada ortaya cikiyor.'},
{id:'HTML',name:'HTML',val:13,group:'frontend',img:imageFor.html,desc:'Sayfanin duzeni ve iskeleti. Temiz HTML, tasarimin daha saglam durmasini sagliyor.'},
{id:'JavaScript',name:'JavaScript',val:15,group:'frontend',img:imageFor.js,desc:'Etkilesim, animasyon ve sayfanin canli hissetmesi icin kullandigim ana arac.'},
{id:'CSharp',name:'C#',val:14,group:'backend',img:imageFor.csharp,desc:'Programlama mantigi, OOP ve masaustu/backend tarafi icin guclu bir temel.'},
{id:'Python',name:'Python',val:14,group:'backend',img:imageFor.python,desc:'Otomasyon, veriyle ugrasmak ve hizli fikir denemeleri icin cok kullanisli bir dil.'},
{id:'Java',name:'Java',val:14,group:'backend',img:imageFor.java,desc:'Saglam programlama yapisi, algoritma ve backend mantigini gelistirmek icin iyi bir alan.'},
{id:'Valorant',name:'Valorant',val:13,group:'hobi',img:imageFor.valorant,desc:'Refleks, takim oyunu ve taktik dusunme tarafini sevdigim rekabetci oyun.'},
{id:'Bilardo',name:'Bilardo',val:12,group:'hobi',img:imageFor.bilardo,desc:'Sakinlik, aci hesaplama ve odak isteyen guzel bir hobi.'},
{id:'Muzik',name:'Müzik',val:12,group:'hobi',img:imageFor.music||imageFor.sports,desc:'Müzik benim için bir arka plan sesi değil; hayatımın her anının ayrılmaz bir parçası. Sporun o sert ritmiyle ter dökerken ya da akademik dünyanın karmaşasında odaklanmaya çalışırken, müzik benim yakıtım gibi. Özellikle Rap ve Elektronik müziğin o yüksek enerjisi, modumu anında yukarı taşıyor. Ne yaparsam yapayım, ritmi doğru yakaladığımda kendimi çok daha güçlü ve motive hissediyorum.'},
{id:'EvcilHayvan',name:'Evcil Hayvan',val:12,group:'hobi',img:imageFor.dog,desc:'Reks benim 5 yıllık yol arkadaşım. Küçüklüğünden beri beraberiz, asil bir Belçika/Alman kurdu. O kadar zeki ve enerjik bir köpek ki, benim gibi hareketli birine tam oldu. Hayatın, derslerin tüm yoğunluğu arasında eve geldiğimde beni karşılaması, o sarsılmaz sadakati her şeye bedel. O sadece bir evcil hayvan değil, benim en yakın dostum.'},
{id:'Spor',name:'Spor',val:15,group:'hobi',img:imageFor.sports,desc:'Boks ve fitness ile hem disiplin hem de guc tarafi besleniyor.'},
{id:'Boks',name:'Boks',val:11,group:'hobi',img:imageFor.boks,desc:'Ancak hayat, önümüze yeni dönemeçler ve sorumluluklar çıkarıyor. Zamanla akademik kariyerimin getirdiği yoğunluk ve geleceğime dair çizdiğim yeni hedefler, ringe eskisi kadar vakit ayıramamama neden oldu. Sonunda, içimde her zaman bir ukde ve büyük bir tutku olarak kalacak olan aktif boks kariyerimi, akademik yolculuğuma odaklanmak adına sonlandırma kararı aldım. Ringlerden uzaklaşmış olsam da, orada kazandığım savaşçı ruhu ve disiplini hayatımın her alanında taşımaya devam ediyorum.'},
{id:'Fitness',name:'Fitness',val:11,group:'hobi',img:imageFor.fitnes,desc:'Aktif boks kariyerimi ve şampiyonluk koşturmacalarını geride bırakmış olsam da, içimdeki o sporcu disiplinini tamamen durdurmak imkansızdı. Son 1 senedir hayatıma dahil ettiğim fitness, tam da bu noktada imdadıma yetişti.​Boksun getirdiği o patlayıcı gücü ve kondisyonu, artık ağırlıkların dünyasında, kendimi yeniden inşa etmek için kullanıyorum. Fitness benim için sadece kas kütlesi kazanmaktan ya da aynadaki görüntüden ibaret değil; günün yoğunluğunda kafamı boşalttığım, beni her anlamda zinde, güçlü ve tetikte tutan bir yaşam tarzı haline geldi. Ringlerden sonra podyum değişti belki ama o her gün daha iyiye gitme arzusu ve disiplin hiç değişmedi.'},
{id:'FilmDizi',name:'Film & Dizi',val:16,group:'film',img:'img/movies.png',desc:'Peaky Blinders, The Walking Dead, My Name, Mercy for None, Zootropolis serisi, Forrest Gump, Yes Man ve benzer atmosferde isler.'},
{id:'Peaky',name:'Peaky Blinders',val:10,group:'film',img:'img/peacky.jpg',panelImg:'img/peacky.jpg',desc:'Karizma, strateji, aile ve karanlik atmosfer tarafini sevdigim dizi.'},
{id:'TWD',name:'The Walking Dead',val:10,group:'film',img:'img/twd.jpg',panelImg:'img/twd.jpg',desc:'Hayatta kalma, ekip dinamigi ve zor kararlar uzerine kurulu sert bir hikaye.'},
{id:'MyName',name:'My Name',val:10,group:'film',img:'img/my-name.jpg',panelImg:'img/my-name.jpg',desc:'Aksiyon, intikam ve karanlik kore atmosferiyle akilda kalan bir yapim.'},
{id:'Mercy',name:'Mercy for None',val:10,group:'film',img:'img/mercy-for-none.jpg',panelImg:'img/mercy-for-none.jpg',desc:'Sert aksiyon ve gerilim hissini tasiyan yapimlardan biri.'},
{id:'Zootropolis',name:'Zootropolis Serisi',val:10,group:'film',img:'img/zootropolis.jpg',panelImg:'img/zootropolis.jpg',desc:'Eglenceli, zeki ve renkli dunyasi olan animasyon serisi.'},
{id:'Forrest',name:'Forrest Gump',val:10,group:'film',img:'img/gump.jpg',panelImg:'img/gump.jpg',desc:'Hayata daha sicak ve farkli bakmayi saglayan klasik film.'},
{id:'YesMan',name:'Yes Man',val:10,group:'film',img:'img/yes-man.jpg',panelImg:'img/yes-man.jpg',desc:'Hayata evet deme fikrini komediyle veren enerjik film.'},
{id:'SimilarMovies',name:'God Fahter',val:11,group:'film',img:'img/godfather.jpg',panelImg:'img/godfather.jpg',desc:'John Wick, Prison Break, Breaking Bad, Fight Club, The Pursuit of Happyness ve The Gentlemen da bu zevke yakisan yapimlar.'}
],links:[
{source:'Brain',target:'Frontend'},{source:'Brain',target:'Backend'},{source:'Brain',target:'Hobiler'},
{source:'Frontend',target:'CSS',label:'stil'},{source:'Frontend',target:'HTML',label:'iskelet'},{source:'Frontend',target:'JavaScript',label:'hareket'},
{source:'Backend',target:'CSharp',label:'programlama'},{source:'Backend',target:'Python',label:'otomasyon'},{source:'Backend',target:'Java',label:'mantik'},
{source:'Hobiler',target:'Valorant'},{source:'Hobiler',target:'Bilardo'},{source:'Hobiler',target:'Muzik'},{source:'Hobiler',target:'Spor'},{source:'Spor',target:'Boks',label:'refleks'},{source:'Spor',target:'Fitness',label:'guc'},{source:'Brain',target:'EvcilHayvan'},
{source:'Hobiler',target:'FilmDizi'},{source:'FilmDizi',target:'Peaky'},{source:'FilmDizi',target:'TWD'},{source:'FilmDizi',target:'MyName'},{source:'FilmDizi',target:'Mercy'},{source:'FilmDizi',target:'Zootropolis'},{source:'FilmDizi',target:'Forrest'},{source:'FilmDizi',target:'YesMan'},{source:'FilmDizi',target:'SimilarMovies',label:'oneriler'}]};
const imageCache={};function loadImage(url){if(imageCache[url])return imageCache[url];const img=new Image();img.src=url;imageCache[url]=img;return img}
graphData.nodes.forEach(n=>{if(n.img)loadImage(n.img);if(n.panelImg)loadImage(n.panelImg);if(Array.isArray(n.panelImgs))n.panelImgs.forEach(p=>loadImage(p))});
const panel=document.getElementById('detail-panel'),closeBtn=document.getElementById('close-btn'),openPanelBtn=document.getElementById('open-panel-btn'),nodeGroup=document.getElementById('node-group'),nodeName=document.getElementById('node-name'),nodeDesc=document.getElementById('node-desc'),panelAvatar=document.getElementById('panel-avatar'),panelAvatarWrap=document.getElementById('panel-avatar-wrap'),panelShowcase=document.getElementById('panel-showcase'),nodeCount=document.getElementById('node-count');
let graph,currentSelectedNode=null,sceneTime=0,floatStarted=false;const pointer={x:0,y:0},thoughtColors=['#28e7ff','#ff4fa3','#8cff9b','#ffd166','#9b7cff'];if(nodeCount)nodeCount.textContent=graphData.nodes.length;
initNeuralBackground();initGraph(graphData);window.addEventListener('pointermove',e=>{pointer.x=(e.clientX/window.innerWidth-.5)*2;pointer.y=(e.clientY/window.innerHeight-.5)*2});
function initThoughtEffect(){const field=document.getElementById('thought-field');if(!field||window.matchMedia('(pointer: coarse)').matches)return;let last=0;window.addEventListener('pointermove',e=>{const now=performance.now();if(now-last<95)return;last=now;spawnThoughtSpark(e.clientX,e.clientY,16+Math.random()*16,.45)});window.addEventListener('pointerdown',e=>{for(let i=0;i<4;i++)setTimeout(()=>spawnThoughtSpark(e.clientX,e.clientY,26+i*12,1),i*45)})}
function spawnThoughtSpark(x,y,size,opacity){const field=document.getElementById('thought-field');if(!field)return;const s=document.createElement('span'),color=thoughtColors[Math.floor(Math.random()*thoughtColors.length)];s.className='thought-spark';s.style.setProperty('--x',`${x}px`);s.style.setProperty('--y',`${y}px`);s.style.setProperty('--size',`${size}px`);s.style.setProperty('--spark-color',color);s.style.setProperty('--angle',`${Math.random()*180}deg`);s.style.opacity=opacity;field.appendChild(s);setTimeout(()=>s.remove(),950)}
function initNeuralBackground(){const canvas=document.getElementById('neural-bg');if(!canvas||!window.THREE)return;const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(62,innerWidth/innerHeight,.1,1000);camera.position.z=78;const renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio||1,2));renderer.setSize(innerWidth,innerHeight);const count=innerWidth<768?520:950,positions=new Float32Array(count*3),colors=new Float32Array(count*3),palette=thoughtColors.map(c=>new THREE.Color(c));for(let i=0;i<count;i++){const i3=i*3,lobe=i%2===0?-1:1,theta=Math.random()*Math.PI*2,r=12+Math.random()*48,fold=Math.sin(theta*3+Math.random()*2)*7,color=palette[i%palette.length];positions[i3]=lobe*(12+Math.random()*26)+Math.cos(theta)*r*.62;positions[i3+1]=Math.sin(theta)*(r*.42+fold);positions[i3+2]=(Math.random()-.5)*58;colors[i3]=color.r;colors[i3+1]=color.g;colors[i3+2]=color.b}const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.BufferAttribute(positions,3));geometry.setAttribute('color',new THREE.BufferAttribute(colors,3));const particles=new THREE.Points(geometry,new THREE.PointsMaterial({size:.5,vertexColors:true,transparent:true,opacity:.9,blending:THREE.AdditiveBlending,depthWrite:false}));scene.add(particles);const strands=new THREE.Group();for(let i=0;i<18;i++){const pts=[],side=i%2===0?-1:1;for(let j=0;j<90;j++){const t=j/89;pts.push(new THREE.Vector3(side*(9+Math.sin(t*Math.PI*4+i)*11)+(t-.5)*26,(t-.5)*64+Math.sin(t*Math.PI*6+i)*4,Math.cos(t*Math.PI*3+i)*18))}const mat=new THREE.LineBasicMaterial({color:new THREE.Color(thoughtColors[i%thoughtColors.length]),transparent:true,opacity:.12+(i%4)*.025,blending:THREE.AdditiveBlending});strands.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),mat))}scene.add(strands);addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});(function animate(){requestAnimationFrame(animate);const t=performance.now()*.00032;particles.rotation.y=Math.sin(t)*.18+pointer.x*.08;particles.rotation.x=Math.cos(t*.8)*.11+pointer.y*.06;strands.rotation.y=-t*.55+pointer.x*.1;strands.rotation.x=Math.sin(t*.7)*.12+pointer.y*.06;camera.position.x+=(pointer.x*4.2-camera.position.x)*.035;camera.position.y+=(-pointer.y*3-camera.position.y)*.035;camera.lookAt(scene.position);renderer.render(scene,camera)})()}
function initGraph(data){const container=document.getElementById('graph-container');graph=ForceGraph()(container).graphData(data).backgroundColor('rgba(0,0,0,0)').nodeId('id').nodeVal(n=>n.val).linkColor(l=>{const s=typeof l.source==='object'?l.source:data.nodes.find(n=>n.id===l.source),t=typeof l.target==='object'?l.target:data.nodes.find(n=>n.id===l.target),sc=s?groupColors[s.group]:'#28e7ff',tc=t?groupColors[t.group]:'#28e7ff';return l.label?`${tc}dd`:blendHex(sc,tc,.5,'aa')}).linkWidth(l=>l.label?2.4:1.55).linkDirectionalParticles(l=>l.label?7:4).linkDirectionalParticleSpeed(l=>l.label?.014:.008).linkDirectionalParticleWidth(l=>l.label?3.6:2.4).linkCurvature(l=>l.label?.08:.03).nodeCanvasObject((node,ctx,scale)=>drawMindBubble(node,ctx,scale)).nodeCanvasObjectMode(()=>'replace').onNodeClick(node=>{currentSelectedNode=node;updatePanelContent(node);graph.centerAt(node.x,node.y,700);graph.zoom(Math.max(graph.zoom(),2.25),700);if(typeof node.x==='number'&&typeof node.y==='number'){const c=graph.graph2ScreenCoords(node.x,node.y);spawnThoughtSpark(c.x,c.y,42,1)}});graph.d3Force('charge').strength(-420);graph.d3Force('link').distance(l=>l.label?132:112);setTimeout(()=>{graph.zoom(1.55,1200);const center=data.nodes.find(n=>n.id==='Brain');if(center){currentSelectedNode=center;preparePanelContent(center)}startLazyNodeMotion(data)},400)}
function drawMindBubble(node,ctx,scale){sceneTime+=.0014;if(typeof node.x!=='number'||typeof node.y!=='number'||Number.isNaN(node.x)||Number.isNaN(node.y))return;const isCenter=node.group==='merkez',color=groupColors[node.group]||'#fff',radius=Math.sqrt(node.val)*(isCenter?3.25:2.72),phase=[...node.id].reduce((s,c)=>s+c.charCodeAt(0),0)*.025,x=node.x+Math.sin(sceneTime*.8+phase)*(isCenter?.7:2.1),y=node.y+Math.cos(sceneTime*.68+phase)*(isCenter?.6:1.8),selected=currentSelectedNode&&node.id===currentSelectedNode.id;ctx.save();ctx.globalCompositeOperation='screen';drawSynapseGlow(ctx,x,y,radius,color,selected,isCenter,scale,phase);drawOrganicBubble(ctx,x,y,radius,color,node,scale,phase);drawNodeLabel(ctx,x,y,radius,color,node.name,isCenter,scale);ctx.restore()}
function drawSynapseGlow(ctx,x,y,r,color,selected,isCenter,scale,phase){const pulse=(Math.sin(sceneTime*2.1+phase)+1)/2,gr=r*(selected?2.35:isCenter?2.15:1.72)+pulse*7,g=ctx.createRadialGradient(x,y,r*.35,x,y,gr);g.addColorStop(0,`${color}70`);g.addColorStop(.42,`${color}24`);g.addColorStop(1,`${color}00`);ctx.beginPath();ctx.arc(x,y,gr,0,Math.PI*2);ctx.fillStyle=g;ctx.fill();for(let i=0;i<(isCenter?4:3);i++){const a=phase+sceneTime*(1.6+i*.2)+i*Math.PI*.72;ctx.beginPath();ctx.ellipse(x,y,r*(1.22+i*.12),r*(.5+i*.08),a,0,Math.PI*2);ctx.strokeStyle=`${color}${selected?'76':'40'}`;ctx.lineWidth=(selected?1.6:1)/scale;ctx.stroke()}}
function drawOrganicBubble(ctx,x,y,r,color,node,scale,phase){
	ctx.save();
	ctx.beginPath();
	for(let i=0;i<=72;i++){
		const a=i/72*Math.PI*2,
			w=1+Math.sin(a*3+phase+sceneTime*1.4)*.035+Math.cos(a*5-phase)*.025,
			px=x+Math.cos(a)*r*w,
			py=y+Math.sin(a)*r*w;
		if(i===0) ctx.moveTo(px,py); else ctx.lineTo(px,py);
	}
	ctx.closePath();

	const g=ctx.createRadialGradient(x-r*.36,y-r*.4,r*.08,x,y,r*1.12);
	g.addColorStop(0,'rgba(255,255,255,.96)');
	g.addColorStop(.15,`${color}e8`);
	g.addColorStop(.66,'rgba(8,12,24,.78)');
	g.addColorStop(1,'rgba(2,4,12,.98)');
	ctx.fillStyle=g;ctx.fill();

	if(node.img){
		const img=imageCache[node.img];
		if(img&&img.complete&&img.naturalWidth>0){
			// draw image contained inside the circular node so the whole image is visible
			const iw=img.naturalWidth, ih=img.naturalHeight, maxSize=r*2;
			const scaleImg=Math.min(maxSize/iw, maxSize/ih);
			const dw=iw*scaleImg, dh=ih*scaleImg;
			const dx=x-dw/2, dy=y-dh/2;
			ctx.save();
			ctx.beginPath();
			ctx.arc(x,y,r,0,Math.PI*2);
			ctx.clip();
			ctx.globalAlpha=.9;
			ctx.drawImage(img,dx,dy,dw,dh);
			ctx.globalAlpha=1;
			ctx.fillStyle='rgba(2,4,12,.18)';
			ctx.fillRect(x-r,y-r,r*2,r*2);
			ctx.restore();
		}
	}

	ctx.restore();
	ctx.beginPath();
	ctx.arc(x,y,r*1.01,0,Math.PI*2);
	ctx.strokeStyle=`${color}d5`;
	ctx.lineWidth=(node.group==='merkez'?3:1.8)/scale;
	ctx.stroke();

	const shine=sceneTime*2.4+phase;
	ctx.beginPath();
	ctx.arc(x,y,r*1.08,shine,shine+Math.PI*.62);
	ctx.strokeStyle='rgba(255,255,255,.86)';
	ctx.lineWidth=1.55/scale;
	ctx.stroke();

	const initials=node.name.split(' ').map(p=>p[0]).join('').slice(0,2).toUpperCase();
	const fs=Math.max((node.group==='merkez'?15:12)/scale,6.8);
	ctx.font=`800 ${fs}px 'Plus Jakarta Sans', sans-serif`;
	ctx.textAlign='center';ctx.textBaseline='middle';
	ctx.shadowColor=color;ctx.shadowBlur=14;ctx.fillStyle='#fff';
	ctx.fillText(initials,x,y+r*.04);ctx.shadowBlur=0
}
function drawNodeLabel(ctx,x,y,r,color,label,isCenter,scale){const fs=Math.max((isCenter?18:14.5)/scale,isCenter?8.5:6.8);ctx.font=`800 ${fs}px 'Plus Jakarta Sans', sans-serif`;ctx.textAlign='center';ctx.textBaseline='middle';const ly=y+r+fs*1.12,m=ctx.measureText(label),px=10/scale,py=5/scale,h=fs+py*2;ctx.save();ctx.fillStyle='rgba(4,5,10,.78)';roundedRect(ctx,x-m.width/2-px,ly-h/2,m.width+px*2,h,7/scale);ctx.fill();ctx.strokeStyle=`${color}62`;ctx.lineWidth=1/scale;ctx.stroke();ctx.shadowColor=color;ctx.shadowBlur=isCenter?18:10;ctx.fillStyle='#f8fafc';ctx.fillText(label,x,ly);ctx.restore()}
function roundedRect(ctx,x,y,w,h,r){r=Math.min(r,w/2,h/2);ctx.beginPath();ctx.moveTo(x+r,y);ctx.lineTo(x+w-r,y);ctx.quadraticCurveTo(x+w,y,x+w,y+r);ctx.lineTo(x+w,y+h-r);ctx.quadraticCurveTo(x+w,y+h,x+w-r,y+h);ctx.lineTo(x+r,y+h);ctx.quadraticCurveTo(x,y+h,x,y+h-r);ctx.lineTo(x,y+r);ctx.quadraticCurveTo(x,y,x+r,y);ctx.closePath()}
function blendHex(a,b,amount,alpha=''){const ah=parseInt(a.replace('#',''),16),bh=parseInt(b.replace('#',''),16),ar=ah>>16,ag=ah>>8&255,ab=ah&255,br=bh>>16,bg=bh>>8&255,bb=bh&255,rr=Math.round(ar+amount*(br-ar)),rg=Math.round(ag+amount*(bg-ag)),rb=Math.round(ab+amount*(bb-ab));return`#${(0x1000000+(rr<<16)+(rg<<8)+rb).toString(16).slice(1)}${alpha}`}
function startLazyNodeMotion(data){if(floatStarted||!graph)return;floatStarted=true;const center=data.nodes.find(n=>n.id==='Brain');if(center){center.fx=0;center.fy=0}}
function updatePanelContent(node){const color=groupColors[node.group]||'#28e7ff';nodeGroup.textContent=node.group;nodeGroup.style.backgroundColor=`${color}22`;nodeGroup.style.color=color;nodeGroup.style.border=`1px solid ${color}55`;nodeName.textContent=node.name;nodeDesc.textContent=node.desc;
	// clean up any previous gallery controls
	const prevBtn=document.getElementById('gallery-prev');const nextBtn=document.getElementById('gallery-next');if(prevBtn)prevBtn.remove();if(nextBtn)nextBtn.remove();
	// if node.panelImgs is an array, wire a simple gallery
	if(Array.isArray(node.panelImgs)&&node.panelImgs.length>0){
		panelShowcase.style.display='block';
		panelShowcase.src=node.panelImgs[0];
		panelShowcase.alt=`${node.name} gorseli 1/${node.panelImgs.length}`;
		panelShowcase.dataset.galleryIndex=0;
		panelShowcase.dataset.galleryLength=node.panelImgs.length;
		// ensure the showcase image fits fully inside its container
		panelShowcase.style.objectFit='contain';
		panelShowcase.style.width='100%';
		panelShowcase.style.height='100%';
		const wrap=panelShowcase.parentElement;wrap.style.position=wrap.style.position||'relative';wrap.style.overflow='hidden';
		const makeBtn=(id,txt,right)=>{const b=document.createElement('button');b.id=id;b.textContent=txt;b.style.position='absolute';b.style.top='50%';b.style.transform='translateY(-50%)';b.style[ right ? 'right' : 'left']='8px';b.style.background='rgba(0,0,0,.5)';b.style.color='#fff';b.style.border='none';b.style.padding='6px 8px';b.style.cursor='pointer';b.style.zIndex=9999;return b};
		const p=makeBtn('gallery-prev','◀',false);const n=makeBtn('gallery-next','▶',true);wrap.appendChild(p);wrap.appendChild(n);
		p.addEventListener('click',()=>{let i=parseInt(panelShowcase.dataset.galleryIndex||0,10);i=(i-1+node.panelImgs.length)%node.panelImgs.length;panelShowcase.dataset.galleryIndex=i;panelShowcase.src=node.panelImgs[i];panelShowcase.alt=`${node.name} gorseli ${i+1}/${node.panelImgs.length}`});
		n.addEventListener('click',()=>{let i=parseInt(panelShowcase.dataset.galleryIndex||0,10);i=(i+1)%node.panelImgs.length;panelShowcase.dataset.galleryIndex=i;panelShowcase.src=node.panelImgs[i];panelShowcase.alt=`${node.name} gorseli ${i+1}/${node.panelImgs.length}`});
	}else{const showcaseImg=node.panelImg||node.img;if(showcaseImg){panelShowcase.src=showcaseImg;panelShowcase.alt=`${node.name} gorseli`;panelShowcase.style.display='block';panelShowcase.style.objectFit='contain';panelShowcase.style.width='100%';panelShowcase.style.height='100%';panelShowcase.parentElement.style.overflow='hidden'}else{panelShowcase.removeAttribute('src');panelShowcase.alt='';panelShowcase.style.display='none'}}
	if(node.img){panelAvatar.src=node.img;panelAvatar.alt=node.name;panelAvatar.style.display='block';panelAvatarWrap.style.borderColor=color;panelAvatarWrap.style.boxShadow=`0 0 28px ${color}55`}else{panelAvatar.src='';panelAvatar.alt='';panelAvatar.style.display='none'}panel.classList.add('open')}
function preparePanelContent(node){updatePanelContent(node);panel.classList.remove('open')}
closeBtn.addEventListener('click',()=>panel.classList.remove('open'));openPanelBtn.addEventListener('click',()=>{if(currentSelectedNode)panel.classList.add('open')});

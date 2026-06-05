const qs=(s,p=document)=>p.querySelector(s), qsa=(s,p=document)=>[...p.querySelectorAll(s)];

addEventListener("scroll",()=>qs(".site-header").classList.toggle("scrolled",scrollY>30));

const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
  if(e.isIntersecting){e.target.classList.add("visible");observer.unobserve(e.target)}
}),{threshold:.12});
qsa(".reveal").forEach(el=>observer.observe(el));

const countObserver=new IntersectionObserver(entries=>entries.forEach(e=>{
  if(!e.isIntersecting)return;
  const el=e.target,target=+el.dataset.count,start=performance.now(),duration=1500;
  const tick=now=>{const p=Math.min((now-start)/duration,1);el.textContent=Math.floor(target*(1-Math.pow(1-p,3))).toLocaleString("zh-TW");if(p<1)requestAnimationFrame(tick)};
  requestAnimationFrame(tick);countObserver.unobserve(el);
}),{threshold:.5});
qsa("[data-count]").forEach(el=>countObserver.observe(el));

qsa(".map-dot").forEach(dot=>dot.addEventListener("click",()=>{
  qsa(".map-dot").forEach(d=>d.classList.remove("active"));dot.classList.add("active");
  qs("#place-name").textContent=dot.dataset.place;qs("#place-status").textContent=dot.dataset.status;
  qs("#place-trips").textContent=dot.dataset.trips;qs("#place-people").textContent=dot.dataset.people;
}));

const periods={today:["83","61","24","1"],week:["518","376","147","4"],month:["2,153","1,482","387","12"]};
qsa("[data-period]").forEach(btn=>btn.addEventListener("click",()=>{
  qsa("[data-period]").forEach(b=>b.classList.remove("active"));btn.classList.add("active");
  ["trips","elders","meals","rescue"].forEach((key,i)=>qs(`#metric-${key}`).textContent=periods[btn.dataset.period][i]);
}));

const content={
  join:`<div class="modal-inner"><p class="eyebrow"><span></span> TAKE ACTION</p><h2>選擇你的同行方式</h2><p>每一份支持都能補上一段偏鄉交通的空缺。此網站目前為功能原型，正式捐款串接時將連接微光行動協會官方金流。</p><div class="modal-options"><button>定期支持微光134<span>穩定支持在地移動服務</span></button><button>點亮一個偏鄉<span>支持據點籌備與營運</span></button><button>企業認養車輛<span>追蹤車隊與ESG成果</span></button><button>成為服務夥伴<span>投入專業、車輛或志工</span></button></div></div>`,
  login:`<div class="modal-inner"><p class="eyebrow"><span></span> IMPACT LOGIN</p><h2>登入影響力帳戶</h2><p>查看你的捐款去了哪裡、幫助了誰，以及每一次支持所帶來的改變。</p><form class="login-form"><input type="email" placeholder="電子郵件"><input type="password" placeholder="密碼"><button type="button">登入示範平台</button></form></div>`,
  enterprise:`<div class="modal-inner"><p class="eyebrow"><span></span> ESG PARTNERSHIP</p><h2>讓企業影響力走進偏鄉</h2><p>企業版平台將整合認養車隊、服務里程、受益人次、減碳量與 SDG 指標，形成可追蹤、可報告的公益成果。</p><div class="modal-options"><button>認養移動服務車<span>看見每一趟服務軌跡</span></button><button>支持偏鄉據點<span>共同建立在地服務中心</span></button><button>提供專業資源<span>用核心能力放大影響力</span></button><button>索取合作提案<span>開啟企業ESG對話</span></button></div></div>`
};
const modal=qs("#modal"),modalContent=qs("#modal-content");
qsa("[data-open]").forEach(btn=>btn.addEventListener("click",()=>{modalContent.innerHTML=content[btn.dataset.open];modal.showModal()}));
qs(".modal-close").addEventListener("click",()=>modal.close());
modal.addEventListener("click",e=>{if(e.target===modal)modal.close()});

qs(".menu-btn").addEventListener("click",()=>qs(".header-actions [data-open='join']")?.click());

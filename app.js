const drawer=document.querySelector('.mobile-drawer');
const openBtn=document.querySelector('[data-open-menu]');
const closeBtn=document.querySelector('[data-close-menu]');
if(openBtn) openBtn.addEventListener('click',()=>drawer.classList.add('open'));
if(closeBtn) closeBtn.addEventListener('click',()=>drawer.classList.remove('open'));
if(drawer) drawer.addEventListener('click',e=>{if(e.target===drawer) drawer.classList.remove('open')});

document.querySelectorAll('.fav').forEach(btn=>{
  const key='fruitshop-favs-v3';
  const id=btn.dataset.id;
  const get=()=>JSON.parse(localStorage.getItem(key)||'[]');
  const paint=()=>btn.innerHTML=get().includes(id)?'♥':'♡';
  paint();
  btn.addEventListener('click',()=>{
    let items=get();
    items=items.includes(id)?items.filter(x=>x!==id):[...items,id];
    localStorage.setItem(key,JSON.stringify(items));
    paint();
  });
});

const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting) entry.target.classList.add('show')})},{threshold:.14});
document.querySelectorAll('.fade-up').forEach(el=>observer.observe(el));

const builderRoot=document.querySelector('[data-builder]');
if(builderRoot){
  const data={
    base:[
      {id:'acai',name:'Açaí',price:6.5,img:'assets/smoothie_4.jpg'},
      {id:'pitaya',name:'Pitaya',price:6.7,img:'assets/smoothie_pink.jpg'},
      {id:'coco',name:'Coco',price:6.2,img:'assets/shake.jpg'},
      {id:'mango',name:'Mango',price:6.4,img:'assets/smoothie_2.jpg'},
      {id:'yogurt',name:'Yogurt natural',price:5.9,img:'assets/smoothie_5.jpg'}
    ],
    fruit:[
      {id:'platano',name:'Plátano',price:1.1,img:'assets/fruit_cup.jpg'},
      {id:'fresa',name:'Fresa',price:1.3,img:'assets/smoothie_pink.jpg'},
      {id:'kiwi',name:'Kiwi',price:1.2,img:'assets/home_hero.jpg'},
      {id:'arandanos',name:'Arándanos',price:1.4,img:'assets/acai_bowl.jpg'},
      {id:'mango',name:'Mango',price:1.3,img:'assets/smoothie_2.jpg'},
      {id:'pina',name:'Piña',price:1.2,img:'assets/storefront.jpg'}
    ],
    toppings:[
      {id:'granola',name:'Granola',price:1.2,img:'assets/toppings.jpg'},
      {id:'coco',name:'Coco rallado',price:1.0,img:'assets/shake.jpg'},
      {id:'chia',name:'Chía',price:0.9,img:'assets/juice_green.jpg'},
      {id:'cacao',name:'Cacao nibs',price:1.0,img:'assets/smoothie_4.jpg'},
      {id:'goji',name:'Goji',price:1.1,img:'assets/fruit_cup.jpg'},
      {id:'almendras',name:'Almendras',price:1.2,img:'assets/acai_bowl.jpg'}
    ],
    extras:[
      {id:'cacahuete',name:'Crema de cacahuete',price:1.5,img:'assets/shake.jpg'},
      {id:'miel',name:'Miel',price:0.8,img:'assets/smoothie_2.jpg'},
      {id:'vegana',name:'Proteína vegana',price:1.9,img:'assets/juice_green.jpg'},
      {id:'whey',name:'Proteína whey',price:1.9,img:'assets/smoothie_5.jpg'}
    ]
  };
  const limits={fruit:4,toppings:3,extras:2};
  const storageKey='fruitshop-custom-bowl-v3';
  const saved=JSON.parse(localStorage.getItem(storageKey)||'null');
  const state=saved||{base:'acai',fruit:['platano','fresa','kiwi'],toppings:['granola'],extras:['cacahuete']};
  const multi=['fruit','toppings','extras'];

  function selectionObjects(key){
    return multi.includes(key)?data[key].filter(i=>state[key].includes(i.id)):[data[key].find(i=>i.id===state[key])].filter(Boolean)
  }
  function formatPrice(num){return num.toFixed(2).replace('.',',')+' €'}

  function renderOptions(key){
    const host=builderRoot.querySelector(`[data-options="${key}"]`);
    host.innerHTML='';
    data[key].forEach(item=>{
      const selected=multi.includes(key)?state[key].includes(item.id):state[key]===item.id;
      const button=document.createElement('button');
      button.className='option'+(selected?' selected':'');
      button.innerHTML=`<span class="check">✓</span><img src="${item.img}" alt="${item.name}"><small>${item.name}</small>`;
      button.addEventListener('click',()=>{
        if(multi.includes(key)){
          if(state[key].includes(item.id)) state[key]=state[key].filter(x=>x!==item.id);
          else if(state[key].length<limits[key]) state[key]=[...state[key],item.id];
          else state[key]=[...state[key].slice(1),item.id];
        } else {
          state[key]=item.id;
        }
        persist();
        render();
      });
      host.appendChild(button);
    });
  }

  function persist(){localStorage.setItem(storageKey,JSON.stringify(state))}

  function render(){
    ['base','fruit','toppings','extras'].forEach(renderOptions);
    const chosen=[...selectionObjects('base'),...selectionObjects('fruit'),...selectionObjects('toppings'),...selectionObjects('extras')];
    const total=chosen.reduce((sum,item)=>sum+item.price,0);
    const list=chosen.map(item=>item.name).join(', ');
    const image=selectionObjects('base')[0]?.img||'assets/acai_bowl.jpg';
    document.querySelector('[data-summary-list]').textContent=list;
    document.querySelector('[data-summary-price]').textContent=formatPrice(total);
    document.querySelector('[data-summary-image]').src=image;
  }
  render();

  const saveBtn=document.querySelector('[data-save-bowl]');
  if(saveBtn){
    saveBtn.addEventListener('click',()=>{
      persist();
      saveBtn.textContent='GUARDADO ✓';
      setTimeout(()=>saveBtn.textContent='GUARDAR FAVORITO',1400);
    });
  }
}

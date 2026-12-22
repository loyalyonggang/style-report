async function draw({k,d,sources,date}) {
  const main=document.body
  main.className=k
  function el(parent,cls,text,tag='div'){
    const node=document.createElement(tag)
    node.className=cls
    if(text!==undefined) node.textContent=text
    parent.append(node)
    return node
  }
  function grid(parent,n,cls=''){
    const g=el(parent,'grid '+cls)
    g.style.gridTemplateColumns=typeof n==='string'?n:'repeat('+n+',minmax(0,1fr))'
    return g
  }
  const title=(p,t)=>el(p,'title',t)
  const lines=(p,items,cls='line')=>items.forEach(v=>el(p,cls,v))
  const images={}
  for(const [key,url] of Object.entries(sources)){
    const img=new Image()
    img.src=url
    await img.decode()
    images[key]=img
  }
  const [cols,rows]={hair:[5,4],makeup:[3,2],outfit:[6,2],face:[1,1]}[k]
  const crops=[]
  // Rectangles are relative to the selected tile, never to the entire sheet.
  function photo(parent,i,cls='',area=[0,0,1,1]){
    const frame=el(parent,'photo '+cls), orig=i===-1, img=images[orig?'portrait':k]
    const n=orig?1:cols, m=orig?1:rows, a=orig?0:i%n, b=orig?0:Math.floor(i/n)
    const edge=(axis,j,count)=>orig?j:(d[axis]?.[j]??j/count)
    const x=edge('x',a,n),y=edge('y',b,m),w=edge('x',a+1,n)-x,h=edge('y',b+1,m)-y
    const [l,t,r,u]=orig?(d.portraitBox||area):area
    const cx=k==='outfit' ? d.centers?.[i] : undefined
    if(!(w>0&&h>0&&r>l&&u>t&&l>=0&&t>=0&&r<=1&&u<=1&&x>=0&&y>=0&&x+w<=1&&y+h<=1)) throw Error('Bad crop '+i)
    const pic=frame.appendChild(img.cloneNode())
    crops.push(()=>{
      const W=img.naturalWidth,H=img.naturalHeight, cw=frame.clientWidth,ch=frame.clientHeight
      const product=k==='makeup'&&i===5
      const scale=product?Math.min(cw/(W*w*(r-l)),ch/(H*h*(u-t))):
        Math.max(cw/(W*w*(r-l)),ch/(H*h*(u-t)))*(orig||k==='face'||k==='outfit'?1:1.016)
      if(product) pic.style.clipPath='inset('+[y+h*t,1-x-w*r,1-y-h*u,x+w*l].map(v=>100*v+'%').join(' ')+')'
      Object.assign(pic.style,{width:W*scale+'px',height:H*scale+'px',left:(cw-W*scale*(cx!=null?2*cx:2*x+w*(l+r)))/2+'px',top:(ch-H*scale*(2*y+h*(t+u)))/2+'px'})
    })
    return frame
  }
  function icon(p,id) {
    const paths={
      cut:'M9 7a3 3 0 1 1-6 0 3 3 0 1 1 6 0M9 17a3 3 0 1 1-6 0 3 3 0 1 1 6 0M8 9l12 11M8 15L20 4',
      pencil:'M4 16L16 4Q20 1 21 7L8 20l-6 2zM12 8l5 5M4 16l4 4',
      top:'M8 3L2 6l2 6 3-1v10h10V11l3 1 2-6-6-3Q12 10 8 3Z',
      camera:'M2 7h5l2-3h6l2 3h5v13H2ZM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
      drop:'M12 2Q-2 20 12 22Q26 20 12 2ZM8 15q0 3 4 3',
      pose:'M16 6a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21v-5q0-5 8-5t8 5v5M8 16v6h8v-6',
      pants:'M6 2h12l2 20h-6l-2-14-2 14H4ZM6 5h12',
      shoe:'M2 17q1-3 6-3l8-8 4 3 2 9H2zM11 11l2 2m0-4 2 2',
      bag:'M5 8h14l2 13H3ZM8 10V7q0-5 4-5t4 5v3M3 12q9 7 18 0'
    }
    el(p,'icon').innerHTML='<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"><path d="'+paths[id]+'"/></svg>'
  }
  if(k==='hair'){
    const hero=grid(main,'212px 1fr','hero')
    const source=photo(hero,-1)
    const oval=el(source,'oval')
    const [x,y,w,h]=d.oval||[14,19,72,45]
    Object.assign(oval.style,{left:x+'%',top:y+'%',width:w+'%',height:h+'%'})
    const right=el(hero,'right')
    title(right,'发型分析')
    el(right,'sub',d.subtitle)
    el(right,'shape','脸型参考\n'+d.shape)
    ;['最适合','普通','不建议'].forEach((rank,r)=>{
      const group=el(r?main:right,'group row'+r)
      el(group,'rank',rank)
      const cards=grid(group,5)
      d.names.slice(r*5,r*5+5).forEach((name,j)=>{
        const card=el(cards,'card')
        photo(card,r*5+j)
        el(card,'label',name)
      })
    })
    const detail=el(main,'group detail')
    el(detail,'rank','加分细节')
    const cards=grid(detail,5)
    d.details.forEach((pair,j)=>{
      const card=el(cards,'card')
      photo(card,15+j,'',d.detailsBoxes?.[j])
      el(card,'label',pair[0]);el(card,'muted',pair[1])
    })
  }
  if(k==='outfit'){
    title(main,'个人穿搭风格分析')
    el(main,'sub',d.subtitle)
    ;[[0,1,2,3,4],[6,7,8,9,10,11]].forEach((ids,row)=>{
      const cards=grid(main,ids.length,'looks')
      ids.forEach((id,j)=>{
        const idx=row?j+5:j, rank=d.ranks[idx], card=el(cards,'look')
        el(card,'style',d.names[idx])
        el(card,'pill '+(rank==='推荐'?'yes':rank==='普通'?'maybe':'no'),rank)
        photo(card,id)
      })
    })
    const tips=grid(main,4,'bottom')
    el(tips,'ribbon','整体建议')
    d.tips.forEach((pair,j)=>{
      const cell=el(tips,'item')
      icon(cell,['top','pants','shoe','bag'][j])
      const copy=el(cell,'')
      el(copy,'line',['上装','下装','鞋子','配饰'][j]+'　'+pair[0]);el(copy,'line',pair[1])
    })
  }
  if(k==='makeup'){
    const hero=el(main,'hero')
    photo(hero,0,'beauty')
    title(hero,'妆容分析指南')
    el(hero,'sub',d.tags.join(' · '))
    lines(el(hero,'tags'),d.tags,'pill')
    const block=el(hero,'intro')
    el(block,'heading','整体特点')
    lines(block,d.traits,'point')
    const focus=el(block,'focus')
    el(focus,'heading','妆容重点')
    lines(focus,d.focus,'check')
    const middle=grid(main,'1fr 184px','middle')
    const left=el(middle,'')
    const parts=grid(left,4,'panel parts')
    const boxes=d.boxes||[[.308,.26,.505,.44],[.335,.335,.52,.50],[.414,.425,.616,.605],[.40,.488,.636,.70]]
    d.parts.forEach((pair,j)=>{
      const cell=el(parts,'')
      el(cell,'heading',['眉毛','眼妆','鼻子','唇妆'][j])
      photo(cell,0,'',boxes[j])
      lines(cell,pair)
    })
    const products=el(left,'panel products')
    el(products,'heading','产品推荐')
    const shelf=grid(products,5)
    const edges=d.productEdges||[.01,.247,.488,.63,.85,.99]
    edges.slice(0,5).forEach((l,j)=>photo(shelf,5,'',[l,.30,edges[j+1],.70]))
    lines(grid(products,5),d.products||['粉饼','眼影','睫毛膏','腮红','口红'])
    const compare=el(middle,'panel compare')
    el(compare,'heading','妆容前后对比')
    photo(compare,-1,'',[0,0,1,.81]);el(compare,'line',d.before||'原照')
    photo(compare,0);el(compare,'line','试妆后')
    const bottom=grid(main,'229px 1fr','bottom')
    const tips=el(bottom,'panel tips')
    el(tips,'heading','妆容小技巧');lines(tips,d.tips,'check')
    const styles=el(bottom,'panel styles')
    el(styles,'heading','适合风格参考')
    const looks=grid(styles,4)
    d.looks.forEach((v,i)=>{const cell=el(looks,'');photo(cell,i+1);el(cell,'line',v)})
    el(main,'foot','TIPS　'+d.footer)
  }
  if(k==='face'){
    const header=el(main,'header')
    title(header,'面部美学分析报告')
    el(header,'en','FACIAL AESTHETICS ANALYSIS REPORT')
    el(header,'date','分析日期　'+date+'\n评估范围　照片造型')
    const top=grid(main,'211px 1fr 244px','top')
    photo(top,-1);photo(top,0,'sketch')
    const score=el(top,'panel score')
    el(score,'heading','综合评分')
    const mean=d.scores.reduce((s,v)=>s+v,0)/6
    const big=el(score,'big',mean.toFixed(1));el(big,'small',' / 10','span')
    const stars=el(score,'stars','★★★★★')
    stars.style.setProperty('--rating',mean*10+'%')
    el(score,'heading ruled','关键亮点')
    lines(score,d.highlights,'dot')
    const data=grid(main,'211px 1fr 244px','data')
    function table(name,keys,values) {
      const panel=el(data,'panel')
      el(panel,'heading',name)
      keys.forEach((key,j)=>{
        const row=grid(panel,'auto 1fr','entry')
        el(row,'key',key); el(row,'val',values[j])
      })
    }
    table('基础信息',['视角','表情','轮廓','头发','衣着','光线'],d.info)
    table('面部特征分析',['额部走势','眉形走向','眼部线条','鼻部轮廓','下颌线条','唇部特征'],d.notes)
    const rates=el(data,'panel')
    el(rates,'heading','分项评分')
    ;['轮廓呈现','眉眼层次','发型修饰','衣色衬托','光线表现','整体协调'].forEach((v,j)=>{
      const row=grid(rates,'76px 1fr 26px','entry')
      el(row,'key',v)
      el(el(row,'track'),'fill').style.width=d.scores[j]*10+'%'
      el(row,'num',d.scores[j].toFixed(1))
    })
    const anatomy=el(main,'panel anatomy')
    el(anatomy,'heading','面部结构分析')
    const six=grid(anatomy,6)
    const boxes=d.boxes||[[.13,0,.87,.42],[.255,.34,.515,.5],[.31,.44,.69,.64],[.05,.33,.95,.85],[.06,.53,.94,.84],[.317,.54,.683,.74]]
    d.parts.forEach((triple,i)=>{
      const cell=el(six,'')
      el(cell,'key',['额头','眉眼','鼻部','颧骨','下颌线','唇部'][i])
      photo(cell,0,'',boxes[i])
      lines(cell,triple)
    })
    const summary=grid(main,'155px 173px 1fr','summary')
    const pros=el(summary,'panel'), tweaks=el(summary,'panel'), advice=el(summary,'panel')
    el(pros,'heading','优势总结');lines(pros,d.pros,'check')
    el(tweaks,'heading','可提升空间');lines(tweaks,d.tweaks,'dot')
    el(advice,'heading','优化建议')
    const first=grid(advice,3), last=grid(main,3,'last')
    d.tips.forEach((items,i)=>{
      const cell=el(i<3?first:last,i<3?'advice':'panel advice')
      const head=el(cell,'tiphead')
      icon(head,['cut','pencil','top','camera','drop','pose'][i])
      el(head,'key',['发型建议','妆容建议','穿搭建议','拍照建议','妆面细节','仪态建议'][i])
      lines(cell,items,'dot')
    })
    el(main,'note','* 评分仅表达本次照片的主观造型效果。线稿为 AI 示意，受角度与光线影响。')
  }
  await document.fonts.ready
  crops.forEach(fn=>fn())
  await Promise.all([...document.images].map(img=>img.decode()))
  const bad=[...document.querySelectorAll('div')].filter(e=>!e.classList.contains('photo')&&
    (e.scrollWidth>e.clientWidth+2||e.scrollHeight>e.clientHeight+2))
  if(main.scrollWidth>800||main.scrollHeight>1201||bad.length) throw Error('Check overflow '+main.scrollWidth+'x'+main.scrollHeight+' '+bad.map(e=>e.className+' '+e.textContent.slice(0,15)+' '+e.scrollWidth+'x'+e.scrollHeight+' in '+e.clientWidth+'x'+e.clientHeight).join(', '))
}

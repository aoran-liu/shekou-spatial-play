const ART = new URL('../images/reference-ui/cover.png', import.meta.url).href;
export function FigmaStartScreen({createElement:h,ready,error,onStart,onContinue,onSettings}) {
 const button=(key,label,style,onClick)=>h('button',{key,type:'button',className:'reference-cover-hotspot',style,'aria-label':label,disabled:!ready||Boolean(error),onClick});
 return h('section',{className:'figma-cover','aria-label':'蛇口造城记 · 游戏开始界面'},[
  h('div',{key:'stage',className:'reference-cover-stage'},[
   h('img',{key:'art',className:'reference-cover-art',src:ART,alt:'蛇口造城记 · 海湾与建设中的街区',draggable:false}),
   button('start','开始游戏',{left:'62.1%',top:'73.3%',width:'25%',height:'6.4%'},onStart),
   button('continue','继续旅程',{left:'62.1%',top:'81%',width:'12.5%',height:'6%'},onContinue||onStart),
   button('settings','设置',{left:'75.5%',top:'81%',width:'11.2%',height:'6%'},onSettings),
  ]),
  (!ready||error)&&h('div',{key:'status',className:'figma-cover-status',role:error?'alert':'status'},error||'正在准备三维场景…'),
 ]);
}

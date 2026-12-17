// Positions relative to r0.webp, with the outer rim and dividers kept clear.
export const wells={
 coldTop:[6,13,47,25],coldBottom:[6,61,47,25],
 a:[60,13,14,26],b:[80,13,14,26],c:[60,61,14,26],d:[80,61,14,26],
};
export const sideWells=['a','b','c','d'];
const renderImg=(id,cls='')=>'<img class="'+cls+'" src="img/'+id+'.webp" alt="" decoding="async">';
const sideways=new Set(['a0','a1','a2','b0']);
export function bentoPhoto(groups,{lead=false}={}){
 return '<div class="bento-photo" aria-hidden="true"><img class="bento-shell" width="1180" height="558" src="img/r0.webp" alt="" '+(lead?'fetchpriority="high"':'decoding="async"')+'>'+Object.entries(groups).map(([name,items])=>{
  if(!items.length)return '';
  const [x,y,w,h]=wells[name];const wide=name.startsWith('cold');const cols=wide?Math.min(items.length,4):1;
  return '<div class="bento-well" style="left:'+x+'%;top:'+y+'%;width:'+w+'%;height:'+h+'%;--cols:'+cols+';--rows:'+Math.ceil(items.length/cols)+'">'+items.map(id=>renderImg(id,sideways.has(id)&&!wide?'sideways':'')).join('')+'</div>';
 }).join('')+'</div>';
}

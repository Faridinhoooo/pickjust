export interface CompactOption { value: string; label: string }
export interface CompactAnchor { left:number; top:number; right:number; bottom:number; width:number }
export interface CompactViewport { left:number; top:number; width:number; height:number; layoutHeight:number }

/** Bounded, anchored list: open above if there is less room below; never exceed the visible viewport. */
export function compactMenuPosition(anchor: CompactAnchor, viewport: CompactViewport, count:number, minWidth=200) {
  const edge=8, gap=6;
  const desired=Math.min(320, count*44+14);
  const below=Math.max(0, viewport.top+viewport.height-anchor.bottom-gap-edge);
  const above=Math.max(0, anchor.top-viewport.top-gap-edge);
  const down=below>=desired || below>=above;
  const width=Math.max(0,Math.min(Math.max(anchor.width,minWidth),viewport.width-2*edge));
  const left=Math.max(viewport.left+edge,Math.min(anchor.left,viewport.left+viewport.width-edge-width));
  return {left,width,maxHeight:Math.min(desired,down?below:above),
    ...(down?{top:anchor.bottom+gap}:{bottom:viewport.layoutHeight-anchor.top+gap})};
}

const fold=(s:string)=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLocaleLowerCase("fr");
export function compactTypeahead(options:readonly CompactOption[], prefix:string, start:number) {
  const q=fold(prefix);
  if(!q||!options.length)return -1;
  for(let offset=0;offset<options.length;offset++){
    const i=((start+offset)%options.length+options.length)%options.length;
    if(fold(options[i].label).startsWith(q))return i;
  }
  return -1;
}

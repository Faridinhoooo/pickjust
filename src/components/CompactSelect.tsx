"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { createPortal } from "react-dom";
import { compactMenuPosition, compactTypeahead, type CompactOption } from "@/lib/compact-select";

type Position=ReturnType<typeof compactMenuPosition>;

/** Select-only combobox shared by public controls; no native Android full-screen popup. */
export function CompactSelect({label, value, options, onChange, className="", describedBy, name, required=false, disabled=false, minWidth=200}:{
  label:string;value:string;options:readonly CompactOption[];onChange:(value:string)=>void;
  className?:string;describedBy?:string;name?:string;required?:boolean;disabled?:boolean;minWidth?:number;
}){
  const listId=useId(), trigger=useRef<HTMLButtonElement>(null), list=useRef<HTMLUListElement>(null);
  const [open,setOpen]=useState(false), [active,setActive]=useState(-1), [position,setPosition]=useState<Position|null>(null);
  const typed=useRef({prefix:"",at:0});
  const selected=options.findIndex(o=>o.value===value);
  const optionId=(i:number)=>listId+"-"+i;
  function geometry(){
    const anchor=trigger.current?.getBoundingClientRect();
    if(!anchor)return null;
    const vv=window.visualViewport;
    const viewport={left:vv?.offsetLeft??0,top:vv?.offsetTop??0,width:vv?.width??window.innerWidth,height:vv?.height??window.innerHeight,layoutHeight:window.innerHeight};
    if(anchor.bottom<viewport.top||anchor.top>viewport.top+viewport.height)return null;
    return compactMenuPosition(anchor,viewport,options.length,minWidth);
  }
  function show(index=selected>=0?selected:0){
    if(disabled||!options.length)return;
    const next=geometry();
    if(!next)return;
    setPosition(next);setActive(Math.max(0,Math.min(options.length-1,index)));setOpen(true);
  }
  function dismiss(restore=false){
    setOpen(false);setPosition(null);typed.current={prefix:"",at:0};
    if(restore)trigger.current?.focus({preventScroll:true});
  }
  function choose(index:number,restore=true){
    const option=options[index];
    dismiss(restore);
    if(option&&option.value!==value)onChange(option.value);
  }
  useEffect(()=>{
    if(!open)return;
    let frame=0;
    const update=()=>{
      cancelAnimationFrame(frame);
      frame=requestAnimationFrame(()=>{
        const next=geometry();
        if(next)setPosition(next);else dismiss();
      });
    };
    const outside=(e:Event)=>{
      const el=e.target as Node|null;
      if(el&&!trigger.current?.contains(el)&&!list.current?.contains(el))dismiss();
    };
    window.addEventListener("resize",update);
    window.addEventListener("scroll",update,true);
    window.visualViewport?.addEventListener("resize",update);
    window.visualViewport?.addEventListener("scroll",update);
    document.addEventListener("pointerdown",outside,true);
    document.addEventListener("focusin",outside);
    return()=>{
      cancelAnimationFrame(frame);
      window.removeEventListener("resize",update);
      window.removeEventListener("scroll",update,true);
      window.visualViewport?.removeEventListener("resize",update);
      window.visualViewport?.removeEventListener("scroll",update);
      document.removeEventListener("pointerdown",outside,true);
      document.removeEventListener("focusin",outside);
    };
    // Coordinates use only the current trigger, viewport and option count.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  },[open,options.length,minWidth]);
  useEffect(()=>{if(disabled&&open)dismiss()},[disabled,open]);
  useLayoutEffect(()=>{
    if(!open||!list.current)return;
    const box=list.current, child=box.children[active] as HTMLElement|undefined;
    if(!child)return;
    const r=child.getBoundingClientRect(), b=box.getBoundingClientRect();
    if(r.bottom>b.bottom-6)box.scrollTop+=r.bottom-b.bottom+6;
    else if(r.top<b.top+6)box.scrollTop-=b.top+6-r.top;
  },[open,active]);
  function key(e:KeyboardEvent<HTMLButtonElement>){
    if(e.ctrlKey||e.altKey||e.metaKey)return;
    if(["ArrowDown","ArrowUp","Home","End","PageDown","PageUp"].includes(e.key)){
      e.preventDefault();
      const last=options.length-1;
      if(!open){show(e.key==="Home"?0:e.key==="End"?last:selected>=0?selected:0);return}
      setActive(i=>e.key==="Home"?0:e.key==="End"?last:Math.max(0,Math.min(last,i+(e.key==="ArrowDown"?1:e.key==="ArrowUp"?-1:e.key==="PageDown"?5:-5))));
    }else if(e.key==="Enter"||e.key===" "){
      e.preventDefault();if(open)choose(active);else show();
    }else if(e.key==="Escape"&&open){
      e.preventDefault();e.stopPropagation();dismiss(true);
    }else if(e.key==="Tab"&&open){
      // Tab confirms the focused choice and moves to the next normal tab stop.
      choose(active,false);
    }else if(e.key.length===1){
      e.preventDefault();
      const now=Date.now(), prior=now-typed.current.at<700?typed.current.prefix:"";
      const prefix=prior+e.key;
      typed.current={prefix,at:now};
      const current=open?active:selected;
      let index=compactTypeahead(options,prefix,prior?Math.max(0,current):current+1);
      if(index<0&&prior){typed.current={prefix:e.key,at:now};index=compactTypeahead(options,e.key,current+1)}
      if(index>=0){if(open)setActive(index);else show(index)}
    }
  }
  const expanded=open&&!!position&&!disabled;
  return <div className={`gp-compact-select ${className}`}>
    <button ref={trigger} type="button" className="gp-compact-select-trigger" role="combobox" aria-label={label}
      aria-haspopup="listbox" aria-expanded={expanded} aria-controls={expanded?listId:undefined}
      aria-activedescendant={expanded&&options[active]?optionId(active):undefined}
      aria-describedby={describedBy} aria-required={required||undefined} disabled={disabled}
      onClick={()=>open?dismiss(true):show()} onKeyDown={key}>
      <span className="gp-compact-select-value">{options[selected]?.label??""}</span>
      <svg aria-hidden className="gp-compact-select-arrow" width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="m4 6 4 4 4-4"/></svg>
    </button>
    {name&&!disabled&&<input type="hidden" name={name} value={value}/>}
    {expanded&&createPortal(<ul ref={list} id={listId} role="listbox" aria-label={label} className="gp-compact-select-menu" style={position??undefined}>
      {options.map((option,i)=><li key={option.value} id={optionId(i)} role="option" aria-selected={i===selected}
        data-active={i===active}
        onMouseDown={e=>e.preventDefault()} onMouseMove={()=>setActive(i)} onClick={()=>choose(i)}>
        <span>{option.label}</span>
        {i===selected&&<svg aria-hidden width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m4 10 4 4 8-8"/></svg>}
      </li>)}
    </ul>,document.body)}
  </div>;
}

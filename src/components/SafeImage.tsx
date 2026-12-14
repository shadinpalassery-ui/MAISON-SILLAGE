'use client';
import {useEffect,useState,type ImgHTMLAttributes} from 'react';

type SafeImageProps=Omit<ImgHTMLAttributes<HTMLImageElement>,'src'|'onError'>&{src:string;fallbackSrc?:string};
const DEFAULT_FALLBACK='/images/perfume-fallback.svg';

export function SafeImage({src,fallbackSrc=DEFAULT_FALLBACK,alt,...props}:SafeImageProps){
  const [failed,setFailed]=useState(false);
  useEffect(()=>setFailed(false),[src]);
  return <img {...props} src={failed?fallbackSrc:src} alt={alt} onError={()=>{if(!failed)setFailed(true)}}/>;
}

export function ImageFallbacks(){
  useEffect(()=>{
    const handleError=(event:Event)=>{
      const image=event.target;
      if(image instanceof HTMLImageElement&&!image.dataset.fallbackApplied&&image.src!==new URL(DEFAULT_FALLBACK,window.location.href).href){
        image.dataset.fallbackApplied='true';
        image.src=DEFAULT_FALLBACK;
      }
    };
    document.addEventListener('error',handleError,true);
    return ()=>document.removeEventListener('error',handleError,true);
  },[]);
  return null;
}

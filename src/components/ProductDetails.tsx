'use client';
import {useState} from 'react';import Link from 'next/link';import {Heart,Minus,Plus,Check} from 'lucide-react';
import {Product,products,money} from '@/data/products';import {useStore} from '@/context/Store';import {ProductGrid} from '@/components/Products';
export function ProductDetails({product}:{product:Product}){
 const {add,toggle,has}=useStore();const [size,setSize]=useState(product.size),[qty,setQty]=useState(1),[added,setAdded]=useState(false);
 const variants=product.sizes||[{size:product.size,price:product.price}],selectedPrice=variants.find(v=>v.size===size)?.price||product.price;
 return <div className="page-wrap py-8 sm:py-12">
  <p className="mb-6 text-xs text-muted"><Link href="/collections">Collections</Link> / {product.name}</p>
  <div className="grid gap-9 lg:grid-cols-2 lg:gap-16">
   <div className="flex items-center justify-center"><div className="aspect-[4/5] w-full overflow-hidden bg-soft"><img src={product.image} alt={`${product.name} perfume`} className="block h-full w-full object-cover"/></div></div>
   <div className="flex flex-col justify-center py-3"><p className="eyebrow">{product.family} · Eau de Parfum</p><h1 className="display-title mt-3 text-4xl sm:text-5xl">{product.name}</h1><p className="mt-4 text-lg">{money(selectedPrice)}</p><p className="mt-6 max-w-lg text-sm leading-7 text-muted">{product.description}</p>
    <div className="mt-7 border-y border-line py-5"><p className="eyebrow">Fragrance notes</p><div className="mt-4 grid grid-cols-3 gap-3 text-xs"><div><p className="eyebrow">Top notes</p><p className="mt-2 leading-5">{product.top.join(', ')||'—'}</p></div><div><p className="eyebrow">Heart notes</p><p className="mt-2 leading-5">{product.heart.join(', ')||'—'}</p></div><div><p className="eyebrow">Base notes</p><p className="mt-2 leading-5">{product.base.join(', ')||'—'}</p></div></div></div>
    <p className="eyebrow mt-6">Select volume</p><div className="mt-3 flex flex-wrap gap-2">{variants.map(v=><button key={v.size} onClick={()=>setSize(v.size)} className={`border px-4 py-3 text-xs ${v.size===size?'border-black bg-black text-white':'border-line'}`}>{v.size} · {money(v.price)}</button>)}</div>
    <div className="mt-5 flex gap-3"><div className="flex items-center border border-line"><button className="p-3" aria-label="Decrease quantity" onClick={()=>setQty(Math.max(1,qty-1))}><Minus size={14}/></button><span className="min-w-8 text-center">{qty}</span><button className="p-3" aria-label="Increase quantity" onClick={()=>setQty(qty+1)}><Plus size={14}/></button></div><button onClick={()=>{add(product,qty,size);setAdded(true);setTimeout(()=>setAdded(false),1800)}} className="button-dark flex-1">{added?<><Check size={15}/> Added to bag</>:`Add to Bag — ${money(selectedPrice)}`}</button><button aria-label="Toggle wishlist" onClick={()=>toggle(product.id)} className="grid w-12 place-items-center border border-line"><Heart size={18} fill={has(product.id)?'currentColor':'none'}/></button></div><p className="mt-4 text-xs text-muted">Complimentary delivery on orders over $200.</p>
   </div>
  </div><section className="py-16"><p className="eyebrow">Continue exploring</p><h2 className="display-title mb-7 mt-2 text-3xl">You may also love</h2><ProductGrid items={products.filter(p=>p.id!==product.id).slice(0,4)}/></section>
 </div>
}

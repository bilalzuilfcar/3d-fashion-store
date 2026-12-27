'use client';
import {useState} from 'react';
import dynamic from 'next/dynamic';
const Showroom=dynamic(()=>import('../components/Showroom'),{ssr:false,loading:()=> <p>Loading showroom…</p>});
import {products} from '../lib/products';
export default function Home(){
const [selected,setSelected]=useState(products[0]);
const [cart,setCart]=useState<{id:string;size:string}[]>([]);
const [size,setSize]=useState('M');
const [immersive,setImmersive]=useState(true);
return <><header><strong>L U M I N A</strong><span>Bag ({cart.length})</span></header><main><p className="muted">THE LUMINA COLLECTION / PROTOTYPE</p><h1>A new dimension of fashion.</h1><p>Discover our collection in an interactive showroom or browse the catalogue.</p><button onClick={()=>setImmersive(!immersive)}>{immersive?'Close showroom':'Enter 3D showroom'}</button>{immersive&&<div className="scene"><Showroom products={products} onSelect={id=>{const p=products.find(p=>p.id===id);if(p)setSelected(p)}}/></div>}<section className="catalog" aria-label="Collection">{products.map(p=><button key={p.id} aria-pressed={selected.id===p.id} onClick={()=>setSelected(p)}>{p.name} · ${p.price}</button>)}</section><section className="panel"><h2>{selected.name}</h2><p>${selected.price} USD · Demonstration product</p><p>{selected.category} · {selected.fabric}</p><p><label>Size <select value={size} onChange={e=>setSize(e.target.value)}>{['XS','S','M','L','XL'].map(s=><option key={s}>{s}</option>)}</select></label></p><button onClick={()=>setCart(c=>[...c,{id:selected.id,size}])}>Add to bag</button></section><section><h2>Shopping bag</h2>{cart.length===0?<p>Your bag is empty.</p>:cart.map((item,i)=><p key={i}>{products.find(p=>p.id===item.id)?.name} · {item.size} <button onClick={()=>setCart(c=>c.filter((_,j)=>j!==i))}>Remove</button></p>)}<p>Total: ${cart.reduce((sum,item)=>sum+(products.find(p=>p.id===item.id)?.price??0),0)}</p></section></main></>
}
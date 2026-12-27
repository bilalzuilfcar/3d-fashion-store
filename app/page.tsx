'use client';
import {useState} from 'react';
import dynamic from 'next/dynamic';
const Showroom=dynamic(()=>import('../components/Showroom'),{ssr:false,loading:()=> <p>Loading showroom…</p>});
const products=[{id:'linen',name:'Linen Edit',color:'#d7c5a5',price:79},{id:'noir',name:'Noir Collection',color:'#27272a',price:99},{id:'rose',name:'Rose Studio',color:'#ad7376',price:89}];
export default function Home(){
const [selected,setSelected]=useState(products[0]);
const [cart,setCart]=useState<string[]>([]);
const [immersive,setImmersive]=useState(false);
return <><header><strong>YEILP / STUDIO</strong><span>Bag ({cart.length})</span></header><main><p className="muted">THE FIRST COLLECTION / PROTOTYPE</p><h1>Explore fashion in three dimensions.</h1><p>Discover our collection in an interactive showroom or browse the catalogue.</p><button onClick={()=>setImmersive(!immersive)}>{immersive?'Close showroom':'Enter 3D showroom'}</button>{immersive&&<div className="scene"><Showroom products={products} onSelect={id=>{const p=products.find(p=>p.id===id);if(p)setSelected(p)}}/></div>}<section className="catalog" aria-label="Collection">{products.map(p=><button key={p.id} aria-pressed={selected.id===p.id} onClick={()=>setSelected(p)}>{p.name} · ${p.price}</button>)}</section><section className="panel"><h2>{selected.name}</h2><p>${selected.price} USD · Demonstration product</p><button onClick={()=>setCart(c=>[...c,selected.id])}>Add to bag</button></section><section><h2>Shopping bag</h2>{cart.length===0?<p>Your bag is empty.</p>:cart.map((id,i)=><p key={i}>{products.find(p=>p.id===id)?.name} <button onClick={()=>setCart(c=>c.filter((_,j)=>j!==i))}>Remove</button></p>)}<p>Total: ${cart.reduce((sum,id)=>sum+(products.find(p=>p.id===id)?.price??0),0)}</p></section></main></>
}
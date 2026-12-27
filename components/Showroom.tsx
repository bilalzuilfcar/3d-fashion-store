'use client';
import {Canvas} from '@react-three/fiber';
import {OrbitControls} from '@react-three/drei';
type Product={id:string;name:string;color:string};
type Vec=[number,number,number];
function Block({at,size,color,glow=false}:{at:Vec;size:Vec;color:string;glow?:boolean}){return <mesh position={at} castShadow receiveShadow><boxGeometry args={size}/><meshStandardMaterial color={color} roughness={0.8} emissive={glow?color:'#000000'} emissiveIntensity={glow?1.5:0}/></mesh>}
export default function Showroom({products,onSelect}:{products:Product[];onSelect:(id:string)=>void}){
return <Canvas shadows dpr={[1,1.5]} camera={{position:[0,2.4,7.8],fov:55}} fallback={<p>3D unavailable. Browse the collection below.</p>}><color attach="background" args={['#eae1d3']}/><ambientLight intensity={1.1}/><directionalLight position={[-4,6,5]} intensity={2.4} castShadow shadow-mapSize={[1024,1024]}/><pointLight position={[0,3.6,-2.5]} color="#ffe0ae" intensity={22}/>
<Block at={[0,-0.12,0]} size={[12,.24,14]} color="#c5b49c"/><Block at={[0,2,-4]} size={[12,4,.2]} color="#c9b69d"/><Block at={[0,2,-3.65]} size={[6.8,4,.45]} color="#eae1d3"/><Block at={[0,3.94,-3.35]} size={[6.8,.05,.08]} color="#fff1ce" glow/><Block at={[0,.07,-3.35]} size={[6.8,.05,.08]} color="#fff1ce" glow/>
<Block at={[5.9,2,0]} size={[.2,4,8]} color="#d8c9b5"/><Block at={[-5.9,2,0]} size={[.2,4,8]} color="#c5b49c"/>
{[.4,1.4,2.4,3.4].map(y=><group key={y}><Block at={[4.4,y,-3.4]} size={[1.7,.1,.85]} color="#70543d"/><Block at={[4.4,y+.08,-3.02]} size={[1.5,.025,.035]} color="#ffe4b0" glow/></group>)}
<Block at={[0,2.85,-2.95]} size={[5.8,.055,.055]} color="#94785a"/><Block at={[-3.8,.65,2]} size={[2.3,1.3,1.3]} color="#d8c9b5"/><Block at={[3.8,.32,2]} size={[2.4,.64,1.2]} color="#c5b49c"/>
{products.map((p,i)=><group key={p.id} position={[(i-(products.length-1)/2)*1.6,0,-2.85]} onClick={e=>{e.stopPropagation();onSelect(p.id)}}><Block at={[0,2.65,0]} size={[.65,.045,.08]} color="#70543d"/><mesh position={[0,1.85,0]} castShadow><cylinderGeometry args={[.32,.46,1.5,32]}/><meshStandardMaterial color={p.color} roughness={.95}/></mesh>{[-1,1].map(side=><mesh key={side} position={[side*.39,1.9,0]} rotation={[0,0,side*.15]} castShadow><capsuleGeometry args={[.13,.8,4,12]}/><meshStandardMaterial color={p.color}/></mesh>)}</group>)}
<OrbitControls target={[0,1.8,-1.4]} minDistance={3} maxDistance={9} minAzimuthAngle={-.55} maxAzimuthAngle={.55} maxPolarAngle={Math.PI/2.05} enablePan={false}/></Canvas>
}
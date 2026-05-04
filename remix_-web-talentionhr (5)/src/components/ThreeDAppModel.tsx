import { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Canvas } from '@react-three/fiber';
import { 
  Float, 
  PresentationControls, 
  Html
} from '@react-three/drei';
import * as THREE from 'three';

function DesktopWindow({ position, rotation }: { position: [number, number, number], rotation?: [number, number, number] }) {
  return (
      <group position={position} rotation={rotation as any}>
      {/* Window Frame */}
      <mesh shadow-receive>
        <boxGeometry args={[4.8, 2.7, 0.08]} />
        <meshStandardMaterial color="#ffffff" metalness={0.05} roughness={0.9} />
      </mesh>
      {/* Screen Area */}
      <mesh position={[0, 0, 0.041]}>
        <planeGeometry args={[4.7, 2.6]} />
        <meshBasicMaterial color="#f8fbff" />
      </mesh>
      
      <Html position={[0, 0, 0.05]} transform occlude distanceFactor={2}>
        <div className="w-[1280px] h-[720px] bg-[#f8fbff] flex font-sans pointer-events-none select-none rounded-[32px] overflow-hidden border border-slate-200 shadow-2xl relative">
           {/* Sidebar */}
           <div className="w-20 bg-slate-900 flex flex-col items-center py-8 gap-10">
              <div className="w-10 h-10 bg-brand-blue rounded-xl mb-8 flex items-center justify-center text-white font-black text-xl">T</div>
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} className="w-6 h-6 rounded-md bg-white/10" />
              ))}
           </div>
           
           {/* Main Content Area */}
           <div className="flex-grow flex flex-col bg-[#f5f9fc]">
              {/* Top Navbar */}
              <div className="h-16 bg-white border-b border-slate-100 flex items-center justify-between px-8">
                 <div className="flex items-center gap-4 bg-slate-50 border border-slate-100 rounded-full px-6 py-2 w-96">
                    <div className="w-3 h-3 bg-slate-300 rounded-full" />
                    <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Buscar empleados, documentos...</div>
                 </div>
                 <div className="flex items-center gap-6">
                    <div className="flex gap-4 opacity-40">
                       <div className="w-5 h-5 rounded-full bg-slate-400" />
                       <div className="w-5 h-5 rounded-full bg-slate-400" />
                    </div>
                    <div className="h-8 w-[1px] bg-slate-100" />
                    <div className="flex items-center gap-3">
                       <div className="text-right">
                          <div className="text-xs font-black text-slate-900">Carlos Admin</div>
                          <div className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter">Administrador Jefe</div>
                       </div>
                       <div className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden border-2 border-white shadow-sm">
                          <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Carlos" className="w-full h-full object-cover" />
                       </div>
                    </div>
                 </div>
              </div>
              
              {/* Dashboard Content */}
              <div className="p-10">
                 <div className="flex items-center justify-between mb-8">
                    <h2 className="text-2xl font-black text-slate-900">Dashboard</h2>
                    <div className="px-4 py-1.5 bg-white border border-slate-200 rounded-full text-[9px] font-black text-slate-400 uppercase tracking-widest">PUEDES ARRASTRAR LOS PANELES</div>
                 </div>

                 <div className="grid grid-cols-12 gap-6">
                    {/* Fichaje Card */}
                    <div className="col-span-3 space-y-6">
                       <div className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm relative overflow-hidden">
                          <div className="flex justify-between items-start mb-6">
                             <div className="text-[10px] font-black text-slate-300 uppercase tracking-widest">FICHAJE</div>
                             <div className="text-sm font-black text-brand-blue">00:00:00</div>
                          </div>
                          <button className="w-full py-4 bg-brand-blue text-white rounded-2xl font-black text-[10px] tracking-[0.2em] uppercase">FICHAR ENTRADA</button>
                          <div className="text-[9px] font-bold text-brand-blue text-center mt-3 uppercase tracking-widest">Ver historial completo</div>
                       </div>
                       
                       <div className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm">
                          <div className="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-4">Solicitudes Pendientes</div>
                          <div className="space-y-3">
                             {[1, 2].map(i => (
                               <div key={i} className="flex items-center justify-between p-3 bg-slate-50 rounded-2xl">
                                  <div className="flex items-center gap-3">
                                     <div className="w-8 h-8 rounded-full bg-slate-200" />
                                     <div>
                                        <div className="text-[10px] font-black text-slate-900">Paula M.</div>
                                        <div className="text-[8px] text-slate-400 font-bold uppercase">19/03/2026</div>
                                     </div>
                                  </div>
                                  <div className="px-2 py-0.5 bg-yellow-100 text-yellow-700 text-[8px] font-black rounded-md uppercase">Pendiente</div>
                               </div>
                             ))}
                          </div>
                       </div>
                    </div>

                    {/* Blue Welcome Card */}
                    <div className="col-span-4">
                       <div className="h-full bg-brand-blue rounded-[40px] p-10 flex flex-col justify-center text-white relative overflow-hidden shadow-xl">
                          <div className="absolute -right-32 -top-32 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
                          <div className="flex items-center gap-3 opacity-60 mb-6">
                             <div className="w-5 h-5 bg-white/20 rounded-md" />
                             <span className="text-[10px] font-bold uppercase tracking-widest">SESIÓN ACTIVA</span>
                          </div>
                          <h3 className="text-4xl font-black leading-tight mb-8">¡Bienvenid@!</h3>
                          <p className="text-sm font-medium opacity-80 uppercase tracking-widest mb-10">Carlos Admin, <br/> Miércoles 19 Mar 2026</p>
                          <div className="flex items-center gap-4">
                             <div className="bg-white/20 px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest">RACHA 15 DÍAS</div>
                          </div>
                       </div>
                    </div>

                    {/* Team/Presence Card */}
                    <div className="col-span-5 bg-white rounded-[40px] border border-slate-100 p-8 shadow-sm">
                       <div className="flex justify-between items-center mb-8">
                          <div className="text-xs font-black text-slate-900 flex items-center gap-3">
                             <div className="w-6 h-6 bg-slate-100 rounded-lg flex items-center justify-center text-brand-blue text-[10px]">👥</div>
                             Equipo
                          </div>
                          <div className="px-3 py-1 bg-slate-50 border border-slate-100 rounded-lg text-[9px] font-bold text-slate-400">TODOS ▾</div>
                       </div>
                       <div className="grid grid-cols-2 gap-8">
                          <div>
                             <div className="text-[10px] font-black text-brand-blue uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                                TRABAJANDO <span className="w-4 h-4 rounded-full bg-brand-blue/10 flex items-center justify-center text-[8px]">8</span>
                             </div>
                             <div className="flex flex-wrap gap-2">
                                {["AT", "MJ", "RS", "PA", "NC"].map(init => (
                                  <div key={init} className="w-10 h-10 rounded-2xl bg-emerald-100 border-2 border-white shadow-sm flex items-center justify-center text-[10px] font-black text-emerald-700 relative">
                                     {init}
                                     <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-white" />
                                  </div>
                                ))}
                             </div>
                          </div>
                          <div>
                             <div className="text-[10px] font-black text-slate-300 uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                                AUSENTES <span className="w-4 h-4 rounded-full bg-slate-100 flex items-center justify-center text-[8px]">7</span>
                             </div>
                             <div className="flex flex-wrap gap-2">
                                {["AF", "DR", "LC", "JM", "IG"].map(init => (
                                  <div key={init} className="w-10 h-10 rounded-2xl bg-slate-100 border-2 border-white shadow-sm flex items-center justify-center text-[10px] font-black text-slate-400">
                                     {init}
                                  </div>
                                ))}
                             </div>
                          </div>
                       </div>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </Html>
    </group>
  );
}

export default function ThreeDAppModel({ autoRotate = false }: { autoRotate?: boolean }) {
  return (
    <div className={`w-full h-full min-h-[500px] lg:min-h-[600px] rounded-[100px] ${autoRotate ? 'bg-transparent' : 'bg-slate-50 border border-slate-200/50 shadow-inner'} overflow-hidden relative group`}>
      <Canvas camera={{ position: [0, 0, 7.5], fov: 32 }} dpr={[1, 2]}>
        <ambientLight intensity={0.8} />
        <pointLight position={[10, 10, 10]} intensity={1.2} />
        <directionalLight position={[0, 5, 5]} intensity={0.5} />
 
        <PresentationControls
          global
          snap
          speed={1.2}
          zoom={1}
          rotation={[0.1, -0.4, 0]}
          polar={[-Math.PI / 10, Math.PI / 10]}
          azimuth={[-Math.PI / 8, Math.PI / 8]}
        >
          <Float speed={2} rotationIntensity={0.05} floatIntensity={0.1}>
            <group>
              <DesktopWindow position={[0, 0, 0]} />
            </group>
          </Float>
        </PresentationControls>
      </Canvas>
 
      {!autoRotate && (
        <>
          {/* Interaction Hint - Floating Below but subtly */}
          <div className="absolute inset-x-0 bottom-12 flex justify-center pointer-events-none z-40">
             <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 1 }}
                className="px-6 py-2 bg-slate-900 text-white rounded-full text-[9px] font-black tracking-[0.2em] uppercase flex items-center gap-3 shadow-2xl"
             >
                <div className="w-1.5 h-1.5 bg-brand-blue rounded-full animate-pulse" />
                Haz clic y arrastra para rotar la ventana
             </motion.div>
          </div>
     
          {/* System Badge */}
          <div className="absolute top-12 left-12 pointer-events-none z-40">
             <div className="px-4 py-1.5 bg-brand-blue/10 border border-brand-blue/20 rounded-full text-[8px] font-black text-brand-blue tracking-[0.3em] uppercase">
                Sistema activo
             </div>
          </div>
        </>
      )}
    </div>
  );
}

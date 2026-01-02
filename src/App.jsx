import { Canvas } from '@react-three/fiber'
import React from 'react'
import './styles.css';
import { Environment, ScrollControls } from '@react-three/drei';
import MacContainer from './MacContainer';

const App = () => {
  return (
    <div className="w-full h-screen font-['Helvetica_Now_Display']">
      <div className='navbar line flex gap-10 pt-10 pb-3 absolute top-0 left-1/2 -translate-x-1/2'>
        <img className='logo' src="applelogo.jpeg" alt="apple logo" />
         {['Store','Mac','iPad','iPhone','Watch','Airpods','TV','Entertainment','Accessories','Support'].map((e)=>(
          <a href="#" className="text-white font-normal text-md">{e}</a>
         ))}
      </div>
      <div className="absolute flex flex-col items-center text-white top-30 left-1/2 -translate-x-1/2 ">
         <h3 className='masked text-7xl tracking-tighter font-bold'>macbook pro 14"</h3>
         <h4 className='pt-4'>Oh so Pro!</h4>
         <p className='text-center w-3/4 text-lg'>Supercharged by M5. From ₹169900.00* or ₹26650.00/mo. for 6 mo.‡</p>
      </div>
      <Canvas camera={{ fov: 12, position: [0, -10, 220] }}>
        <Environment files={[
          "https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/2k/studio_small_09_2k.hdr",
        ]}
        />
        <ScrollControls pages={3}>
          <MacContainer />
        </ScrollControls>
      </Canvas>
    </div>
  )
}

export default App
import {Canvas,useFrame,useLoader} from '@react-three/fiber'
import {TextureLoader,SRGBColorSpace} from 'three'
import {useRef} from 'react'
function Phone({src,scroll,drag}){
  const tex=useLoader(TextureLoader,src); tex.colorSpace=SRGBColorSpace
  const g=useRef()
  useFrame(({clock,camera})=>{
    const t=clock.elapsedTime
    g.current.rotation.y=Math.sin(t*.5)*.3+scroll.current*3+drag.current.y
    g.current.position.y=Math.sin(t)*.07
    camera.position.z=5-drag.current.zoom
  })
  return <group ref={g}>
    <mesh><boxGeometry args={[1.5,3.1,.12]}/><meshStandardMaterial color="#0a0e18" metalness={.9} roughness={.22}/></mesh>
    <mesh position={[0,0,.065]}><planeGeometry args={[1.38,2.98]}/><meshBasicMaterial map={tex}/></mesh>
  </group>
}
export default function Phone3D(p){
  return <Canvas dpr={[1,1.5]} camera={{position:[0,0,5],fov:40}}>
    <ambientLight intensity={.7}/><directionalLight position={[3,3,4]} intensity={2.2}/><Phone {...p}/>
  </Canvas>
}


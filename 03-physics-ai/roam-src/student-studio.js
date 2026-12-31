import * as T from 'three'
import {makeHuman,makeBike} from './actors.js'
import {students} from './student-model.js'

// Keep one renderer and one WebGL context. Capture the active campus once,
// then use a shallow depth of field behind the lit character.
function backdrop(texture){
  const material=new T.ShaderMaterial({
    uniforms:{campus:{value:texture},aspect:{value:1},stacked:{value:0}},
    depthTest:false,depthWrite:false,
    vertexShader:`varying vec2 screen;
      void main(){screen=uv;gl_Position=vec4(position.xy,1.,1.);}`,
    fragmentShader:`uniform sampler2D campus;
      uniform float aspect,stacked;
      varying vec2 screen;
      void main(){
        vec2 uv=screen;
        vec2 radius=vec2(.024/aspect,.024);
        vec3 blur=texture2D(campus,uv).rgb;
        for(int i=1;i<17;i++){
          float t=float(i)*2.39996;
          vec2 p=vec2(cos(t),sin(t))*sqrt(float(i)/16.);
          blur+=texture2D(campus,uv+p*radius).rgb;
        }
        vec3 light=blur/17.;
        vec2 target=mix(vec2(.709,.59),vec2(.50,.74),stacked);
        vec2 da=(uv-target)*vec2(aspect,1.);
        float halo=exp(-3.45*dot(da,da));
        float edge=mix(1.-smoothstep(.08,.79,uv.x),1.-smoothstep(.23,.67,uv.y),stacked);
        vec3 color=mix(vec3(.012,.031,.042),light*vec3(.45,.63,.62),.7);
        color+=vec3(.071,.121,.103)*halo;
        color=mix(color,vec3(.002,.013,.019),.96*edge);
        color*=.59+.41*smoothstep(.01,.38,uv.y);
        gl_FragColor=vec4(color,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  })
  const mesh=new T.Mesh(new T.PlaneGeometry(2,2),material)
  mesh.frustumCulled=false
  mesh.renderOrder=-100
  return mesh
}

function shadow(){
  const m=new T.ShaderMaterial({
    transparent:true,depthWrite:false,
    vertexShader:`varying vec2 p;
      void main(){p=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 p;
      void main(){gl_FragColor=vec4(.005,.011,.011, .7*pow(1.-smoothstep(0.,1.,length(p)),2.));}`
  })
  const mesh=new T.Mesh(new T.PlaneGeometry(1.75,1.4),m)
  mesh.rotation.x=-Math.PI/2
  return mesh
}

export function studentStudio(renderer){
  const stage=new T.Scene(),lens=new T.PerspectiveCamera(30,1,.02,15)
  const capture=new T.WebGLRenderTarget(224,128)
  const bg=backdrop(capture.texture)
  const person=makeHuman(),bike=makeBike(),shade=shadow(),stand=new T.Group()
  stand.add(person,bike,shade)
  stage.add(bg,stand,new T.HemisphereLight(0xfff9f1,0xb3cece,1.49))
  function lamp(x,y,z,color,intensity){
    const light=new T.DirectionalLight(color,intensity)
    light.position.set(x,y,z)
    stage.add(light)
  }
  lamp(4,4,-4,0xffead3,2.07)
  lamp(-4,.3,-2,0xaacedf,.68)
  lamp(-3,3,3,0xffdeb3,3.45)
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  let mode=0,index=0,t=0,angle=0,turn=0,focusX=0,focusY=0
  let stacked=false,frameHeight=0,frameY=0
  function setView(choice,view){
    index=choice;mode=view
    person.userData.student.select(choice)
    turn=mode===3?-1.05:mode===0?-.315:-.38
    if(reduced.matches)angle=turn
    bike.visible=mode===3
    shade.visible=mode!==0
    shade.scale.set(1,mode===3?2.6:1,1)
  }
  function show(scene,camera,hero,hands,choice){
    const saved=renderer.getRenderTarget()
    const wasHero=hero.visible,wasHands=hands.visible
    try{
      hands.visible=hero.visible=false
      renderer.setRenderTarget(capture)
      renderer.render(scene,camera)
    }finally{
      renderer.setRenderTarget(saved)
      hero.visible=wasHero;hands.visible=wasHands
    }
    frameHeight=0;t=0;focusX=focusY=0
    setView(choice,0)
    angle=turn
  }
  function paint(dt,width,height,vertical,helmet){
    stacked=vertical
    // The game may be running at a reduced render scale. Only the animated
    // portrait uses this fixed pixel budget. close() restores the game setting.
    const ratio=Math.min(2280/width,Math.sqrt(2670000/(width*height)),Math.max(1.55,devicePixelRatio))
    if(renderer.domElement.width!==Math.floor(width*ratio)||renderer.domElement.height!==Math.floor(height*ratio))
      renderer.setDrawingBufferSize(width,height,ratio)
    const h=students[index].height
    const ride=mode===3,walk=mode===2
    const smooth=reduced.matches||!frameHeight?1:1-Math.exp(-13*dt)
    const full=ride?2.4:2.43
    const crop=mode===0?.594:Math.max(full,ride?1.84*height/(width*(stacked?1.68:.51)):0)
    const aim=mode===0?h-.183:ride?.72:.80
    frameHeight+=((stacked?crop*1.68:crop)-frameHeight)*smooth
    frameY+=(aim-frameY)*smooth
    angle+=(turn-angle)*smooth
    if(!reduced.matches)t+=dt
    const motionTime=reduced.matches?0:dt
    const steer=ride?.26*Math.sin(t*1.31):0
    const bearing=Math.atan2(Math.sin(angle),Math.cos(angle))
    const target=Math.abs(bearing)<1.05?-bearing+focusX:undefined
    const pose={time:t,dt:motionTime,ride,helmet:ride&&helmet,
      attentionYaw:target,attentionPitch:focusY+.014,still:reduced.matches,
      speed:walk?1.75:ride?3.2:0,
      motion:{steer,lean:steer*.1,signedSpeed:ride?3.2:0}}
    person.userData.animate(pose)
    if(ride)bike.userData.animate(pose)
    stand.rotation.y=angle
    bg.material.uniforms.aspect.value=width/height
    bg.material.uniforms.stacked.value=Number(stacked)
    const r=frameHeight*.5/Math.tan(lens.fov*Math.PI/360)
    lens.position.set(0,frameY+(mode===0?.1:.34),-r)
    lens.lookAt(0,frameY,0)
    const shift=stacked?0:width*(width<940?.224:.19)
    lens.setViewOffset(width,height,-shift,stacked?height*.177:0,width,height)
    renderer.render(stage,lens)
  }

  // Draw thumbnail portraits from the live skinned meshes once. The flat HUD
  // never needs six additional renderers or independent animation loops.
  function portraits(canvases){
    const size=144
    const target=new T.WebGLRenderTarget(size,size,{samples:4})
    target.texture.colorSpace=T.SRGBColorSpace
    const saved=renderer.getRenderTarget(),data=new Uint8Array(size*size*4)
    try{
      renderer.setRenderTarget(target)
      lens.clearViewOffset();lens.aspect=1;lens.updateProjectionMatrix()
      stand.rotation.y=.14
      bike.visible=bg.visible=shade.visible=false
      for(let i=0;i<students.length;i++){
        person.userData.student.select(i)
        person.userData.animate({time:0,dt:0,attentionYaw:-.14,still:true})
        stage.background=new T.Color([0x9e8272,0x718d94,0xa28a96,0x8c9688,0x729e9c,0xb39773][i])
        const y=students[i].height-.158
        lens.position.set(0,y+.012,-.834)
        lens.lookAt(0,y,0)
        renderer.render(stage,lens)
        renderer.readRenderTargetPixels(target,0,0,size,size,data)
        const canvas=canvases[i]
        canvas.width=canvas.height=size
        canvas.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(data.buffer),size,size),0,0)
      }
    }finally{
      renderer.setRenderTarget(saved)
      target.dispose()
      bg.visible=true
      stage.background=null
      setView(index,mode)
    }
  }
  return {
    show,paint,portraits,setView,
    gazeAt(x,y){
      focusX=reduced.matches?0:T.MathUtils.clamp(x,-.21,.21)
      focusY=reduced.matches?0:T.MathUtils.clamp(y,-.14,.14)
    },
    turnBy(radians){turn+=radians;if(reduced.matches)angle=turn},
  }
}

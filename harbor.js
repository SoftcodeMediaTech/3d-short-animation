import {T,V,group,box,cyl,ball,mesh,ring,rod,pi,tau,flat,art,basic,clip,ease,bump,stroke,random} from './king/studio.js'
import {metal,edge,rubber,inox,paint,print,white,gold} from './alloy.js'
import {bubbles} from './optics.js'
import {X} from './boats.js'
const rnd=random(133)
// Periodic noise with distinct frequencies for the long swell and short wind chop.
function noiseTex(){
 const n=512,field=new Float32Array(n*n)
 for(let step=4;step<=256;step*=2){
  const a=Float32Array.from({length:step*step},()=>rnd()-.5)
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){
   let x=i*step/n,y=j*step/n,s=x|0,t=y|0,u=ease(0,1,x-s),v=ease(0,1,y-t)
   const g=(dx,dy)=>a[((t+dy)%step)*step+(s+dx)%step]
   field[j*n+i]+=((g(0,0)*(1-u)+g(1,0)*u)*(1-v)+(g(0,1)*(1-u)+g(1,1)*u)*v)*Math.pow(4/step,.74)
  }
 }
 const bytes=new Uint8Array(4*n*n)
 for(let i=0;i<n*n;i++){
  bytes[4*i]=128+Math.min(116,Math.max(-116,1960*(field[i]-field[(i+1)%field.length])))
  bytes[4*i+1]=128+Math.min(116,Math.max(-116,1960*(field[i]-field[(i+n)%field.length])))
  bytes[4*i+2]=255*clip(.5+.54*field[i]);bytes[4*i+3]=255
 }
 const m=new T.DataTexture(bytes,n,n);m.wrapT=m.wrapS=T.RepeatWrapping;m.magFilter=T.LinearFilter;m.generateMipmaps=true;m.minFilter=T.LinearMipMapLinearFilter;m.needsUpdate=true;return m
}
export function harbor(room,cast){
 const time={value:0},height={value:new T.Vector2()},noise={value:noiseTex()}
 const sea=new T.ShaderMaterial({
 uniforms:{time,height,noiseT:noise},transparent:true,side:T.DoubleSide,depthWrite:false,
 vertexShader:`varying vec3 p;uniform float time;
 void main(){p=position.xzy;p.y=.034*sin(p.x*2.4+time*2.25+p.z)+.021*cos(p.z*4.2+time*3.54)+.041*sin(p.x*1.53+p.z*.6-time*2.25);
 gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
 fragmentShader:`varying vec3 p;uniform sampler2D noiseT;uniform float time;uniform vec2 height;
 float foam(vec2 x,float h,float n){float d=length(x*vec2(.386,1.6));return exp(-5.*abs(d-.88+n*.31))*smoothstep(.05,.39,abs(h)+.12)*(1.-smoothstep(.59,1.08,abs(h)));}
 void main(){
 vec2 u=p.xz;float f=time*.018;
 vec3 r=texture2D(noiseT,u*.089+vec2(-f,f)).rgb-.5;
 vec3 a=texture2D(noiseT,u*.034+vec2(f,-f)).rgb-.5;
 vec3 b=texture2D(noiseT,u*.34+vec2(f,f)).rgb-.5;
 vec3 eye=normalize(cameraPosition-p);
 vec3 N=normalize(vec3(.21*r.x+.24*a.x+.14*b.x+.053*cos(p.x*2.4+time*2.25+p.z),1.,.33*r.y+.25*a.y+.13*b.y));
 vec3 refl=reflect(-eye,N);
 float fres=pow(1.-clamp(abs(dot(eye,N)),0.,1.),3.9);
 float sun=pow(max(0.,dot(refl,normalize(vec3(-.33,.42,-1.)))),142.);
 float glint=smoothstep(.38,.95,sun);
 vec3 base=mix(vec3(.036,.175,.208),vec3(.155,.379,.422),clamp(.47+a.b+r.b*.6+N.z,0.,1.));
 vec3 sky=mix(vec3(.89,.878,.8),vec3(.28,.47,.65),clamp(refl.y*1.42,0.,1.));
 float aer=foam(u+vec2(4.12,0.),height.x,a.b+r.b)+foam(u-vec2(4.12,0.),height.y,b.b+r.b);
 vec3 col=mix(base,sky,.12+.86*fres)+sun*vec3(1.,.83,.54)+glint*.43+aer*clamp((b.r+.24+r.b)*1.63,0.,1.)*.91;
 if(cameraPosition.y<0.)col=mix(vec3(.023,.21,.264),vec3(.43,.86,.88),.26+.45*(r.b+a.b)+N.x-.37*eye.y);
 gl_FragColor=vec4(col,cameraPosition.y<0.?.94:.87+.126*fres);}`
 })
 const top=mesh(cast,new T.PlaneGeometry(170,170,224,224),sea)
 top.frustumCulled=false;top.renderOrder=-5
 const backdrop=new T.ShaderMaterial({uniforms:{noiseT:noise,time},side:T.BackSide,depthWrite:false,
 vertexShader:`varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}`,
 fragmentShader:`varying vec3 dir;uniform sampler2D noiseT;uniform float time;
 void main(){
 vec3 d=normalize(dir);
 vec2 uv=d.xy;float az=atan(d.z,d.x);
 float a=texture2D(noiseT,uv*.56).b;
 float n=texture2D(noiseT,uv*1.91).b;
 float light=pow(max(0.,dot(d,normalize(vec3(-.29,.4,-1.)))),16.);
 vec3 sky=mix(vec3(.99,.89,.73),vec3(.19,.44,.69),smoothstep(-.017,.65,d.y));
 float cloud=texture2D(noiseT,d.xz/(max(.02,d.y)+.001)*.21+time*.0009).b;
 sky=mix(sky,vec3(.985,.959,.892),smoothstep(.42,.78,cloud+.12*n)*.83)+light*vec3(.42,.38,.26);
 for(int i=0;i<3;i++){
 float k=float(i),ridge=texture2D(noiseT,vec2(az*.425,.211*k+.01)).b;
 float alt=.028+(.26-.067*k)*ridge+.011*n;
 if(d.y<alt)sky=mix(vec3(.45,.57,.635),vec3(.092,.237,.286),k*.39+(.5-n)*.25+(.5-a)*.25);
 }
 sky+=.11*exp(-abs(d.y)*14.);
 vec3 depth=mix(vec3(.012,.084,.143),vec3(.061,.525,.60),clamp(.45+d.y*.86+cameraPosition.y*.017,0.,1.));
 float ray=texture2D(noiseT,vec2(d.x-.42*d.y+time*.002,.63)).b;
 depth+=vec3(.132,.28,.29)*max(0.,ray-.18)*(.76+d.y*.66);
 depth+=vec3(.08,.28,.27)*light;
 gl_FragColor=vec4(mix(depth,sky,smoothstep(-.17,.08,cameraPosition.y)),1.);
 }`})
 const dome=mesh(room,new T.SphereGeometry(90,40,24),backdrop);dome.frustumCulled=false;dome.renderOrder=-20
 const mark=group(room,0,0,-.27)
 cyl(mark,edge,0,-7,0,.077,15.31)
 cyl(mark,paint[0],0,.19,0,.177,.87)
 for(let i=0;i<=140;i++){
  let y=-i/10
  if(i%10===0){
   box(mark,rubber,0,y,.084,.68,.304,.035,.016)
   print(mark,0,y,.106,.572,.247,(i/10)+' m',i===100?'#ffcb65':'#d9e3df')
  }else if(i%10>1&&i%10<9)cyl(mark,i===105?gold:white,0,y,0,.081,i%5?.019:.059,.081,12)
 }
 for(let d of [-1,1]){
  let m=group(room,d*8,0,-1)
  cyl(m,edge,0,-7,0,.027,15)
  cyl(m,paint[1],0,.096,0,.25,.9);cyl(m,white,0,.31,0,.26,.126)
  ball(m,edge,0,.523,0,.177,.19,.177)
  rod(room,white,V(0,-10,-1.63),V(d*8,-10,-1.63),.009)
  for(let j=1;j<=16;j++)box(room,gold,d*j*.49,-10,-1.63,.21,.042,.031)
 }
 const floor=mesh(room,new T.PlaneGeometry(69,72,145,126),metal(0x638782,.08,.94))
 const pos=floor.geometry.attributes.position
 for(let i=0;i<pos.count;i++)pos.setZ(i,.05*Math.sin(5*pos.getX(i)+pos.getY(i))+.126*rnd()+.17*Math.sin(pos.getY(i)*1.18))
 floor.rotation.x=-pi/2;floor.position.y=-15.6;floor.geometry.computeVertexNormals()
 const rock=new T.IcosahedronGeometry(1,1),stone=metal(0x33545c,.05,.97)
 const bed=new T.InstancedMesh(rock,stone,1200),o=new T.Object3D()
 room.add(bed)
 for(let i=0;i<1200;i++){
  const x=rnd()*51-26,z=-rnd()*24+3,s=i<107?rnd()*1.77+.42:rnd()**3*.57
  o.position.set(x,-15.39,z);o.rotation.set(rnd()*3,rnd()*3,rnd());o.scale.set(1.22*s,.51*s,s);o.updateMatrix()
  bed.setMatrixAt(i,o.matrix);bed.setColorAt(i,new T.Color().setScalar(rnd()*1.26+.4))
 }
 const fronds=new T.BufferGeometry(),tips=[],cols=[]
 for(let i=0;i<580;i++){
  let x=rnd()*39-19,z=-rnd()*23+3,h=.21+rnd()**2*1.5
  for(let j=0;j<12;j++){
   const x0=x+.5*rnd(),z0=z+.3*rnd(),dy=(.45+.66*rnd())*h,lean=rnd()*.42-.35
   let px=x0,py=-15.75,l=.39+rnd()*.45
   for(let k=1;k<5;k++){
    let q=k/4,x1=x0+lean*q+.066*Math.sin(q*7+j),y1=-15.75+dy*q
    tips.push(px-.027,py,z0,px+.027,py,z0,x1,y1,z0,x1-.021,y1,z0,x1+.021,y1,z0,px,py,z0)
    for(let m=0;m<6;m++)cols.push(.034*q*l,.193*q*l,.108*l)
    px=x1;py=y1
   }
  }
 }
 fronds.setAttribute('position',new T.Float32BufferAttribute(tips,3))
 fronds.setAttribute('color',new T.Float32BufferAttribute(cols,3))
 mesh(room,fronds,basic(0xffffff,{vertexColors:true,side:T.DoubleSide}))
 const particles=new T.BufferGeometry(),buf=[]
 for(let j=0;j<4900;j++)buf.push(46*rnd()-23,-rnd()*16,rnd()*32-15)
 particles.setAttribute('position',new T.Float32BufferAttribute(buf,3))
 const snow=new T.Points(particles,new T.PointsMaterial({color:0xb5ecf7,transparent:true,opacity:.39,depthWrite:false,size:.011}))
 cast.add(snow)
 const foam=bubbles(cast,156)
 return (t,cam,y,r)=>{
  time.value=t;height.value.set(y,r)
  const submerge=ease(.05,-.25,cam.position.y)
  room.fog.density=.008+submerge*.046
  cast.fog.density=.004+submerge*.020
  snow.position.set(Math.sin(t*.6)*.47,-.17+.17*Math.cos(t*.54),Math.cos(t*.34)*.48)
  snow.material.opacity=.39*submerge
  const burst=bump(t,4.34,1.2)+bump(t,68.69,1.71)
  foam(i=>{
   const v=(i*.4741+t*1.39)%1,j=i%3===0
   const power=j?bump(t,18.84,1.84):burst
   return [(j?X:-X)+2.67*Math.sin(i*2.77),v*(.16+power*.44),(.55+v*.57)*Math.cos(i*2.77),power*(1-v)*.145]
  })
 }
}

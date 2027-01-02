(()=>{window.makeOcean=function(r,F,x){let _=new r.Scene,g=new r.OrthographicCamera(-1,1,1,-1,.1,20);g.position.z=6;let m=(a=_)=>{let s=new r.Group;return a.add(s),s},u=(a,s,c)=>new r.Vector3(a,s,c),N=(a,s)=>u(a,s,Math.sqrt(1-a*a-s*s)),Q=Math.PI*2,B=a=>Math.max(0,Math.min(1,a)),y=m(),w=u(),D=u(),Y=u(),b={value:0},P={value:0},Z={value:0},W=new r.Mesh(new r.SphereGeometry(1,160,112),new r.ShaderMaterial({uniforms:{a:b,b:P,t:Z,lead:{value:w},rider0:{value:D},rider1:{value:Y}},vertexShader:`
      varying vec3 p,world; varying float crest;
      uniform float t; uniform vec3 lead;
      void main(){
        p=position;
        vec3 s=mat3(modelMatrix)*p;
        float m=sin(p.x*11.+p.z*5.+t*.84);
        float h=sin(p.y*33.+p.x*4.+t*2.7+m*1.9)+.37*sin(p.y*63.+p.z*8.-t*3.1);
        float arc=s.y-lead.y-.05+.15*(s.x-lead.x)+.33*(s.x-lead.x)*(s.x-lead.x);
        crest=exp(-92.*arc*arc-4.*pow(abs(s.x-lead.x),2.))*smoothstep(.15,.55,s.z);
        world=s*(1.+.009*h+.07*crest);
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
      }`,fragmentShader:`
      varying vec3 p,world; varying float crest; uniform float a,b,t; uniform vec3 lead,rider0,rider1;
      float hash(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
      float n(vec2 p){
        vec2 f=fract(p),i=floor(p);f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1)),f.x),f.y);
      }
      float band(float x,float w){return 1.-smoothstep(w-.006,w+.006,abs(x));}
      // Опередившая доску часть петли прозрачна. Когда концы встретились, краска бежит от берега к центру.
      vec3 paint(vec3 c,vec2 uv,vec2 size,float u,vec3 ink,float tide){
        vec2 z=uv/size;
        float angle=atan(z.y,z.x);
        float rad=1.+.085*sin(3.*angle+.7)+.035*sin(5.*angle);
        float d=(length(z)-rad)*size.y;
        float f=fract(angle/6.2831853+.25);
        float passed=step(f,u), fade=1.-smoothstep(1.54,1.98,u);
        float fill=smoothstep(0.,.04,u-1.-max(-d,0.)*.29);
        float edge=d+.012*(tide-.5);
        c=mix(c,ink*(.77+tide*.41),fill*(1.-smoothstep(-.01,.01,edge))*fade);
        c=mix(c,ink*.38,band(edge+.006,.04)*passed*fade*.76);
        c=mix(c,vec3(1),band(edge,.033)*passed*fade*.96);
        c=mix(c,ink,band(edge,.022)*passed*fade);
        float wake=fract(u-f);
        float foam=(1.-smoothstep(.00,.145,wake));
        float wing=(.011+.55*wake);
        c=mix(c,vec3(.47,.95,1.),foam*band(abs(d)-wing,.016)*smoothstep(.26,.65,tide));
        c=mix(c,vec3(.97,1.,1.),foam*step(.42,tide)*band(d,.064));
        return c;
      }
      void main(){
        vec3 s=normalize(p);
        vec2 uv=s.xy/(.7+.3*s.z), q=uv*vec2(6.,12.);
        float m=n(q*.4+t*.16), v=n(q+vec2(m*1.6,t*.66));
        float w=n(q*2.7+v*.93-t*.45), k=n(q*6.+w*.96+t*.72);
        float rip=.52*v+.30*w+.18*k;
        vec3 face=normalize(cross(dFdx(world),dFdy(world)));
        vec3 front=normalize(world);
        vec3 norm=normalize(mix(front,face,.46)+vec3((rip-.5)*.24,(w-.5)*.24,0));
        float light=dot(norm,normalize(vec3(-.48,.81,.32)));
        vec3 col=mix(vec3(.012,.10,.29),vec3(.02,.74,.83),smoothstep(-.5,.87,light+.42*(m-.5)+.38*(rip-.5)));
        col+=vec3(.015,.122,.11)*smoothstep(.25,.68,rip);
        float glint=pow(max(0.,dot(norm,normalize(vec3(-.30,.53,.80)))),74.);
        col+=vec3(.95,.99,.95)*glint*(.04+.75*smoothstep(.51,.78,k));
        col+=vec3(.45,.58,.52)*smoothstep(.64,.79,rip)*smoothstep(.38,.72,k);
        col+=vec3(.055,.20,.21)*smoothstep(.5,.8,light)*smoothstep(.5,.83,v);
        col+=vec3(.59,.89,.93)*smoothstep(.75,1.,crest+w*.36);
        col+=vec3(.32,.68,.67)*smoothstep(.58,.8,norm.y-front.y+.52*k);
        float swell = sin(uv.y*30.+sin(uv.x*9.+t*.4)*1.3+m*5.+t*2.2);
        col+=vec3(.12,.29,.26)*smoothstep(.8,1.,swell)*smoothstep(.25,.68,v)*smoothstep(.23,.71,k);
        // Пенные гребни и бирюзовое мелководье возле клуба.
        float r=length((s.xy-vec2(.24,.74))*vec2(.85,1.5))+.09*(rip-.5);
        col=mix(col,vec3(.22,.98,.89),.58*(1.-smoothstep(.25,.45,r)));
        col+=.58*band(r-.32-.017*sin(t*3.),.012)*smoothstep(.26,.65,k);
        col=paint(col,s.xy-vec2(-.35,.20),vec2(.43,.325),a,vec3(1.,.52,.045),rip);
        col=paint(col,vec2(-1.,1.)*(s.xy-vec2(.46,.052)),vec2(.28,.291),b,vec3(.92,.17,.55),rip);
        // Тени от берега, досок и клубов следуют за ними при вращении.
        vec2 coast=(s.xy-vec2(.31,.677))*vec2(.78,1.55);
        vec2 hut=(s.xy-vec2(-.292,.21))*vec2(.86,1.2);
        col*=1.-.56*(1.-smoothstep(.14,.28,length(coast)));
        col*=1.-.49*(1.-smoothstep(.06,.22,length(hut)))*smoothstep(1.05,1.2,a)*(1.-smoothstep(1.69,1.84,a));
        float rider=min(distance(s.xy,rider0.xy),distance(s.xy,rider1.xy));
        col*=1.-.55*(1.-smoothstep(.025,.107,rider));
        col*=.52+.48*smoothstep(-.52,.23,dot(front,normalize(vec3(-.49,.79,.34))));
        vec2 d=front.xy-lead.xy;
        float tail=d.y-.32*d.x+.13*d.x*d.x;
        float trail=smoothstep(-.07,.06,d.x)*(1.-smoothstep(.14,.63,d.x));
        col=mix(col,vec3(1.,.55,.02),band(tail,.041)*trail);
        float bow=1.-smoothstep(.16,.42,length(d*vec2(.8,2.4)));
        col+=vec3(.53,.87,1.)*bow*smoothstep(.22,.74,k+.31*crest);
        col+=vec3(.84,.9,.95)*band(tail+.054,.025)*trail;
        col+=vec3(.6,.9,.95)*trail*smoothstep(.15,.54,w)*band(abs(tail)-.059-d.x*.1,.024);
        col*=1.-.55*(1.-smoothstep(.035,.15,length((d-vec2(.015,-.03))*vec2(.7,1.5))));
        col+=vec3(.24,.75,.9)*pow(1.-front.z,3.);
        col=mix(col,vec3(.8,1.,1.),(1.-smoothstep(.02,.16,front.z))*.83);
        gl_FragColor=vec4(col,1.);
      }`}));y.add(W);let A=new r.DirectionalLight(x.sun,x.n.sunI);A.position.set(Math.sin(x.n.az)*Math.cos(x.n.el),Math.sin(x.n.el),Math.cos(x.n.az)*Math.cos(x.n.el)),_.add(A,new r.HemisphereLight(x.hs,x.hg,x.n.hi));let v=new r.BoxGeometry,M=new r.SphereGeometry(1,16,10),V=new Map;function i(a,s,c,o,d,p,t,e,n){V.has(c)||V.set(c,new r.MeshLambertMaterial({color:c}));let l=new r.Mesh(s,V.get(c));return l.position.set(o,d,p),l.scale.set(t,e,n),a.add(l),l}let E=u(0,1,0);function R(a,s,c){let o=m(y),d=N(a,s);o.position.copy(d),o.quaternion.setFromUnitVectors(E,d),o.scale.setScalar(c),i(o,M,"#ffe19b",0,-.055,0,.35,.098,.235),i(o,M,"#9bdb42",-.02,-.018,-.015,.28,.082,.16);for(let e=0;e<5;e++){let n=m(o);n.position.set(-.19+e*.04,.07,-.04),i(n,M,e%2?"#73b627":"#438d33",0,0,0,.055,.048,.071)}function p(e,n,l){let f=m(o);f.position.set(e,.03,n),f.rotation.z=l*.29,i(f,new r.CylinderGeometry(.013,.023,.24,7),"#ae622e",0,.12,0,1,1,1);for(let h=0;h<7;h++){let z=m(f);z.rotation.y=h*.898;let T=i(z,M,["#2ca550","#b2e531","#57c72d"][h%3],.066,.24,0,.105,.018,.041);T.rotation.z=.36-.17*(h%4)}i(f,M,"#86442b",.02,.216,.013,.028,.024,.021)}p(-.225,.015,1),p(.218,-.044,-1);let t=m(o);t.rotation.y=-.23,i(t,v,"#84472e",0,.07,.01,.3,.026,.185),i(t,v,"#f8aa46",0,.145,0,.212,.14,.12);for(let e of[-1,1])i(t,v,"#ffefe1",e*.126,.146,.08,.016,.166,.017),i(t,v,"#17436a",e*.057,.149,.061,.074,.073,.006),i(t,v,"#fff6de",e*.057,.145,.066,.007,.077,.006),i(t,v,"#f44324",e*.075,.257,0,.19,.037,.22).rotation.z=-e*.48;for(let e=0;e<8;e++){let n=i(t,v,e%2?"#f5faff":"#f54725",-.125+e*.035,.214,.088,.035,.01,.086);n.rotation.x=.25}for(let e=0;e<5;e++)i(t,v,"#b8763b",-.044,.038,.12+.026*e,.107,.016,.024);i(t,v,"#ffeed1",0,.314,0,.033,.026,.23),i(t,v,"#fffad9",0,.358,0,.008,.116,.008),i(t,v,"#ff4823",.047,.397,0,.094,.051,.011).rotation.z=-.08;for(let e=0;e<3;e++)i(t,M,["#ffb928","#ff5236","#f4f9ff"][e],.1+.031*e,.126,.112,.014,.078,.011).rotation.z=-.19;return o}let $=R(.235,.74,1),C=R(-.35,.255,.52);C.rotateY(-.46);let q=new r.InstancedMesh(M,new r.MeshLambertMaterial({color:"#e4ffff",emissive:"#5c7e9c"}),66);q.frustumCulled=!1,_.add(q);let k=new r.Object3D;function U(a){for(let s=0;s<q.count;s++){let c=(a*1.6+s*.618)%1,o=s%4?1:-1,d=.16+.16*(s%7)/6,p=.03+.11*(s%9)/8,t=(.009+.013*(s%5)/4)*(1-c*c);k.position.set(w.x+o*(.063+d*c)+c*.2,w.y-.04+4*c*(1-c)*p+.054*o*c,1.22-c*.13),k.scale.set(t,t*(1.6-c),t),k.rotation.z=-o*(.22+c),k.updateMatrix(),q.setMatrixAt(s,k.matrix)}q.instanceMatrix.needsUpdate=!0}let X=[m(y),m(y)];for(let a of X)for(let s=0;s<20;s++)i(a,M,"#e1fcff",0,0,0,.01,.01,.01);let H=[m(y),m(y),m()],j=new r.Matrix4,L=u(),G=u(),I=u(),J=u(),S=u();function O(a,s,c){let o=H[a],d=a?-1:1;if(o.children.length!==F.rider.body.children.length){o.clear();for(let n of F.rider.body.children)o.add(n.clone())}function p(n,l){let f=1+.085*Math.sin(3*n+.7)+.035*Math.sin(5*n),h=(a?.46:-.35)+d*(a?.28:.43)*f*Math.cos(n),z=(a?.052:.2)+(a?.291:.325)*f*Math.sin(n);return l.set(h,z,Math.sqrt(Math.max(.001,1-h*h-z*z))).normalize()}if(a===2){o.position.copy(w),o.rotation.set(.29+.14*Math.sin(c*2.82),-1.1+.21*Math.cos(c*1.41+.3),.335+.19*Math.sin(c*2.82),"YXZ"),o.scale.setScalar(.549),U(c);return}let t=Q*s-Math.PI/2;p(t,S),p(t+.008,J),I.subVectors(J,S).normalize(),o.position.copy(S).multiplyScalar(1.064+.009*Math.sin(c*7+a)),(a?Y:D).copy(S),G.copy(S).lerp(E,.55).normalize(),L.crossVectors(G,I).normalize(),I.crossVectors(L,G),o.quaternion.setFromRotationMatrix(j.makeBasis(L,G,I)),o.rotateZ(.11*d),o.scale.setScalar(a?.154:.196);let e=X[a];e.position.copy(o.position),e.scale.setScalar(.69),e.quaternion.copy(o.quaternion),e.children.forEach((n,l)=>{let f=(c*2.6+l*.619)%1,h=.012*(1-f)*(1+l%3*.45);n.scale.set(h,h*1.2,h),n.position.set((l%2?1:-1)*(.04+.12*f),Math.sin(f*Math.PI)*(.024+l%4*.019)-.025,-.04-f*.21)})}let K=0;return function(s,c,o,d,p){K+=p;let t=K,e=o*d.z,n=o*d.x,l=o*(1-d.y);g.left=-n/e,g.right=(c-n)/e,g.top=l/e,g.bottom=(l-o)/e,g.updateProjectionMatrix(),y.rotation.set(.07*Math.sin(t*.92),.32*Math.sin((t-1.6)*.77),-.08*Math.cos(t*.68)),w.x=.212*Math.cos(t*1.41+.48)+.218,w.y=-.63+.079*Math.sin(t*2.82+.96)+.08*w.x,w.z=1.145-.12*w.x*w.x,b.value=(.49+t/3.45)%2,P.value=(.96+t/3.02)%2,Z.value=t,$.scale.setScalar(.9+.02*Math.sin(t*3));let f=B((b.value-1.04)*6)*B((1.84-b.value)*6);C.scale.setScalar(.62*f),C.visible=f>.01,F.rider.own.value=.27,F.rider.act?.(t,p,.54+.16*Math.sin(t*2.82+.43),.78+.21*Math.cos(t*2.82)),O(0,b.value,t),O(1,P.value,t),O(2,0,t),s.render(_,g),window.__oceanFrames=(window.__oceanFrames||0)+1}};})();

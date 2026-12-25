var e=`
float h1(float p){p=fract(p*.1031);p*=p+33.33;return fract(p*(p+p));}
float h2(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+17.;a*=.5;}return s;}
`,t=`float ln(float c,float w){float f=fwidth(c);return (1.-smoothstep(w,w+1.,abs(fract(c-.5)-.5)/max(f,1e-5)))*(1.-smoothstep(.35,.8,f));}`,n=`varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`;export{t as n,e as r,n as t};
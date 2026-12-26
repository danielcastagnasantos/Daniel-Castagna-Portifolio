#version 300 es
// Contorno de tinta a partir de profundidade e normal.
precision highp float; uniform sampler2D uCor,uGeo; uniform vec2 uRes; uniform float uTraco; out vec4 o;
void main(){ vec2 p=gl_FragCoord.xy/uRes,e=uTraco/uRes; vec4 a=texture(uGeo,p); float s=0.;
 for(int i=0;i<8;i++){float k=float(i)*.7854; vec4 b=texture(uGeo,p+vec2(cos(k),sin(k))*e); float dz=abs(b.w-a.w)/a.w; float ang=max(.12,abs(a.z)); s+=smoothstep(.035,.09,dz)+.8*smoothstep(.35,.9,1.-dot(a.xyz,b.xyz)); }
 vec3 c=texture(uCor,p).rgb; o=vec4(mix(c,c*.16+vec3(.018,.012,.012),clamp(s*.24,0.,.92)),1.); }

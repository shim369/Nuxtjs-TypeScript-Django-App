<script setup lang="ts">
// 多色ノイズグラデーションの背景（WebGL）。使えない環境では CSS のぼかしグラデーションにする
import { clamp, lerp, motion, onFrame } from '~/lib/motion';

const canvas = ref<HTMLCanvasElement | null>(null);
const { isOpen } = useExplorer();

const VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
const FS = `precision highp float;
uniform vec2 r;uniform float t;uniform vec2 m;uniform float k;uniform float sh;
vec3 mod289(vec3 x){return x-floor(x*(1./289.))*289.;}
vec2 mod289(vec2 x){return x-floor(x*(1./289.))*289.;}
vec3 perm(vec3 x){return mod289(((x*34.)+1.)*x);}
float sn(vec2 v){const vec4 C=vec4(.211324865405187,.366025403784439,-.577350269189626,.024390243902439);
  vec2 i=floor(v+dot(v,C.yy));vec2 x0=v-i+dot(i,C.xx);vec2 i1=(x0.x>x0.y)?vec2(1.,0.):vec2(0.,1.);
  vec4 x12=x0.xyxy+C.xxzz;x12.xy-=i1;i=mod289(i);
  vec3 p=perm(perm(i.y+vec3(0.,i1.y,1.))+i.x+vec3(0.,i1.x,1.));
  vec3 mm=max(.5-vec3(dot(x0,x0),dot(x12.xy,x12.xy),dot(x12.zw,x12.zw)),0.);mm=mm*mm;mm=mm*mm;
  vec3 x=2.*fract(p*C.www)-1.;vec3 h=abs(x)-.5;vec3 ox=floor(x+.5);vec3 a0=x-ox;
  mm*=1.79284291400159-.85373472095314*(a0*a0+h*h);
  vec3 g;g.x=a0.x*x0.x+h.x*x0.y;g.yz=a0.yz*x12.xz+h.yz*x12.yw;return 130.*dot(mm,g);}
float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
float blob(vec2 p,vec2 c,float rad){vec2 d=p-c;return exp(-dot(d,d)/(rad*rad));}
void main(){
  vec2 uv=gl_FragCoord.xy/r;vec2 p=(gl_FragCoord.xy-.5*r)/r.y;
  p.y+=sh;
  float T=t*.12;
  p+=.06*vec2(sn(p*.7+vec2(T*.6,0.)),sn(p*.7+vec2(3.1,-T*.5)));
  vec3 c1=vec3(.427,.235,1.);vec3 c2=vec3(1.,.239,.545);vec3 c3=vec3(1.,.478,.184);
  vec2 b1=vec2(-.55+.18*sin(T*.9),.20+.12*cos(T*.7))+m*vec2(.10,.06);
  vec2 b2=vec2(.45+.16*cos(T*.8),.28+.14*sin(T*1.1))-m*vec2(.08,.05);
  vec2 b3=vec2(.15+.22*sin(T*.6+1.7),-.38+.10*cos(T*.9))+m*vec2(.05,.08);
  float g1=blob(p,b1,.62),g2=blob(p,b2,.52),g3=blob(p,b3,.40);
  vec3 col=c1*g1*.95+c2*g2*.80+c3*g3*.70;
  col=col/(1.+col*.55);
  col*=k;
  col=mix(vec3(.02),col+vec3(.02),clamp(g1+g2+g3,0.,1.));
  float vg=smoothstep(1.4,.3,length(uv-.5)*1.3);
  col*=vg;
  col+=(hash(gl_FragCoord.xy+fract(t))-.5)*.035;
  gl_FragColor=vec4(col,1.);}`;

let stop: (() => void) | undefined;
let onResize: (() => void) | undefined;

function noGl() {
    document.documentElement.classList.add('no-gl');
}

onMounted(() => {
    const cv = canvas.value;
    const ctx = cv?.getContext('webgl', { antialias: false, premultipliedAlpha: false });
    if (!cv || !ctx) return noGl();

    const compile = (type: number, src: string) => {
        const s = ctx.createShader(type)!;
        ctx.shaderSource(s, src);
        ctx.compileShader(s);
        if (!ctx.getShaderParameter(s, ctx.COMPILE_STATUS)) throw new Error(ctx.getShaderInfoLog(s) ?? 'shader error');
        return s;
    };
    const prog = ctx.createProgram()!;
    try {
        ctx.attachShader(prog, compile(ctx.VERTEX_SHADER, VS));
        ctx.attachShader(prog, compile(ctx.FRAGMENT_SHADER, FS));
        ctx.linkProgram(prog);
    } catch (e) {
        console.warn(e);
        return noGl();
    }
    ctx.useProgram(prog);
    ctx.bindBuffer(ctx.ARRAY_BUFFER, ctx.createBuffer());
    ctx.bufferData(ctx.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), ctx.STATIC_DRAW);
    const loc = ctx.getAttribLocation(prog, 'p');
    ctx.enableVertexAttribArray(loc);
    ctx.vertexAttribPointer(loc, 2, ctx.FLOAT, false, 0, 0);
    const U = (n: string) => ctx.getUniformLocation(prog, n);
    const u = { r: U('r'), t: U('t'), m: U('m'), k: U('k'), sh: U('sh') };

    // 半解像度で描画（粒子は CSS で重ねる）
    const scale = 0.5;
    onResize = () => {
        cv.width = Math.round(innerWidth * scale);
        cv.height = Math.round(innerHeight * scale);
        ctx.viewport(0, 0, cv.width, cv.height);
    };
    onResize();
    addEventListener('resize', onResize);

    const t0 = performance.now();
    let k = 1;
    stop = onFrame((now) => {
        // ヒーローで最大、下へ行くほど控えめ。探索ナビ表示中は再び強く
        const heroFade = clamp(1 - motion.smooth / (innerHeight * 1.1), 0, 1);
        k = lerp(k, isOpen.value ? 1 : 0.18 + 0.82 * heroFade, 0.06);
        ctx.uniform2f(u.r, cv.width, cv.height);
        ctx.uniform1f(u.t, motion.reduce ? 10 : (now - t0) / 1000);
        ctx.uniform2f(u.m, motion.mouse.sx, -motion.mouse.sy);
        ctx.uniform1f(u.k, k);
        ctx.uniform1f(u.sh, motion.smooth / innerHeight * 0.25);
        ctx.drawArrays(ctx.TRIANGLES, 0, 3);
    });
});

onBeforeUnmount(() => {
    stop?.();
    if (onResize) removeEventListener('resize', onResize);
});
</script>

<template>
    <canvas id="gl" ref="canvas" aria-hidden="true"></canvas>
    <div class="gl-fallback" aria-hidden="true"></div>
</template>

import{$ as rt,A as at,B as nr,C as lu,D as i,E as a,F as o,G as s,H as c,I as l,J as u,K as d,L as f,M as p,N as m,O,P as g,Q as _,R as v,S,T,U,V,W,X as ee,Y,Z as te,_ as ne,a as re,b as ie,c as ae,d as oe,et as se,f as b,g as ce,h as le,i as ue,j as de,k as et,l as tt,m as nt,n as E,o as e,p as it,q as t,r as ot,s as st,t as ct,u as lt,v as ut,w as dt,x as en,y as tn,z as nn}from"./webgl-ClZQEKdi.js";import{i as D,n as h,r as k,t as rn}from"./index-mtGJzwCl.js";var A=Math.PI,j=A*2,M=(e=0,t=0,n=0)=>new rt(e,t,n);function N(e,t=0,n=0,r=0){let i=new S;return i.position.set(t,n,r),e.add(i),i}function P(e,t=.7,n=0,r={}){return new p({color:e,roughness:t,metalness:n,...r})}function F(e,t=1,n={}){return new de({color:new b(e).multiplyScalar(t),...n})}function I(e,t,n,r=0,i=0,a=0){let o=new at(t,n);return o.position.set(r,i,a),e.add(o),o}var an=new e,on=new s(1,20,12),sn=new l,cn=new nt(1,1,1,8);function L(e,t,n,r,i,a,o,s,c=0){let l=I(e,c?new ot(a,o,s,2,Math.min(a/2,o/2,s/2,c)):an,t,n,r,i);return c||l.scale.set(a,o,s),l}function R(e,t,n,r,i,a,o=a,s=a){let c=I(e,on,t,n,r,i);return c.scale.set(a,o,s),c}function ln(e,t,n,r,i,a,o){let s=I(e,sn,t,n,r,i);return s.scale.set(a,o,1),s}function z(e,t,n,r,i,a,o,s=a,c=24){return I(e,new nt(s,a,o,c),t,n,r,i)}function B(e,t,n,r,i,o,s=32){return I(e,new a(o.map(e=>new _(e[0],e[1])),s),t,n,r,i)}var un=M(0,1,0);function y(e,t,n,r,i,a=i){let o=M(...r).sub(M(...n)),s=I(e,i===a?cn:new nt(a/i,1,1,7),t,(n[0]+r[0])/2,(n[1]+r[1])/2,(n[2]+r[2])/2);return s.scale.set(i,o.length(),i),s.quaternion.setFromUnitVectors(un,o.normalize()),s}function H(e,t,n,r,i=32,a=5){let o=new oe(n.map(e=>M(...e)));return I(e,new Y(o,i,r,a),t),o}function dn(e,t,n){let r=document.createElement(`canvas`);return r.width=e,r.height=t,n(r.getContext(`2d`)),r}function er(e,t=1,n=1,r=!1){let i=new lt(e);return i.colorSpace=r?``:V,i.wrapS=i.wrapT=nr,i.repeat.set(t,n),i.anisotropy=4,i}function tr(e,t=256,n=.5){let r=k(e);return dn(t,t,e=>{let i=e.createImageData(t,t);for(let e=0;e<i.data.length;e+=4)i.data[e]=i.data[e+1]=i.data[e+2]=255*(1-n*r()),i.data[e+3]=255;e.putImageData(i,0,0)})}var n=function(e,t=128){return er(dn(t,t,n=>{let r=n.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);for(let[t,n]of e)r.addColorStop(t,n);n.fillStyle=r,n.fillRect(0,0,t,t)}))}([[0,`#ffffff`],[.3,`#ffffffc0`],[.62,`#ffffff54`],[1,`#ffffff00`]]),rr=new de({color:1051411,map:n,transparent:!0,opacity:.78,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1});function x(e,t,n,r,i,a,o=rr){let s=ln(e,o,t,n+.002,r,i,a);return s.rotation.x=-A/2,s.renderOrder=1,s}function ir(e,t,n,r,i,a,o){let s=new f(t,n,r,2);return s.position.set(i,a,o),e.add(s),s}function C(e,t=!0,n=!1){e.updateMatrixWorld(!0);let r=e.matrixWorld.clone().invert(),i=new Map;e.traverse(e=>{if(!(e instanceof at))return;let t=e.material,n=e.geometry;i.has(t)||i.set(t,new Map);let a=i.get(t);a.has(n)||a.set(n,[]),a.get(n).push(new et().multiplyMatrices(r,e.matrixWorld))}),e.clear();let a=(n,r)=>{n.castShadow=t&&!r.transparent&&(r instanceof p||!!r.alphaTest),n.receiveShadow=!r.transparent,r===rr&&(n.renderOrder=1),e.add(n)};for(let[e,t]of i){let r=[];for(let[i,o]of t)if(n&&(i===an||i===sn)&&e instanceof p&&!e.transparent&&e.metalness<.5){let t=o.map(e=>i.toNonIndexed().applyMatrix4(e)),n=E(t,!1);n.userData.charts=!0,a(new at(n,e),e),t.forEach(e=>e.dispose())}else if(o.length>=5){let t=new T(i,e,o.length);o.forEach((e,n)=>t.setMatrixAt(n,e)),t.computeBoundingSphere(),a(t,e)}else for(let e of o){let t=i.index?i.toNonIndexed():i.clone();t.applyMatrix4(e),r.push(t)}if(r.length){let t=new Map;for(let e of r){let n=Object.keys(e.attributes).sort().join(`,`);t.has(n)||t.set(n,[]),t.get(n).push(e)}for(let n of t.values()){let t=n.length>1?E(n,!1):n[0];a(new at(t,e),e),n.length>1&&n.forEach(e=>e.dispose())}}}return e}function ar(e,t,n,r,i){let a=new T(t,n,r),o=new m,s=new b;for(let e=0;e<r;e++)i(e,o,s),o.updateMatrix(),a.setMatrixAt(e,o.matrix),a.setColorAt(e,s);return a.computeBoundingSphere(),e.add(a),a}function or(e){let t=new Uint16Array(131072);for(let n=0;n<128;n++)for(let r=0;r<256;r++){let i=r/256,a=n/128,o=(n*256+r)*4,s=new b(e?4797224:3359329).lerp(new b(e?0xeed6b0:9617151),a*.8);e?(i>.15&&i<.36&&a>.25&&a<.73&&r%18>1&&s.setRGB(.75,1,1.9),a>.44&&a<.51&&r%30<3&&s.setRGB(6,3.8,1.9),a>.7&&a<.74&&r%40<5&&s.setRGB(9,7,5)):(a>.5&&a<.7&&r%27<3&&n%7>3&&s.setRGB(2,.8,.25),(i-.41)**2+(a-.75)**2<.001&&s.setRGB(3,5,9)),t[o]=ce.toHalfFloat(s.r),t[o+1]=ce.toHalfFloat(s.g),t[o+2]=ce.toHalfFloat(s.b),t[o+3]=ce.toHalfFloat(1)}let n=new le(t,256,128,nn,lu);return n.mapping=303,n.needsUpdate=!0,n.magFilter=i,n.minFilter=i,n}var sr={clock:{value:0},pixel:{value:1},viewH:{value:720},quiet:{value:0},mood:{value:0},magic:{value:0}};function G(e,t={}){let n=new ae;n.setAttribute(`position`,new ie(e,3));for(let[e,[r,i]]of Object.entries(t))n.setAttribute(e,new ie(r,i));return n}function cr(e,t,n,r,i={},a=!0){let o=new U({vertexShader:n,fragmentShader:r,uniforms:{...sr,...i},transparent:!0,depthTest:!0,depthWrite:!1,blending:a?2:1}),s=new v(t,o);return s.frustumCulled=!1,s.renderOrder=5,e.add(s),s}var lr=`uniform float clock,viewH,pixel,quiet,mood,magic;`,ur=class{data=[];args=[];light=[];add(e,t,n,r,i,a=1,o=.14,s=.3){this.data.push(e,t,n),this.args.push(r,a,o,s);let c=new b(i);this.light.push(c.r,c.g,c.b)}finish(e){return cr(e,G(this.data,{spec:[this.args,4],tint:[this.light,3]}),lr+`
      attribute vec4 spec;
      attribute vec3 tint;
      varying vec3 vTint;
      varying float spikes,theta;
      void main(){
        vec4 mv=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*mv;
        float z=max(.001,-mv.z);
        float s=spec.x*viewH*projectionMatrix[1][1]*.5/z;
        float k=dot(position,vec3(3.9,22.3,17.1));
        float w=sin(k+clock*1.72)*.67+sin(k*3.1+clock*3.73)*.33;
        float light=spec.y*(1.+w*spec.z*(1.-quiet));
        vTint=tint*light*smoothstep(.01,.08,z)*min(1.,s*.28);
        theta=k+.13*clock;
        spikes=spec.w;
        gl_PointSize=clamp(s,3.,min(500.,viewH*.86));
      }`,`varying vec3 vTint;varying float spikes,theta;
      void main(){
        vec2 st=gl_PointCoord*2.-1.;
        float r=length(st);
        if(r>=1.)discard;
        float falloff=max(0.,1.-r);
        float g=exp(-r*6.)*.42+exp(-r*24.)*2.+exp(-r*r*680.)*4.6;
        float c=cos(theta),s=sin(theta);
        vec2 q=abs(mat2(c,s,-s,c)*st);
        g+=spikes*exp(-min(q.x,q.y)*136.)*falloff*falloff;
        gl_FragColor=vec4(vTint*g*falloff,1.);
      }`)}};function dr(e,t,n,r,i=1,a=!1){let o=new rt;for(let e=0;e<r;e++)n.getPointAt((e+.5)/r,o),t.add(o.x,o.y-.012*i,o.z,.39*i,a?0xfff1d8:0xffae51,2.1,.35,e%7==0?1.5:.04)}function ei(e){let t=k(e?718:230);return er(dn(768,1024,n=>{n.lineCap=`round`;let r=(e,t,r,i,a,o)=>{n.strokeStyle=o,n.lineWidth=a,n.beginPath(),n.moveTo(e,t),n.lineTo(r,i),n.stroke()};function i(n,i,a,o,s){let c=a-n,l=o-i,u=Math.hypot(c,l),d=-l/u,f=c/u;r(n,i,a,o,18*s,`#4e4232`);let p=e?.75+t()*.19:.28+t()*.56;for(let a=0;a<3;a++){for(let e=0;e<u*.48;e++){let e=t(),o=n+c*e,m=i+l*e,O=s*(.72+(1-e)*.4),g=(.28+t()*.72)*(t()<.5?1:-1)*O,_=(30+t()*53)*O,v=_*(1.15-Math.abs(g)*.7),S=o+d*_*g+c/u*v,T=m+f*_*g+l/u*v,U=10+a*7+e*12+t()*9|0,V=t()<p*(.32+e*.6),W=56+t()*26+a*6;r(o,m,S,T,(2.3+t()*4)*O,V?`hsl(202,11%,`+W+`%)`:`hsl(`+(137+t()*32)+`,25%,`+U+`%)`),V&&r(S,T,S+t()*6,T-t()*9,(4+t()*9)*O,`hsl(200,20%,`+(W+5)+`%)`)}if(e&&a===2)for(let e=0;e<80;e++){let e=t(),a=t()*60-30,o=n+c*e+d*a,s=i+l*e+f*a;r(o,s,o+c*.13,s+l*.14,t()*30+19,`hsl(209,27%,`+(78+e*15+t()*8)+`%)`)}}}r(384,1020,384,100,21,`#544839`);for(let e=0;e<6;e++)for(let n of[-1,1]){let r=980-e*124+t()*48;i(384,r,384+n*(260-e*27+t()*41),r-290-t()*60,1.08-e*.04)}i(384,630,395,95,.95)}))}var ti,ni;function ri(e,t,n,r,i,a,o,s,c=1){let l=N(e,t,n,r),u=k(o),d=P(0xffffff,.89,0,{map:s?ti??=ei(!0):ni??=ei(!1),side:2,alphaTest:.47,vertexColors:!0}),f=[],p=[],m=[],O=[],g=[];function _(e,t,n,r,i){let a=t.clone().sub(e),o=a.clone().normalize(),c=M(o.z,0,-o.x).normalize();c.applyAxisAngle(o,r);let l=M().crossVectors(o,c).normalize();l.y<0&&l.negate();let u=f.length/3,d=s?2:3;for(let t=0;t<=d;t++){let r=t/d;for(let t of[-1,1]){let s=e.clone().addScaledVector(a,r).addScaledVector(c,t*n*.5);s.y-=Math.sin(r*Math.PI)*a.length()*.055;let u=l.clone().addScaledVector(c,t*.24).addScaledVector(o,.35*r).normalize();f.push(s.x,s.y,s.z),p.push(u.x,u.y,u.z),m.push(t*.5+.5,r);let d=i*(.48+r*.62);O.push(d,d,d)}if(t){let e=u+2*t;g.push(e-2,e,e-1,e-1,e,e+1)}}}let v=s?Math.floor(14*c):19;for(let e=0;e<v;e++){let t=e/(v-1),n=a*(.07+.93*(1-t)**.81),r=i*(.135+.83*t),o=s?Math.round((14-6*t)*c):Math.ceil(15-7*t);for(let l=0;l<o;l++){let d=e*2.39+j*(l+u()*.45)/o,f=n*(.78+u()*.31),p=M(Math.sin(d),0,Math.cos(d)),m=M(0,r+(u()-.5)*i*.045,0),O=m.clone().addScaledVector(p,f);O.y+=f*(-.32+.16*u()+t*.39)+i*.01;let g=s?.53:.37,v=Math.max(.08*a,Math.min(f*.73,a*g)),S=.54+u()*.38;_(m,O,v*1.35,u()*.4-.2,S*.73);let T=s?c>.84?3:2:4;for(let e=0;e<T;e++){let n=(e+.38)/(T+.22),r=m.clone().lerp(O,n);r.y-=Math.sin(n*Math.PI)*f*.08;for(let i of[-1,1]){let a=r.clone().addScaledVector(p.clone().applyAxisAngle(M(0,1,0),i*(.47+u()*.68)),v*(.6+u()*.33));if(a.y+=v*(.29+u()*.34-t*.18),_(r,a,v*(.58+u()*.32),i*(.04+u()*1.08),S*(.61+n*.42)),!s&&e%2==0){let e=r.clone().lerp(a,.55);e.y+=v*.44,_(r,e,v*.47,-i*1.2,S*.95)}}}let U=O.clone().addScaledVector(p,v*.34);U.y+=v*(.32+u()*.64),_(m.clone().lerp(O,.64),U,v*.79,u()*A,S*1.16)}}for(let e=0;e<9;e++)_(M(0,i*.845,0),M(Math.sin(e)*a*.11,i*(.962+u()*.062),Math.cos(e)*a*.11),a*.18,e*1.65,.96);let S=G(f,{normal:[p,3],uv:[m,2],color:[O,3]});S.setIndex(g);let T=I(l,S,d);return T.castShadow=!0,T.receiveShadow=!0,z(l,P(4273968),0,i*.46,0,.048*i,i*.92,.012*i,9),l}function ii(e,t,n,r,i){let a=N(e,t,0,n),o=k(i),s=P(4275001,.95),c=P(0xd0dfef,.83);function l(e,t,n,r){let i=e.clone().add(t);if(y(a,s,e.toArray(),i.toArray(),n,Math.max(.002,n*.67)),r>=1&&t.y/t.length()<.86){let t=e.clone(),r=i.clone();t.y+=n*.91,r.y+=n*.67,y(a,c,t.toArray(),r.toArray(),n*.56,n*.4)}if(!(r<1))for(let a=0;a<3;a++){let a=t.clone().normalize().add(M((o()-.5)*1.84,(o()-.38)*1.27,(o()-.5)*1.66)).normalize();l(e.clone().lerp(i,.6+o()*.4),a.multiplyScalar(t.length()*(.56+.31*o())),n*.54,r-1)}}return l(M(),M(r*.025,r*.34,0),r*.024,5),C(a,!1)}var ai=e=>-.012*e*e+.53*Math.sin(e*.32),oi=[[-.95,3.54,16.9],[-6.3,3.54,15.2],[1.68,3.54,6.45],[-2.25,3.54,7.85],[-11.2,3.54,9.3],[6.7,3.54,11],[-12.6,3.54,-1.7]],si=k(115),K=P(0xc9d9e7,.96),q=P(1647409,.39,.61);P(6648964,.44,.49);var J=P(0xc69353,.3,.8),ci=P(5978417),li=F(0xffc979,6),w=P(0xcfc0a7,.87),ui=P(0xeee1ce,.87),di=P(5526108,.8),ea=P(2965058,.42,.14),ta=P(1255218,.4,.24),na=Array.from({length:5},(e,t)=>function(e){let t=k(14+e),n=e===0,r=er(dn(192,256,r=>{let i=r.createLinearGradient(0,0,0,256),a=e===3;i.addColorStop(0,n?`#263651`:a?`#71889b`:`#9f5532`),i.addColorStop(.4,n?`#172842`:a?`#ffe9b7`:`#ffc374`),i.addColorStop(1,n?`#354768`:a?`#919498`:`#bd6433`),r.fillStyle=i,r.fillRect(0,0,192,256);for(let e=0;e<4;e++){let e=t()*190;r.fillStyle=n?`#dceaff0a`:`#2e152d32`,r.fillRect(e,0,t()*16,256)}if(!n){r.fillStyle=`#ffe9ae`,r.fillRect(93,0,2,47),r.beginPath(),r.arc(94,59,16,Math.PI,0),r.fill();for(let e=0;e<20;e++)r.fillStyle=`#40283346`,r.beginPath(),r.ellipse(32+t()*44,242-t()*42,t()*9,t()*31,t()*5,0,j),r.fill()}for(let e of[-1,1]){let n=t()*48+36;for(let i=0;i<n;i++){r.fillStyle=`rgba(52,21,30,`+(.27+.16*Math.cos(i*.38)+.04*t())+`)`;let n=e===-1?i:192-i;r.fillRect(n,0,1.3,256)}}if(e===4)for(let e=0;e<160;e++){let e=t()*164,n=(t()-.5)*e*.6+99;r.fillStyle=`#171d1cd9`,r.fillRect(n,e+81,11,15),t()<.14&&(r.fillStyle=`#fffcc5`,r.beginPath(),r.arc(n,e+85,3,0,j),r.fill())}}));return F(0xffffff,[.38,.95,1.74,.94,2.22][e],{map:r})}(t)),ra=function(){let e=k(92),t=er(dn(512,512,t=>{t.fillStyle=`#aca499`,t.fillRect(0,0,512,512);for(let n=0;n<32;n++)for(let r=-1;r<16;r++){let i=54+e()*12;t.fillStyle=`hsl(`+(14+e()*8)+`,23%,`+i+`%)`,t.fillRect(32*r+n%2*16,16*n,31.25,15.25)}t.globalAlpha=.16,t.globalCompositeOperation=`multiply`,t.drawImage(tr(1,512,.8),0,0)}),6,3);return P(0xffffff,.91,0,{map:t,bumpMap:t,bumpScale:.015})}();function ia(e,t,n,r,i,a,o){let s=N(e,n,0,r);s.rotation.y=i;let c=k(o),l=a?4:5,u=a?23.6:28,d=l*3.1+.63;if(a){for(let e of[-1,1])L(s,w,e*6.37,1.65,-.34,10.86,3.3,.68);L(s,ra,0,(d+3.26)/2,-.33,u,d-3.26,.66),L(s,w,0,3.28,-.04,u,.43,.27);for(let e=0;e<8;e++)for(let t of[-1,1])L(s,di,t*6.37,.14+.396*e,.006,10.86,.014,.014)}else L(s,ra,0,d/2,-.35,u,d,.7);for(let e of[-1,1])L(s,ra,e*(u/2-.16),d/2,-4.65,.32,d,9.3),L(s,di,e*(u/2-.21),.34,-4.65,.48,.68,9.3),a&&L(s,di,e*6.37,.32,.045,10.86,.64,.12);for(let[e,t,n]of[[3.48,.2,.29],[3.6,.072,.44],[d-.47,.19,.3],[d-.28,.16,.46],[d-.09,.25,.61]])L(s,w,0,e,.04,u+.16,t,n),(e===3.6||e===d-.09)&&L(s,K,0,e+t*.5,.1,u+.27,.11,n);L(s,di,0,d+.34,-4.8,u,1,9.6),L(s,K,0,d+.86,-4.65,u+.11,.12,9.64);for(let e=0;e<8;e++)L(s,ra,(c()-.5)*u,d+.95,-1.4-c()*3,.63,1.65,.63);let f=a?4:5;for(let e=-f;e<=f;e++){let n=e*2.55;if(a&&e%3==0)for(let e of[-1,1])L(s,w,n+e*1.14,(d+3.45)/2,.05,.22,d-3.45,.17);for(let r=0;r<l;r++){if(a&&!e&&!r)continue;let i=1.99+r*3.09,o=a&&e===0&&r===1?4:c()<.46?0:1+Math.floor(c()*4),l=1.81;if(a){L(s,di,n,i,.015,1.56,2.05,.06),L(s,w,n,i+l*.5+.14,.12,1.92,.19,.3),L(s,K,n,i+l*.5+.262,.143,1.94,.075,.32),L(s,w,n,i-l*.5-.13,.12,1.77,.16,.29);for(let e of[-1,1])L(s,ui,n+e*.7190000000000001,i,.109,.114,2.02,.16)}if(ln(s,na[o],n,i,.065,1.33,l),L(s,ta,n,i,.093,.069,l,.1),L(s,ta,n,i+.44,.1,1.33,.063,.1),L(s,K,n,i-l*.5-.02,.13,1.61,.093,.28),a&&o>0&&t.add(n,i,.34,4.7,0xff9837,.16+o*.058,0,0),a&&r>0&&Math.abs(e)%3==0){L(s,w,n,i-.97,.49,2.19,.175,1.05),L(s,K,n,i-.866,.49,2.18,.081,1.05);for(let e=-6;e<=6;e++)L(s,q,n+e*.166,i-.48,.95,.029,.84,.026),e%2==0&&(L(s,q,n+e*.166,i-.5,.95,.135,.135,.046).rotation.z=A*.25);for(let e of[-.79,-.08])L(s,q,n,i+e,.95,2.08,.055,.07);L(s,K,n,i-.033,.95,2.1,.053,.08);for(let e of[-1,1])L(s,q,n+e,i-.08,.5,.067,.067,.89)}}}return C(s,a),s}function aa(e,t,n,r,i){let a=N(e,n,0,i);B(a,q,0,0,0,[[.25,0],[.25,.25],[.21,.29],[.19,.39],[.145,.65],[.12,.74],[.1,.79],[.13,.83],[.115,.9],[.071,1.04],[.053,r-.75],[.126,r-.61],[.076,r-.5],[.18,r-.4],[.27,r-.36],[0,r-.36]],14);for(let e of[.46,.85,r-.57])z(a,J,0,e,0,e<.6?.182:.128,.036);z(a,li,0,r,0,.181,.71,.265,6);for(let e=0;e<6;e++){let t=j*e/6;y(a,q,[Math.sin(t)*.19,r-.36,Math.cos(t)*.19],[Math.sin(t)*.279,r+.36,Math.cos(t)*.279],.022)}B(a,q,0,r,0,[[.29,.35],[.36,.395],[.36,.44],[.26,.46],[.11,.63],[.03,.69],[0,.69]],6),z(a,K,0,r+.58,0,.355,.27,.11,6),R(a,J,0,r+.76,0,.06,.105,.06),t.add(n,r,i+.27,3.5,0xffae51,1.42,.09,.13),t.add(n,r,i+.285,1.8,0xffcc79,1,.04,.46),function(e,t,n,r,i,a,o){return I(e,new nt(.13,i,a,32,1,!0),new U({transparent:!0,blending:2,depthWrite:!1,side:1,uniforms:{tint:{value:new b(o)},source:{value:M(t,n,r)},len:{value:a},width:{value:i}},vertexShader:`varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:`
    varying vec3 w; uniform vec3 tint,source; uniform float len,width;
    void main(){
      vec3 d=normalize(w-cameraPosition);
      vec3 l=source-cameraPosition;
      float s=dot(d.xz,l.xz)/max(.001,dot(d.xz,d.xz));
      vec3 q=cameraPosition+max(s,0.)*d-source;
      float k=clamp(-q.y/len,0.,1.);
      float r=length(q.xz)/(.14+width*k);
      float a=exp(-r*r*3.)*pow(1.-k,1.6)*smoothstep(-.18,.06,-q.y);
      gl_FragColor=vec4(tint,a*.24);
    }`}),t,n-a/2,r)}(e.parent,n,r,i,1.94,r-.12,0xffbb72)}function oa(e,t,n,r){let i=N(e,t,.23,n);i.rotation.y=r;for(let e=0;e<5;e++)L(i,ci,0,.47,e*.123-.2,2,.07,.109,.014),L(i,ci,0,.6+e*.106,-.26-e*.019,2,.095,.073);for(let e of[-1,1]){for(let t of[-1,1])L(i,q,e*.8,.25,t*.22,.072,.48,.07);L(i,q,e*.8,.68,-.31,.07,.84,.08),L(i,q,e*.8,.42,0,.08,.08,.65);let t=.83*e;H(i,q,[[t,.45,.2],[t,.67,.29],[t,.76,.13],[t,.73,-.22]],.032)}L(i,K,0,.558,.034,2.03,.12,.66,.058),L(i,K,0,1.098,-.34,2.03,.1,.132,.047),x(i,0,.06,0,3.5,1.75)}var sa=new t,ca=[];function la(e,t){let n;return ca.push(new Promise(r=>{n=sa.load(ua+e+`.webp`,e=>{t?.(e),r()},void 0,()=>r())})),n}var ua=`./maps/`,da=new Map;function eo(e,t=1,n=1,r=!1){let i=[e,t,n,r].join();if(da.has(i))return da.get(i);let a=la(e);return a.colorSpace=r?``:V,a.wrapS=a.wrapT=nr,a.repeat.set(t,n),a.anisotropy=4,da.set(i,a),a}async function to(e){let t=await new ct().loadAsync(ua+e+`.hdr`);return t.mapping=303,t}function X(e,t=1,n=1,r=.34){return new p({color:e,roughness:.93,normalMap:eo(`linen`,t,n,!0),normalScale:new _(r,r)})}var no=2048,ro=3;function io(e,t){let n=0,r=0,i=0;for(let a of e){let e=Math.ceil(a.width*t)+6+1,o=Math.ceil(a.height*t)+6+1,s=Math.max(e,o),c=Math.min(e,o);if(n+s>no&&(n=0,r+=i,i=0),r+c>no)return!1;a.u=n+ro,a.v=r+ro;let l=s-1-6,u=c-1-6;for(let t=0;t<6;t++){let n=+(t===2||t>=4),r=+(t===0||t===2||t===5),i=e>=o?n:r,s=e>=o?r:n;a.uv.setXY(a.start+t,(a.u+.5+l*i)/no,(a.v+.5+u*s)/no)}a.rect.length=9,a.rect.push(a.u,a.v,l+1,u+1,Number(e<o)),i=Math.max(i,c),n+=s}return!0}var Z=P(0xf1ba60,.25,.83),ao=P(0x9a7849,.46,.54),oo=P(3686960,.7),so=P(0xffefd4,.42,.25),co=P(1984834,.52,.06),lo=P(0x9c202a,.55),uo=P(0xe4c491,.64),es=M(-.105,1.29,.551),ts=.092;function ns(e,t,n,r,i,a=Z){let o=new W;for(let e=0;e<16;e++){let n=j*e/16,r=e%2?t*.287:e%4?t*.64:t;e===0?o.moveTo(r,0):o.lineTo(r*Math.cos(n),r*Math.sin(n))}return o.closePath(),I(e,new tn(o,{depth:.006,bevelThickness:.003,bevelSize:.003,bevelSegments:2}),a,n,r,i)}function rs(e,t,n,r,i,a,o){let s=N(e,t,0,n);s.rotation.y=r;let c=i*.79;L(s,o,0,a*.5,0,i,a,c,.009),L(s,o,0,a-.019,0,i+.011,.042,c+.008,.006),L(s,Z,0,a*.5,0,i*.098,a+.008,c+.013),L(s,Z,0,a*.5,0,i+.014,a+.009,i*.09);for(let e of[-1,1])H(s,Z,[[0,a+.016,0],[.12*i*e,a+.065,.04*i],[.263*i*e,a+.058,.064*i],[.187*i*e,a+.017,.034*i],[0,a+.016,0]],.01,18,6),H(s,Z,[[0,a+.025,0],[.097*i*e,a+.011,-.096*i],[.145*i*e,a+.012,-.24*i]],.009,10);R(s,Z,0,a+.031,0,.026),x(s,0,.002,0,1.69*i,1.7*c)}var Q=P(0xfcf9f0,.46),is=P(0xe4dace,.8),as=P(0x9d9793),os=P(0xdbdadc,.22,.85),ss=X(0xe2d3bb,3,3),$=P(0xd69c46,.29,.88),cs=P(2696487,.29,.41),ls=P(8222582,.16,.96),us=P(0xa37752,.5,0,{map:eo(`oak`)}),ds=F(0xffdb94,5),ec=P(1316896,.42,.76),tc=X(2248797,2,4),nc=X(9469041,2,4),rc=P(0xf4eee2,.9),ic=X(0xab2531),ac=P(5392201,.73),oc=P(0xf8f8f6,.26,.02,{map:eo(`marble`)}),sc=k(803),cc=M(-.6,.5,-10.15),lc=M(.51,0,-4.76);function uc(e,t,n,r,i,a,o=Q,s=.032){for(let c of[-1,1])L(e,o,r+c*t/2,i,a,s,n+s,s*.63),L(e,o,r,i+c*n/2,a,t-s,s,s*.63),L(e,o,r+c*(t/2-s*.45),i,a+.012,.009,n,.008),L(e,o,r,i+c*(n/2-s*.45),a+.012,t-s,.009,.008)}function dc(e,t,n,r,i=1,a=.845){let o=N(e,t,0,n);o.rotation.y=r,L(o,ac,0,1.057,.001,a+.05,2.13,.037),L(o,Q,0,1.048,.022,a,2.096,.045);for(let e of[-1,1])L(o,Q,e*(a*.5+.047),1.096,.031,.083,2.192,.076),L(o,Q,e*(a*.5+.067),1.096,.073,.018,2.192,.021),L(o,Q,e*(a*.5+.012),1.096,.075,.013,2.192,.022);L(o,Q,0,2.15,.048,a+.155,.083,.061);for(let[e,t]of[[.62,.467],[1.061,1.405]])uc(o,a-.243,e,0,t,.057),uc(o,a-.292,e-.05,0,t,.063,Q,.009);let s=(a/2-.084)*i;for(let e of[.84,.986])z(o,os,s,e,.064,.035,.02).rotation.x=A/2,z(o,Q,s,e,.078,.031,.012).rotation.x=A/2;return y(o,os,[s,.99,.08],[s,.99,.132],.019),L(o,Q,s-i*.047,.99,.14,.139,.028,.032,.01),L(o,os,s-i*.046,.98,.14,.139,.009,.033),z(o,os,s,.84,.092,.012,.02).rotation.x=A/2,o}function el(e,t,n){let r=N(e,t,0,n);r.rotation.y=-A/2,L(r,Q,0,1.32,-.57,1.7,2.65,.08);for(let e of[-1,1])L(r,Q,e*.85,1.3,-.24,.04,2.6,.65);L(r,Q,0,.4,-.23,1.72,.085,.65),L(r,ss,0,.47,-.235,1.62,.114,.62,.055),y(r,$,[-.75,2.17,-.28],[.75,2.17,-.28],.022);let i=[X(0xb7ae9c),X(5661255),ss];for(let e=0;e<3;e++){let t=e*.27-.25;H(r,$,[[t,2,-.28],[t,2.19,-.28],[t+.04,2.145,-.28]],.009,10),R(r,i[e],t,1.6,-.24,.165,.49,.246),L(r,i[e],t,1.33,-.24,.277,.89,.45,.115),L(r,i[e],t-.057,1.49,-.048,.144,.678,.17,.069).rotation.z=-.1,R(r,i[e],t,1.982,-.246,.155,.13,.19)}let a=P(0x9c2026);for(let e of[0,1]){let t=N(r,-.65+e*.105,.515,-.32);t.rotation.z=-.07,L(t,e?a:cs,0,.78,0,.095,1.55,.043,.018),R(t,e?a:cs,0,1.54,0,.047,.108,.027),L(t,os,0,.69,.067,.077,.22,.1),L(t,cs,0,.88,.042,.083,.082,.071)}}function tl(e,t,n,r,i,a,o,s){let c=new l(r,i,o*12,18),u=c.attributes.position;for(let e=0;e<u.count;e++){let t=u.getX(e)/r,n=.5-u.getY(e)/i,a=t*j*o+Math.cos(t*14+n*3)*.51;u.setXYZ(e,u.getX(e)*(1+n*.025),u.getY(e)+Math.cos(a)*.009,s*(Math.sin(a)+.21*Math.sin(a*2.08)+.11*Math.sin(26*t+n*3))*(.71+.28*n))}c.computeVertexNormals(),I(e,c,a,t,i/2+.011,n)}function nl(e,t,n,r,i){let a=N(e,n,0,r);L(a,F(5535905,1.08),0,1.361,-.21,i+.13,2.8,.13);for(let e of[-.5,0,.5])L(a,Q,e*i,1.355,-.092,.056,2.72,.092);tl(a,0,.029,i,2.74,P(0xd8dbdb,.86,0,{transparent:!0,opacity:.49,side:2,depthWrite:!1,emissive:2505043}),30,.038);for(let e of[-1,1])tl(a,e*(i*.5-.34),.123,.56,2.713,nc,6,.067),tl(a,e*(i*.5-.075),.235,.41,2.707,tc,4,.077);for(let e=0;e<76;e++){let a=n+(e%11-5)*i/13,o=2.69-Math.floor(e/11)*.39-sc()*.4;t.add(a,o,r+.088,.062+sc()*.17,0xbfddff,.35+sc()*.75,.65,.16)}C(a,!1)}function rl(e,t,n,r,i){z(e,ls,n,(r+.29+2.724)*.5,i,.006,2.724-r-.29,.006,7),z(e,ls,n,2.696,i,.05,.058),B(e,ls,n,r,i,[[.084,0],[.098,.041],[.107,.11],[.091,.179],[.052,.233],[.015,.29],[.008,.33]],24),z(e,ds,n,r,i,.082,.017),t.add(n,r-.025,i,.41,0xffca8b,.51,.08,.05)}var il=Math.PI*2,al=`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,ol=`
  varying vec2 v;
  uniform sampler2D source;
  uniform vec2 texel;
  uniform float clipLight;
  vec3 readLight(vec2 st){
    vec3 c=clamp(texture2D(source,st).rgb,0.,16.);
    float l=max(max(c.r,c.g),c.b);
    return c*mix(1.,smoothstep(.85,1.53,l),clipLight);
  }
  void main(){
    vec3 c=readLight(v)*.2;
    vec2 k=texel;
    c+=.12*(readLight(v+vec2(k.x,k.y))+readLight(v-vec2(k.x,k.y))+readLight(v+vec2(k.x,-k.y))+readLight(v+vec2(-k.x,k.y)));
    c+=.08*(readLight(v+vec2(k.x*2.,0.))+readLight(v-vec2(k.x*2.,0.))+readLight(v+vec2(0.,k.y*2.))+readLight(v-vec2(0.,k.y*2.)));
    gl_FragColor=vec4(c,1.);
  }`,sl=`
  varying vec2 v;
  uniform sampler2D source,zMap,glare0,glare1,glare2;
  uniform float focus,near,far,aperture,exposure,time,aspect,progress,cover,grade,bloom,hi;
  uniform vec2 screen;
  uniform float frustum;
  float noise(vec2 p){vec3 p3=fract(p.xyx*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
  vec3 film(vec3 x){
    x=max(vec3(0.),x);
    vec3 y=(x*(2.51*x+.03))/(x*(2.43*x+.59)+.14);
    return clamp(y,0.,1.);
  }
  float zAt(vec2 uv) {
    return near*far/(far-texture2D(zMap,uv).r*(far-near));
  }
  vec3 toView(vec2 uv, float z) {
    return vec3((uv-.5)*vec2(aspect,1.)*z*frustum,-z);
  }
  // Screen-space obscurance supplements the ray traced diffuse field, mainly
  // on curved furniture, piles of snow, ornaments and small moving objects.
  float occlusion(vec2 uv, float z){
    vec3 surface=toView(uv,z);
    vec3 grad=cross(dFdx(surface),dFdy(surface));
    vec3 n=grad*inversesqrt(max(dot(grad,grad),1.e-23));
    if(z>26.||progress>=.92||z<.075)return 1.;
    float radius=clamp(.073*z,.016,progress<.22?.61:.167);
    float base=noise(floor(v*screen))*6.283185;
    vec2 dir=vec2(cos(base),sin(base));
    float ao=0.;
    const float limit=.14;
    float count=8.+4.*hi;
    for(int i=0;i<12;i++){
      if(float(i)>=count)break;
      float ring=(float(i)+.51)/count;
      dir=mat2(-.73737,.67549,-.67549,-.73737)*dir;
      vec2 at=uv+dir*(max(1.38/screen.y,ring*radius/(z*frustum)))/vec2(aspect,1.);
      vec3 delta=toView(at,zAt(at))-surface;
      float len=length(delta);
      float elev=dot(delta,n)/max(.00025,len);
      ao+=clamp(elev-limit,0.,.78)*(1.-smoothstep(.19,1.23,len/radius));
    }
    return max(.54,1.-1.74*ao/count);
  }
  vec3 lens(vec2 uv, float dist){
    vec3 center=texture2D(source,uv).rgb;

    float size=clamp(abs(1.-focus/max(.009,dist))*aperture,0.,.019);
    if(size<.00075)return center;
    vec3 c=center;
    float count=1.;
    vec2 dir=vec2(0.,1.);
    for(int i=1;i<=16;i++){
      if(hi<.5&&i>8)break;
      dir=mat2(-.73737,.67549,-.67549,-.73737)*dir;
      vec2 s=dir*sqrt(float(i)/mix(8.,16.,hi))*size;
      vec3 value=texture2D(source,uv+s/vec2(aspect,1.)).xyz;
      float w=1.+min(2.,dot(value,vec3(.2126,.7152,.0722))*.73);
      c+=w*value;count+=w;
    }
    return c/count;
  }
  void main(){
    vec2 p=(v-.5)*vec2(aspect,1.);
    float r=length(p);
    float a=atan(p.y,p.x);
    float tunnel=smoothstep(.625,.664,progress)*(1.-smoothstep(.664,.717,progress));
    float turn=smoothstep(.626,.711,progress);
    float t=.7*time+turn*12.;
    float wave=sin(9.*r-t*2.)*cos(3.*a+t);
    float twist=tunnel*(.38+wave*.078)*exp(-r*1.7);
    vec2 rotate=mat2(cos(twist),sin(twist),-sin(twist),cos(twist))*p;
    vec2 uv=.5+rotate/vec2(aspect,1.)*(1.-tunnel*(.36+.19*wave));
    float z=zAt(uv);
    vec3 c=lens(uv,z)*occlusion(uv,z);
    vec3 halo=.48*texture2D(glare0,uv).rgb+.84*texture2D(glare1,uv).rgb+1.23*texture2D(glare2,uv).rgb;
    c+=halo*bloom;
    if(tunnel>0.){
      float rr=log(.015+r);
      float flow=a+rr*.89-t*.55;
      float streaks=pow(.5+.5*cos(flow*13.+sin(a*4.-t)*2.),12.);
      float ribbon=pow(.5+.5*cos(flow*5.+sin(a*3.+t)),22.);
      float dots=pow(max(0.,sin(t+rr*17.)),4.)*pow(max(0.,cos(flow*31.)),18.);
      vec3 filaments=(vec3(1.,.51,.114)*(.46*streaks+1.6*ribbon)+vec3(1.3,1.16,.65)*dots)*(.8+.24*wave);
      float mouth=progress<.664?smoothstep(.636,.659,progress):1.-smoothstep(.672,.704,progress);
      float apertureR=(progress<.664?mouth:1.-mouth)*(.56*aspect+.51);
      float gate=smoothstep(-.26,.12,apertureR-r+.03*wave);
      if(progress>=.664)gate=1.-gate;
      gate=max(gate,smoothstep(.653,.661,progress)*(1.-smoothstep(.67,.682,progress)));
      vec3 core=vec3(.022,.055,.12)+vec3(1.,.47,.128)*(.017/max(.009,r))*(.5+.32*wave);
      core+=vec3(.19,.084,.013)*(.7+.5*sin(flow*3.+t));
      c=mix(c,core,clamp(gate*tunnel*1.4,0.,1.))+filaments*tunnel;
    }
    c*=1.-cover*.82;
    c*=mix(1.,.58,grade);
    float vignette=smoothstep(.18,.79,length(v-.5));
    c*=1.-.43*vignette;
    vec3 result=film(c*exposure);
    result=mix(result,vec3(dot(result,vec3(.2126,.7152,.0722))),.046);
    result+=vec3(.0019,.0038,.008)*(1.-result);
    gl_FragColor=vec4(result,1.);
    #include <colorspace_fragment>
    gl_FragColor.rgb+=(noise(floor(v*screen)+fract(time)*267.)-.5)*.021;
  }`,cl=class{renderer;camera;screen=new c;passCamera=new g(-1,1,1,-1,0,1);quad;glow;composite;negative;half;hdr;constructor(e,t){this.renderer=e,this.camera=t,this.hdr=e.extensions.has(`EXT_color_buffer_float`);let n=this.hdr?lu:ee;this.negative=new se(1,1,{type:n,depthTexture:new ne(1,1,te)}),this.half=Array.from({length:3},()=>new se(1,1,{type:n,depthBuffer:!1})),this.glow=new U({vertexShader:al,fragmentShader:ol,depthTest:!1,depthWrite:!1,uniforms:{source:{value:null},texel:{value:new _},clipLight:{value:0}}}),this.composite=new U({vertexShader:al,fragmentShader:sl,depthTest:!1,depthWrite:!1,uniforms:{source:{value:this.negative.texture},zMap:{value:this.negative.depthTexture},glare0:{value:this.half[0].texture},glare1:{value:this.half[1].texture},glare2:{value:this.half[2].texture},frustum:{value:1},focus:{value:5},near:{value:t.near},far:{value:t.far},exposure:{value:1},aperture:{value:0},time:{value:0},aspect:{value:1},progress:{value:0},screen:{value:new _},cover:{value:0},grade:{value:0},bloom:{value:.3},hi:{value:1}}}),this.quad=new at(new l(2,2),this.glow),this.quad.frustumCulled=!1,this.screen.add(this.quad)}resize(e,t,n){let r=n===`ultra`?4:n===`high`?2:0;this.negative.samples!==r&&(this.negative.dispose(),this.negative.samples=r),this.negative.setSize(e,t),this.half.forEach((n,r)=>n.setSize(Math.max(1,e>>r+1),Math.max(1,t>>r+1))),this.composite.uniforms.screen.value.set(e,t),this.composite.uniforms.aspect.value=e/t}start(){this.renderer.setRenderTarget(this.negative)}finish(e,t){let{renderer:n,composite:r,glow:i,quad:a}=this;a.material=i;let o=this.negative;for(let e=0;e<3;e++){let t=this.half[e];i.uniforms.source.value=o.texture,i.uniforms.clipLight.value=+(e===0),i.uniforms.texel.value.set((1+e*.36)/o.width,(1+e*.36)/o.height),n.setRenderTarget(t),n.render(this.screen,this.passCamera),o=t}let s=e.p,c=r.uniforms,l=D(.485,.62,s)*(1-D(.656,.698,s)),u=D(.677,.737,s)*(1-D(.859,.91,s));c.progress.value=s,c.focus.value=t,c.near.value=this.camera.near,c.frustum.value=2/this.camera.projectionMatrix.elements[5],c.time.value=e.t,c.cover.value=0,c.grade.value=u*(1-e.litAt.filter(e=>e>=0).length*.17),c.exposure.value=.92+.13*D(.28,.413,s),c.aperture.value=e.reduce?2e-4:43e-5+.0072*l+4e-4*u,c.bloom.value=this.hdr?.32+.075*l:.18,c.hi.value=+(e.quality===`ultra`),a.material=r,n.setRenderTarget(null),n.render(this.screen,this.passCamera)}dispose(){this.negative.dispose(),this.half.forEach(e=>e.dispose()),this.glow.dispose(),this.composite.dispose(),this.quad.geometry.dispose()}},ll=`
  varying vec3 color;
  varying float power,star;
  void main(){
    vec2 p=gl_PointCoord*2.-1.;
    float d=length(p);
    if(d>1.) discard;
    float a=exp(-d*d*13.)*.92+exp(-d*3.)*.43;
    a+=star*exp(-abs(p.x*p.y)*61.)*pow(1.-d,2.);
    gl_FragColor=vec4(color,power*a);
  }`,ul=`uniform float clock,viewH,pixel,quiet,progress,aspect,party;
varying vec3 color;varying float power,star;
const vec3 amber=vec3(1.,.51,.112),ivory=vec3(1.,.861,.596),blue=vec3(.39,.677,1.);
const float TAU=6.28318530718;
`;function dl(){let e=k(1532),t=new c,n=new tt,r={progress:{value:0},aspect:{value:1},party:{value:0}},i=cr(t,function(e){let t=1200,n=dn(t,510,e=>{e.font=`500 497px "Cormorant Garamond",serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.lineWidth=2,e.strokeStyle=`#fff`,e.fillStyle=`#fff`,e.fillText(`2027`,t/2,224,1160),e.strokeText(`2027`,t/2,224,1160)}).getContext(`2d`).getImageData(0,0,t,510).data,r=t,i=0,a=0,o=510,s=[],c=[];for(let e=0;e<n.length/4;e++){let l=4*e+3;if(n[l]<130)continue;let u=e%t,d=Math.floor(e/t);r=Math.min(r,u),i=Math.max(i,u),o=Math.min(o,d),a=Math.max(a,d),s.push(e),n[l+12]&&n[l-12]&&n[l+12*t]&&n[l-12*t]||c.push(e)}let l=[],u=[];for(let n=0;n<25700;n++){let d=n%5==0,f=d?c:s,p=f[Math.floor(e()*f.length)]??0;l.push((p%t-(r+i)*.5)/(i-r),((o+a)*.5-Math.floor(p/t))/(i-r),(d?e():.88+e()*.12)-.5),u.push(e(),e(),e(),+!!d)}return G(l,{randoms:[u,4]})}(e),ul+`
    attribute vec4 randoms;
    void main(){
      vec4 r=randoms;
      float k=smoothstep(.86+r.y*.052,.975+r.y*.024,progress);
      float a=TAU*(r.x+1.1*(1.-k))+.14*clock;
      float w=min(.72,aspect*.84);
      float z=position.z;
      float center=aspect<1.?.564:(aspect>1.91?.634:.545);
      vec2 target=vec2(position.x*w*2.,position.y*w*2.+center);
      target.x+=z*w*(.023+.008*sin(clock*.56));
      target.y+=z*.022;
      target+=vec2(sin(a),cos(a))*.0018;
      vec2 from=vec2(cos(a)*aspect,sin(a))*(.22+r.z*1.12);
      vec2 p=mix(from,target,k);
      p.x/=aspect;
      gl_Position=vec4(p,-z,1.);
      gl_PointSize=clamp((1.45+pow(r.x,6.)*3.)*w*viewH/362.,1.45,14.);
      if(r.y>.996)gl_PointSize*=3.2;
      power=(.46+.33*r.y+.31*r.w)*smoothstep(.866,.906,progress)*(.82+.24*sin(clock*(1.+r.z*1.8)+r.y*108.));
      color=mix(amber,ivory,r.z)*mix(1.02,2.38,r.w);
      star=r.y>.986?1.6:.04;
    }`,ll,r),a=[];for(let t=0;t<6300;t++)a.push(e(),e(),e());let o=cr(t,G(a),ul+`
    void main(){
      float t=smoothstep(.598,.762,progress);
      vec3 u=position;
      float s=fract(u.x*4.+.042*clock+2.6*t);
      float angle=u.y*TAU+2.7*t+1.8*s+clock*(.07+.18*u.x);
      float rad=(.038+s*s*1.5)*(.13+.94*u.z);
      vec2 p=vec2(cos(angle),sin(angle))*rad;
      float gather=smoothstep(.635,.694,progress);
      p*=mix(.65,1.58,gather);
      p.x/=aspect;
      gl_Position=vec4(p,.01,1.);
      gl_PointSize=(2.+16.*pow(s,4.)+pow(u.y,11.)*12.)*pow(viewH/800.,.74);
      star=step(.73,u.z);
      power=(1.-pow(2.*s-1.,4.))*(.28+u.y*1.2)*smoothstep(.591,.661,progress)*(1.-smoothstep(.662,.75,progress));
      color=mix(amber,ivory,u.y)*1.92;
    }`,ll,r),s=cr(t,G(a.slice(0,3600)),ul+`
    void main(){
      vec3 u=position;
      float t=clock*(.3+u.x*.5);
      float k=fract(u.y-t*.034);
      vec2 p=vec2(u.x*2.-1.+sin(t+u.z*82.)*.048,k*2.-1.);
      gl_Position=vec4(p,.01,1.);
      gl_PointSize=(1.9+u.z*u.z*6.+pow(u.z,47.)*18.)*pow(viewH/800.,.71);
      star=step(.96,u.z);
      float mask=smoothstep(.02,.21,k)*(1.-smoothstep(.9,1.,k));
      float shape=smoothstep(.03,.91,abs(p.x)+p.y*.2);
      float peak=smoothstep(.695,.8,progress);
      power=(.14+.27*abs(sin(t+u.x*53.)))*mask*(.13+shape)*(.22+.78*peak);
      color=mix(blue,ivory,step(.39,u.z))*1.41;
    }`,ll,r),l=cr(t,function(e){let t=[],n=[],r=[];for(let i=0;i<14;i++){let a=(i%2==0?-1:1)*(.49+.44*e()),o=-.12+e()*.994,s=86+Math.floor(e()*92),c=e(),l=.21+.29*e();for(let u=0;u<s;u++){let d=j*(u/s+.008*e()),f=(.33+.67*Math.sqrt(e()))*l,p=e(),m=e();for(let e=0;e<13;e++)t.push(a,o,i*.643),n.push(Math.cos(d)*f,Math.sin(d)*f,c,e/13),r.push(m,p)}}return G(t,{motion:[n,4],rng:[r,2]})}(e),ul+`
    attribute vec4 motion;
    attribute vec2 rng;
    void main(){
      float age=party-position.z;
      float s=mod(age,9.)-.25*motion.w-.063*rng.y;
      float t=clamp(s,0.,2.);
      float blast=1.-exp(-t*3.);
      vec2 v=motion.xy;
      float damp=min(1.,aspect*1.52);
      vec2 p=position.xy+vec2(v.x/aspect,v.y)*blast*damp;
      p.y-=t*t*(.095+rng.x*.046);
      float f=1.-smoothstep(.33+rng.x*.51,1.08+rng.x*.96,t);
      star=step(.91,rng.y);
      color=mix(mix(amber,ivory,rng.x),mix(vec3(1.,.14,.135),blue,step(.65,motion.z)),step(.47,motion.z));
      power=step(.0,age)*step(.0,s)*f*(1.-motion.w)*(.45+.44*rng.y+.11*sin(rng.x*71.+t*22.));
      gl_Position=vec4(p,.0,1.);
      gl_PointSize=clamp((3.2+6.6*rng.x+8.*star)*(1.-.7*motion.w)*viewH/830.,1.8,27.);
    }`,ll,r),u=cr(t,G(a.slice(0,1350)),ul+`
    varying float angle,bend;
    void main(){
      float age=party-position.z*3.1;
      float t=mod(age,6.);
      angle=position.x*11.+t*(1.+5.*position.z);
      bend=.17+.83*abs(cos(t*5.+position.x*31.));
      float y=1.35-(.28+position.y*.25)*t;
      float x=(position.x-.5)*2.1+.14*sin(t*1.3+position.y*53.);
      gl_Position=vec4(x,y,0.,1.);
      color=mix(amber,blue,step(.55,position.x*position.z));
      if(position.y<.27)color=vec3(.82,.09,.16);
      color*=.81+bend*.91;
      power=step(0.,age)*(.36+.51*abs(x))*(1.-smoothstep(5.,6.,t));
      gl_PointSize=(7.+position.z*15.)*viewH/830.;
    }`,`
    varying float angle,bend,power;
    varying vec3 color;
    void main(){
      vec2 p=gl_PointCoord-.5;
      float s=sin(angle),c=cos(angle);
      vec2 q=mat2(c,s,-s,c)*p;
      if(abs(q.x)>.17*bend||abs(q.y)>.433)discard;
      gl_FragColor=vec4(color,power);
    }`,r,!1);for(let e of[i,s,o,l,u])e.material.depthTest=!1;return{stage:t,paint(e,a,c){a.p<.326||(r.progress.value=a.p,r.aspect.value=c,r.party.value=a.party,s.visible=!0,o.visible=a.p>.591&&a.p<.75,i.visible=a.p>.865,l.visible=a.party>=0&&a.p>.926,u.visible=l.visible&&!a.reduce,i.geometry.setDrawRange(0,a.quality===`ultra`?25700:a.quality===`medium`?14700:21e3),e.autoClear=!1,e.render(t,n),e.autoClear=!0)}}}var eu=[M(-.026,1.883,.456),M(-.324,1.352,.602),M(.332,1.29,.608),M(-.489,.722,.74),M(.489,.691,.732)],tu=P(0xffcb76,.21,.76),nu=`
  varying vec3 n;
  uniform float power,tap,time,hover,index;
  vec3 ray(vec2 uv) {return vec3(uv,sqrt(max(0.,1.-dot(uv,uv))));}
  void main(){
    vec3 normal=normalize(n);
    vec2 p=normal.xy;
    float r=length(p);
    float a=atan(p.y,p.x);
    vec3 cold=vec3(.034,.12,.258);
    vec3 glow=vec3(1.,.51,.114);
    vec3 base=mix(cold,vec3(.91,.182,.014),power);
    float rim=pow(1.-abs(normal.z),2.3);
    vec3 c=base*(.22+.61*smoothstep(-.8,1.,p.y));
    c+=mix(vec3(.13,.5,1.),glow,power)*rim;
    float flare=pow(max(dot(normal,normalize(vec3(-.43,.68,.77))),.0),39.);
    c+=vec3(.64,.83,1.)*flare*1.72;
    float swirl=sin(a*8.+time*.74);
    float band=1.-smoothstep(.007,.036,abs(r-.866-swirl*.012));
    c+=mix(vec3(1.,.68,.22),vec3(1.,.81,.42),power)*band;
    float disk=1.-smoothstep(.007,.024,abs(r-.764));
    c+=vec3(1.,.84,.61)*disk*.4;
    float sparkle=pow(.5+.5*cos(a*24.+time*.64),4.);
    c+=vec3(1.,.85,.61)*sparkle*exp(-abs(r-.68)*63.);
    float core=.31+.40*pow(.5+.5*cos(a*4.),4.)+.186*pow(.5-.5*cos(a*4.),8.);
    float w=core*(.87+.085*sin(time*2.35+index*2.)+.105*hover);
    float star=1.-smoothstep(w-.036,w+.029,r);
    vec3 light=mix(vec3(.92,1.27,1.62),vec3(1.43,1.09,.697),power);
    c+=light*(star*(1.64+2.6*power)+exp(-r*4.)*(.46+power*3.1));
    c+=glow*(tap*2.1+hover*.18);
    gl_FragColor=vec4(c,1.);
  }`,ru=new b(4808581),iu=new b(0xb78a58),au=new b(529706),ou=new b(0xaccaff),su=new b(0xffdaae),cu=new b(0xfff0d7);function r(e,t){let n=new re({canvas:e,context:t,alpha:!1,antialias:!1,powerPreference:`high-performance`});n.setPixelRatio(1),n.info.autoReset=!1,n.shadowMap.enabled=!0,n.shadowMap.type=1,n.shadowMap.autoUpdate=!1;let r=new c,i=new o(54,1,.006,165),a=new en(4808581,.036);r.fog=a;let p=new cl(n,i),m=function(e){let t=N(e),n=new ur,r=function(e){let t=I(e,new s(130,48,20),new U({side:1,depthWrite:!1,uniforms:sr,vertexShader:`
    varying vec3 vD;
    void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:lr+`
    varying vec3 vD;
    float hash(vec2 p){vec3 p3=fract(p.xyx*vec3(.1031,.103,.0973));p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
    float noise(vec2 p){
      vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
      return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
    }
    void main(){
      vec3 d=normalize(vD);
      float y=max(0.,d.y);
      vec3 col=mix(vec3(.096,.174,.315),vec3(.004,.012,.039),smoothstep(-.1,.61,y));
      vec2 q=d.xz/(y+.18)*1.6+clock*.002;
      float c=noise(q)*.55+noise(q*2.15)*.27+noise(q*5.2)*.13+noise(q*12.7)*.05;
      col*=.54+c;
      col+=vec3(.02,.04,.095)*smoothstep(.42,.85,c);
      vec2 grid=d.xy*122.;
      float star=hash(floor(grid));
      float dist=length(fract(grid)-.5);
      if(star>.984) col+=smoothstep(.16,0.,dist)*vec3(.6,.65,.9)*(.7+.24*sin(star*500.+clock))*smoothstep(.08,.38,y);
      gl_FragColor=vec4(col,1.);
    }`}));t.renderOrder=-10,t.frustumCulled=!1;let n=k(33),r=[],i=[];for(let e=0;e<10900;e++)r.push(n()*36-18,n()*14,n()*38-6),i.push(.003+n()**2*.037,.32+n()*.92,n()*j,n());let a=cr(e,G(r,{fall:[i,4]}),lr+`
    attribute vec4 fall;
    varying float alpha, theta, rim;
    varying vec3 hue;
    void main(){
      float t=clock*fall.y;
      vec3 p=position;
      p.y=mod(p.y-t,14.);
      p.x+=sin(t*.72+fall.z)*.58+sin(t*.36+position.y)*.65+t*.09;
      p.x=mod(p.x+18.,36.)-18.;
      p.z+=cos(t*.65+fall.z*17.)*.45;
      vec4 mv=modelViewMatrix*vec4(p,1.);
      float z=max(.001,-mv.z);
      float dia=fall.x*viewH*projectionMatrix[1][1]*.5/z;
      rim=1.-smoothstep(.55,3.8,z);
      float size=clamp(dia+rim*viewH*.043,1.3,viewH*.105);
      gl_PointSize=size;
      theta=t+fall.z;
      float warm=smoothstep(.3,0.,abs(p.x*.25+1.5))*.5;
      hue=mix(vec3(.75,.86,1.),vec3(1.,.72,.38),warm);
      alpha=(.51+.42*fall.w)*smoothstep(.12,1.,z)*(1.-smoothstep(15.,32.,z))*
        smoothstep(.18,.5,p.y)*smoothstep(.5,1.3,p.z)*clamp(dia/size,.17,1.)*(1.-.6*rim);
      gl_Position=projectionMatrix*mv;
    }`,`
    varying float alpha,theta,rim;varying vec3 hue;
    void main(){
      vec2 p=gl_PointCoord*2.-1.;
      float r=length(p);
      if(r>1.) discard;
      float k=.79+.1*sin(6.*atan(p.y,p.x)+theta);
      float s=mix(1.-smoothstep(.15,k,r),.72*(1.-smoothstep(.68,1.,r)),rim);
      gl_FragColor=vec4(hue,s*alpha);
    }`,{},!1);return(e,n)=>{t.position.copy(n.position),a.geometry.setDrawRange(0,e.quality===`ultra`?10900:e.quality===`high`?8600:5700)}}(t);(function(e){let t=new l(70,50,336,244);t.rotateX(-A*.5),t.translate(0,0,9);let n=t.attributes.position,r=[];for(let e=0;e<n.count;e++){let t=n.getX(e),i=n.getZ(e),a=Math.abs(t-ai(i)),o=.43*Math.sin(t*2+i)+.41*Math.cos(t-i*2.7)+.22*Math.sin(i*3.1+t*4.4),s=D(1.19,2.52,a+o*.17)*D(.1,2.5,i),c=.046+(.34+o*.127)*s+si()*.018+.013*o;n.setY(e,c);let l=1-.48*s-.16*o,u=.47*l,d=.52*l,f=.66*l;for(let[e,,n]of oi){let r=(t-e)**2+(i-n)**2,a=2.3/(1+.24*r)**2,o=1-.88*Math.exp(-r*3);u=(u+a*2.56)*o,d=(d+a*.69)*o,f=(f+a*.15)*o}let p=Math.exp(-.32*(t*t+(i-1.6)**2));r.push(u+p*3.7,d+p,f+p*.22)}t.setAttribute(`color`,new ie(r,3)),t.computeVertexNormals();let i=I(e,t,P(0xe4eeff,.79,0,{vertexColors:!0,bumpMap:er(tr(402,512,.86),20,15,!0),bumpScale:.011}));i.receiveShadow=!0})(t),ia(t,n,0,0,0,!0,120),ia(t,n,-25,-7,.42,!1,3),ia(t,n,22.5,8,-1.24,!1,32),ia(t,n,-19,11,1.32,!1,71);let i=function(e,t){let n=N(e);for(let e=0;e<3;e++){let t=2.72-.37*e;L(n,di,0,.08+.14*e,t/2,3.64-e*.18,.164,t),L(n,w,0,.159+.14*e,t-.035,3.65-e*.18,.038,.083)}L(n,di,0,.472,.92,3.22,.06,1.94);for(let e of[-1,1]){L(n,w,e*1.14,1.785,.15,.41,2.65,.44);for(let t=0;t<8;t++)L(n,ui,e*1.17,.65+t*.32,.23,.46,.306,.37);L(n,ea,e*.894,1.76,.04,.11,2.61,.21),L(n,J,e*.85,1.76,.154,.018,2.6,.016);let r=e*1.6;L(n,q,r,1.8,1.53,.085,2.61,.085),y(n,q,[r,1.07,2.65],[r,1.43,1.59],.046);for(let e=0;e<5;e++)y(n,q,[r,.15+.069*e,2.64-.2*e],[r,1.07+.069*e,2.64-.2*e],.031);let i=-e*1.05;H(n,q,[[r,2.24,1.51],[r+.098*i,2.56,1.51],[r+.31*i,2.8,1.51],[r+.59*i,2.915,1.51]],.035),B(n,q,e*1.19,2.23,.56,[[0,-.28],[.15,-.2],[.07,-.18],[.08,.22],[.17,.22],[0,.37]],8),z(n,li,e*1.19,2.23,.56,.117,.37,.14,8),t.add(e*1.19,2.23,.76,1.73,0xffab44,1.08,.14,.27)}L(n,ta,0,2.81,.06,1.68,.54,.24),L(n,F(0xffbd62,1.1),0,2.81,.2,1.56,.36,.04);for(let e=-3;e<=3;e++)L(n,ea,e*.217,2.81,.23,.025,.4,.056);L(n,q,0,3.07,.92,3.86,.21,2.04),L(n,J,0,3.09,1.96,3.88,.036,.035),L(n,K,0,3.2,.95,3.91,.132,2.08,.06);for(let e=-1;e<=1;e++){let r=e*1.24;dr(n,t,H(n,q,[[r-.62,3.08,1.988],[r,2.79,1.99],[r+.62,3.08,1.988]],.013),17,.92)}C(n);let r=N(e,-.858,.497,.022);L(r,ta,.855,1.044,0,1.71,2.093,.165);for(let e of[0,1]){let t=(e+.5)*1.71/2;for(let[e,n]of[[.385,.49],[1.35,1.23]]){L(r,ea,t,e,.088,.701,n,.06,.025);for(let i of[-1,1])L(r,J,t+.307*i,e,.123,.012,n-.072,.014),L(r,J,t,e+(n*.5-.036)*i,.123,.618,.013,.014)}}y(r,J,[1.603,.81,.21],[1.603,1.38,.21],.032);for(let e of[.81,1.38])y(r,J,[1.603,e,.08],[1.603,e,.21],.024);let i=P(1458477),a=P(9838632,.38,.16);for(let e=0;e<60;e++){let t=e/60*j;R(r,i,.85+.321*Math.cos(t),1.39+.32*Math.sin(t),.16,.116,.067,.087).rotation.z=t+.62,e%4==0&&R(r,e%8?J:a,.85+.321*Math.cos(t),1.39+.32*Math.sin(t),.238,.043)}for(let e of[-1,1])R(r,a,.85+e*.098,1.68,.252,.113,.081,.055).rotation.z=e*.48,L(r,a,.85+e*.053,1.556,.251,.07,.204,.039).rotation.z=e*.37;return C(r),r}(t,n),a=N(t);for(let e of oi)aa(a,n,...e);oa(a,-6.23,11,1.16),oa(a,2.81,10.5,-1.52),oa(a,-.94,20.66,-1.26);for(let e of[1,-1])for(let t=0;t<18;t++){let n=t+3;R(a,K,ai(n)+e*(2.9+.3*Math.sin(n*.4)),.24,n,1.05,.29+si()*.16,.98)}C(a,!1);for(let[e,[r,i,a]]of[[-4.3,3.4,5.4],[4.6,2.8,6.2],[6.8,4,4.1],[-8.75,2,6.5],[-9,12.3,7.3],[4,14.7,7.8],[-1.28,19.5,5.2],[-11.3,19.5,6.3],[-13.65,11.3,8.2],[-15,5,7.2],[-14,-.3,4],[-12.5,-5.7,7.4],[-13.4,20.3,7.2],[8,8,7.5],[1.4,21.6,8.2]].entries())if(ri(t,r,.18,i,a,a*(.243+si()*.084),12+e,!0,e>7?.68:.88),x(t,r,.41,i,a*.78,a*.7),e===0||e===1||e===6||e===4)for(let e=0;e<124;e++){let t=.1+.78*e/124,o=39*t,s=a*.295*(1.04-t);n.add(r+Math.cos(o)*s,.13+a*t,i+Math.sin(o)*s,.42,0xffbf6a,2.53,.55,e%5==0?1:.13)}for(let[e,[n,r,i]]of[[-8.8,19.7,9.3],[-6.4,7,8.2],[1.6,14.7,9.7],[-13.2,2.6,9.4],[8,2,10],[-13,14.5,9.9]].entries())ii(t,n,r,i,e+41);let o=N(t);for(let e=0;e<3;e++){let t=20.6-e*6.3,r=ai(t);dr(o,n,H(o,q,[[r-6,6.8,t-.45],[r-3,5.8,t],[r,5.36,t],[r+3,5.7,t],[r+6,6.5,t+.3]],.013),41,1.35)}return n.finish(t),{root:t,lights:[ir(e,0xffae58,24,8,0,2.72,1.35),ir(e,0xffb565,22,10,-.95,3.41,16.9),ir(e,0xffb45c,22,9,-2.25,3.41,7.85)],update(e,n){t.visible=e.p<.326,t.visible&&(r(e,n),i.rotation.y=1.61*D(.205,.251,e.p))}}}(r),g=function(e){let t=N(e,0,.5,0),n=new ur,r=function(e,t){let n=N(e),r=P(6583408),i=P(0xbeada0);L(n,P(7829369,.64),0,-.055,-1.55,3.8,.108,3.6),L(n,is,0,2.856,-1.5,3.9,.2,3.2);for(let e of[-1,1])L(n,i,1.81*e,1.34,-1.53,.21,2.81,3.25),L(n,r,1.68*e,.58,-1.55,.06,1.16,3.21),L(n,Q,1.66*e,1.17,-1.55,.08,.063,3.21),L(n,i,1.24*e,1.405,-3,1.3,2.81,.18),L(n,us,.629*e,1.1,-2.889,.103,2.29,.135),L(n,$,.562*e,1.095,-2.824,.017,2.203,.024);L(n,i,0,2.47,-3,1.27,.61,.18),L(n,us,0,2.196,-2.87,1.35,.122,.11),L(n,X(6957607,2,3),0,.015,-1.52,1.46,.03,2.98);for(let e of[-1,1])L(n,$,e*.642,.031,-1.52,.022,.005,2.98);z(n,$,0,2.72,-1.44,.264,.05),z(n,ds,0,2.67,-1.44,.23,.06),t.add(0,2.62,-1.44,1,0xffd099,.72),C(n,!0,!0);let a=N(e,.557,0,-2.92);L(a,us,-.557,1.078,0,1.117,2.147,.128);let o=P(5449499,.45);for(let[e,t,n]of[[.846,.651,.463],[.846,.981,1.461]])L(a,o,-.557,n,.064,e,t,.025,.02),uc(a,e-.064,t-.063,-.557,n,.09,$,.017);return z(a,$,-.557,1.52,.11,.029,.03).rotation.x=A/2,y(a,$,[-1.02,1,.08],[-1.02,1,.19],.029),L(a,$,-.967,1,.189,.171,.035,.041,.013),C(a),a}(t,n);(function(e,t){let n=N(e);L(n,as,1,-.05,-8.34,4.2,.085,10.82);let r=P(0xf9f6f1,.29,.04,{map:eo(`marble`,1.33,3.5)});r.name=`polished`,ln(n,r,1,0,-8.34,4.2,10.82).rotation.x=-A/2,L(n,Q,0,2.81,-7.08,3.8,.16,8.14);for(let e of[-1,1]){let t=N(n,e*.82,0,-6.14);t.rotation.y=-e*A/2,e===1?(L(t,is,-.84,1.38,-.085,4.69,2.76,.17),L(t,Q,-.84,.064,.022,4.69,.13,.044),L(t,Q,-.84,2.644,.022,4.69,.157,.052),el(n,.84,-3.95)):(L(t,is,0,1.38,-.085,6.18,2.76,.17),L(t,Q,0,.062,.025,6.18,.128,.05),L(t,Q,0,2.655,.028,6.18,.15,.064));let r=e===-1?[[.6,2.47],[-2.47,1.07]]:[[-.184,1.11],[-2.43,1.286]];for(let[e,n]of r)uc(t,n-.061,.58,e,.48,.024),uc(t,n-.061,1.435,e,1.662,.024),L(t,Q,e,.853,.028,n+.036,.032,.031);for(let n of e===1?[.917,-1.302]:[-1.284,2.379])dc(t,n,0,0,e);for(let n of e===1?[.273,-2.46,-2.61,-2.756]:[-1.992])L(t,Q,n,.98,.046,.138,.134,.042,.012),L(t,n===-2.756?ac:Q,n,.98,.074,.098,.097,.022,.012)}for(let e of[-3.88,-5.51,-7.19,-8.85])z(n,Q,0,2.729,e,.11,.023),z(n,ds,0,2.714,e,.083,.014),t.add(0,2.692,e,.67,0xffdba8,.58,.02,0);C(n,!0,!0)})(t,n),function(e){let t=N(e,.76,0,-12.188),n=new ur;(function(e){let t=N(e,1.289,0,-.726);t.rotation.y=-A/2;let n=P(2633270,.38,.37),r=P(4344146,.31,.51),i=P(1119516,.47);L(t,n,0,1.013,0,.98,1.975,.586,.031),L(t,i,0,1.023,.298,.968,1.936,.023),L(t,i,0,.039,0,.904,.078,.515,.011);for(let e of[-1,1]){for(let[n,a]of[[1.207,1.395],[.706,.414]])L(t,r,e*.242,a,.342,.473,n,.084,.021),L(t,i,e*.019,a,.384,.016,n-.03,.01,.004);y(t,ls,[e*.049,.914,.421],[e*.049,1.599,.421],.012);for(let n of[.921,1.59])y(t,ls,[e*.049,n,.38],[e*.049,n,.421],.014)}L(t,i,-.225,1.406,.386,.146,.204,.011,.005);for(let e=0;e<3;e++)L(t,F(9691135),-.254+.026*e,1.457,.393,.013,.008,.003);L(t,rc,.296,1.739,.388,.133,.182,.005).rotation.z=.082,R(t,ic,.298,1.81,.397,.016,.016,.008);for(let e=0;e<3;e++)L(t,tc,.298,1.694+e*.021,.392,.078-e*.019,.004,.002);L(t,Q,0,2.391,-.011,1.006,.662,.561,.007),x(t,0,0,0,1.44,.95),C(t)})(t),nl(t,n,.04,-1.51,3.29);let r=N(t);L(r,Q,.39,2.818,.146,4.37,.17,4.134),L(r,is,1.7,1.4,.373,.21,2.8,3.88),L(r,is,-1.66,1.4,-.663,.14,2.8,1.91),L(r,is,1.603,1.4,2.99,2.96,2.8,.22);for(let[e,t,i]of[[-.31,1.917,.02],[.028,1.67,.18],[.17,2.114,-.065]])rl(r,n,e,t,i);B(r,Q,0,0,0,[[.25,.04],[.15,.086],[.095,.139],[.081,.46],[.14,.616],[.19,.66],[.22,.687],[.56,.69],[.63,.713],[.646,.742],[.652,.759],[.63,.77],[0,.77]],52),z(r,$,0,.746,0,.652,.008,.652,56),z(r,oc,0,.77,0,.638,.014,.638,56),x(r,0,0,0,1.93,1.72);for(let e of[-1.35,.96,3.14]){let t=N(r,Math.sin(e)*.796,0,Math.cos(e)*.796);t.rotation.y=e;for(let e of[-1,1])for(let n of[-1,1])y(t,Q,[e*.207,.015,n*.212],[e*.188,.469,n*.182],.018,.032),x(t,e*.204,0,n*.21,.19,.19);L(t,ss,0,.47,0,.472,.119,.495,.056);let n=L(t,ss,0,.757,.216,.512,.59,.109,.05);n.rotation.x=.175;for(let e=0;e<9;e++){let n=.586+e*.048;for(let e of[-1,1])R(t,$,e*.218,n,.24+.175*(n-.757),.01)}for(let e of[-.127,0,.127])for(let n of[.684,.84])R(t,ac,e,n,.275+.167*(n-.74),.012);x(t,0,0,0,.916,.876)}let i=N(r,-.19,0,.83);i.rotation.y=-.23;for(let e of[-1,1])L(i,Q,.19*e,.044,.024,.048,.077,.627,.011),L(i,Q,.19*e,.413,.055,.048,.829,.064,.011).rotation.x=.26;for(let e of[.68,.787])L(i,Q,0,e,.07+e*.17,.42,.074,.037,.009);L(i,Q,0,.459,.028,.41,.035,.304,.008),L(i,Q,0,.221,-.077,.41,.032,.31,.009);for(let e of[-.32,.32])z(r,Q,e,.789,.133,.137,.021,.144),z(r,$,e,.798,.133,.144,.005),z(r,ic,e,.847,.111,.056,.099),R(r,ds,e,.926,.111,.016,.041,.016),n.add(e,.926,.111,.414,0xffb245,.92);z(r,$,0,.844,-.073,.085,.13,.105),C(r,!0,!0),ri(t,0,.896,-.073,.446,.173,32,!1),n.finish(t)}(t);let{room:i,tree:a}=function(e){let t=N(e,cc.x,0,cc.z);t.rotation.y=A/2;let n=new ur,r=N(t),i=P(0xd6c6b7,.84,0,{normalMap:eo(`mineral`,3,2,!0),normalScale:new _(.11,.11)}),a=P(0xffead5,.45,0,{map:eo(`oak`,1.25,1.85)});a.name=`ash`,ln(r,a,-.035,.001,-2.954,4.025,5.67).rotation.x=-A/2,L(r,Q,0,2.812,-2.898,4.2,.18,5.99),L(r,i,1.816,1.38,-3.02,.16,2.78,5.67),L(r,Q,1.716,.072,-3.02,.058,.144,5.67),L(r,i,-2.04,1.38,-2.94,.15,2.78,5.813),L(r,Q,-1.953,.066,-2.942,.054,.132,5.77),L(r,i,-1.458,1.38,-5.734,1.18,2.78,.156),L(r,Q,-1.433,.069,-5.639,1.21,.138,.034),nl(t,n,.46,-5.744,2.622);let o=N(r,1.709,0,-2.696);o.rotation.y=-A/2,L(o,oc,0,1.58,0,3.41,2.24,.062),L(o,Q,0,.46,.188,3.6,.366,.411,.013);for(let e=0;e<6;e++){let t=(e-2.5)*.597;L(o,rc,t,.458,.403,.59,.35,.042,.008);for(let n=0;n<17;n++){let r=n/16*.575-.287,i=Math.min(.451,2*(.301-Math.abs(r))/.72);L(o,Q,t+r,.457,.426,.018,i,.012).rotation.z=e%2?.69:-.69}}L(o,cs,0,1.589,.097,1.82,1.04,.113,.029),L(o,ec,0,1.589,.159,1.779,1.001,.012,.006),L(o,ds,0,.283,.178,3.43,.009,.017),x(o,0,0,.251,5.4,1.211);for(let e of[[-1.383,1.884],[-1.655,2.219]])rl(r,n,1.348,e[1],e[0]-2.59);{let e=r;{let t=N(e,1.442,.651,-4.051);t.rotation.y=-.88,t.scale.setScalar(.87);let n=P(0xd29b79),r=X(0xfdf2df);for(let e of[-1,1])R(t,cs,.067*e,.045,.02,.061,.05,.104),z(t,ac,.061*e,.14,0,.048,.18);B(t,ic,0,0,0,[[.158,.136],[.146,.23],[.121,.443],[.109,.492],[.065,.532],[0,.54]]),z(t,r,0,.14,0,.16,.049),L(t,Q,0,.31,.139,.031,.34,.038,.015);for(let e=0;e<4;e++)R(t,$,-.022,.234+.058*e,.155,.011);for(let e of[-1,1]){let n=R(t,ic,.119*e,.408,.051,.056,.125,.061);n.rotation.x=-.58,n.rotation.z=e*.29,R(t,r,.154*e,.335,.106,.064,.04,.05),R(t,ac,.152*e,.324,.132,.046)}R(t,n,0,.568,.021,.093,.106,.097),R(t,r,0,.509,.097,.094,.1,.049);for(let e=-4;e<=4;e++)R(t,r,e*.018,.486+.015*Math.abs(e),.138,.023,.09,.028);for(let e of[-1,1])R(t,cs,e*.036,.591,.11,.009);R(t,n,0,.561,.135,.022),z(t,r,0,.642,.012,.123,.051),y(t,ic,[0,.654,0],[.103,.767,-.065],.119,.053),y(t,ic,[.103,.767,-.065],[.2,.597,-.054],.066,.013),R(t,r,.202,.596,-.05,.037),y(t,$,[-.152,.02,.155],[-.152,.53,.155],.01),R(t,$,-.152,.535,.155,.026)}}for(let[e,t]of[.113,.188,.139].entries()){let r=1.46-e*.093;z(o,ss,r,.643+t*.5,.23,.051,t),R(o,ds,r,.676+t,.23,.017,.041,.017),n.add(1.46,.676+t,r-2.696,.39,0xffb55e,.87,.28)}let c=N(r,-1.478,0,-2.29);c.rotation.y=A*.5;let l=X(1593685,3,2),d=X(4289908);L(c,l,0,.278,0,2.98,.342,.97,.125),L(c,l,0,.625,-.371,2.958,.695,.27,.11);for(let e of[-1,1]){L(c,l,1.394*e,.51,.061,.209,.509,.868,.092);for(let t of[-1,1])z(c,$,1.32*e,.08,.347*t,.048,.16);L(c,e<0?ss:tc,e*1.065,.748,-.03,.47,.45,.181,.085).rotation.set(-.162,.45*e,e*.22)}for(let e=-1;e<=1;e++){let t=.857*e;L(c,l,t,.477,.121,.85,.207,.773,.079),L(c,l,t,.757,-.163,.849,.502,.245,.097).rotation.x=-.24,y(c,d,[t-.38,.499,.51],[t+.38,.499,.51],.008)}x(c,0,0,0,4.412,1.71),L(r,X(0xc9bca5,4,3),-.647,.016,-2.467,2.06,.026,3.13,.015);for(let e=0;e<2;e++)L(r,ss,-.647,.03,-2.467+(e-.5)*2.942,2.05,.004,.047);for(let e of[-.936,-2.49,-4.112])z(r,$,0,2.717,e,.096,.026),z(r,ds,0,2.694,e,.064,.018);return C(r,!0,!0),n.finish(t),function(e){let t=N(e,-.993,0,-4.664);t.rotation.y=.076;let n=P(2633270,.38,.38),r=P(7567490,.34,.68),i=X(1974824,3,7),a=P(1317148,.64);for(let e of[-1,1]){for(let n of[-.57,.607])L(t,a,.285*e,.039,n,.085,.075,.119,.016);L(t,n,.325*e,.102,0,.072,.118,1.561,.03),L(t,r,.324*e,.16,0,.041,.009,1.475,.003),L(t,n,.319*e,.624,-.59,.05,1.046,.077,.016).rotation.x=.114,L(t,r,.319*e,.633,-.553,.021,.985,.008).rotation.x=.114,R(t,r,.32*e,.135,-.647,.035,.063,.063);let i=[[e*.321,1.104,-.523],[e*.321,1.018,-.356],[e*.321,.994,-.139]];H(t,n,i,.022,14,9),y(t,a,i[1],i[2],.026),R(t,r,...i[2],.025,.025,.014)}L(t,i,0,.095,0,.587,.097,1.494,.04),L(t,n,0,.169,-.622,.678,.075,.329,.028),L(t,n,0,1.108,-.533,.693,.08,.134,.034);let o=N(t,0,1.155,-.557);o.rotation.x=-.58,L(o,n,0,0,0,.47,.216,.041,.019),L(o,F(1055268),0,.02,.023,.278,.102,.008,.003);for(let e of[-.09,-.068,.068,.09])L(o,F(8900331,.42),e,.022,.028,.011,.004,.002);for(let e=0;e<5;e++)R(o,e===2?ic:r,(e-2)*.054,-.067,.023,e===2?.019:.012,.008,.005);x(t,0,0,0,1.21,2.273),C(t)}(t),{room:t,tree:function(e,t){let n=N(e,...t.toArray()),r=ri(n,0,.016,0,2.374,.738,958,!1),i=N(n),a=new ur,o=k(364),c=function(e){let t=N(e,...es.toArray()),n=new U({uniforms:{...sr,probe:{value:null},tunnel:{value:0},spin:{value:0}},vertexShader:`varying vec3 world,n;varying vec2 vUv;
    void main(){
      vec4 p=modelMatrix*vec4(position,1.);
      n=normalize(mat3(modelMatrix)*normal);
      world=p.xyz;vUv=uv;
      gl_Position=projectionMatrix*viewMatrix*p;
    }`,fragmentShader:`
    uniform samplerCube probe;
    uniform float clock,tunnel,spin;
    varying vec3 world,n;varying vec2 vUv;
    float hash(vec2 p){return fract(sin(dot(p,vec2(12.99,76.233)))*17318.69);}
    float star(vec2 p,float size){
      float a=atan(p.y,p.x);
      float d=(.25+.75*pow(max(0.,cos(a*6.)*.5+.5),9.))*size;
      return 1.-smoothstep(d-.006,d+.006,length(p));
    }
    void main(){
      vec3 N=normalize(n),I=normalize(world-cameraPosition),R=reflect(I,N);
      float cosine=clamp(dot(N,-I),0.,1.);
      float fr=.24+.76*pow(1.-cosine,3.);
      vec3 ray=refract(I,N,1./1.48);
      vec3 reflected=textureCube(probe,R).rgb;
      vec3 refracted=textureCube(probe,ray).rgb;
      vec3 tint=mix(vec3(.045,.104,.145),vec3(.11,.027,.009),smoothstep(.41,.78,vUv.y));
      vec3 color=mix(tint+refracted*vec3(.16,.18,.26),reflected*1.14,fr+.17);
      color+=pow(1.-cosine,4.)*vec3(.44,.21,.076);
      vec2 uv=vec2(vUv.x+spin,vUv.y);
      vec2 tile=fract(uv*vec2(14.,6.)+vec2(.5,.0))-.5;
      float stars=star(tile,.247)*step(.38,uv.y)*step(uv.y,.64);
      float band=abs(uv.y-.498+.034*sin(87.9646*uv.x));
      float ink=stars+(1.-smoothstep(.0012,.0038,abs(band-.098)));
      float fleck=step(.987,hash(floor(uv*vec2(600.,257.))))*(1.-smoothstep(.03,.175,band));
      color+=vec3(1.,.61,.21)*(.68*ink+fleck*.98);
      color+=vec3(1.,.68,.22)*pow(cosine,14.)*(.06+.05*sin(clock*1.58)+tunnel*3.1);
      gl_FragColor=vec4(color,1.);
    }`}),r=I(t,new s(ts,80,54),n),i=N(t);B(i,Z,0,.088,0,[[.025,0],[.025,.007],[.021,.009],[.021,.021],[.023,.022],[.022,.026],[0,.026]]);for(let e=0;e<16;e++){let t=e/16*j;R(i,Z,Math.sin(t)*.021,.098,Math.cos(t)*.021,.0021,.011,.0021)}return I(i,new u(.012,.002,8,24),Z,0,.122,0),H(i,ao,[[0,.133,0],[.009,.193,-.014],[.014,.226,-.09]],.0015,14),C(i),{g:t,glass:r,material:n}}(n),l=[P(0xe5b674,.24,.71),P(0xf9ead9,.31,.52),P(5532021,.2,.8),P(0xc8afa2,.47,.29)],d=[],f=[],p=[];for(let e=0;e<98;e++){let t=(e+.61)/98,n=j*(t*10.6+o()*.042),r=.792*(1-t*.859)+o()*.032,a=.337+1.828*t+.062*Math.cos(n*4.8),s=M(Math.sin(n)*r,a,Math.cos(n)*r);if(s.distanceTo(es)<.183)continue;let c=(.047+o()*.033)*(1-.26*t),d=e%4;if(R(i,l[d],s.x,s.y,s.z,c),z(i,Z,s.x,s.y+c,s.z,c*.225,c*.34,c*.221,10),y(i,ao,[s.x,s.y+c,s.z],[s.x*.82,s.y+c+.071,s.z*.82],.0011),d===0&&s.z>0)for(let e of[-1,1])I(i,new u(c*.982,.0016,5,21),Z,s.x,s.y+e*c*.154,s.z).rotation.x=A*.5;if(e%9==1){let e=N(i,s.x*.98,s.y+.091,s.z*.965);e.rotation.y=n,ns(e,.054,0,.041,0,so)}}for(let e of[0,1]){let t=e?1560:270,n=[];for(let r=0;r<t;r++){let i=r/(t-1),s=i*j*(e?5.1:9.57),c=.845*(1-.916*i)+.009*Math.sin(s*7)-(e?.016:.021),l=.305+i*1.918+Math.sin(s*4.93)*.041*(1.2-i*.54),u=M(Math.sin(s)*c,l,Math.cos(s)*c);if(e)f.push(u);else{if(n.push(u.toArray()),u.distanceTo(es)<.116)continue;d.push(u),a.add(u.x,u.y,u.z,.12+o()*.128,r%6==0?0xffefdb:0xfff4e3,1.12+o()*.83,.39,r%13==0?1.18:.09),r%11==0&&u.z>.02&&p.push(u.x,u.y,u.z)}}e||H(i,oo,n,.00133,565,4)}let m=ar(n,new s(.008,8,6),F(0xfff6df,6.2),d.length,(e,t,n)=>{t.position.copy(d[e]),n.setScalar(.85+.3*o())});ar(n,new s(.008,8,5),P(0xffdda2,.34,.52),f.length,(e,t)=>{t.position.copy(f[e])}),x(i,0,0,0,2.46,2.23),rs(i,-.346,.642,.22,.46,.26,co),rs(i,-.602,.377,-.27,.342,.342,uo),rs(i,.17,.757,-.21,.34,.182,lo),rs(i,.354,.489,.38,.27,.15,uo),rs(i,-.68,.67,.23,.271,.194,lo),ns(i,.151,0,2.381,0,Z),a.add(0,2.381,.037,.643,0xffd798,1.08,.24,1.2);let g=a.finish(n);C(i);let _=g.geometry.getAttribute(`spec`),v=a.args.slice(),S=new b,T=new ue(256,{type:lu,generateMipmaps:!0,minFilter:O}),V=new it(.015,23,T);V.position.copy(es),n.add(V);let W=!1,ee=M();return n.localToWorld(ee.copy(es)),{tree:n,fir:r,hero:c,probe:V,center:ee,reflect:function(e,t){if(!W){W=!0,c.g.visible=!1,t.updateMatrixWorld(!0),V.update(e,t),c.g.visible=!0,c.material.uniforms.probe.value=T.texture;for(let e of l)e.envMap=T.texture,e.envMapIntensity=1.47,e.needsUpdate=!0}},update(e){(function(e){let t=D(.671,.745,e.p)*(1-D(.851,.895,e.p));if(t===0&&!g.userData.playing)return;g.userData.playing=t>0;let n=e.litAt.every(e=>e>=0)?e.reduce?1:D(.15,1.8,e.t-Math.max(...e.litAt)):0;for(let r=0;r<d.length;r++){let i=4-Math.min(4,Math.floor(r/d.length*5)),a=(e.litAt[i]<0?-1:e.reduce?10:e.t-e.litAt[i])-r/d.length*5%1*.92,o=D(-.04,.18,a),s=o*(1-D(.14,.55,a)),c=1+t*(-.947+o*1.117+s*2.15+n*.44);_.setY(r,v[4*r+1]*c),m.setColorAt(r,S.setScalar(c))}let r=_.count-1;_.setY(r,v[4*r+1]*(1+t*(-.8+n*6))),_.setX(r,.643+n*.882),_.needsUpdate=!0,m.instanceColor&&(m.instanceColor.needsUpdate=!0)})(e),c.material.uniforms.tunnel.value=D(.617,.67,e.p),c.material.uniforms.spin.value=e.t*.009,c.g.rotation.z=Math.sin(e.t*.83)*.032,m.material.color.setScalar(5.5+.6*Math.sin(e.t*1.73))}}}(t,lc)}}(t);return n.finish(t),{flat:t,room:i,tree:a,atlas:function(e){e.updateWorldMatrix(!0,!0);let t=[],n=[];e.traverse(e=>{e instanceof at&&e.geometry.userData.charts&&(n.push(e),function(e,t){let n=e.geometry,r=n.getAttribute(`position`),i=n.getAttribute(`uv`),a=new st(new Float32Array(r.count*2),2);n.setAttribute(`uv1`,a);for(let e=0;e<r.count;e++)a.setXY(e,-.31+.02*i.getX(e),.31+.02*i.getY(e));let o=t=>M().fromBufferAttribute(r,t).applyMatrix4(e.matrixWorld);for(let e=0;e<r.count;e+=6){let n=e,r=e,s=e;for(let t=e;t<e+6;t++){let e=i.getX(t),a=i.getY(t);!e&&!a&&(n=t),e&&!a&&(r=t),!e&&a&&(s=t)}let c=o(n),l=o(r).sub(c),u=o(s).sub(c),d=l.length(),f=u.length();if(d*f<.012||Math.min(d,f)<.049)continue;let p=c.clone().addScaledVector(l,.5).addScaledVector(u,.5),m=M().crossVectors(l,u).normalize();p.y<.46||p.y>3.32||p.y>3.2&&m.y>0||p.y<.575&&m.y<0||p.z<-13.715&&m.z<0||p.x>2.42&&m.x>0||p.x<-6.204&&m.x<0||t.push({width:d,height:f,u:0,v:0,dim:Math.min(d,f),rect:[...c.toArray(),...l.toArray(),...u.toArray()],uv:a,start:e})}}(e,t))}),t.sort((e,t)=>t.dim-e.dim);let r=96;for(;!io(t,r)&&r>1;)r--;let i=t.map(e=>e.rect),a=3;for(let e of i)for(let t of e)a=Math.imul(a,31)+Math.round(t*1e4)|0;let o=a.toString(36);if(o===`-93vwbf`){let e=la(`bounce`,()=>{for(let t of n){let n=t.material.clone(),r=n.name===`polished`,i=n.name===`ash`;n.lightMap=e,n.lightMapIntensity=0,n.onBeforeCompile=e=>{(r||i)&&(e.vertexShader=`varying vec3 roomPos;
`+e.vertexShader.replace(`#include <project_vertex>`,`
              roomPos=(modelMatrix*vec4(transformed,1.)).xyz;
              #include <project_vertex>
            `),e.fragmentShader=`varying vec3 roomPos;
`+e.fragmentShader),i&&(e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`
            #include <map_fragment>
            float tooth=dot(diffuseColor.rgb,vec3(.31,.59,.1));
            diffuseColor.rgb=vec3(.84,.775,.666)*clamp(.65+.87*tooth,.57,1.19);
          `)),r&&(e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`
            #include <map_fragment>
            vec2 tile=(roomPos.xz+vec2(.52,3.04))/vec2(.62,.768);
            vec2 line=abs(fract(tile+.5)-.5);
            vec2 aa=max(vec2(.0012),fwidth(tile)*.56);
            vec2 groove=(1.-smoothstep(-aa,aa,line-.0018))*min(vec2(1.),.003/aa);
            diffuseColor.rgb*=1.-.39*max(groove.x,groove.y);
          `)),e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`
            vec3 irr=texture2D(lightMap,vLightMapUv).rgb;
            float mapped=step(.0001,vLightMapUv.x);
            vec3 bounce=irr*irr*3.5;
            vec3 surface=diffuseColor.rgb*bounce*1.14 + totalSpecular*.44 + reflectedLight.directDiffuse*.033;
            ${r||i?`
              vec3 ray=reflect(normalize(roomPos-cameraPosition),vec3(0.,1.,0.));
              float fres=pow(1.-ray.y,3.);
              vec3 q=roomPos+ray*((3.215-roomPos.y)/max(ray.y,.001));
              float glint=0.;
              for(int i=0;i<4;i++){
                float len=distance(q.xz,vec2(.0,-3.88-1.654*float(i)));
                glint+=exp(-12.*len*len);
              }
              surface+=glint*vec3(1.,.84,.64)*(.085+.71*fres);
              if(ray.z<-.01){
                vec3 win=roomPos+ray*((-13.77-roomPos.z)/ray.z);
                float opening=(1.-smoothstep(.72,1.67,abs(win.x-.67)))*(1.-smoothstep(2.85,3.53,win.y));
                surface+=vec3(.26,.39,.61)*opening*(.077+.31*fres);
              }
            `:``}
            if(mapped>.5)outgoingLight=surface;
            else outgoingLight=.42*outgoingLight+vec3(.116,.095,.074)*diffuseColor.rgb;
            outgoingLight=clamp(outgoingLight,vec3(.001),vec3(3.2));
            #include <opaque_fragment>
          `)},n.customProgramCacheKey=()=>`interior-radiance-`+n.name,t.material=n}});e.flipY=!1,e.channel=1,e.anisotropy=1}return{rectangles:i,id:o,density:r,side:no}}(t),update(e){t.visible=e.p>.202&&e.p<.955,t.visible&&(r.rotation.y=-1.69*D(.278,.315,e.p),a.update(e))}}}(r),S=function(e,t){let n=t.x,r=t.y,i=t.z,a=M(),o=[[0,-6.47,1.58,24.53,-10.07,4.52,0,55],[.042,-5.7,1.61,23,-7.3,4.25,.25,55],[.107,-2.588,1.626,16.15,-.832,2.973,1.54,57],[.163,-.803,1.597,9.593,-.303,2.175,.32,58],[.206,.16,1.605,4.791,0,1.874,0,61],[.236,.132,1.845,2.196,0,1.958,-.96,64],[.258,.039,2.031,.289,.083,1.829,-2.7,65],[.286,-.138,2.025,-1.487,0,1.862,-3.93,66],[.32,-.05,2.029,-3.504,.237,1.78,-6.471,65],[.356,.07,2.022,-5.583,.038,1.861,-9.2,63],[.39,-.059,2.01,-7.919,.551,1.676,-12.15,61],[.416,-.086,1.991,-9.391,.987,1.69,-12.277,63],[.433,-.153,1.989,-9.889,-1.415,1.771,-12.071,60],[.45,-.529,1.981,-10.158,-4.88,1.847,-11.34,59],[.479,-1.683,1.867,-10.07,-5.25,1.749,-10.768,56],[.514,-2.81,1.688,-10.237,-5.236,1.71,-10.693,55],[.54,-3.444,1.78,-10.394,n,1.786,i,53],[.577,n+.65,r+.042,i+.106,n,r,i,47],[.61,n+.302,r+.014,i+.038,n,r,i,45],[.63,n+.19,r+.009,i+.017,n,r,i,45],[.65,n+.125,r+.003,i+.007,n,r,i,50],[.664,n+.064,r,i,n,r,i,62]],s=Array(8),c=(e,t)=>e*t<=0?0:2*e*t/(e+t);return t=>{let{p:n,t:r}=t,i=1-D(.59,1.22,e.aspect),l=1-D(.027,.124,n),u=5;if(n<=.664){{let e=n,t=0;for(;t<o.length-2&&o[t+1][0]<e;)t++;let r=o[t],i=o[t+1],a=o[t-1],l=o[t+2],u=i[0]-r[0],d=rn((e-r[0])/u),f=d*d,p=d*d*d;for(let e=1;e<=7;e++){let t=(i[e]-r[e])/u,n=a?c((r[e]-a[e])/(r[0]-a[0]),t):t,o=l?c(t,(l[e]-i[e])/(l[0]-i[0])):t;s[e]=r[e]+(i[e]-r[e])*(3*f-2*p)+u*(n*(p-2*f+d)+o*(p-f))}}let[,d,f,p,m,O,g,_]=s,v=i*l,S=(1-D(.47,.563,n))*D(0,.084,n)*!t.reduce,T=n*il*43;e.position.set(d+Math.sin(T*.5)*.021*S,f+Math.sin(T)*.015*S,p),a.set(m+v*8.01,O+v*5.79,g);let U=1-D(.532,.617,n);e.fov=_+i*(14.5+l*8.5)*U+i*7*D(.581,.63,n);let V=(t.reduce?0:U*.013)*(1+l*.87),W=a.distanceTo(e.position);a.x+=W*V*(t.mx+.22*Math.sin(r*.43)),a.y+=W*V*(t.my+.091*Math.sin(r*.56)),a.z+=W*V*t.mx,u=n<.526?Math.max(.5,.8*W):Math.max(.016,W-.068*D(.55,.604,n))}else{let t=D(.664,.751,n),r=D(.845,.926,n);e.position.set(h(-3.951,-2.44+.54*i,t)-r*.33,1.827+r*1.01,-10.65+r*.193),a.set(-5.36,1.91+r*4.65,-10.66),e.fov=52+15*t+i*3+r*5,u=1.048}return e.near=n>.57&&n<.664?h(.038,.0024,D(.57,.646,n)):.038,e.lookAt(a),e.updateProjectionMatrix(),e.updateMatrixWorld(),u}}(i,g.tree.center),V=function(e){let t=N(e);t.visible=!1;let n=eu.map(()=>new _),r=k(273),i=new s(.122,40,26),a=eu.map((n,a)=>{let o=N(t,...n.toArray()),s={power:{value:0},tap:{value:0},hover:{value:0},time:sr.clock,index:{value:a}};I(o,i,new U({uniforms:s,fragmentShader:nu,vertexShader:`
      varying vec3 n;
      void main(){n=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`})),B(o,tu,0,.115,0,[[.031,0],[.03,.024],[.021,.028],[.022,.032],[0,.032]],20),I(o,new u(.016,.0023,6,16),tu,0,.157,0),H(o,tu,[[0,.17,0],[.016,.226,-.072],[-.04,.251,-.31]],.0018,9);let c=[];for(let e=0;e<360;e++)c.push(r(),r(),r());let l=cr(o,G(c),`
      uniform float age,viewH;
      varying float gain;
      void main(){
        float t=clamp((age-.175*position.y)/(1.11+.53*position.y),0.,1.);
        float ang=6.28318*position.x+1.9*t;
        float rad=(1.-pow(1.-t,3.))*(.24+.32*position.z);
        vec3 p=vec3(cos(ang)*rad,sin(ang)*rad+.37*t*t,.14+position.y*.23);
        vec4 mv=modelViewMatrix*vec4(p,1.);
        gain=sin(t*3.14159265)*(1.+position.z);
        gl_Position=projectionMatrix*mv;
        gl_PointSize=clamp((3.+13.*position.y)*viewH/800.,2.,32.);
      }`,`
      varying float gain;
      void main(){
        vec2 st=(gl_PointCoord-.5)*2.;
        float v=exp(-dot(st,st)*11.)+.57*exp(-abs(st.x*st.y)*80.)*max(0.,1.-length(st));
        gl_FragColor=vec4(1.,.68,.195,v*gain);
      }`,{age:{value:0}}),d=new f(0xffc777,0,.76,2);return d.position.set(0,0,-.026),a===0&&e.add(d),d.position.set(-.04,1.856,.424),{g:o,at:n,uniforms:s,motes:l,spill:d}}),o=M();return{update:function(e,r){if(t.visible=e.p>.672&&e.p<.91,!t.visible){a[0].spill.intensity=0;return}let i=D(.846,.9,e.p);a.forEach(({g:t,at:a,uniforms:s,motes:c,spill:l},u)=>{let d=D(.673+.004*Math.abs(2-u),.74,e.p),f=e.litAt[u]<0?-1:e.reduce?10:e.t-e.litAt[u],p=D(0,.39,f),m=D(0,.18,f)*(1-D(.2,.68,f)),O=j*(u/5+.54*(1-d));t.position.copy(a),t.position.x+=Math.cos(O)*(1-d)*.66,t.position.y+=Math.sin(O)*(1-d)*.79+i*(2.45-a.y),t.position.z+=(1-d)*.69,s.hover.value+=(Number(e.hover===u)-s.hover.value)*(e.reduce?1:1-Math.exp(-11*e.dt)),t.scale.setScalar(Math.max(1e-5,d*(1-i)*(1+m*.3+s.hover.value*.125))),t.rotation.y=-a.x*.33,t.rotation.z=e.reduce?0:.048*Math.sin(e.t*1.11+u*3.1)+m*j*.23,c.visible=f>=0&&f<1.85,c.material.uniforms.age.value=f,s.tap.value=m,s.power.value=p,l.intensity=.088*p+.31*m,t.getWorldPosition(o).project(r),n[u].set((1+o.x)*.5,(1-o.y)*.5)})},targets:n}}(g.tree.tree),W=dl(),ee=new dt(0xb0ccff,6582936,.55),Y=new ut(0xbedfff,1.06);Y.castShadow=!0,Y.shadow.radius=3,Y.shadow.normalBias=.018,Y.shadow.bias=-2e-4,r.add(Y,Y.target,ee);let[te,ne,ae]=m.lights,oe=or(!1),se=or(!0),ce=!1,le=Promise.all([(async()=>{await Promise.all([`night`,`interior`].map(async e=>{try{let t=await to(e);if(ce){t.dispose();return}e===`night`?(oe.dispose(),oe=t):(se.dispose(),se=t)}catch{}}))})(),Promise.allSettled(ca)]),de=new b,et=-1,tt=`high`,nt=!1,E={calls:0,triangles:0,points:0,textures:0,width:0,height:0,cam:[0,0,0]};return{render:function(e){let t=e.p;sr.clock.value=e.t,sr.quiet.value=+e.reduce;let o=S(e);m.update(e,i),g.update(e),function(e){let t=e.p,i=D(.214,.297,t),o=D(.376,.471,t),s=D(.258,.367,t),c=t<.278?0:t<.434?1:2;if(et!==c&&function(e){et=e;let t=Y.shadow,r=tt===`ultra`?3072:tt===`high`?2048:1024;t.mapSize.x!==r&&(t.mapSize.set(r,r),t.map?.dispose(),t.map=null);let i=[17,6.3,4.48][e],a=t.camera;a.top=a.right=i,a.bottom=a.left=-i,a.near=.15,a.far=[57,27,19][e],a.updateProjectionMatrix(),e===0&&(Y.position.set(-11,21,21),Y.target.position.set(0,0,8)),e===1&&(Y.position.set(0,3,-4.9),Y.target.position.set(0,.5,-7.5)),e===2&&(Y.position.set(-2.056,3.073,-9.34),Y.target.position.set(-4.4,1.41,-10.89)),Y.shadow.normalBias=e===0?.025:.0055,n.shadowMap.needsUpdate=!0}(c),r.environment=i>.57?se:oe,r.environmentIntensity=.22+.14*i-.109*o,a.color.copy(ru).lerp(iu,i),a.density=h(.036,.017,i),Y.color.copy(ou).lerp(cu,i),Y.intensity=c===0?.76:c===1?.36:.92,ee.color.copy(ou).lerp(su,i),ee.groundColor.set(4610178).lerp(new b(0xbe8565),i),ee.intensity=.48+.51*i-.32*o,te.position.set(-.31*o,2.787,h(1.38,-5.41,s)),te.color.set(0xffad5b).lerp(cu,i),te.intensity=h(21,3.45,i)*(1-o*.58),te.distance=h(8,4,i),ne.position.set(h(-.95,0,i)-4.42*o,2.784-.57*o,h(16.9,-1.54,i)-9.17*o),ne.color.set(0xffb565).lerp(cu,i),ne.intensity=h(24,4.8,i)-o*2.7+.17*o*Math.sin(e.t*1.64),ne.distance=h(9,4,i),ae.position.set(h(-2.25,.39,s)-3.819*o,h(3.41,2.767,s),h(7.85,-10.36,s)),ae.color.set(0xffbf79).lerp(su,s),ae.intensity=h(23,6,s)-2.69*o,ae.distance=h(9,6,i),t>.853){let e=D(.853,.939,t);a.color.lerp(au,e),a.density+=e*e*5.4}}(e),!nt&&t>.42&&t<.941&&(nt=!0,g.tree.reflect(n,r),n.shadowMap.needsUpdate=!0),V.update(e,i),n.info.reset(),p.start(),de.copy(au),r.background=de,t>=.93?(n.setClearColor(au),n.clear()):n.render(r,i),W.paint(n,e,i.aspect),p.finish(e,o);let s=n.info;E.calls=s.render.calls,E.triangles=s.render.triangles,E.points=s.render.points,E.textures=s.memory.textures,i.position.toArray(E.cam)},resize:function(e,t,r,a){tt!==r&&(et=-1),tt=r;let o=Math.floor(e*a),s=Math.floor(t*a);i.aspect=e/t,n.setSize(o,s,!1),sr.viewH.value=s,sr.pixel.value=a,p.resize(o,s,tt),E.width=o,E.height=s},dispose:function(){ce=!0;let e=new Set;for(let t of[r,W.stage])t.traverse(t=>{if(t instanceof T&&t.dispose(),t instanceof at||t instanceof v){e.add(t.geometry);for(let n of Array.isArray(t.material)?t.material:[t.material]){e.add(n);for(let t of Object.values(n))t instanceof d&&e.add(t)}}});e.forEach(e=>e.dispose()),g.tree.probe.renderTarget.dispose(),Y.shadow.dispose(),p.dispose(),oe.dispose(),se.dispose(),n.dispose()},loaded:le,stats:E,targets:V.targets,debug:null}}export{r as makeWorld};
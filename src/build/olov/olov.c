// 3D olov va o'tin — SDF nur yurgizish; ./olov W H rejim kadr kadrlar chiqish.rgba  (rejim: 0 olov, 1 orqa o'tin, 2 old o'tin)
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
typedef struct{float x,y,z;}V;
static inline V v(float x,float y,float z){V a={x,y,z};return a;}
static inline V ad(V a,V b){return v(a.x+b.x,a.y+b.y,a.z+b.z);} static inline V sb(V a,V b){return v(a.x-b.x,a.y-b.y,a.z-b.z);}
static inline V ml(V a,float k){return v(a.x*k,a.y*k,a.z*k);} static inline float dt(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;}
static inline float ln(V a){return sqrtf(dt(a,a));} static inline V nm(V a){return ml(a,1.f/(ln(a)+1e-9f));}
static inline float cl(float a,float l,float h){return a<l?l:a>h?h:a;} static inline float sm(float a,float b,float x){x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x);}
static inline V mx(V a,V b,float t){return ad(ml(a,1-t),ml(b,t));}
static inline float smin(float a,float b,float k){float h=cl(.5f+.5f*(b-a)/k,0,1);return b+(a-b)*h-k*h*(1-h);}
static float F; // faza
// til: asos (bx,bz), balandlik h, radius R, egilish lx, tebranish am
static float til(V p,float bx,float bz,float y0,float h,float R,float lx,float am,float ph){
  float t=(p.y-y0)/h, tc=cl(t,0.f,1.f);
  float w=tc*tc; float cx=bx+lx*w+am*w*sinf(F+ph-tc*3.1f)+.05f*tc*sinf(2*F+ph*1.7f-tc*5.f), cz=bz*(1-w*.6f)+am*.5f*w*cosf(F+ph-tc*2.6f);
  float r=R*2.02f*powf(tc+.0004f,.62f)*powf(1.f-tc,1.02f);
  float dx=p.x-cx,dz=(p.z-cz)*1.08f, d=sqrtf(dx*dx+dz*dz)-r;
  float dy=t<0?-t*h:t>1?(t-1)*h:0;
  return (dy>0?sqrtf(dy*dy+(d>0?d*d:0)):d)*.55f;
}
static float olov(V p){
  float b=1.f+.035f*sinf(F*2+.6f);
  float d=til(p,.03f,0,.05f,2.62f*b,.66f,.20f,.17f,0.f);
  d=smin(d,til(p,-.30f,.10f,.07f,1.62f*(1+.08f*sinf(F+2.1f)),.42f,-.46f,.13f,1.9f),.07f);
  d=smin(d,til(p,.34f,.08f,.07f,1.30f*(1+.10f*sinf(F+4.f)),.40f,.44f,.12f,3.7f),.07f);
  return d;
}
static float ichki(V p){ // ichki yorug' o'zak
  float d=til(p,.0f,.16f,.05f,1.42f*(1+.05f*sinf(F+1.f)),.42f,.10f,.10f,.7f);
  return d;
}
// o'tin: a→b yumaloq silindr
typedef struct{V a,b;float r;}O;
static O OT[4]={{{-.98f,.10f,-.10f},{.62f,.34f,-.46f},.150f},{{.98f,.10f,-.12f},{-.60f,.36f,-.40f},.150f},
                {{-.92f,.09f,.42f},{.78f,.20f,.30f},.160f},{{.90f,.10f,.52f},{-.66f,.33f,.20f},.155f}};
static int REJ,UR;static float silindr(V p,O o,float*u,float*rr){
  V d=sb(o.b,o.a);float L=ln(d);d=ml(d,1/L);V q=sb(p,o.a);float t=dt(q,d);V r=sb(q,ml(d,t));float R=ln(r);*u=t/L;*rr=R/o.r;
  float bump=.010f*sinf(atan2f(r.y,r.z+r.x*.3f)*9.f+t*5.f)+.006f*sinf(atan2f(r.y,r.z)*17.f-t*9.f);
  float a=R-(o.r-.03f)-bump,b=fabsf(t-L/2)-(L/2-.03f);
  float m=fmaxf(a,b);return (m<0?m:sqrtf((a>0?a*a:0)+(b>0?b*b:0)))-.03f;
}
static float otin(V p){float m=9,u,r;int s=REJ==1?0:2;for(int i=s;i<s+2;i++){float d=silindr(p,OT[i],&u,&r);if(d<m){m=d;UR=i;}}return m*.8f;}
static float D(V p){return REJ?otin(p):olov(p);}
static V N(V p){float e=.004f;float d=D(p);return nm(v(D(v(p.x+e,p.y,p.z))-d,D(v(p.x,p.y+e,p.z))-d,D(v(p.x,p.y,p.z+e))-d));}
static V lin(int h){float a=((h>>16)&255)/255.f,b=((h>>8)&255)/255.f,c=(h&255)/255.f;return v(powf(a,2.2f),powf(b,2.2f),powf(c,2.2f));}
int main(int c,char**A){int W=atoi(A[1]),H=atoi(A[2]);REJ=atoi(A[3]);int k=atoi(A[4]),n=atoi(A[5]);F=6.2831853f*k/n;
  float sc=2.7f/W;V rd=nm(v(0,-.20f,-1)),up=nm(v(0,1,-.20f));float*O_=calloc(W*H*4,4);int S=4;
  V c0=lin(0xFFF3A6),c1=lin(0xFFC52E),c2=lin(0xFF8A12),c3=lin(0xF2460F),c4=lin(0xC92A0A);
  #pragma omp parallel for schedule(dynamic,4)
  for(int y=0;y<H;y++)for(int x=0;x<W;x++){float s[4]={0,0,0,0};
    for(int j=0;j<S*S;j++){float px=(x+(j%S+.5f)/S-W/2.f)*sc,py=(H-(y+(j/S+.5f)/S))*sc-.26f;
      V o=ad(ad(v(px,0,0),ml(up,py)),ml(rd,-3.f));float t=0;int hit=0;for(int i=0;i<170&&t<6;i++){float d=D(ad(o,ml(rd,t)));if(d<.0025f){hit=1;break;}t+=d;}
      if(!hit)continue;V p=ad(o,ml(rd,t));V q=N(p);V col;V L=nm(v(-.45f,.75f,.6f));V hv=nm(sb(L,rd));float nv=cl(-dt(q,rd),0,1);
      if(!REJ){float h=cl(p.y/2.4f,0,1);
        float mi=9;for(float a=0;a<1.1f;a+=.035f){float d=ichki(ad(p,ml(rd,a)));if(d<mi)mi=d;}
        float oz=1-sm(-.13f,.17f,mi);
        V b=mx(mx(c1,c2,sm(.0f,.34f,h)),c3,sm(.25f,.95f,h));b=mx(b,c4,(1-sm(.0f,.62f,nv))*.55f);
        b=mx(b,c1,oz*.80f);b=mx(b,c0,oz*oz*.85f*(1-h*.4f));
        float di=cl(dt(q,L)*.5f+.5f,0,1);col=ml(b,.74f+.42f*di);
        float sp=powf(cl(dt(q,hv),0,1),38)*.55f;float fr=powf(1-nv,3)*.22f;col=ad(col,ml(v(1,.93f,.72f),sp));col=ad(col,ml(v(1,.55f,.2f),fr));
      }else{D(p);int u0=UR;float u,r;silindr(p,OT[u0],&u,&r);int uch=(u<.012f||u>.988f)&&r<.97f;
        V ax=nm(sb(OT[u0].b,OT[u0].a));float g=sinf(u*46+sinf(u*13)*2+p.y*60)*.5f+.5f;
        V b=uch?mx(lin(0xE9BE86),lin(0xC48A4C),.5f+.5f*sinf(r*21)):mx(lin(0x7A4524),lin(0x54290F),g*.6f);if(uch&&r>.84f)b=lin(0x6B3A1C);
        float di=cl(dt(q,L),0,1),am=.36f+.20f*q.y;V lp=sb(v(0,.62f,.12f),p);float ld=ln(lp);lp=ml(lp,1/ld);float od=cl(dt(q,lp)*.8f+.2f,0,1)/(.35f+ld*ld*1.5f);
        float ao=1;for(int i=1;i<5;i++){float hh=.05f*i;ao-=(hh-D(ad(p,ml(q,hh))))*.9f/i;}ao=cl(ao,.35f,1);
        col=v(b.x*(am+.75f*di)*ao,b.y*(am+.75f*di)*ao,b.z*(am+.75f*di)*ao);col=ad(col,v(b.x*od*1.9f+.05f*od,b.y*od*.95f+.012f*od,b.z*od*.3f));
        col=ad(col,ml(v(1,.95f,.85f),powf(cl(dt(q,hv),0,1),24)*.10f));}
      s[0]+=col.x;s[1]+=col.y;s[2]+=col.z;s[3]+=1;}
    float a=s[3];for(int i=0;i<3;i++)O_[(y*W+x)*4+i]=a>0?powf(cl(s[i]/a,0,1),1/2.2f):0;O_[(y*W+x)*4+3]=a/(S*S);}
  FILE*f=fopen(A[6],"wb");for(int i=0;i<W*H*4;i++)fputc((int)(cl(O_[i],0,1)*255+.5f),f);fclose(f);return 0;}

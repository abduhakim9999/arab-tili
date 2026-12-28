// Ball belgilari — 3D chizma (SDF nur yurgizish); ./belgi W H tur burchak(rad) chiqish.rgba
// tur: 0 tanga, 1 kitob+yulduz (dars), 2 medal (bob), 3 kubok (kitob), 4 qalqon (мустаҳкам), 5 yashil belgi (биламан)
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
static inline float smax(float a,float b,float k){return -smin(-a,-b,k);}
static inline float hy(float a,float b){return sqrtf(a*a+b*b);}
enum{OLTIN,QORA,YASHIL,OQ,KOK,QOGOZ,LENTA,OCHYASHIL};
static int TUR,MAT;
#pragma omp threadprivate(MAT)
static float CA,SA;
static float yulduz2(float x,float y,float r,float rf){ // 5 qirrali yulduz (2D)
  const float k1x=.809016994f,k1y=-.587785252f;x=fabsf(x);float d=2*fmaxf(k1x*x+k1y*y,0);x-=d*k1x;y-=d*k1y;
  d=2*fmaxf(-k1x*x+k1y*y,0);x-=d*-k1x;y-=d*k1y;x=fabsf(x);y-=r;
  float bx=rf*.587785252f,by=rf*.809016994f-1;float h=cl((x*bx+y*by)/(bx*bx+by*by),0,r);
  float s=(y*bx-x*by)>0?1:-1;return hy(x-bx*h,y-by*h)*s;}
static float ext(float d2,float z,float h,float r){float a=d2+r,b=fabsf(z)-h+r;return fminf(fmaxf(a,b),0)+hy(fmaxf(a,0),fmaxf(b,0))-r;}
static float kesma(float x,float y,float ax,float ay,float bx,float by){float px=x-ax,py=y-ay,qx=bx-ax,qy=by-ay,h=cl((px*qx+py*qy)/(qx*qx+qy*qy),0,1);return hy(px-qx*h,py-qy*h);}
static float torus(V p,float R,float r){return hy(hy(p.x,p.y)-R,p.z)-r;}
static inline void bir(float*d,float e,int m){if(e<*d){*d=e;MAT=m;}}
// qavariq yulduz: markazdan qirralarga qiya yuzlar
static float yulduz3(V p,float r,float h){float d2=yulduz2(p.x,p.y,r-.07f,.50f)-.07f;float q=smax(fabsf(p.z)-.03f+ h*cl(d2/(r*.42f),-1.f,.4f),d2,.05f);return q*.72f;}
static float tanga(V p,float R,int tish){float r=hy(p.x,p.y),a=atan2f(p.y,p.x);float RR=tish?R+.010f*cosf(a*44):R;
  float d=ext(r-RR,p.z,.15f,.045f);                               // tana
  float ich=ext(r-R*.79f,fabsf(p.z)-.15f,.060f,.03f);d=smax(d,-ich,.03f); // ichki chuqur
  float y=yulduz2(p.x,p.y+.01f,R*.50f,.50f)-.03f;float z=fabsf(p.z);
  float q=smax(z-.095f+.10f*cl(y/(R*.26f),-1.f,.4f)+0.0f,y,.03f);return smin(d,q,.02f)*.8f;}
static float qalqon2(float x,float y){x=fabsf(x);float w=.80f,yo=.28f,a=.62f;float d;
  if(y<yo){d=hy(x+a,(y-yo)*1.02f)-(a+w);}else d=x-w;
  float t=y-(.86f-.13f*sm(.0f,.8f,x)*1.f+.0f)+.0f;return smax(d,t*.97f,.10f);}
static float D(V q){V p=v(q.x*CA+q.z*SA,q.y,-q.x*SA+q.z*CA);float d=9;
  if(TUR==0)bir(&d,tanga(p,1.f,1),OLTIN);
  else if(TUR==1){ // ochiq kitob
    float ca=.66f,sa=.75f;V b=v(p.x,p.y+.46f,p.z);V k=v(b.x,b.y*ca+b.z*sa,-b.y*sa+b.z*ca);k=v(b.x,b.y*sa+b.z*0+b.y*0,0);
    // kitob tekisligi: tomoshabinga ~48° qiyalatilgan
    float t=.80f,c=cosf(t),s=sinf(t);k=v(b.x,b.y*c-b.z*s*-1.f,b.z*c-b.y*s);   // k.y — sahifadan yuqoriga, k.z — kitob bo'yi
    float u=fabsf(k.x),e=.045f+.25f*powf(cl(1-u/1.02f,0,1),.55f)*sm(0,.16f,u+.045f)+.05f*u;
    float ys=k.y-u*.10f;
    float pg=smax(smax(u-.98f,fabsf(k.z)-.64f,.03f),smax(ys-e,-ys+.0f,.02f),.03f)*.72f;bir(&d,pg,QOGOZ);
    float mu=ext(fmaxf(u-1.08f,fabsf(k.z)-.73f),ys+.045f,.048f,.03f)*.85f;bir(&d,mu,YASHIL);
    V y=v(p.x,p.y-.66f,p.z-.05f);bir(&d,yulduz3(y,.60f,.20f),OLTIN);}
  else if(TUR==2){V m=v(p.x,p.y+.36f,p.z);float a=atan2f(m.y,m.x);float r=hy(m.x,m.y);
    V t=ml(v(m.x,m.y,m.z),1/.80f);float dd=tanga(t,1.f,0)*.80f;float g=ext(r-.86f-.035f*cosf(a*18),m.z,.085f,.04f)*.8f;bir(&d,smin(dd,g,.02f),OLTIN);
    V h=v(m.x,m.y-.98f,m.z);bir(&d,torus(h,.115f,.045f),OLTIN);
    for(int i=0;i<2;i++){float s=i?1:-1;float ax=s*.02f,ay=.66f,bx=s*.60f,by=1.62f;float qx=bx-ax,qy=by-ay,L=hy(qx,qy);qx/=L;qy/=L;float X=p.x-ax,Y=p.y-ay;float t1=X*qx+Y*qy,n=X*qy-Y*qx;
      float bd=ext(fmaxf(fmaxf(fabsf(n)-.235f,-t1),p.y-1.38f),p.z-(i?-.05f:.03f)+.02f*sinf(t1*5),.035f,.02f)*.8f;bir(&d,bd,LENTA);}}
  else if(TUR==3){float r=hy(p.x,p.z),y=p.y;
    float t=cl((y+.18f)/1.28f,0,1);float R=.13f+.60f*powf(t,.46f)+.03f*t*t;                       // kosa
    float ko=smax(smax(r-R,y-1.10f,.03f),-(y+.18f),.04f);float ic=smax(r-R+.07f,-(y-.12f),.05f);ko=smax(ko,-ic,.03f)*.62f;
    V lb=v(p.x,p.z,y-1.09f);ko=smin(ko,torus(lb,.755f,.055f),.03f);
    float oy=smax(r-(.095f+.16f*powf(cl(fabsf(y+.38f)/.26f,0,1),2.2f)),fabsf(y+.38f)-.25f,.03f)*.7f;ko=smin(ko,oy,.05f);
    V hb=v(p.x,p.z,y+.34f);ko=smin(ko,torus(hb,.10f,.06f),.03f);
    V hn=v(fabsf(p.x)-.78f,(y-.58f)*.86f,p.z);float ta=torus(hn,.31f,.062f);ko=smin(ko,fmaxf(ta,-(fabsf(p.x)-fminf(R-.05f,.62f))),.05f)*.95f;
    bir(&d,ko,OLTIN);
    float as=ext(r-.50f,y+.74f,.13f,.04f);bir(&d,as,QORA);bir(&d,ext(r-.60f,y+.95f,.10f,.04f),QORA);bir(&d,ext(r-.44f,y+.60f,.05f,.03f),OLTIN);
    if(p.z>0){float R2=.72f;V s=v(p.x,y-.60f,p.z-sqrtf(fmaxf(R2*R2-p.x*p.x,.01f))*.985f+.02f+(.60f-y)*.10f);bir(&d,yulduz3(s,.31f,.07f)*.8f,OQ);}}
  else if(TUR==4){float e=qalqon2(p.x,p.y)-.02f;float b=.10f*sm(1.1f,0,hy(p.x,p.y*.9f));
    float yuz=ext(e+.08f,p.z,.12f+b,.05f)*.8f;bir(&d,yuz,KOK);
    float ram=ext(fabsf(e+.075f)-.075f,p.z,.19f,.05f)*.85f;bir(&d,ram,OLTIN);
    float c=fminf(kesma(p.x,p.y,-.33f,.12f,-.08f,-.16f),kesma(p.x,p.y,-.08f,-.16f,.36f,.40f))-.105f;bir(&d,ext(c,p.z-.20f,.09f,.05f)*.85f,OQ);}
  else{float a=atan2f(p.y,p.x),r=hy(p.x,p.y);float e=(r-.93f-.055f*cosf(a*10))*.86f;float b=.10f*sm(1.0f,0,r);
    bir(&d,ext(e,p.z,.12f,.06f)*.8f,YASHIL);bir(&d,ext(r-.74f,p.z,.17f+b,.05f)*.8f,OCHYASHIL);
    float c=fminf(kesma(p.x,p.y,-.36f,.0f,-.10f,-.28f),kesma(p.x,p.y,-.10f,-.28f,.38f,.30f))-.115f;bir(&d,ext(c,p.z-.22f,.09f,.05f)*.85f,OQ);}
  return d;}
static V N(V p){float e=.003f;V a=v(D(v(p.x+e,p.y,p.z))-D(v(p.x-e,p.y,p.z)),D(v(p.x,p.y+e,p.z))-D(v(p.x,p.y-e,p.z)),D(v(p.x,p.y,p.z+e))-D(v(p.x,p.y,p.z-e)));return nm(a);}
static V lin(int h){float a=((h>>16)&255)/255.f,b=((h>>8)&255)/255.f,c=(h&255)/255.f;return v(powf(a,2.2f),powf(b,2.2f),powf(c,2.2f));}
// studiya: yumshoq osmon, chap-tepada katta chiroq, o'ngda tasma, ufqda quyuq chiziq
static float muhit(V r){float e=.30f+.42f*sm(-.7f,.9f,r.y);e-=.20f*expf(-powf((r.y+.12f)*4.5f,2));
  float k=dt(r,nm(v(-.55f,.62f,.56f)));e+=.95f*sm(.80f,.95f,k);e+=.45f*sm(.86f,.97f,dt(r,nm(v(.86f,.16f,.48f))));e+=.18f*sm(.75f,.98f,dt(r,nm(v(.1f,-.75f,.65f))));return e;}
int main(int c,char**A){int W=atoi(A[1]),H=atoi(A[2]);TUR=atoi(A[3]);float bu=atof(A[4]);CA=cosf(bu);SA=-sinf(bu);
  float EN[6]={2.24f,2.46f,2.52f,2.46f,2.16f,2.24f},MY[6]={0,.05f,.05f,.02f,-.06f,0};
  float sc=EN[TUR]/W,eg=TUR==0?.0f:TUR==3?.16f:.10f;V rd=nm(v(0,-eg,-1)),up=nm(v(0,1,-eg));float*O_=calloc(W*H*4,4);int S=4;
  V g0=lin(0x8A4300),g1=lin(0xDB8408),g2=lin(0xFFC02B),g3=lin(0xFFE88C),g4=lin(0xFFFDEB);V L=nm(v(-.50f,.72f,.62f));
  #pragma omp parallel for schedule(dynamic,4)
  for(int y=0;y<H;y++)for(int x=0;x<W;x++){float s[4]={0,0,0,0};
    for(int j=0;j<S*S;j++){float px=(x+(j%S+.5f)/S-W/2.f)*sc,py=(H/2.f-(y+(j/S+.5f)/S))*sc+MY[TUR];
      V o=ad(ad(v(px,0,0),ml(up,py)),ml(rd,-3.f));float t=0;int hit=0;for(int i=0;i<220&&t<6;i++){float d=D(ad(o,ml(rd,t)));if(d<.0015f){hit=1;break;}t+=d*.9f;}
      if(!hit)continue;V p=ad(o,ml(rd,t));D(p);
      int m=MAT;V q=N(p);if(dt(q,rd)>0)q=sb(q,ml(rd,dt(q,rd)*1.01f));float nv=cl(-dt(q,rd),0,1);V r=sb(rd,ml(q,2*dt(q,rd)));
      float ao=1;for(int i=1;i<6;i++){float h=.045f*i;ao-=(h-D(ad(p,ml(q,h))))*1.05f/i;}ao=cl(ao,.30f,1);
      float so=1;{float tt=.03f;for(int i=0;i<26&&tt<1.6f;i++){float h=D(ad(p,ml(L,tt)));so=fminf(so,9*h/tt);if(h<.001f){so=0;break;}tt+=cl(h,.02f,.12f);}so=.35f+.65f*cl(so,0,1);}
      float di=cl(dt(q,L),0,1)*so,e=muhit(r),fr=powf(1-nv,4);V col;
      if(m==OLTIN){float k=(.40f*di+.72f*e*(.60f+.40f*so))*ao+.07f+fr*.18f;
        col=k<.28f?mx(g0,g1,k/.28f):k<.56f?mx(g1,g2,(k-.28f)/.28f):k<.86f?mx(g2,g3,(k-.56f)/.30f):mx(g3,g4,cl((k-.86f)/.40f,0,1));}
      else{V b;float gl=.16f;
        if(m==KOK)b=mx(lin(0x1F57C8),lin(0x5AA2FF),cl(.5f+p.y*.6f,0,1));else if(m==YASHIL)b=lin(TUR==1?0x178A56:0x14854F);else if(m==OCHYASHIL)b=mx(lin(0x1FA065),lin(0x57D597),cl(.5f+p.y*.6f,0,1));
        else if(m==LENTA){V w=v(p.x*CA+p.z*SA,p.y,0);float s2=w.x>0?1:-1;float qx=.58f*s2,qy=.96f,l=hy(qx,qy);float n=fabsf((w.x-s2*.02f)*qy/l-(w.y-.66f)*qx/l);b=n<.075f?lin(0xFFF6DF):lin(0x1C9A60);gl=.05f;}
        else if(m==QORA){b=lin(0x7A3B1E);gl=.14f;}
        else if(m==QOGOZ){b=lin(0xFFF8E6);gl=.03f;V w=v(p.x*CA+p.z*SA,p.y+.46f,-p.x*SA+p.z*CA);float t2=.80f,kz=w.z*cosf(t2)-w.y*sinf(t2),u=fabsf(w.x);
          float ly=kz/.155f+.5f;float f=ly-floorf(ly);if(q.y>.25f&&u>.20f&&u<.84f&&fabsf(kz)<.46f&&fabsf(f-.5f)<.16f)b=mx(b,lin(0xB9A67F),.62f);
          if(q.y<=.25f){float st=sinf(p.y*150)*.5f+.5f;b=mx(b,lin(0xD9C79B),st*.5f);}}
        else{b=lin(0xFFFFFF);gl=.10f;}
        float am=.40f+.22f*q.y;col=ml(b,(am+.78f*di)*ao);float sp=cl(e-.62f,0,1)*gl*2.4f*so+fr*.20f;col=ad(col,v(sp,sp,sp));}
      s[0]+=col.x;s[1]+=col.y;s[2]+=col.z;s[3]+=1;}
    float a=s[3];for(int i=0;i<3;i++)O_[(y*W+x)*4+i]=a>0?powf(cl(s[i]/a,0,1),1/2.2f):0;O_[(y*W+x)*4+3]=a/(S*S);}
  FILE*f=fopen(A[5],"wb");for(int i=0;i<W*H*4;i++)fputc((int)(cl(O_[i],0,1)*255+.5f),f);fclose(f);return 0;}

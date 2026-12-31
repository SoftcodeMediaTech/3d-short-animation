// Upper hemisphere, optical depth and self-shadowing of a stratocumulus deck.
// Precompute on the runner so that each of the eight workers sees identical light.
#include <cmath>
#include <algorithm>
#include <cstdio>
#include <cstdint>
using namespace std;
constexpr float pi=3.14159265358979323846f;
float lattice[1<<18];
inline float ler(float a,float b,float t){return a+t*(b-a);}
inline float sat(float a){return min(1.f,max(0.f,a));}
inline float s(float a){return a*a*(3-2*a);}
inline float n(float x,float y,float z){
 int a=floorf(x),b=floorf(y),c=floorf(z);float u=s(x-a),v=s(y-b),w=s(z-c);
 int i=(a+113*b+7919*c)&262143;
 auto l=[&](int k){return lattice[(i+k)&262143];};
 return ler(ler(ler(l(0),l(1),u),ler(l(113),l(114),u),v),ler(ler(l(7919),l(7920),u),ler(l(8032),l(8033),u),v),w);
}
float density(float x,float y,float z,bool detail){
 if(y<1||y>2.12)return 0;
 float f=n(x*.78,1.85*y,z*.78)*.57+n(x*1.86,y*3.4,z*1.86)*.28+n(x*4.6,6*y,z*4.6)*.15;
 float p=f-.643f-.144f*powf(fabsf((y-1.45f)*1.66f),2);
 if(p<-.09)return 0;
 if(detail)p+=(n(x*8,y*11,z*8)-.5f)*.101+(n(x*18,y*22,z*18)-.5f)*.055+(n(x*41,y*42,z*41)-.5f)*.024;
 return sat(p*7.4f)*s(sat((y-1)*7))*s(sat((2.12f-y)*3));
}
constexpr int W=4096,H=1024;
unsigned char image[H][W][3];
int main(){
 uint32_t a=783742;
 for(float &x:lattice){a=1664525u*a+1013904223u;x=float(a>>8)/16777216;}
 #pragma omp parallel for schedule(dynamic)
 for(int j=0;j<H;j++)for(int i=0;i<W;i++){
  float phi=(float(i+.5)/W-.5)*2*pi,alt=(H-j-.5f)/H*pi*.5;
  float vx=cosf(alt)*sinf(phi),vy=sinf(alt),vz=-cosf(alt)*cosf(phi);
  float t=expf(-5.61*vy),r=ler(.136,.799,t),g=ler(.367,.901,t),b=ler(.791,.985,t);
  float haze=s(sat((vy-.026f)*7));
  float wisps=sat((n(vx*4/vy,.2,vz*8/vy)+.36*n(vx*10/vy,2,vz*22/vy)-.75)*.45);
  float light=0,trans=1;
  if(haze>0){
   float step=min(.154f,.039f/vy);
   float offset=.4f+.12f*lattice[(i*63+j*723)&262143];
   for(float d=1/vy+step*offset;d<2.12f/vy&&trans>.013;d+=step){
    float x=vx*d+5,y=vy*d,z=vz*d-.21f;
    float dens=density(x,y,z,true);if(dens<=.001)continue;
    float tau=0;
    for(float h=.059;h<1.34;h*=1.74)tau+=density(x-.5*h,y+.72*h,z+.49*h,false)*h*5;
    float l=.743+.181*(y-1)+.443*expf(-tau);
    float absorbed=trans*(1-expf(-dens*step*12.f));trans-=absorbed;light+=absorbed*l;
   }
  }
  float alpha=(1-trans)*haze;
  auto pixel=[&](float sky,float tint){return (unsigned char)(255*sat(ler(sky,.98,wisps)*(1-alpha)+haze*light*tint));};
  image[j][i][0]=pixel(r,.996);image[j][i][1]=pixel(g,1.011);image[j][i][2]=pixel(b,1.055);
 }
 printf("P6\n%d %d\n255\n",W,H);
 fwrite(image,1,sizeof(image),stdout);
}

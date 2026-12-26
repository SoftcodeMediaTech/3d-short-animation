import {T,V,pi,group,box,cyl,rod,ball,flat,art} from './king/studio.js'
import {label} from './village.js'
import {tar,lumber,enamel} from './outside.js'
export const bayX=-6.15,bayZ=-11.1
const paint=0xf8f4db,curb=0xc1bcb2
export function square(p,roadStage,tile){
 const rect=(c,x,z,w,l,y=.004)=>flat(p,c,x,y,z,w,l).rotation.x=-pi/2
 const line=(x,z,w,l,c=paint)=>box(p,c,x,.011,z,w,.009,l)
 // Through traffic uses a pre-existing street. Only the new branch is
 // constructed during the meeting. The car leaves via its own apron.
 rect(tar(25,1.53),0,2,170,7.96,0)
 for(let d of [-1,1]){
 line(d*48.1,2,73.8,.114,0xf8bb32)
 line(d*48.1,1.77,73.8,.084,0xf8bb32)
 line(d*47.2,-1.57,75.6,.135)
 line(d*45.1,5.57,79.6,.135)
 rect(tile,d*49.2,-3.43,71.6,2.81)
 for(let j=0;j<30;j++){
 const x=(13.7+2.38*j)*d
 box(p,curb,x,.078,-2.137,2.35,.186,.344,.029)
 }
 }
 for(let x of [6.31,11.73])line(x,2,.14,7.13)
 for(let z=-1.12;z<=5.32;z+=.89)line(9.02,z,4.216,.482)
 for(let x of [-8.6,-7.23,-5.86,-4.49,-3.12])line(x,-2.669,.926,.193)
 rect(tile,0,-17.59,35.9,2.475)
 rect(tile,7.859,-9.176,20.194,14.416)
 rect(tile,-15.709,-9.176,4.49,14.416)
 rect(tar(2,2),-7.817,-10.97,11.331,10.835,.001)
 rect(tar(1.54,.67),bayX,-3.724,7.96,3.589,.002)
 const pad=enamel(0x284251,.62,.22)
 for(const x of [-13.323,-9.013,-3.287]){
 line(x,-11.45,.14,9.534)
 }
 for(const x of [-11.24,bayX]){
 for(let d of [-1,1]){
 box(p,curb,x+d*1.253,.115,-15.117,1.017,.232,.356,.055)
 box(p,0xffcc28,x+d*1.253,.224,-15.117,.411,.034,.228)
 }
 }
 for(let x of [-12.73]){
 cyl(p,pad,x,2.145,-15.82,.067,4.29)
 const sign=group(p,x,3.916,-15.822)
 box(sign,pad,0,0,0,1.354,1.55,.101,.035)
 label(sign,"P",0,.13,-.059,1.202,1.074,"#125793").rotation.y=pi
 label(sign,'P',0,.13,.058,1.202,1.074,'#125793')
 label(sign,'STAFF',0,-.544,.063,1.202,.279,'#125793')
 }
 for(const [x,w] of [[-11.805,3.34],[-.023,4.16]]){
 rect(tile,x,-3.78,w,3.51)
 for(let k=0;k<3;k++)box(p,curb,x+(x<-8?1:-1)*w*.5,.069,-2.56-k*1.179,.16,.167,1.14,.026)
 }
 for(let x of [-14.52,14.16]){
 for(let z of [-15.27,-8.38]){
 box(p,0x935836,x,.346,z,1.648,.716,2.82,.091)
 for(let k=-2;k<=2;k++)for(let d of [-1,1]){
 ball(p,k%2?0x497226:0x6b9f38,x+.367*d,.917,z+k*.493,.463,.431,.462)
 ball(p,d>0?0xe4a921:0xc8322f,x+.33*d,1.293,z+k*.49,.142)
 }
 }
 }
 for(let x of [-19,19,-38,38]){
 cyl(p,pad,x,3.86,-2.7,.093,7.7)
 rod(p,pad,V(x,7.7,-2.7),V(x,8.1,-.64),.062)
 box(p,pad,x,8.1,-.414,.51,.16,1.151,.076)
 box(p,paint,x,8.021,-.37,.444,.039,.892)
 }
 for(let d of [-1,1]){
 const x=d*5.29
 box(roadStage,curb,x,.066,6.14,1.89,.168,.297)
 }
}

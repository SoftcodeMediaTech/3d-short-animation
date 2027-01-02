import {pi,V} from './production.js'
import {cameraPath} from './studio/direction.js'
export const duration=54
// At each cut both scene and place change. Each scene has a single continuous dolly.
const reel=[
[0,'avenue','First contact','A fleet descends across the grid','Patrols overrun a burning intersection','Dive from the skyline into the invasion, staying on the same avenue',[
 [0,33.24,45.05,15.03,-7.44,1.04,8.17,55,.063],
 [.66,24.41,37.13,13.29,-6.428,2.72,8.797,51,.039],
 [1.22,12.415,18.9,11.07,-5.39,1.55,9.17,45,-.018],
 [1.671,6.06,5.19,10.13,-4.211,1.432,9.633,44,-.051],
 [2.14,4.32,2.09,10.82,-2.648,1.288,9.579,42,.015],
 [2.76,2.3,.922,10.67,-.613,1.204,9.705,45,.022]]],
[83,'plaza','Mass surrender','Citizens are already on their knees','Guards seal off the capitol','Descend across the rows to eye level with a terrified family',[
 [2.77,-4.3,26.38,24.65,.23,1.33,-16.71,53,-.019],
 [3.57,-2.77,20.17,18.428,0,1.22,-13.81,51,-.009],
 [4.18,-1.99,10.118,10.85,0,.94,-7.19,46,.026],
 [4.92,-.82,1.451,5.054,0,.724,-.211,35,.008],
 [5.42,-.37,.593,4.105,.02,.718,.02,33,-.014],
 [5.86,.13,.719,3.54,.061,.742,.035,36,0]]],
[176,'flat','Day three','Nate yawns, reaches for his phone and orders another remote','The remote waits at the end of the table, in line with his shoes','Glide past the table, pivot down on the hoodie and follow his hand',[
 [5.87,.572,1.151,3.341,-.07,.941,.048,38,.014],
 [7.09,-.392,1.54,2.328,-.231,.854,.179,36,-.013],
 [7.85,-.538,2.521,1.543,-.318,.85,.238,37,-.115],
 [8.84,-.501,1.473,1.628,-.731,.983,.247,34,-.14],
 [9.94,-.708,1.236,1.37,-.78,.981,.232,33,-.124],
 [11.42,-1.031,1.319,3.559,.039,.973,.178,41,0],
 [12.35,-.579,1.657,3.381,-.14,.946,.186,37,.014],
 [13.13,-.238,1.563,1.673,-.567,1.032,.367,37,.012],
 [13.86,-.412,1.342,1.467,-.451,1.078,.656,36,-.073],
 [14.86,-.578,1.318,1.382,-.414,1.084,.674,36,-.08],
 [15.42,-.641,1.316,1.408,-.49,1.09,.441,34,-.043],
 [16.54,.289,1.298,1.798,-.229,.877,.288,36,.04],
 [17.45,.609,1.27,1.537,.001,.817,.317,33,.03],
 [18.19,.618,.938,1.087,.327,.657,.419,29,.034],
 [19.233,.455,.816,.946,.321,.656,.402,29,.044]]],
[577,'avenue','Artificial eclipse','A carrier drifts across the sun','Cold light washes over the crowd','Look up through the rigging then follow the shadow back to the street',[
 [19.233,2.18,1.021,6.73,-9.03,7.46,9.63,57,.041],
 [20.54,1.136,1.254,6.82,-7.675,8.543,9.51,58,.011],
 [21.323,.92,1.446,6.67,-6.39,9.43,9.54,61,-.049],
 [21.82,.858,1.598,5.911,-3.77,4.45,4.289,58,-.063],
 [22.413,.468,1.546,4.78,-.233,1.329,2.41,42,.018],
 [23.024,.132,1.756,4.002,.001,1.394,2.4,33,.034],
 [23.867,-.197,1.749,3.716,.04,1.425,2.369,33,-.021]]],
[716,'flat','No glare','One eyelid rises','The glare disappears from the television','Read his eye, follow his gaze around the end of the sofa',[
 [23.866,-.744,1.204,1.102,-.791,.981,.242,35,-.153],
 [24.66,-.717,1.177,1.187,-.791,.98,.241,33,-.127],
 [25.48,-.479,1.32,1.542,-.716,1.004,.278,34,-.059],
 [25.997,-.05,1.519,1.159,-.698,.999,.392,43,0],
 [26.45,-.619,1.438,.922,-1.212,1.105,1.828,49,.043],
 [26.96,-.941,1.176,1.165,.043,1.274,3.76,38,.019],
 [27.666,-.664,1.104,1.618,.112,1.278,3.748,37,0]]],
[830,'avenue','Sonic boom','Fighters race beneath the fleet','Condensation follows the pressure front','Whip along the formation across the lamp posts',[
 [27.666,-.74,1.74,3.07,-10.97,6.61,9.39,54,-.094],
 [28.21,-.347,1.86,3.49,-6.72,6.57,8.821,55,-.07],
 [28.687,.236,2.234,4.14,1.633,6.467,8.54,57,.049],
 [29.46,.799,2.409,4.23,12.621,6.52,8.18,61,.148]]],
[884,'flat','Lost blanket','Glass shatters and the tartan blanket slips off the sofa','Nate reels it in, two paws pull back','Track the fall then drop to the height of the cat',[
 [29.466,.142,1.468,2.19,-1.036,1.51,-.481,43,.015],
 [30.3,.267,1.386,2.473,-.919,1.087,-.178,42,-.019],
 [30.87,.41,1.314,2.534,-.288,.857,.312,39,0],
 [31.906,.994,.719,2.128,-.036,.342,.859,41,.038],
 [32.338,.49,.793,2.041,-.234,.508,.54,39,.041],
 [33.137,-.478,1.212,1.398,-.772,.97,.235,32,.018],
 [33.849,-.605,1.202,1.256,-.787,.972,.227,32,-.072],
 [34.56,.56,1.127,2.329,-.419,.52,.847,46,-.011],
 [35.25,.448,1.16,2.498,-.348,.566,.699,46,.015],
 [35.94,-.104,1.02,2.443,-.172,.655,.685,43,.012],
 [36.54,-.237,.819,2.57,-.026,.609,.715,43,.018],
 [37.28,-.366,.758,2.593,-.077,.646,.696,43,-.018],
 [38.14,-.475,.754,2.521,-.141,.664,.747,44,.018],
 [38.61,-.113,.666,2.271,.091,.506,.746,46,.004],
 [39.032,.589,.186,1.283,.647,.113,.644,34,-.011],
 [39.477,.717,.147,1.176,.696,.109,.638,33,0],
 [39.81,.184,.466,1.946,.033,.456,.689,43,.018],
 [40.266,-.596,1.198,1.51,-.709,1.066,.349,37,-.041]]],
[1208,'bunker','Eight seconds','Carter briefs his team as the blast doors start unlocking','The search party walks right up to him','Approach his medals then retreat along the corridor to reveal the breach',[
 [40.266,1.32,1.155,3.714,-.126,.997,.183,36,.024],
 [41.519,.358,1.084,2.924,-.137,1.226,.219,36,.015],
 [42.88,-.483,1.35,2.202,-.051,1.315,.259,34,-.024],
 [43.984,-.776,1.478,1.799,-.183,1.472,.297,33,-.018],
 [45.14,-.347,1.365,1.716,-.187,1.417,.314,34,0],
 [46.29,-.221,1.065,.891,-.181,1.005,.363,32,.016],
 [46.85,-.178,1.042,.837,-.186,1.005,.36,33,0],
 [47.834,.806,1.916,3.557,-.076,1.317,-.696,51,-.028],
 [48.78,.379,1.855,3.754,-.071,1.348,-.69,53,0],
 [49.638,.308,1.459,3.008,-.088,1.254,-.647,42,.03],
 [50.667,.236,1.261,2.478,-.142,1.329,-.483,39,-.025],
 [51.333,.103,1.277,2.391,-.148,1.298,-.406,39,-.015]]],
[1540,'flat','Perfect cover','Nate raises the blanket','His last visible eye vanishes under the plaid','Retreat from his face and reveal the whole hiding place',[
 [51.333,-.374,1.351,1.53,-.569,.976,.229,34,-.067],
 [52.222,-.627,1.267,1.693,-.633,.949,.269,34,-.017],
 [53.41,.169,1.393,2.969,-.066,.959,.17,36,.012],
 [54,.58,1.294,3.353,-.026,.917,.138,37,0]]]
]
export const shots=reel.map(([frame,location,scene,action,reaction,camera,keys],i)=>{
 const at=frame/30,end=(reel[i+1]?.[0]??1620)/30
 keys[0][0]=at;keys.at(-1)[0]=end
 return {at,location,scene,action,reaction,camera,line:scene,cut:i>0,wide:keys.map(([t,x,y,z,a,b,c,f,roll])=>[t,a,b,c,Math.hypot(x-a,z-c),Math.atan2(x-a,z-c),y-b,roll]),keys}
})
export const indexAt=t=>shots.findLastIndex(s=>s.at<=t)
export function operator(camera){
 const rail=cameraPath(shots,true)
 return (t,i)=>{
  rail(camera,t,i)
  const {keys}=shots[i]
  const n=Math.min(keys.length-2,Math.max(0,keys.findLastIndex(k=>k[0]<=t)))
  const a=keys[n],b=keys[n+1],u=Math.max(0,Math.min(1,(t-a[0])/(b[0]-a[0]))),q=u*u*(3-2*u)
  const lens=k=>Math.hypot(k[1]-k[4],k[2]-k[5],k[3]-k[6])
  camera.focus=lens(a)+(lens(b)-lens(a))*q
  camera.fov=a[7]+(b[7]-a[7])*q
  const shock=at=>t<at?0:Math.exp(-5.51*(t-at))*Math.sin(64*(t-at))
  camera.rotateZ(.028*shock(1.827)+.029*shock(29.55)+.012*shock(49.225))
  camera.updateProjectionMatrix();camera.updateMatrixWorld(true)
 }
}

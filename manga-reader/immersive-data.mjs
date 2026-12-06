import {windowSeatPage} from './immersive-window-seat.mjs';
// Page coordinates and space coordinates are independent. Both use the same asset IDs.
export const assets={
  sakuraThought:'佐倉くんの心の声', penSound:'ペンの描き文字',
  campus:'校舎外観', lecture:'授業中の教室', windows:'桜の窓辺', sakuraSeat:'佐倉くんと机', reikaSeat:'レイカと机', chapterLogo:'第1話ロゴ',
  classroom:'教室', classroomRear:'教室全景', logo:'第1話タイトル', school:'校舎', schoolPanorama:'桜の校舎', boy:'主人公', reika:'月城レイカ', notebook:'計画ノート', surprise:'主人公の反応'
};

export const page={
  width:800, height:1060,
  entrance:'classroom', exit:'return',
  panels:[
    {id:'classroom',x:267,y:114,w:503,h:201,pose:'room',bubbles:[{x:.94,y:.91,text:'いつもの教室。',align:'right'}]},
    {id:'school',x:30,y:114,w:225,h:201,asset:'classroomRear',focusX:.56,focusY:.44,bubbles:[{x:.08,y:.08,text:'放課後まで、\nあと少し。'}]},
    {id:'reika',x:353,y:327,w:417,h:262,asset:'reika',background:'classroom',focusX:.52,focusY:.43,bubbles:[{x:.94,y:.06,text:'隣の席の、\n月城レイカ。',align:'right'}]},
    {id:'boy',x:30,y:327,w:311,h:262,asset:'boy',background:'classroom',focusX:.59,focusY:.44,bubbles:[{x:.08,y:.89,text:'何を書いて\nいるんだろう。'}]},
    {id:'notebook',x:30,y:601,w:740,h:215,asset:'notebook',focusX:.5,focusY:.52,bubbles:[{x:.94,y:.08,text:'世界征服計画……？',align:'right'}]},
    {id:'surprise',x:330,y:828,w:440,h:191,asset:'surprise',focusX:.53,focusY:.44,bubbles:[{x:.94,y:.08,text:'……え？',align:'right'}]},
    {id:'return',x:30,y:828,w:288,h:191,pose:'exit',bubbles:[{x:.08,y:.91,text:'俺の隣に、\nとんでもない奴がいる。'}]}
  ]
};

export const space=[
  {asset:'classroom',x:0,y:30,z:960,w:2300,h:1725},
  {asset:'reika',x:246,y:78,z:415,w:425,h:566},
  {asset:'boy',x:-236,y:62,z:352,w:411,h:548}
];

export const camera=(x,y,z,aimX=0,aimY=0,zoom=1,roll=0)=>({x,y,z,aimX,aimY,aimZ:780,zoom,roll,fov:63});
export const poses={
  room:camera(0,0,-445,0,0,.85),
  exit:camera(0,26,-433,0,21,.85)
};
export const route=[
  {id:'A', label:'ページ全景',camera:poses.room},
  {id:'B', label:'教室のコマへ',camera:poses.room},
  {id:'C', label:'コマ枠を抜ける',camera:camera(-12,-8,-301,5,4,.94)},
  {id:'D', label:'教室の中',camera:camera(-56,5,-218,42,18)},
  {id:'E', label:'主人公のそばを通過',camera:camera(-152,6,19,93,-13,1,.027)},
  {id:'F', label:'月城レイカ',camera:camera(222,-93,34,251,-110,.94,-.025)},
  {id:'G', label:'世界征服計画ノート',camera:camera(258,122,58,302,237,.96,.008),hold:800,stop:true},
  {id:'H', label:'後退して二人を見る',camera:camera(-16,-36,-291,1,-45,.91)},
  {id:'I', label:'窓の方へ向き直る',camera:camera(-108,-79,-342,-153,-90,.90,-.018)},
  {id:'J', label:'出口の構図',camera:poses.exit},
  {id:'K', label:'出口の窓枠を抜ける',camera:poses.exit},
  {id:'L', label:'元のページ',camera:poses.exit}
];
export const narration=[
  {at:4,text:'隣の席に座る、あの子。',x:.19,y:.77},
  {at:5,text:'月城レイカ。',x:.79,y:.25},
  {at:6,text:'……世界征服計画？',x:.95,y:.71,vertical:true,size:16}
];

const viewpoints={classroom:poses.room,school:route[2].camera,reika:route[5].camera,boy:route[4].camera,
  notebook:route[6].camera,surprise:route[7].camera,return:poses.exit};
const first={
  ...page, id:'classroom', title:'第1話　世界征服計画', titleArt:'logo', space, route, narration,
  inset:{node:'G',asset:'notebook'}, panels:page.panels.map(panel=>({...panel,camera:viewpoints[panel.id]}))
};

const outside=first.panels.find(panel=>panel.id==='school');
const open=first.panels.find(panel=>panel.id==='classroom');
const note=first.panels.find(panel=>panel.id==='notebook');
const face=first.panels.find(panel=>panel.id==='surprise');
const schoolWide=camera(-54,-10,-435,-10,-5,.84);
const schoolExit=camera(120,19,-460,143,15,.83);
const second={
  ...first,id:'after-school', title:'第1話　放課後', titleArt:undefined, entrance:'school',exit:'classroom',
  space:[{asset:'schoolPanorama',x:0,y:20,z:610,w:4980,h:1658,coverViewport:true}],
  panels:[
    {...outside,x:30,y:114,w:740,h:264,asset:undefined,pose:'room',camera:schoolWide},
    {...note,x:409,y:391,w:361,h:300},
    {...face,x:30,y:391,w:366,h:300},
    {...open,x:30,y:704,w:740,h:315,pose:'exit',camera:schoolExit,
      bubbles:[{x:.93,y:.10,text:'本当に、\n計画してるのか？',align:'right',vertical:true}]}
  ],
  route:[
    {id:'A',label:'ページ全景',camera:schoolWide},
    {id:'B',label:'校舎のコマへ',camera:schoolWide},
    {id:'C',label:'校舎前へ',camera:camera(-82,-26,-305,-27,-17,.93)},
    {id:'D',label:'表情へ寄る',camera:camera(204,-15,-90,240,-9,1.08),hold:650},
    {id:'E',label:'後退して空を見上げる',camera:camera(10,-112,-320,45,-118,.88)},
    {id:'J',label:'出口の構図',camera:schoolExit},
    {id:'K',label:'出口の窓枠を抜ける',camera:schoolExit},
    {id:'L',label:'元のページ',camera:schoolExit}
  ],
  narration:[{at:3,text:'本当に、計画してるのか？',x:.94,y:.62,vertical:true}],inset:{node:'D',asset:'surprise'}
};
export const sampleProject={format:'ahako-immersive',version:1,title:'隣の席の世界征服',pages:[windowSeatPage(camera),second]};

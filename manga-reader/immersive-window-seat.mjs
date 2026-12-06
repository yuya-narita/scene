// The portraits and the pen tip are three framings of one set of planes.
export function windowSeatPage(camera){
  const entrance=camera(-100,-114,-200,-28,-105,1.02);
  const reika=camera(129,-19,-210,239,-23,1.00);
  const hand=camera(307,80,133,307,81,1.02);
  const glance=camera(-145,-148,109,-145,-148,1.08);
  const wide=camera(-29,5,-405,0,-17,.88);
  const twoShot=camera(-37,-44,-320,-17,-40,.88);
  const shoulder=camera(30,-45,-240,108,-54,.94);
  const writing=camera(218,24,-102,275,52,1.07);
  const notebook=camera(279,65,70,329,95,1.12);
  // These planes overlap in pairs before the camera returns to the desks.
  const layeredArt=[
    {asset:'campus',x:-220,y:-625,z:1095,w:1680,h:560,coverViewport:true,coverDuring:[4.04,4.92],exhibit:true,unframed:true,visibleDuring:[3,4.45,5.12,6.2]},
    {asset:'chapterLogo',x:-344,y:-678,z:960,w:595,h:198,exhibit:true,unframed:true,visibleDuring:[4,4.86,5.12,5.85]},
    {asset:'lecture',x:104,y:-575,z:1180,w:1750,h:984,exhibit:true,unframed:true,visibleDuring:[5.08,6,6.83,7.74]},
    {asset:'windows',x:210,y:-112,z:976,w:2350,h:1175,exhibit:true,unframed:true,visibleDuring:[6.45,8,11.25,12.9]}
  ];
  const node=(id,label,camera,extra={})=>({id,label,camera,...extra});
  const route=[
    node('A','ページ全景',entrance),node('B','佐倉くんのコマへ',entrance),
    node('C','コマ枠を抜ける',camera(-82,-85,-249,-25,-81,.94)),
    node('D','白い空間の二人',twoShot),
    node('E','桜の向こうの校舎',camera(-166,-292,-515,-222,-337,.73),{ms:950}),
    node('F','校舎に重なるタイトル',camera(-338,-674,-20,-344,-678,1.03),{hold:620}),
    node('G','教室へ',camera(9,-498,-174,99,-581,.88)),
    node('H','窓辺が重なる',camera(28,-263,-248,154,-311,.90)),
    node('I','佐倉くんの視線へ',camera(-55,-55,-354,-35,-45,.90)),
    node('I2','肩越しに見えるレイカ',shoulder,{ms:1600}),
    node('I3','桜を背にした月城レイカ',reika,{hold:450}),
    node('I4','ノートを書く手',writing),
    node('I5','ノートへ寄る',notebook),
    node('J','ペン先',hand,{hold:450}),node('K','コマ枠を抜ける',hand),
    node('L','元のページ',hand)
  ];
  const panel=(id,y,h,view,options)=>({id,x:15,y,w:770,h,camera:view,bubbles:[],...options});
  const caption=text=>[{x:.04,y:.18,text,size:23,padding:12}];
  return {
    id:'window-seats',title:'第1話　隣の席の世界征服',width:800,height:1132,
    entrance:'boy',exit:'notebook',panelHeader:true,whiteSpace:true,
    panels:[
      panel('school',8,168,wide,{asset:'campus',overlay:'chapterLogo',focusY:.30}),
      panel('classroom',188,180,wide,{asset:'lecture',focusY:.73,bubbles:caption('いつもの\n教室。')}),
      panel('boy',380,230,entrance,{pose:'room',bubbles:caption('また何か\n書いとる')}),
      panel('reika',622,252,reika,{pose:'view',bubbles:caption('隣の席の\n月城レイカ。')}),
      panel('notebook',886,228,hand,{x:305,w:480,pose:'exit',imageText:'カリ……'}),
      panel('glance',886,228,glance,{w:278,pose:'view'})
    ],
    space:[
      {asset:'windows',x:0,y:20,z:1290,w:4100,h:2050,coverViewport:true},
      ...layeredArt,
      {asset:'sakuraThought',x:-131,y:-233,z:241,w:181,h:98,order:1,visibleDuring:[7.95,8.28,8.70,9.50]},
      {asset:'penSound',x:351,y:60,z:356,w:62,h:20,order:1,visibleDuring:[11.85,12.65,15.1,15.6],staticPanel:'notebook'},
      {asset:'reikaSeat',x:172,y:183,z:365,w:640,h:853},
      {asset:'sakuraSeat',x:-219,y:180,z:248,w:670,h:893}
    ],route,narration:[]
  };
}

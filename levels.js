// levels.js — dữ liệu 20 cấp độ từ dễ tới khó
const LEVELS = [
  {targets:[{x:300,y:250,shape:'square',rot:0}],
   pieces:[{x:100,y:450,shape:'square',rot:0,color:'#ff6666'}]},
  {targets:[{x:300,y:250,shape:'circle',rot:0}],
   pieces:[{x:120,y:460,shape:'circle',rot:0,color:'#66ff66'}]},
  {targets:[{x:300,y:250,shape:'triangle',rot:0}],
   pieces:[{x:150,y:470,shape:'triangle',rot:0,color:'#6666ff'}]},
];
for (let i = 4; i <= 20; i++) {
  LEVELS.push({
    targets: [
      {x: 200 + (i % 3) * 150, y: 200, shape: i % 5 === 0 ? 'hexagon' : 'square', rot: 0}
    ],
    pieces: [
      {x: 100 + (i % 4) * 100, y: 450, shape: i % 5 === 0 ? 'hexagon' : 'square', rot: 0, color: `hsl(${i*18},70%,60%)`}
    ]
  });
}
const S1 = [
[1,'Elimination','Rahul','ARROW'],[2,'Elimination','SIRR','IMSKY63'],[3,'Elimination','Bikash','Harsil'],[4,'Elimination','DIGIT','A1 Gaming'],[5,'Elimination','Warner','Psyco Punisher'],[6,'Elimination','Prince Patel','DHONI 7'],[7,'Elimination','SS OGGY','Batman XI'],[8,'Elimination','Ibrahim Vai','Bishu'],
[9,'Knockout','A1 Gaming','DHONI 7'],[10,'Knockout','SIRR','Bikash'],[11,'Knockout','Warner','Rahul'],[12,'Knockout','Batman XI','Bishu'],
[13,'Qualifier 1','A1 Gaming','Bikash'],[14,'Eliminator 2','Warner','Bishu'],[15,'Qualifier 2','A1 Gaming','Bishu'],[16,'Grand Finale','A1 Gaming','Bikash']
];
const S2=[];
function block(first,round,date,pairs){pairs.forEach((p,i)=>S2.push([first+i,round,...p.split('|'),Array.isArray(date)?date[i]:date]));}
block(1,'Elimination 1','6 Jul 2025',['Shubham Singh|Sudarshan Khanal','Sonu Singh|Rafey','Ved Raghuwanshi|Krishna Mani','Krishna Jadega|Tatsuya Og','Dhillon|Shubham Mishra','Hemanth|Raditz']);
block(7,'Elimination 1','7 Jul 2025',['Inner Devil|Naman','VK18FOREVER|Prateek Zone','Rahul|Rolex','Rip|Mono','Vishal|WarnxR','Hansu|Digit']);
block(13,'Elimination 1','8 Jul 2025',['Kalinga Warrior|Unique','Brendon McCullum|Gopu','SS Oggy XI|Nur 700','Avenger|Abhi','Kingback|Abhishek','Veva Cricky|DC Divya']);
block(25,'Elimination 2','10 Jul 2025',['Rahul|Dhillon','Rolex|Rafey','Veva Cricky|Sonu Singh','SS Oggy XI|VK18FOREVER','Kalinga Warrior|IndiaBaba','Raditz|Tatsuya Og']);
block(31,'Elimination 2','11 Jul 2025',['Unique|Sudarshan Khanal','Kingback|Mono','Ved Raghuwanshi|Sarada 96','Shubham Singh|WarnxR','DC Divya|Nur 700','No pain|Vishal']);
block(37,'Elimination 3','12 Jul 2025',['Vishal|Unique','Ved Raghuwanshi|Kalinga Warrior','No pain|WarnxR','DC Divya|Hemanth','Gopu|Rahul','Kingback|Nischal']);
block(43,'Elimination 3',['12 Jul 2025','12 Jul 2025','12 Jul 2025','13 Jul 2025','13 Jul 2025','13 Jul 2025'],['Rolex|Tatsuya Og','Sonu Singh|Prateek Zone','Nur 700|Rafey','Mono|Sarada 96','Avenger|VK18FOREVER','Veva Cricky|Shubham Singh']);
block(49,'Elimination 3','13 Jul 2025',['Naman|Raditz','Inner Devil|Brendon McCullum','Rip|Abhi','SS Oggy XI|Hansu','Digit|Dhillon','Ahmad Mods|Sudarshan Khanal']);
block(55,'Elimination 4','14 Jul 2025',['Nischal|Vishal','Inner Devil|Hansu','Kingback|Rahul','VK18FOREVER|Kalinga Warrior','Rip|Tatsuya Og','Mono|Gopu']);
block(61,'Elimination 4','14 Jul 2025',['Raditz|Prateek Zone','Sarada 96|Unique','Brendon McCullum|Rolex','Sonu Singh|Dhillon','Shubham Singh|Naman','Hemanth|SS Oggy XI']);
block(73,'Knockout','16 Jul 2025',['Rolex|Ved Raghuwanshi','Veva Cricky|Rahul','Sudarshan Khanal|Avenger','Vishal|WarnxR','VK18FOREVER|Ahmad Mods','DC Divya|Hansu']);
block(79,'Knockout','17 Jul 2025',['Gopu|Abhi','Nur 700|Shubham Singh','Inner Devil|Dhillon','Naman|Sarada 96','Mono|Tatsuya Og','Rafey|Hemanth']);
block(85,'Quarter-final','18 Jul 2025',['Hansu|Abhi','Nur 700|Sudarshan Khanal','Rolex|Dhillon','Hemanth|Sarada 96','Mono|Ahmad Mods','Veva Cricky|Vishal']);
block(91,'Finale','19 Jul 2025',['Hansu|Mono','Nur 700|Sarada 96']);
block(93,'Finale',null,['Vishal|Dhillon','Mono|Sarada 96','Mono|Vishal','Mono|Dhillon']);
const SEASONS = {
1:{id:1,name:'Season 1',dates:'March 2025 launch',participants:16,winners:['Bikash','A1 Gaming','Bishu'],matches:S1,rounds:['Elimination','Knockout','Qualifier 1','Eliminator 2','Qualifier 2','Grand Finale'],summary:'The inaugural season',featured:['Bikash','A1 Gaming','Bishu']},
2:{id:2,name:'Season 2',dates:'July 2025',participants:36,winners:['Mono','Dhillon','Vishal'],matches:S2,rounds:['Elimination 1','Elimination 2','Elimination 3','Elimination 4','Knockout','Quarter-final','Finale'],summary:'The second chapter',featured:['Mono','Dhillon','Vishal']}
};
const finaleLabels={91:'Finale round',92:'Finale round',93:'Qualifier 1',94:'Eliminator',95:'Qualifier 2',96:'Grand Finale'};
const winners1={1:'Rahul',2:'SIRR',3:'Bikash',4:'A1 Gaming',5:'Warner',6:'DHONI 7',7:'Batman XI',8:'Bishu',9:'A1 Gaming',10:'Bikash',11:'Warner',12:'Bishu',13:'Bikash',14:'Bishu',15:'A1 Gaming',16:'Bikash'};
const winners2={93:'Dhillon',94:'Mono',95:'Mono',96:'Mono'};
function outcome(s,m){const winner=(s===1?winners1:winners2)[m[0]];return winner?{name:winner,type:'confirmed'}:null;}
// Official Season 2 final standings as published through match 96, in poster order.
// [name, played, wins, losses, points, net run rate]
const official2 = [
 ['Mono',10,9,1,18,71.50],['Dhillon_here',8,7,1,14,89.50],['Vishal',8,6,2,12,39.50],['Sarada 96',8,5,3,10,60.50],['Nur 700',7,4,3,8,12.50],['Hansu',7,4,3,8,7.00],['Rolex',6,5,1,10,47.00],['Veva Cricky',6,5,1,10,6.00],
 ['Abhi',6,4,2,8,41.00],['Hemanth',6,4,2,6,13.00],['Ahmad Mods',6,3,3,6,26.00],['Sudarsan Khanal',6,2,4,4,-8.00],['Inner Devil',5,4,1,8,33.50],['Avenger',5,4,1,8,7.50],['Ved Raghuwansi',5,3,2,6,26.00],['VK18FOREVER',5,3,2,6,20.00],
 ['Shubham Singh',5,3,2,6,15.50],['Gopu',5,2,3,4,11.00],['WarnxR',5,2,3,4,1.20],['Dc Divya',5,2,3,4,-0.50],['Rafey',5,2,3,4,-20.00],['Rahul',5,2,3,4,-25.50],['Tatsuya Og',5,2,3,4,-31.00],['Naman',5,2,3,4,-32.00],
 ['Nischal_18',4,1,3,2,-8.00],['Unique',4,1,3,2,-10.00],['RAIDTz',4,1,3,2,-15.00],['Kingback',4,1,3,2,-23.50],['Sonu Singh',4,1,3,2,-27.50],['Rip',4,1,3,2,-34.00],['Digit',4,0,4,0,-11.36],['No pain',4,0,4,0,-12.60],
 ['Kalinga Warrior',4,0,4,0,-13.91],['SS oggy xi',4,0,4,0,-29.00],['Prateek Zone',4,0,4,0,-57.00],['Brendon McCullum',4,0,4,0,-67.00]
];
const alias2={'dhillon_here':'dhillon','sudarsan khanal':'sudarshan khanal','ved raghuwansi':'ved raghuwanshi','nischal_18':'nischal','raidtz':'raditz'};
function playerKey(s,name){const k=name.toLowerCase().trim();return s===2?(alias2[k]||k):k;}
function standings(s){
 const d=SEASONS[s];
 const names=s===2?official2.map(r=>r[0]):[...new Set(d.matches.flatMap(m=>[m[2],m[3]]).concat(d.winners))];
 const rows=names.map((name,i)=>{
  const key=playerKey(s,name),fixtures=d.matches.filter(m=>playerKey(s,m[2])===key||playerKey(s,m[3])===key);
  const last=fixtures.reduce((i,m)=>Math.max(i,d.rounds.indexOf(m[1])),-1);
  const place=d.winners.findIndex(n=>playerKey(s,n)===key)+1;
  const stage=place?['Champion','Runner-up','Third place'][place-1]:(d.rounds[last]||'Participant');
  const row={name,place,fixtures:fixtures.length,stage,last};
  if(s===2){const [,played,wins,losses,points,nrr]=official2[i];Object.assign(row,{rank:i+1,played,wins,losses,points,nrr,status:i<3?'Qualified':'Eliminated'});}else{const played=fixtures.length,wins=fixtures.filter(m=>playerKey(s,winners1[m[0]])===key).length;Object.assign(row,{played,wins,losses:played-wins,points:wins*2});}
  return row;
 });
 return s===2?rows:rows.sort((a,b)=>(a.place||99)-(b.place||99)||b.points-a.points||b.last-a.last||a.name.localeCompare(b.name));
}

const STREAMS={
1:[
 ['g_iaYM53x9M','Round 1: Elimination matches','Elimination Round'],
 ['anqGd8NfIYY','Round 2: Knockout matches','Knockout Round'],
 ['MaCeOJbCuKo','Round 3: The Final Chase','Finale']
],
2:[
 ['cnBxHAbXuUg','Day 1: Championship Action','Round 1'],
 ['EQI2JCIqgEM','Day 2: Championship Action','Round 1'],
 ['ijsWwlphRfY','Day 3: Competitive Action','Round 1'],
 ['M4J3PWZIRVM','Day 4: Competitive Action','Round 1'],
 ['XveLPIbDJr8','Day 5: Competitive Action','Round 1'],
 ['PwUD7zYOW5I','Day 6: Competitive Action','Round 1'],
 ['aVj5SiiR7tM','Day 7: Competitive Action','Round 1'],
 ['VIqO9P7KOLA','Day 8: Competitive Action','Round 1'],
 ['F87Gauk8TTg','Day 9: Competitive Action','Round 1'],
 ['nGalGieKWzo','Day 10: Competitive Action','Round 1'],
 ['LZckeSL_AaM','Day 11: Competitive Action','Round 2'],
 ['_2-SjJkm0aE','Day 12: Competitive Action','Round 2'],
 ['FfgZ9fePS4U','Day 13: Quarter Final','Quarter-final'],
 ['9UrZwX4r660','Day 14: Grand Finale','Grand Finale']
]};
const SEASON2_PLAYLIST='https://www.youtube.com/playlist?list=PLaLzWKgL0caSU5IExMq6-8qTzjYw34Syx';

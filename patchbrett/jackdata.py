import json
C=json.load(open('jk/cand.json'))
# modul: [(kandidat-indeks eller (x,y) i px, navn, i/o/x)]
S={
'plaits':[(7,'Model','i'),(8,'Timbre CV','i'),(9,'FM','i'),(10,'Morph CV','i'),(11,'Harmonics CV','i'),(12,'Trig','i'),(16,'Level','i'),(13,'V/Oct','i'),(14,'Out','o'),(15,'Aux','o')],
'maths':[(0,'1 Signal inn','i'),(1,'1 Trig','i'),(2,'2 Signal inn','i'),(3,'3 Signal inn','i'),(6,'4 Trig','i'),(4,'4 Signal inn','i'),(15,'1 Rise CV','i'),(19,'1 Both CV','i'),(25,'1 Cycle','i'),(18,'4 Rise CV','i'),(21,'4 Both CV','i'),(28,'4 Cycle','i'),
  (29,'1 Ut','o'),(30,'2 Ut','o'),(31,'SUM','o'),(32,'3 Ut','o'),(33,'4 Ut','o'),(36,'EOR','o'),(37,'1 Unity','o'),(38,'OR','o'),(39,'4 Unity','o'),(40,'EOC','o')],
'metro':[(1,'Aux A','i'),(2,'Gate','o'),(3,'Pitch','o'),(6,'Sync','o'),(4,'Aux B','i'),(7,'Reset','i'),(8,'Clk inn','i'),(9,'Clk ut','o')],
'elements':[(6,'V/Oct','i'),(7,'FM','i'),(8,'Gate','i'),(9,'Strength','i'),(11,'Ext In Blow','i'),(12,'Ext In Strike','i'),(23,'Out L','o'),(24,'Out R','o'),
  (25,'Bow Timbre CV','i'),(29,'Flow CV','i'),(26,'Blow Timbre CV','i'),(27,'Mallet CV','i'),(30,'Strike Timbre CV','i'),(28,'Damping CV','i'),(31,'Geometry CV','i'),(32,'Position CV','i'),(33,'Brightness CV','i'),(34,'Space CV','i')],
'marbles':[(13,'t Bias CV','i'),(12,'X Bias CV','i'),(14,'t Clock','i'),(15,'Rate CV','i'),(16,'Jitter CV','i'),(17,'Deja Vu CV','i'),(18,'Steps CV','i'),(19,'Spread CV','i'),(20,'X Clock','i'),
  (21,'t1','o'),(23,'t2','o'),(24,'t3','o'),(25,'Y','o'),(26,'X1','o'),(22,'X2','o'),(27,'X3','o')],
'pam':[(1,'Clock','i'),(2,'Run','i'),(3,'Tempo','i')]+[(4+i,f'Ut {i+1}','o') for i in range(8)],
'steppy':[(0,'Clk','i'),(5,'Reset','i'),(1,'Out A','o'),(2,'Out B','o'),(6,'Out C','o'),(7,'Out D','o')],
'scales':[(1,'Out A','o'),(2,'Trig ut','o'),(3,'Out B','o'),(4,'Pitch','i'),(5,'Trig inn','i'),(6,'Shift','i')],
'a199':[('A','Audio inn','i'),(0,'Ext. feedback inn','i'),(1,'Reverb ut','o'),(2,'Mix ut','o')],
'ona':[(7,'FM','i'),(8,'Oct','i'),(9,'Sync','i'),(10,'PW','i'),(11,'Kompleks 1','o'),(12,'Kompleks 2','o'),(13,'Sub ½','o'),(14,'Sub ¼','o'),(17,'Sinus','o'),(18,'Trekant','o'),(19,'Sag','o'),(20,'Firkant','o')],
'doepferadsr':[(0,'Gate','i'),(1,'Retrig','i'),(2,'Ut','o'),(3,'Ut 2','o'),(4,'Invertert ut','o')],
'filter8':[(20,'V/Oct','i'),(21,'Exp FM','i'),(22,'Lin FM','i'),(24,'Res CV','i'),(31,'Inn','i'),(32,'Hold','i'),(27,'LP1','o'),(28,'LP2','o'),(29,'LP3','o'),(30,'LP4','o'),
  ((22,522),'Inn 2','i'),((71,522),'HP','o'),(34,'BP+N','o'),(35,'PS','o'),(36,'BP4','o'),(37,'Ping','i')],
'zadar':[(12,'Trig A','i'),(13,'Trig B','i'),(14,'Trig C','i'),(15,'Trig D','i'),(16,'Asgn A','i'),(17,'Asgn B','i'),(18,'Asgn C','i'),(19,'Asgn D','i'),(22,'Out A','o'),(20,'Out B','o'),(21,'Out C','o'),(23,'Out D','o')],
'befacoadsr':[(0,'Gate','i'),(1,'Trig','i'),(3,'Ut','o'),(6,'A CV','i'),(4,'D CV','i'),(5,'S CV','i'),(8,'R CV','i')],
'magneto':[(2,'Left In','i'),(10,'Right In','i'),(15,'Left Out','o'),(23,'Right Out','o'),(29,'Send','o'),(41,'Return','i'),(44,'Clk In','i'),(45,'Rec Gate','i'),(46,'Shift','i'),(47,'∞','i'),(48,'Reverse','i'),(49,'Play','i'),(50,'Pause','i'),(51,'Tap','i'),(52,'Spring','i'),
  (6,'Speed CV','i'),(11,'Wet CV','i'),(16,'Repeats CV','i'),(28,'Clk 1 Out','o'),(30,'Clk 2 Out','o'),(43,'Clk 3 Out','o'),(53,'Clk 4 Out','o')],
'fourplay':[(3,'CV 1','i'),(8,'CV 2','i'),(13,'CV 3','i'),(18,'CV 4','i'),(19,'In 1','i'),(20,'In 2','i'),(21,'In 3','i'),(22,'In 4','i'),(23,'Out 1','o'),(24,'Out 2','o'),(25,'Out 3','o'),(26,'4 / Mix','o')],
'b2600vco':[(3,'Tri','o'),(4,'Saw','o'),(6,'Sine','o'),(7,'Pulse','o'),(8,'Kybd CV','i'),(9,'FM1 CV','i'),(10,'FM2 CV','i'),(11,'FM3 CV','i'),(12,'PWM CV','i')],
'midi1u':[(1,'Pitch','o'),(2,'Mod','o'),(3,'Gate','o'),(4,'Clk','o'),(5,'Vel','o'),(6,'CC','o'),(7,'Trig','o'),(8,'Rst','o')],
'stereo1u':[(0,'L','i'),(1,'R','i')],
'es9':[(i,f'Ut {n+1}','o') for n,i in enumerate([1,4,5,10,13,17,20,23])]+[(2,'Inn 1','i'),((131,147),'Inn 2','i'),(6,'Inn 3','i'),(11,'Inn 4','i'),(14,'Inn 5','i'),(18,'Inn 6','i'),(21,'Inn 7','i'),(24,'Inn 8','i'),(7,'Inn 9','i'),(12,'Inn 10','i'),(15,'Inn 11','i'),((216,393),'Inn 12','i'),(22,'Inn 13','i'),(25,'Inn 14','i')],
}
out={}
for k,L in S.items():
    W,H,c=C[k]['W'],C[k]['H'],C[k]['c']
    J=[]
    for ref,n,t in L:
        if ref=='A': x,y=c[0][0],205
        elif isinstance(ref,tuple): x,y=ref
        else: x,y=c[ref][0],c[ref][1]
        J.append([round(x/W,4),round(y/H,4),n,t])
    out[k]=J
json.dump(out,open('jk/jacks.json','w'),ensure_ascii=False,separators=(',',':'))
print({k:len(v) for k,v in out.items()})
# kontrollbilder
import cv2
for k,J in out.items():
    im=cv2.imread('patch/euro/'+k+'.webp');H,W=im.shape[:2];sc=2 if W<400 else 1.4;v=cv2.resize(im,None,fx=sc,fy=sc)
    for x,y,n,t in J:
        col={'i':(80,200,80),'o':(40,40,240),'x':(200,200,0)}[t];cv2.circle(v,(int(x*W*sc),int(y*H*sc)),9,col,3)
    cv2.imwrite('jk/v_'+k+'.png',v)
# signaltyper, samme rekkefølge som S. A lyd, P tonehøyde (V/Oct), C CV/modulasjon, G gate/trigger/klokke, F FM-inngang, S sync, U tar alt
K={
'plaits':'C C F C C G C P A A',
'maths':'CGP G CGP CGP G CGP C C G C C G C C C C C G C C C G',
'metro':'C G P G C G G G',
'elements':'P F G C A A A A C C C C C C C C C C',
'marbles':'C C G C C C C C G G G G C PC PC PC',
'pam':'G G C '+' '.join(['GC']*8),
'steppy':'G G G G G G',
'scales':'P G P P G C',
'a199':'A A A A',
'ona':'F P S C AC AC AC AC AC AC AC AC',
'doepferadsr':'G G C C C',
'filter8':'P F F C A G A A A A A A A A A G',
'zadar':'G G G G C C C C C C C C',
'befacoadsr':'G G C C C C C',
'magneto':'A A A A A A G G G G G G G G G C C C G G G G',
'fourplay':'C C C C U U U U AC AC AC AC',
'b2600vco':'A A A A P F F F C',
'midi1u':'P C G G C C G G',
'stereo1u':'A A',
'es9':' '.join(['ACGP']*8)+' '+' '.join(['U']*14),
}
for k,ks in K.items():
    ks=ks.split();assert len(ks)==len(out[k]),(k,len(ks),len(out[k]))
    for j,t in zip(out[k],ks): j.append(t)
json.dump(out,open('jk/jacks.json','w'),ensure_ascii=False,separators=(',',':'))
print('typer ok')

import cv2,numpy as np,json,glob,os
D='patch/euro/';out={}
for f in sorted(glob.glob(D+'*.webp')):
    k=os.path.basename(f)[:-5]
    im=cv2.imread(f,cv2.IMREAD_COLOR);H,W=im.shape[:2]
    ppm=H/128.5 if H>300 else H/39.65
    g=cv2.cvtColor(im,cv2.COLOR_BGR2GRAY);gb=cv2.medianBlur(g,3)
    cs=cv2.HoughCircles(gb,cv2.HOUGH_GRADIENT,dp=1,minDist=int(5*ppm),param1=100,param2=13,minRadius=int(2*ppm),maxRadius=int(4.2*ppm))
    C=[]
    if cs is not None:
        for x,y,r in cs[0]:
            x,y=int(x),int(y);ri=max(2,int(r*.4))
            ci=g[max(0,y-ri):y+ri+1,max(0,x-ri):x+ri+1]
            if ci.size and np.percentile(ci,40)<95: C.append([x,y,float(r)])
    C.sort(key=lambda c:(round(c[1]/(6*ppm)),c[0]))
    out[k]={'W':W,'H':H,'c':C}
    sc=2 if W<400 else 1.4
    v=cv2.resize(im,None,fx=sc,fy=sc)
    for i,(x,y,r) in enumerate(C):
        cv2.circle(v,(int(x*sc),int(y*sc)),int(r*sc),(0,0,255),2)
        cv2.putText(v,str(i),(int(x*sc)+int(r*sc)-4,int(y*sc)-int(r*sc)+4),cv2.FONT_HERSHEY_SIMPLEX,.55,(0,0,0),4)
        cv2.putText(v,str(i),(int(x*sc)+int(r*sc)-4,int(y*sc)-int(r*sc)+4),cv2.FONT_HERSHEY_SIMPLEX,.55,(0,255,255),1)
    cv2.imwrite('jk/c_'+k+'.png',v);print(k,len(C))
json.dump(out,open('jk/cand.json','w'))

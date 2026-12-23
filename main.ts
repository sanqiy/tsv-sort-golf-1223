import{readFileSync as R,readdirSync as D,writeFileSync as W}from"fs"
let n=D("/input")[0],r=R("/input/"+n,"utf8").split("\n")
if(!r.at(-1))r.pop()
let k=s=>(s.split("\t")[1]||"").replace(/\d+/g,m=>{let t=m.replace(/^0+/,"");return"5"+(t.length+"").padStart(2,0)+t})
r=r.map(s=>[k(s),s]).sort((a,b)=>(a[0]>b[0])-(a[0]<b[0])).map(x=>x[1])
W("/output/"+n.slice(0,-2)+"out",r.join("\n")+"\n")

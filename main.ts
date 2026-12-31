import{readFileSync as r,writeFileSync as w,readdirSync as d}from'fs';let f=d('/input')[0];w('/output/'+f.slice(0,-2)+'out',r('/input/'+f).map(c=>((c|32)-97>>>0)<26?c^32:c))

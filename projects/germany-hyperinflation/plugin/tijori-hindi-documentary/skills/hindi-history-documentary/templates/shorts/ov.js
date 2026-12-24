const {chromium}=require('playwright');
const items=[
['s1','200 अरब में<br><span style="color:#ffc93a">सिर्फ़ 1 रोटी?</span>','▶ जवाब पूरी वीडियो में'],
['s2','एक दिन में<br><span style="color:#ffc93a">1,20,000 ट्रिलियन</span><br>मार्क छापे!','▶ पूरी कहानी: TIJORI'],
['s3','सरकार ज़्यादा नोट<br><span style="color:#ffc93a">क्यों नहीं छापती?</span>','▶ पूरी कहानी: TIJORI'],
['s4','जेल में बंद<br><span style="color:#ffc93a">वो आदमी कौन था?</span>','▶ पूरी कहानी: TIJORI']];
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
for(const [n,t,f] of items){await p.goto('file://'+__dirname+'/ov.html?t='+encodeURIComponent(t)+'&f='+encodeURIComponent(f));await p.waitForTimeout(300);await p.screenshot({path:__dirname+'/'+n+'.png',omitBackground:true});}
await b.close();})();

(g=>{const intervals=[1,3,7,14,21,28,45];
function plan(c,level,today){const s=c.reviewStage;if(s===0)return{stage:1,days:1};
const due=s>0&&!!c.nextReview&&c.nextReview<=today&&s<99;
if(!due)return level<2?{stage:s,days:1}:{stage:s,days:null};
if(level===0)return{stage:s,days:1};
if(level===1)return{stage:s,days:intervals[Math.min(Math.max(s-1,0),6)]};
const k=level===2?1:2;return{stage:s+k,days:intervals[Math.min(s+k-1,6)]}}
g.Scheduler={intervals,plan};if(typeof module!=='undefined')module.exports=g.Scheduler})(globalThis);

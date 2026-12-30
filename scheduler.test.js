const test=require('node:test'),assert=require('node:assert'),{plan,intervals}=require('../scheduler.js');
const T='2028-02-28',iv=n=>intervals[Math.min(Math.max(n-1,0),6)];
test('etapas 0 a 10, quatro níveis, vencido e adiantado',()=>{for(let s=0;s<=10;s++)for(let l=0;l<4;l++)for(const due of[true,false]){
const got=plan({reviewStage:s,nextReview:due?T:'2028-03-01'},l,T);
const want=s===0?{stage:1,days:1}:!due?{stage:s,days:l<2?1:null}:l===0?{stage:s,days:1}:l===1?{stage:s,days:iv(s)}:{stage:s+l-1,days:iv(s+l-1)};
assert.deepStrictEqual(got,want,`s=${s} l=${l} due=${due}`)}});
test('virada de ano',()=>assert.equal(plan({reviewStage:2,nextReview:'2027-12-31'},2,'2028-01-01').days,7));

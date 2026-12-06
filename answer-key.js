// Answer key verified against the Networking fundamentals notes.
// The remaining questions stay in review mode until their note check is complete.
const VERIFIED_ANSWERS = {
  q001:0,q002:1,q003:2,q004:3,q005:0,q006:1,q007:2,q008:1,q009:3,q010:0,
  q011:2,q012:3,q013:1,q014:2,q015:0,q016:3,q017:0,q018:2,q019:1,q020:0,
  q021:3,q022:1,q023:1,q024:0,q025:3,q026:2,q027:1,q028:3,q029:3,q030:0,
  q031:1,q032:2,q033:0,q034:1,q035:2,q036:3,q037:0,q038:2,q039:3,q040:3,
  q041:1,q042:0,q043:3,q044:2,q045:0,q046:1,q047:3,q048:2,q049:3,q050:1,
  q051:0,q052:2,q053:1,q054:2,q055:0,q056:1,q057:0,q058:2,q059:1,q060:3,
  q061:0,q062:3,q063:2,q064:1,q065:2,q066:0,q067:2,q068:3,q069:1,q070:0,
  q071:2,q072:1,q073:3,q074:2,q075:1,q076:0,q077:0,q078:3,q079:2,q080:0
};
window.QUESTIONS.forEach(q=>{
  if (Number.isInteger(VERIFIED_ANSWERS[q.id])) {
    q.a = VERIFIED_ANSWERS[q.id];
    q.e = `According to the Networking fundamentals notes, option ${String.fromCharCode(65 + q.a)} matches the definition, protocol behaviour, or calculation required by the question.`;
  }
});

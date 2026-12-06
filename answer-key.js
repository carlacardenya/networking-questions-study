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
  ,q081:3,q082:0,q083:2,q084:1,q085:3,q086:0,q087:3,q088:2,q089:1,q090:1,
  q091:3,q092:1,q093:2,q094:0,q095:2,q096:0,q097:1,q098:1,q099:2,q100:1,
  q101:1,q102:2,q103:2,q104:3,q105:0,q106:0,q107:3,q108:3,q109:0,q110:0,
  q111:2,q112:1,q113:3,q114:0,q115:2,q116:1,q117:2,q118:2,q119:1,q120:3,
  q121:3,q122:0,q123:1,q124:3,q125:1,q126:0,q127:2,q128:2,q129:2,q130:3,
  q131:1,q132:2,q133:0,q134:0,q135:3,q136:1,q137:3,q138:0,q139:1,q140:0,
  q141:2,q142:1,q143:3,q144:0,q145:1,q146:0,q147:2,q148:3,q149:1,q150:0,
  q151:2,q152:2,q153:1,q154:0,q155:3,q156:3,q157:0,q158:1,q159:2,q160:3
};
window.QUESTIONS.forEach(q=>{
  if (Number.isInteger(VERIFIED_ANSWERS[q.id])) {
    q.a = VERIFIED_ANSWERS[q.id];
    q.e = `According to the study notes, option ${String.fromCharCode(65 + q.a)} matches the definition, protocol behaviour, or calculation required by the question.`;
  }
});

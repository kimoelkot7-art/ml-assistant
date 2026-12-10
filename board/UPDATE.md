# تحديث محتوى غرفة العمليات

الملف اللايف هو `board/index.html`. المحتوى كله جواه مشفّر AES-256، والنسخة المقروءة مش مرفوعة ومينفعش تترفع.
كل تحديث = فك تشفير النسخة اللايف ← تعديل `window.BOARD_DATA` ← إعادة تشفير ← رفع الملف المشفّر بس.

كلمة سر الصفحة وتوكن جيت هاب في خزنة الحساب (الأسماء تحت). الملفات المؤقتة بتتولد في الصندوق اللي فيه `node` و`curl`، وبتتمسح في الآخر.

## ٠) المتطلبات
- `node` (فيه crypto جوه، مش محتاج أي مكتبة)
- `curl` و`jq`
- صلاحية كتابة على ريبو `kimoelkot7-art/ml-assistant`

## ١) هات الأسرار من الخزنة (من غير ما تتطبع)
```
tools vault write-file --key password --name "داشبورد الفريق - غرفة العمليات" --return-channel whatsapp
tools vault write-file --key password --name "GitHub token" --return-channel whatsapp
```
كل أمر بيرجع مسار زي `/home/sandbox/.vault/item-xxxx/password`. المسار بيتقرا في السكربت بس، وميتطبعش وميتكتبش في أي ملف.

## ٢) نزّل النسخة اللايف
```
curl -sL -o /tmp/board_index_live.html https://raw.githubusercontent.com/kimoelkot7-art/ml-assistant/main/board/index.html
```
لو الملف رجع ٤٠٤، الريبو أو البرانش اتغيروا — وقف قبل أي تعديل.

## ٣) فك التشفير
`/tmp/dec.js`:
```js
const fs=require('fs'),crypto=require('crypto');
const html=fs.readFileSync('/tmp/board_index_live.html','utf8');
const ct=html.match(/CT="([^"]+)"/)[1], salt=html.match(/SALT="([^"]+)"/)[1],
      iv=html.match(/IV="([^"]+)"/)[1], iter=parseInt(html.match(/ITER=(\d+)/)[1]);
const pw=fs.readFileSync(process.env.VAULT_PW_FILE,'utf8').trim();
const key=crypto.pbkdf2Sync(Buffer.from(pw,'utf8'),Buffer.from(salt,'base64'),iter,32,'sha256');
const d=crypto.createDecipheriv('aes-256-cbc',key,Buffer.from(iv,'base64'));
fs.writeFileSync('/tmp/board_plain.html',Buffer.concat([d.update(Buffer.from(ct,'base64')),d.final()]));
console.log('plain bytes',fs.statSync('/tmp/board_plain.html').size);
```
```
BOARD=$(ls /home/sandbox/.vault/*/password | grep -v github-token | head -1)
VAULT_PW_FILE="$BOARD" node /tmp/dec.js
```
لو ظهر خطأ `bad decrypt`، يعني كلمة السر اتغيرت أو الملف اللايف مش هو المتوقع — وقف.

## ٤) عدّل المحتوى
عدّل في `/tmp/board_plain.html` جوّه `window.BOARD_DATA` بس:
- `updated` في أول الملف: تاريخ ووقت التحديث.
- `projects[]`: كل مشروع كارت. الحقول: `name`، `status` (working | waiting | approval | paused | deferred | rejected | done)، `summary`، `metrics[{v,l}]`، `links[{t,u}]`، `items[]`.
- كل بند: `title`، `date`، `claude` + `claude_date`، `chatgpt` + `chatgpt_date`، `me` + `me_date`، `decision`، و`kind: "status"` لو البند حالة مش رأي (بيخفي الآراء ويسيب القرار).

قواعد:
- متلمسش أي حاجة برّه `BOARD_DATA` (الستايل، الـCSS، سكربت العرض) — ده اللي بيحافظ على التصميم.
- متخترعش رأي حد. سيب الحقل فاضي `""` وهيظهر «لسه مفيش رأي مسجل».
- الأرقام بالأرقام العربي-هندية زي باقي الصفحة (٠١٢٣٤٥٦٧٨٩).

اتأكد إن الملف لسه سليم قبل التشفير:
```
node -e '
const fs=require("fs");const h=fs.readFileSync("/tmp/board_plain.html","utf8");
const s=h.indexOf("window.BOARD_DATA = ")+"window.BOARD_DATA = ".length;
let d=0,i=s;for(;i<h.length;i++){const c=h[i];if(c==="{")d++;else if(c==="}"){d--;if(d===0){i++;break;}}}
const D=eval("("+h.slice(s,i)+")");
console.log("updated:",D.updated,"| projects:",D.projects.length);
D.projects.forEach((p,n)=>console.log(n+1,p.name,"|",p.status,"| items:",(p.items||[]).length,"| metrics:",(p.metrics||[]).length));
'
```

## ٥) أعِد التشفير
`/tmp/enc.js`:
```js
const fs=require('fs'),crypto=require('crypto');
const wrapper=fs.readFileSync('/tmp/board_index_live.html','utf8');
const plain=fs.readFileSync('/tmp/board_new.html');
const saltB64=wrapper.match(/SALT="([^"]+)"/)[1];
const iter=parseInt(wrapper.match(/ITER=(\d+)/)[1]);
const pw=fs.readFileSync(process.env.VAULT_PW_FILE,'utf8').trim();
const key=crypto.pbkdf2Sync(Buffer.from(pw,'utf8'),Buffer.from(saltB64,'base64'),iter,32,'sha256');
const iv=crypto.randomBytes(16);
const c=crypto.createCipheriv('aes-256-cbc',key,iv);
const ct=Buffer.concat([c.update(plain),c.final()]).toString('base64');
const ivB64=iv.toString('base64');
const out=wrapper.replace(/CT="[^"]+"/,'CT="'+ct+'"').replace(/IV="[^"]+"/,'IV="'+ivB64+'"');
fs.writeFileSync('/tmp/board_new_index.html',out);
const d=crypto.createDecipheriv('aes-256-cbc',key,Buffer.from(ivB64,'base64'));
const back=Buffer.concat([d.update(Buffer.from(ct,'base64')),d.final()]);
const norm=s=>s.replace(/CT="[^"]+"/,'CT="X"').replace(/IV="[^"]+"/,'IV="X"');
console.log('roundtrip:',back.equals(plain),'| wrapper identical:',norm(out)===norm(wrapper),'| bytes:',Buffer.byteLength(out));
```
```
VAULT_PW_FILE="$BOARD" node /tmp/enc.js
```
لازم الاتنين `true`. لو `wrapper identical: false` يعني في حاجة اتعدلت برّه المحتوى — ارجع للخطوة ٤.

## ٦) ارفع
```
TOKEN=$(cat /home/sandbox/.vault/github-token-2ddc96/password)
SHA=$(curl -s -H "Authorization: Bearer $TOKEN" https://api.github.com/repos/kimoelkot7-art/ml-assistant/contents/board/index.html | jq -r .sha)
C=$(base64 -w0 /tmp/board_new_index.html)
jq -n --arg m "board: update content" --arg c "$C" --arg s "$SHA" \
  '{message:$m,content:$c,sha:$s,branch:"main"}' > /tmp/payload.json
curl -s -X PUT -H "Authorization: Bearer $TOKEN" -H "Accept: application/vnd.github+json" \
  https://api.github.com/repos/kimoelkot7-art/ml-assistant/contents/board/index.html \
  -d @payload.json | jq -r '.commit.sha, .message'
```
لازم يرجع كوميت sha. لو رجع `message` فيه خطأ (٤٠٩ أو ٤٢٢)، الـsha قديم — هاته من جديد وأعد الرفع.

## ٧) اتأكد إن اللايف خد النسخة
جيت هاب بيدخد ٣٠–٦٠ ثانية يبني الصفحة. قارن الحجم بالملف الجديد:
```
for i in 1 2 3 4 5 6; do sleep 12; curl -s -o /tmp/live.html -w "%{size_download}\n" "https://kimoelkot7-art.github.io/ml-assistant/board/?cb=$RANDOM"; done
wc -c /tmp/board_new_index.html
```
لما الحجمين يتساووا، افتح الصفحة نفسها واكتب كلمة السر من الخزنة (من غير ما تشوفها):
```
tools vault fill --lease-id <LEASE> --kind login --name "داشبورد الفريق - غرفة العمليات" --key password --field-ref <REF> --return-channel whatsapp
```
وبعدين اقرا الصفحة أو خد سكرين شوت، واتأكد إن الأرقام الجديدة باينة والكارت اللي اتعدل صح.

## ٨) نضّف
```
rm -rf /home/sandbox/.vault /tmp/board_plain.html /tmp/board_new.html /tmp/board_new_index.html /tmp/board_index_live.html /tmp/dec.js /tmp/enc.js /tmp/payload.json /tmp/live.html
```
النسخة المقروءة بتتمسح دايمًا. لو محتاجها تاني، فيه الخطوة ٣ بتجيبها من جديد.

## حاجات ممنوعة
- ترفع النسخة المقروءة أو أي ملف منها.
- تغيّر `SALT` أو `ITER` أو التصميم أو الكلمات الثابتة في الصفحة.
- تغيّر كلمة السر من غير ما تعيد تشفير الصفحة بيها — الصفحة مش هتفتح.
- تحط كلمة السر أو التوكن في أي ملف أو رسالة أو كوميت.

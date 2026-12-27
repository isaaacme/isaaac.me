import {test} from 'node:test';
import {strict as a} from 'node:assert';
import {parseSite,createPlan} from '../public/site-move-planner.mjs';
const base={website:'https://example.com/about?preview_token=x#intro',platform:'static',dns:'cloudflare',authorized:true};
void test('normalizes a bare address and removes URL query / hash',()=>{
 a.equal(parseSite('example.com/path?q=1#a').url,'https://example.com/path');
 a.equal(parseSite('https://דוגמה.co.il/').host,'xn--6dbbec0c.co.il');
});
void test('rejects credentials, unsupported URL schemes and local hostnames',()=>{
 for(const x of ['file:///tmp/x','javascript:alert(1)','https://u:p@example.com','localhost','127.0.0.1','x.local','http://[::1]','https://example.com:81','example.com\\wrong'])a.equal(parseSite(x),null,x);
});
void test('requires migration authorization',()=>a.equal(createPlan({...base,authorized:false}),null));
void test('static and Cloudflare path skips nameserver changes; outputs do not include URL secrets',()=>{
 const x=createPlan(base);
 a.match(x.fit,/reasonable/); a.match(x.plan,/Skip nameserver changes/); a.doesNotMatch(x.plan,/preview_token/);a.doesNotMatch(x.prompt,/preview_token/);a.match(x.prompt,/LOCAL ONLY/);
});
void test('WordPress with forms and domain email creates specific checks',()=>{
 const x=createPlan({...base,platform:'wordpress',dns:'other',registrar:'LiveDNS',features:['forms','mail']});
 a.match(x.plan,/WordPress backup/);a.match(x.plan,/LiveDNS/);a.match(x.plan,/DKIM/);a.match(x.plan,/actual delivery/);a.match(x.plan,/registrar before changing nameservers/);
});
void test('payments and custom apps block production; unknown DNS starts with discovery',()=>{
 const x=createPlan({...base,platform:'commerce',dns:'unknown',features:['payments']});
 a.match(x.fit,/preview only/i);a.match(x.plan,/Do not replace the live site/);a.match(x.plan,/Look up the registered domain/);
});
void test('complex sites keep their scope warning in both downloads and AI briefs, unlike quote forms',()=>{
 for(const locale of ['en','he']){
  const warning=locale==='he'?/עבודה ידנית/:/outside this plan/;
  for(const input of [{platform:'commerce'},{platform:'custom'},{features:['accounts']},{features:['payments','forms']}]){
   const x=createPlan({...base,locale,...input});
   for(const text of [x.fit,x.plan,x.prompt])a.match(text,warning);
  }
  const forms=createPlan({...base,locale,features:['forms']});
  a.doesNotMatch(forms.fit,warning);
  a.match(forms.prompt,locale==='he'?/השדות המותנים/:/conditional field/);
 }
});
void test('unknown platform is not asserted static; unsupported features are ignored',()=>{
 const x=createPlan({...base,platform:'bad',features:['toString','x']});
 a.match(x.fit,/inventory/i);a.match(x.plan,/No features selected/);
});
void test('prompt gates scope, GitHub, hosted preview, nameservers and live routing separately',()=>{
 const x=createPlan({...base,dns:'other',features:['forms','bookings','cms']});
 a.match(x.prompt,/BUILD BRIEF v2/);
 a.match(x.prompt,/up to five representative pages total/);
 a.match(x.prompt,/Wait for me to approve the URL list before rebuilding/);
 a.match(x.prompt,/use mocks/);
 a.match(x.prompt,/PASS, FAIL or NOT TESTED/);
 a.match(x.prompt,/ask separately before creating or pushing/);
 a.match(x.prompt,/Ask separately before connecting Workers Builds/);
 a.match(x.prompt,/get approval before replacing nameservers/);
 a.match(x.prompt,/separate approval before attaching any live hostname/);
 a.match(x.prompt,/don’t claim you built or tested it/);
 a.match(x.prompt,/Domain email|Bookings/);
 a.match(x.plan,/separate owner approval for live web routing/);
});
void test('additional user needs appear as reported data in the prompt and checklist',()=>{
 const x=createPlan({...base,extraNeeds:'Preserve category filtering'});
 a.match(x.prompt,/"otherNeedsReported": "Preserve category filtering"/);
 a.match(x.plan,/Additional needs you reported.*Preserve category filtering/);
});
void test('the download includes discovered page paths as a sample, not approved scope',()=>{
 const x=createPlan({...base,observedPaths:['/','/contact','/en/about','//other.example.org','/x?token=secret']});
 a.match(x.prompt,/"publicPathsSeenInScan": \[\s*"\/",\s*"\/contact",\s*"\/en\/about"/);
 a.match(x.plan,/sample, not an approved scope/);
 a.doesNotMatch(x.prompt,/other\.example\.org|token/);
});
void test('Hebrew plan localizes the checklist and prompt without relaxing launch gates',()=>{
 const x=createPlan({...base,locale:'he',platform:'commerce',dns:'other',features:['payments','mail'],extraNeeds:'עמודים בעברית'});
 a.match(x.fit,/עמודים הציבוריים בלבד/);
 a.match(x.plan,/רשימת מעבר אישית/);
 a.match(x.plan,/DNSSEC/);
 a.match(x.plan,/מערכות הרקע/);
 a.match(x.prompt,/המתן לאישור רשימת הכתובות לפני הבנייה/);
 a.match(x.prompt,/אישור נפרד לפני חיבור דומיין חי/);
 a.match(x.prompt,/PASS, FAIL או NOT TESTED/);
 a.match(x.prompt,/עמודים בעברית/);
 a.doesNotMatch(x.plan,/preview_token/);
 a.match(x.fileName,/-he\.txt$/);
});

/* Official-document links added 2026-12-08. Existing project data, geometry and Notion links are preserved. */
(function(){
"use strict";
const sources={"11305UQ120PS202607060001":[{"title":"번동148 정비계획·구역지정 · 서울시 2026-301 · 2026-05-28","url":"https://www.eum.go.kr/web/gs/gv/gvGosiDet.jsp?seq=644299","scope":"정비구역 지정 근거. 후속 인가 검증 아님."}],"11620UQ120PS202607220001":[{"title":"봉천14 정비계획 변경 · 서울시 2026-372 · 2026-06-25","url":"https://www.eum.go.kr/web/gs/gv/gvGosiDet.jsp?seq=639392","scope":"정비계획·지형도면. 관리처분인가 근거와 구분."}],"11000UQ120PS202411014123":[{"title":"무지개 사업시행계획 변경인가 · 금천구 2026-79","url":"https://www.geumcheon.go.kr/portal/tblSeolGosiDetailView.do?key=294&notAncmtMgtNo=38872","scope":"구청 등록일 2026-06-30. 첨부 고시문 일자·후속 변경은 추가 대조 필요. 기존 카드 단계와 다른 후속 문서."}],"11000UQ120PS202407010600":[{"title":"상계2 촉진계획 변경 · 서울시 2026-134 · 2026-03-19","url":"https://www.eum.go.kr/web/gs/gv/gvGosiDet.jsp?seq=635796","scope":"촉진계획 변경. 관리처분인가 고시와 구분."}],"11000UQ120PS202411014436":[{"title":"도봉2 공사완료 고시 · 도봉구 2025-131 · 2025-12-31","url":"https://www.dobong.go.kr/wdb_dev/gosigong_go/detail.asp?idx=47151&code=10008772","scope":"구청 실제 게시물·고시문 첨부 확인. 준공 근거."},{"title":"도봉2 정비계획 변경·도면 · 도봉구 2025-115 · 2025-12-02","url":"https://www.eum.go.kr/web/gs/gv/gvGosiDet.jsp?seq=627413","scope":"정비계획 및 변경 전후 도면. 지도 좌표·필지 전수 대조 전."}],"11000UQ120PS202411014429":[{"title":"제기4 사업시행계획 변경인가 · 동대문구 2026-50 · 2026-03-19","url":"https://www.ddm.go.kr/www/selectEminwonWebView.do?key=3291&notAncmtMgtNo=21436","scope":"사업시행 변경인가. 착공 신고·현재 공정의 직접 근거는 아님."}],"11000UQ120PS202407010595":[{"title":"노량진1 사업시행계획인가 · 동작구 2023-30 · 2023-03-09","url":"https://www.eum.go.kr/web/gs/gv/gvGosiDet.jsp?seq=584389","scope":"과거 사업시행인가 원문. 관리처분·이주 후속 근거 추가 확인 필요."}],"11000UQ120PS202411014171":[{"title":"성산시영 정비계획·구역지정 · 서울시 2023-601 · 2023-12-28","url":"https://www.eum.go.kr/web/gs/gv/gvGosiDet.jsp?seq=587174","scope":"정비구역 지정 원문·도면. 조합설립인가·후속 계획 변경 근거와 구분."}],"11000UQ120PS202407010563":[{"title":"북아현2 사업시행계획 변경인가 고시 · 서대문구 원문","url":"https://www.sdm.go.kr/news/notice/notice.do?mode=view&sdmBoardConfSeq=82&sdmBoardSeq=267909","scope":"과거 사업시행계획 변경인가. 관리처분·이주 후속 단계는 별도 확인."}],"11000UQ120PS202411014218":[{"title":"반포3주구 관리처분계획 변경인가 · 서초구 2026-138 · 2026-06-18","url":"https://eminwon.seocho.go.kr/emwp/gov/mogaha/ntis/web/ofr/action/OfrAction.do?context=NTIS&jndinm=OfrNotAncmtEJB&method=selectOfrNotAncmt&methodnm=selectOfrNotAncmtRegst&not_ancmt_mgt_no=44898&subCheck=Y","scope":"관리처분 변경인가 원문. 입주·공사완료의 직접 근거는 아님."}],"11200UQ120PS202612010004":[{"title":"성수1 정비계획 변경·결정도 · 서울시 2025-155 · 2025-03-27","url":"https://www.sd.go.kr/main/selectBbsNttView.do?bbsNo=184&key=3750&nttNo=346248","scope":"계획·도면 근거. 시공사 선정의 직접 근거와 구분."}],"11000UQ120PS202407010597":[{"title":"장위4 공원조성계획 변경 · 성북구 2025-37 · 2025-03-27","url":"https://www.eum.go.kr/web/gs/gv/gvGosiDet.jsp?seq=609992","scope":"구역 내 장석어린이공원에 한정. 전체 사업 준공·입주 근거 아님."}],"11000UQ120PS202411014235":[{"title":"잠실진주 이전고시 · 송파구 2026-143 · 등록 2026-12-03","url":"https://www.songpa.go.kr/www/selectGosiData.do?key=3713&not_ancmt_mgt_no=34303","scope":"대지·건축물 소유권 이전고시 및 첨부. 기존 입주 카드와 후속 단계 대조 필요."}],"11000UQ120PS202407010631":[{"title":"신정4 촉진계획 변경 · 서울시 2024-337 · 2024-07-04","url":"https://www.eum.go.kr/web/gs/gv/gvGosiDet.jsp?seq=608721","scope":"신정4재정비촉진구역 계획 근거. 같은 이름의 별도 정비구역과 혼동 주의. 관리처분·이주 근거 아님."}],"11000UQ120PS202407010654":[{"title":"한남3 촉진계획 변경 · 서울시 2025-294 · 2025-05-29","url":"https://www.eum.go.kr/web/gs/gv/gvGosiDet.jsp?seq=614678","scope":"계획·변경 도면. 실제 착공의 직접 근거는 아님."}],"11380UQ120PS202611120002":[{"title":"대조1 사업시행 변경인가 고시 · 은평구 공식 원문","url":"https://eminwon.ep.go.kr/emwp/gov/mogaha/ntis/web/ofr/action/OfrAction.do?context=NTIS&jndinm=OfrNotAncmtEJB&method=selectOfrNotAncmt&methodnm=selectOfrNotAncmtRegst&not_ancmt_mgt_no=50200&subCheck=Y","scope":"사업시행 변경인가 원문. 준공·입주 근거와 구분. 검색 본문 확인, 직접 열람 환경에 따라 연결 재확인 필요."}],"11000UQ120PS202407010635":[{"title":"돈의문2 촉진계획 변경 · 서울시 2023-243 · 2023-06-15","url":"https://www.eum.go.kr/web/gs/gv/gvGosiDet.jsp?seq=573065","scope":"계획 변경 원문. 착공 목표·실제 착공 여부와 구분."}],"11000UQ120PS202407010728":[{"title":"세운3-2·3 촉진계획 변경 · 서울시 2023-540 · 2023-12-07","url":"https://www.eum.go.kr/web/gs/gv/gvGosiDet.jsp?seq=582710","scope":"3-2·3 외 다른 구역도 포함된 고시. 해당 구역 조서·도면 구분. 실제 착공 근거 아님."}],"11000UQ120PS202407010642":[{"title":"중화1 촉진계획 변경 · 서울시 2024-413 · 2024-08-22","url":"https://www.eum.go.kr/web/gs/gv/gvGosiDet.jsp?seq=607738","scope":"촉진계획 변경 원문. 준공·입주 직접 근거 아님."}],"11000UQ120PS202411014169":[{"title":"천호우성 정비계획 변경 · 강동구 2026-146 · 2026-07-29","url":"https://www.eum.go.kr/web/gs/gv/gvGosiDet.jsp?seq=639908","scope":"개별 고시 본문이 관리처분인가 고시 2025-156(2025-09-17)을 인용. 정비계획 변경을 사업시행 변경인가로 해석하지 않음."},{"title":"천호우성 사업시행 변경 공람 · 강동구 2026-2028 · 2026-10-07","url":"https://www.eum.go.kr/web/cp/hr/hrPeopleHearDet.jsp?seq=6040","scope":"공람 2026-10-07~10-26. 변경인가 신청·공람 사실만 확인. 공람 종료가 인가 완료를 뜻하지 않음."}],"11530UQ120PS202609150001":[{"title":"개봉7 구역지정·정비계획 · 서울시 2026-185 · 2026-04-09","url":"https://www.eum.go.kr/web/gs/gv/gvGosiDet.jsp?seq=636881","scope":"개봉동 49번지 일대 정비구역 지정 및 결정도 첨부. 서울시 주간 목록 게시일(4월14일)과 고시일(4월9일)을 구분. 추진위·조합설립 후속 인가는 미확인."}],"11560UQ120PS202603100001":[{"title":"여의도대교 관리처분인가 원문 PDF · 영등포구 2026-81","url":"./daegyo-2026-81.pdf","scope":"서울시 공식 5월3주 구보 ZIP에서 추출한 원본 PDF. 영등포구보 제2078호 8~9쪽. 인가일 2026-05-19 / 고시일 2026-05-21. 철거 시기는 예정이며 실제 철거·착공 근거 아님."},{"title":"여의도대교 원본 출처 · 서울시 5월3주 구보 첨부","url":"https://news.seoul.go.kr/citybuild/archives/539713","scope":"본문의 영등포구 고시 2026-81 및 5월3주 구보 ZIP에서 동일 원문을 확인할 수 있음. 서울시 게시물 수정일(5월26일)은 인가일·고시일과 다름."}]};
const comparisons={"11000UQ120PS202411014169":{"old":"사업시행인가 · 2024-06-04","fact":"관리처분인가까지 확인. 정보몽땅 인가일 2025-09-11 / 후속 고시가 인용한 관리처분 고시일 2025-09-17. 2026-10-07에는 사업시행 변경 공람 공고.","result":"기존 표시보다 후속 절차가 확인됨. 현재 변경인가 완료·철거·착공은 미확인.","next":"강동구 2025-156 관리처분인가 원문 및 2026-2028 공람 이후 변경인가 고시·착공신고 확인."},"11530UQ120PS202609150001":{"old":"구역지정 (통계 표시) · 2026-06말 통계","fact":"서울시 2026-185 고시(2026-04-09)로 정비구역 지정 사실 확인.","result":"기존 단계와 일치. 통계만 있던 근거를 개별 고시·도면으로 보강. 후속 단계는 미확인.","next":"추진위원회 승인 또는 조합설립인가 여부를 구청·정보몽땅에서 확인."},"11560UQ120PS202603100001":{"old":"관리처분 인가 → 이주 예정 · 2026-05-19","fact":"영등포구 2026-81 원문에서 관리처분인가일 2026-05-19, 고시일 2026-05-21 확인.","result":"관리처분인가 단계·인가일 일치. 원문의 철거 예정(2027년5~12월)은 실제 이주 완료·철거 착수를 입증하지 않음.","next":"실제 이주 개시·완료 공지, 해체 허가·신고, 착공 신고를 별도 확인."}};
const dobong="11000UQ120PS202411014436";
const target=document.getElementById("detail");
if(!target)return;
function attach(){
 const panel=target.querySelector(".evidence-summary");
 if(!panel)return;
 const link=Array.from(target.querySelectorAll('a[href*="presentSn="]')).find(a=>a.href.includes("urban.seoul.go.kr"));
 if(!link)return;
 const sn=new URL(link.href).searchParams.get("presentSn"),docs=sources[sn];
 const fallbackLabel=document.getElementById("mapFallback");
 if(fallbackLabel && sn!==dobong && fallbackLabel.textContent!=="공식 지도 열기")fallbackLabel.textContent="공식 지도 열기";
 if(!docs||panel.querySelector(".official-document-audit"))return;
 const section=document.createElement("section");section.className="official-document-audit";
 const heading=document.createElement("h3");heading.textContent="개별 고시 원문 · 확인한 범위";heading.style.fontSize="15px";section.append(heading);
 const comparison=comparisons[sn];
 if(comparison){
 const box=document.createElement("div");box.className="stage-comparison";
 box.style.cssText="padding:12px;background:#f2f7f4;border:1px solid #d4e2d8;border-radius:10px;margin:10px 0";
 const title=document.createElement("strong");title.textContent="2026-12-09 공식 근거 재확인";box.append(title);
 for(const [label,value] of [["기존 기록",comparison.old],["확인된 사실",comparison.fact],["대조 결과",comparison.result],["다음 확인",comparison.next]]){const p=document.createElement("p");p.className="evidence-note";const b=document.createElement("b");b.textContent=label+" · ";p.append(b,document.createTextNode(value));box.append(p);}
 section.append(box);
 }
 const list=document.createElement("div");list.className="evidence-links";
 docs.forEach(doc=>{const a=document.createElement("a");a.href=doc.url;a.target="_blank";a.rel="noopener";a.textContent=doc.title;list.append(a);const p=document.createElement("p");p.className="evidence-note";p.textContent=doc.scope;list.append(p);});
 section.append(list);
 const note=document.createElement("p");note.className="evidence-note";note.textContent=(comparison?"재확인 2026-12-09":"연결 확인 2026-12-08")+" · 고시 게시물과 첨부 원문을 여는 링크입니다. 고시 종류·문서 시점은 카드 단계와 다를 수 있습니다. 최신 단계·승인 경계 검증 완료 표시는 아닙니다.";section.append(note);
 if(sn===dobong){
 const fallback=document.getElementById("mapFallback");if(fallback){fallback.href=docs[1].url;fallback.textContent="공식 고시·도면 열기";}
 const p=document.createElement("p");p.className="evidence-note";p.textContent="도봉2는 공식 도형 조회에서 식별번호와 준공 상태가 확인되지만, 서울시 지도 첫 화면에서 사업 팝업이 표시되지 않는 현상을 재현했습니다. 원인은 추가 확인 중입니다. 위 구청 고시·토지이음 도면을 우선 이용하세요. 기존 서울시 지도 링크는 보존했습니다.";section.append(p);
 }
 panel.insertBefore(section,panel.firstChild);
}
new MutationObserver(attach).observe(target,{childList:true,subtree:true});
attach();
})();

/* Three project status cards. Evidence checked 2026-12-09; presentation updated 2026-12-10. */
(function(){
'use strict';
const records=[
 {name:'천호우성',sn:'11000UQ120PS202411014169',stage:'관리처분인가 확인 · 이주 시작 보도',step:4,change:'기존 사업시행인가 표시에서 관리처분인가 기록까지 확인했습니다.',gate:'변경인가 결과 · 이주 완료·철거 여부 확인',date:'인가 2025-09-11(정보몽땅) / 고시 2025-09-17(후속 고시 인용)',unknown:'변경 공람 이후 인가 결과, 실제 철거·착공, 승인 경계'},
 {name:'개봉7구역',sn:'11530UQ120PS202609150001',stage:'정비구역 지정 확인 · 조합설립 미확인',step:0,change:'통계 표시를 개별 지정 고시와 결정도로 보강했습니다.',gate:'추진위원회 승인 · 조합설립인가 확인',date:'구역지정 고시 2026-04-09 · 서울시 2026-185',unknown:'추진위·조합설립 후속 처분, 승인 경계'},
 {name:'여의도 대교',sn:'11560UQ120PS202603100001',stage:'관리처분인가 확인 · 이주 작업 사진 확인',step:4,change:'기존 관리처분인가일과 원문이 일치합니다. 현장 사진으로 2026-11-02 이주 작업을 확인했습니다. 완료 여부는 별도입니다.',gate:'이주 완료 확인 → 해체 절차 → 착공신고',date:'인가 2026-05-19 / 고시 2026-05-21 · 영등포구 2026-81',unknown:'이주 완료·철거·착공, 승인 경계'}
];
const steps=['구역지정','추진위','조합설립','사업시행','관리처분','이주·철거','착공','준공·이전'];
const style=document.createElement('style');style.textContent=`
.current-status-card{padding:14px;border:1px solid #bdd6c7;border-radius:12px;background:#f3f8f5;margin:0 0 14px;color:#203f30}
.current-status-card .status-eyebrow{font-size:11px;color:#5a7063;margin:0 0 7px}.current-status-card h3{font-size:17px!important;line-height:1.5;margin:0 0 12px}
.status-steps{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:5px;margin:10px 0}.status-step{padding:7px 2px;text-align:center;background:#e8ece9;border-radius:5px;font-size:11px;color:#626d66}.status-step.current{background:#246748;color:#fff;font-weight:bold}
.current-status-card dl{display:block!important;font-size:13px!important}.current-status-card dt{font-weight:bold;color:#284d39;margin-top:10px}.current-status-card dd{margin:4px 0 0!important;line-height:1.55}.status-caveat{font-size:11px;color:#66766c;line-height:1.5;margin:8px 0 0}.status-history{margin-top:12px;font-size:13px}.status-history summary{font-weight:bold;cursor:pointer}.current-list-tag{font-size:11px;color:#246748;margin-top:6px}@media(max-width:500px){.status-steps{grid-template-columns:repeat(2,minmax(0,1fr))}.status-step{font-size:11px;white-space:nowrap}.current-status-card{padding:10px}.current-status-card h3{font-size:15px!important}}
`;document.head.append(style);
const set=(el,text)=>{if(el&&el.textContent!==text)el.textContent=text;};
function sync(){
 const results=document.getElementById('results');
 if(results)for(const b of results.querySelectorAll('button')){
 const name=b.dataset.fullName||b.title||b.querySelector('.project-name')?.textContent;
 const r=records.find(x=>x.name===name);if(!r)continue;
 if(!b.dataset.priorAria)b.dataset.priorAria=b.getAttribute('aria-label')||b.textContent;
 for(const row of b.querySelectorAll('.project-field')){
 const label=row.querySelector('.project-field-label')?.textContent;
 const value=row.querySelector('.project-field-value');
 if(label==='추진 단계')set(value,r.stage);
 if(label==='자료 기준일')set(value,'근거 확인 2026-12-09');
 if(label==='미확인')set(value,r.unknown);
 }
 if(!b.querySelector('.current-list-tag')){const p=document.createElement('span');p.className='current-list-tag';p.textContent='現在 확인 결론 · 상세에서 단계·다음 관문 보기'.replace('現在','현재');b.append(p);}
 const aria=r.name+' · 현재 확인 결론 '+r.stage+' · 근거 확인 2026-12-09 · 미확인 '+r.unknown;if(b.getAttribute('aria-label')!==aria)b.setAttribute('aria-label',aria);
 }
 const detail=document.getElementById('detail'),panel=detail?.querySelector('.evidence-summary');if(!panel)return;
 const a=Array.from(detail.querySelectorAll('a[href*="presentSn="]')).find(a=>a.href.includes('urban.seoul.go.kr'));
 const sn=a?new URL(a.href).searchParams.get('presentSn'):null,r=records.find(x=>x.sn===sn);if(!r)return;
 if(!panel.querySelector('.current-status-card')){
 const card=document.createElement('section');card.className='current-status-card';
 const eye=document.createElement('p');eye.className='status-eyebrow';eye.textContent='현재 확인 결론 · 근거 확인 2026-12-09';card.append(eye);
 const h=document.createElement('h3');h.textContent=r.stage;card.append(h);
 const bar=document.createElement('div');bar.className='status-steps';bar.setAttribute('aria-label','절차 흐름. 확인된 기준 단계 '+steps[r.step]);
 steps.forEach((label,i)=>{const el=document.createElement('span');el.className='status-step'+(i===r.step?' current':'');el.textContent=(i===r.step?'● ':'')+label;bar.append(el);});card.append(bar);
 const caveat=document.createElement('p');caveat.className='status-caveat';caveat.textContent='● 확인된 기준 단계 / 회색은 절차 안내이며 완료 여부·진도율을 뜻하지 않습니다. 변경인가 등은 반복될 수 있습니다.';card.append(caveat);
 const dl=document.createElement('dl');for(const [k,v]of [['핵심 변화',r.change],['다음 관문',r.gate],['근거 날짜',r.date],['미확인',r.unknown]]){const dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=k;dd.textContent=v;dl.append(dt,dd);}card.append(dl);panel.prepend(card);
 const old=panel.querySelector('.stage-comparison');if(old){const history=document.createElement('details');history.className='status-history';const sm=document.createElement('summary');sm.textContent='이전 기록과 대조 과정 · 12-09';history.append(sm,old);panel.querySelector('.official-document-audit')?.append(history);}
 }
 for(const dt of panel.querySelectorAll(':scope > dl > dt')){
 if(dt.textContent==='자료 기준')set(dt,'이전 자료 기준');
 if(dt.textContent==='자료 표시 단계'||dt.textContent==='현재 확인 결론'){
 const dd=dt.nextElementSibling;if(dd&&!dd.dataset.priorValue){dd.dataset.priorValue=dd.textContent;const original=detail.querySelector('.original-evidence');if(original){const p=document.createElement('p');p.textContent='이전 단계 표시(보존): '+dd.textContent;original.append(p);}}
 set(dt,'현재 확인 결론');set(dd,r.stage);
 }
 }
 set(document.getElementById('selectionMeta'),r.stage+' · 근거 확인 2026-12-09');
}
let queued=false;function schedule(){if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;sync();});}
for(const id of ['results','detail']){const el=document.getElementById(id);if(el)new MutationObserver(schedule).observe(el,{childList:true,subtree:true});}
sync();
})();

/* 현장 원문 연결: 촬영 시점과 열람 시점을 분리. 기존 고시·기록은 보존. */
(()=>{
'use strict';
const data={
'11000UQ120PS202411014169':{kind:'실제 현장 사진 · 촬영일 미표기',capture:'미표기 — 기사 게시일·이주 시작일을 촬영일로 대체하지 않습니다.',published:'2026-03-26 · 르데스크 / 교차 보도 2026-03-11',status:'이주: 2026-03-09 시작 보도 확인. 이주 완료·철거·착공: 미확인.',note:'르데스크의 단지 내 이주 안내문 사진과 현장 취재를 연결합니다. 촬영일이 없어 현재 모습으로 단정할 수 없습니다. 하반기 철거·2027년 착공은 당시 계획입니다.',links:[['현장 사진·취재 원문 ↗','https://v.daum.net/v/HvJoYbJ6wP'],['이주 시작 교차 확인 ↗','https://biz.chosun.com/real_estate/real_estate_general/2026/03/11/47O75LPNC5BMPMAGK6BGGAMU7A/']]},
'11530UQ120PS202609150001':{kind:'공식 현황·계획 자료 · 현장 사진 미확보',capture:'촬영일이 확인되는 실제 현장 사진 미확보',published:'서울시 페이지 수정 2026-10-21 — 사진 촬영일이 아닙니다.',status:'이주·철거·착공: 모두 미확인. 구역 지정은 행정 단계이며 현장 공사 증거가 아닙니다.',note:'서울시의 개봉동 49 일대 자료를 참고 연결합니다. 위치도·계획도·조감도를 실제 현장 사진으로 취급하지 않습니다.',links:[['서울시 현황·계획 자료 ↗','https://news.seoul.go.kr/citybuild/archives/531403']]},
'11560UQ120PS202603100001':{kind:'실제 현장 사진 · 촬영일 확인',capture:'2026-11-02 오전 — 기사 사진 설명과 게시일로 확인',published:'2026-11-02 16:01 · 아주경제',status:'이주: 2026-11-02 이주 작업 사진 확인. 이주 완료·철거·착공: 미확인.',note:'사진은 당시 이주 작업의 증거입니다. 단지 전체 이주 완료 또는 오늘의 현장을 보여준다는 뜻은 아닙니다.',links:[['촬영일 있는 이주 현장 사진 ↗','https://www.ajunews.com/view/20261102140042417']]}
};
const css=document.createElement('style');css.textContent='.field-evidence{margin-top:16px;padding-top:13px;border-top:1px solid #bdd6c7}.field-evidence h4{margin:0 0 8px;font-size:15px}.field-evidence p{font-size:12px;line-height:1.65;margin:7px 0}.field-evidence a{display:block;padding:9px;margin:7px 0;background:white;border:1px solid #c4d5cc;border-radius:7px;color:#185b40;overflow-wrap:anywhere}.field-evidence .field-kind{font-weight:700}.field-evidence details{font-size:12px;line-height:1.6;margin-top:10px}';document.head.append(css);
function render(){const d=document.getElementById('detail'),card=d?.querySelector('.current-status-card');if(!card||card.querySelector('.field-evidence'))return;const link=Array.from(d.querySelectorAll('a[href*="presentSn="]')).find(a=>a.href.includes('urban.seoul.go.kr'));const r=link&&data[new URL(link.href).searchParams.get('presentSn')];if(!r)return;const box=document.createElement('section');box.className='field-evidence';const add=(tag,text,cls)=>{const e=document.createElement(tag);e.textContent=text;if(cls)e.className=cls;box.append(e);return e;};add('h4','현장 자료 · 확인 2026-12-10');add('p',r.kind,'field-kind');add('p','촬영일: '+r.capture);add('p','게시·수정일: '+r.published);add('p','자료 확인일: 2026-12-10 (현장 방문일 아님)');add('p',r.status);for(const [text,url]of r.links){const a=add('a',text);a.href=url;a.target='_blank';a.rel='noopener noreferrer';}add('p',r.note);const detail=add('details',''),summary=document.createElement('summary');summary.textContent='위성사진과 실제 진행 상태의 차이';detail.append(summary);const para=document.createElement('p');para.textContent='위성·항공사진의 촬영일은 지도 제공 화면에서 별도 확인해야 합니다. 이 페이지 열람일은 촬영일이 아닙니다. 건물이 보이거나 비어 보인다는 이유만으로 이주 완료·철거·착공을 판정하지 않습니다. 단계 막대는 행정 근거 기준, 위 현장 상태는 사진·취재 기준입니다.';detail.append(para);card.append(box);}
let queued=false;const d=document.getElementById('detail');if(d)new MutationObserver(()=>{if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;render();});}).observe(d,{childList:true,subtree:true});render();
})();


/* 2026-12-11: 행정 준비와 실제 해체·착공을 분리한 추가 대조 기록 */
(()=>{'use strict';
const rows={
'11000UQ120PS202411014169':{title:'해체 준비 문서 확인 · 실제 해체·착공 미확인',items:[['촬영일 있는 현장 자료','공개 검색에서 추가 확보하지 못했습니다. 기존 3/26 현장 사진은 촬영일 미표기로 유지합니다.'],['공식 목록에서 확인','① 해체 허가 신청서 처리 알림: 발생 2026-11-26 / 등록 12-02. ② 해체공사 감리자 지정 알림: 발생 12-01 / 등록 12-03. ③ 해체공사 대비 회의 결과·조치계획 제출 요청: 발생 12-10 / 등록 12-11.'],['대조 결론','공식 공개목록의 문서 제목·발생일·등록일을 확인했습니다. 상세 첨부 원문은 확보하지 못했습니다. 허가 신청 처리 알림은 허가 조건 확인과 다르며, 감리자 지정·준비 회의는 실제 해체 시작의 증거가 아닙니다.'],['착공 기록','정보몽땅 대표 화면의 철거신고·착공신고 날짜는 공란입니다. 미기재를 미시행으로 해석하지 않습니다. 지장물 차단·폐공 공사의 착공일을 새 아파트 본공사 착공일로 사용하지 않습니다.'],['다음 확인 문서','해체허가서·조건, 해체공사 착공신고 수리 문서, 감리 착수·완료 기록, 본공사 착공신고 수리 문서.']],links:[['해체 준비 문서 공식 공개목록 ↗','https://cleanup.seoul.go.kr/service/opendata/othbcDocInput/RecentlscrOpen.do?cafeId=740900000763V03'],['공식 추진 단계·신고일 확인 ↗','https://cleanup.seoul.go.kr/assc/scrin-bbs/execute.do?cafeId=740900000763V03']]},
'11530UQ120PS202609150001':{title:'촬영일 있는 현장 자료 미확보 · 해체·착공 미확인',items:[['촬영일 있는 현장 자료','추가 확보하지 못했습니다. 공식 위치도·계획도와 주민설명회 사진을 실제 공사 현장 사진으로 대체하지 않습니다.'],['공식 대조','서울시 2026-185호(2026-04-09)는 정비구역 지정·정비계획 결정입니다. 고시의 ‘철거 후 신축’ 건축물 계획은 실제 철거 실적이 아닙니다.'],['해체·착공 기록','정보몽땅 해당 사업의 추진경과를 열람했으나 공개 화면에서 철거신고·착공신고의 날짜·수리 문서를 확인하지 못했습니다. 실제 시행 여부는 미확인으로 유지합니다.'],['다음 확인 문서','구역 내 대상 건축물별 해체허가·신고 및 착공신고 수리 문서, 촬영일·위치가 명시된 구역 내부 현장 사진. 개별 건물 철거와 구역 전체 사업 철거를 구분해야 합니다.']],links:[['개봉7 공식 추진경과 ↗','https://cleanup.seoul.go.kr/cafe/mainIndx/cleanup-prtnelapse/vscr.do?bsnsPk=11530-900001239&cafeId=530900001239D31'],['서울시 공식 현황·지정고시 연결 ↗','https://news.seoul.go.kr/citybuild/archives/531403']]}
};
const style=document.createElement('style');style.textContent='.field-official-check{padding:12px;margin:14px 0;background:#fff9eb;border:1px solid #dfc78e;border-radius:9px;font-size:12px;line-height:1.65}.field-official-check h4{margin:0 0 8px;font-size:15px}.field-official-check dt{font-weight:bold;margin-top:10px}.field-official-check dd{margin:3px 0 0}.field-official-check a{display:block;background:white;border:1px solid #dfc78e;border-radius:7px;padding:8px;margin-top:8px;color:#72551a}.field-official-check summary{cursor:pointer;font-weight:bold}';document.head.append(style);
function render(){const d=document.getElementById('detail'),card=d?.querySelector('.current-status-card');if(!card||card.querySelector('.field-official-check'))return;const a=Array.from(d.querySelectorAll('a[href*="presentSn="]')).find(x=>x.href.includes('urban.seoul.go.kr'));const r=a&&rows[new URL(a.href).searchParams.get('presentSn')];if(!r)return;const box=document.createElement('section');box.className='field-official-check';const h=document.createElement('h4');h.textContent='現場·공식 기록 대조 · 2026-12-11'.replace('現場','현장');box.append(h);const p=document.createElement('p');p.textContent=r.title;box.append(p);const details=document.createElement('details'),sm=document.createElement('summary');sm.textContent='확인한 문서·한계·다음 확인 문서';details.append(sm);const dl=document.createElement('dl');for(const[k,v]of r.items){const dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=k;dd.textContent=v;dl.append(dt,dd);}details.append(dl);box.append(details);for(const[t,url]of r.links){const link=document.createElement('a');link.textContent=t;link.href=url;link.target='_blank';link.rel='noopener noreferrer';box.append(link);}const prior=card.querySelector('.field-evidence');if(prior)card.insertBefore(box,prior);else card.append(box);}
let q=false;const d=document.getElementById('detail');if(d)new MutationObserver(()=>{if(q)return;q=true;requestAnimationFrame(()=>{q=false;render();});}).observe(d,{childList:true,subtree:true});render();})();

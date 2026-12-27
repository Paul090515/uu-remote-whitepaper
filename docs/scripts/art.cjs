const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const font='Arial,PingFang SC,Microsoft YaHei,sans-serif';
function printCard(x,y,scale) {
 return `<g transform="translate(${x} ${y}) scale(${scale})">
 <rect x="3" y="5" width="140" height="176" rx="5" fill="#032155" opacity=".18"/>
 <rect width="140" height="176" rx="4" fill="#fffcf2"/>
 <g transform="translate(9 9)">
 <path d="M0 0H122V115H0Z" fill="#99e7f5"/>
 <circle cx="82" cy="36" r="19" fill="#ffaf42"/>
 <path fill="#3677ed" d="M0 83Q34 69 52 45Q76 74 122 81V115H0Z"/>
 <path fill="#0e4bba" d="M0 54Q23 71 58 72T122 54V115H0Z"/>
 <path fill="#062855" d="M0 77Q39 106 80 83L122 66V115H0Z"/>
 <path d="M0 112Q37 107 56 94T100 76Q89 87 69 100L42 115H0" fill="#1fd6de"/>
 <g fill="none" stroke="#fffef0" stroke-width="1.5" stroke-linecap="round"><path d="M15 24q5 0 6 4q1-4 6-4m4-8q4 0 5 3q1-3 5-3"/></g></g>
 <text x="10" y="149" font-family="Arial" font-size="22" font-weight="700" letter-spacing=".3" fill="#0b2e6a">14:30</text>
 <path d="M11 159h47m10 0h15m11-14h35" stroke="#184176" stroke-width="3"/>
 <circle cx="121" cy="159" r="4" fill="#fa8c29"/></g>`;
}
function cover(){
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 478 348" role="img" aria-label="电脑和手机上打开了同一张蓝色山水海报，校样上的时间都是 14:30。">
 <defs>
 <linearGradient id="backdrop" x1="0" y1="0" x2="1" y2=".85"><stop stop-color="#d7faff"/><stop offset="1" stop-color="#d5e3ff"/></linearGradient>
 <linearGradient id="desktop" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#0c85ee"/><stop offset="1" stop-color="#0738b2"/></linearGradient>
 <linearGradient id="frame" x1="0" x2=".98" y1="0" y2=".5"><stop stop-color="#effaff"/><stop offset=".72" stop-color="#c4deff"/><stop offset="1" stop-color="#91b6ee"/></linearGradient>
 <clipPath id="screen"><rect x="50" y="66" width="306" height="167" rx="6"/></clipPath></defs>
 <path d="M47 118Q44 44 183 25C263 12 373 19 419 79S459 206 427 266Q404 327 278 322L126 313C70 303 24 285 23 215Z" fill="url(#backdrop)"/>
 <path d="M98 300Q160 343 359 327Q468 325 451 199M245 29C296 1 405 7 421 74" fill="none" stroke="#4fa6eb" stroke-dasharray="2 8" stroke-width="2.2" stroke-linecap="round"/>
 <ellipse cx="238" cy="300" rx="202" ry="14" fill="#10387b" opacity=".1"/>
 <g stroke="#133b72" stroke-width="2.4" stroke-linejoin="round">
 <path d="M171 244V268Q167 288 130 290V297H270V290Q235 287 233 268V244Z" fill="url(#frame)"/>
 <path d="M171 252H233V270H171Z" fill="#567ac1" stroke="none"/><path d="M130 290H270"/>
 <rect x="39" y="55" width="328" height="205" rx="15" fill="url(#frame)"/>
 <rect x="46" y="62" width="314" height="175" rx="7" fill="#0a2d69"/>
 </g><g clip-path="url(#screen)"><path fill="url(#desktop)" d="M46 61H360V239H46Z"/>
 <path d="M50 161Q105 218 202 158L360 92V239H50Z" fill="#00b8f8"/>
 <path d="M50 220Q206 143 276 192L361 160V240H50Z" fill="#005ddb"/>
 <path d="M102 232Q261 197 355 131V238H55Z" fill="#003bae"/>
 <rect x="50" y="66" width="306" height="12" fill="#d5f1ff" opacity=".95"/>
 <g fill="#18427d"><circle cx="58" cy="72" r="2"/><path d="M65 71h24v2H65ZM333 71h14v2h-14z"/></g>
 <g fill="#a4f3ff"><path d="M63 96h10l4 3h11v15H63Z"/><path d="M63 129h10l4 3h11v15H63Z"/></g>
 <rect x="124" y="86" width="156" height="136" rx="6" fill="#fff"/>
 <g><circle cx="132" cy="93" r="2.2" fill="#ff9363"/><circle cx="139" cy="93" r="2.2" fill="#ffc968"/><circle cx="146" cy="93" r="2.2" fill="#30b59a"/></g>
 <path stroke="#c6deed" d="M124 100h156"/><rect x="129" y="104" width="146" height="114" fill="#dcebf8" rx="3"/>
 ${printCard(159,106,.61)}
 <path d="M249 178l5 26 6-8 7 11 6-4-7-11 10-2Z" stroke="#0b3374" stroke-width="1.8" fill="#fff"/>
 </g><circle cx="203" cy="248" r="3" fill="#5e82b9"/>
 <g transform="translate(323 124) rotate(8 55 91)"><rect x="2" y="3" width="106" height="188" rx="18" fill="#667fbc" stroke="#173a75" stroke-width="2"/>
 <rect x="0" width="105" height="187" fill="#0d2659" stroke="#0a2758" stroke-width="2" rx="18"/>
 <rect x="5" y="5" width="95" height="177" rx="14" fill="#d8eeff"/>
 <rect x="36" y="9" width="32" height="7" rx="4" fill="#081e4f"/><circle cx="62" cy="12.5" r="1.7" fill="#2f5891"/>
 <path stroke="#0f5bbf" stroke-width="2" d="M12 27h30m-30 4h17"/>
 ${printCard(12,40,.58)}
 <circle cx="52" cy="157" r="10" fill="#037e6e"/><path d="m47 157 4 4 6-8" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
 <path stroke="#12345c" stroke-width="2.5" d="M36 175h33" stroke-linecap="round"/></g>
 <path d="M278 112 C318 83 378 79 410 124" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/>
 <path d="M278 112 Q354 57 410 124" stroke="#075acf" stroke-width="3.4" fill="none" stroke-dasharray="4 7" stroke-linecap="round"/>
 <path d="m395 120 18 8-2-19" fill="none" stroke="#075acf" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
 <g transform="translate(293 18)"><rect x="2" y="4" width="95" height="36" rx="18" fill="#608bda" opacity=".3"/><rect width="95" height="36" rx="18" fill="white" stroke="#17437b" stroke-width="1.8"/>
 <circle cx="19" cy="18" r="6" fill="#0dae87"/><text x="33" y="24" fill="#0a346c" font-weight="bold" font-family="${font}" font-size="16">已连接</text></g>
 <path fill="#ffb13e" d="M45 12Q47 32 66 34Q46 36 45 56Q43 36 23 34Q43 32 45 12M458 219Q459 234 473 235Q459 237 458 251Q456 237 441 235Q456 233 458 219"/>
 <circle cx="86" cy="26" r="5" fill="#1481f4"/><circle cx="24" cy="248" r="6" fill="#13c6cf"/></svg>`;
}
function figure({id,fig,steps}){
 const tuple=steps.map(([a,b])=>a+'，'+b).join('。');
 const cells=steps.map(([head,detail],i)=>{
  const dark=i===2,x=17+i*222;
  const size=detail.replace(/[ -~]/g,'.').length>10?16:18;
  return `<g transform="translate(${x} 49)"><rect width="198" height="104" rx="10" fill="${dark?'#0758bc':'#fff'}" stroke="${dark?'#0758bc':'#bed9ef'}"/>
  <circle cx="24" cy="28" r="12" fill="${dark?'#81f3ed':'#e3ecff'}"/><text x="24" y="33" text-anchor="middle" font-size="14" font-weight="bold" fill="#213d80">${i+1}</text>
  <text x="45" y="34" font-size="16" fill="${dark?'#dfecff':'#3159a7'}">${esc(head)}</text>
  <text x="14" y="78" font-size="${size}" font-weight="600" fill="${dark?'#f9fbff':'#182e54'}">${esc(detail)}</text></g>`;
 }).join('');
 return `<svg xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 676 170" aria-label="${esc(fig+'。'+tuple)}" font-family="${font}"><rect width="676" height="170" fill="#edf6ff" rx="12"/><text x="17" y="31" font-weight="600" font-size="16" fill="#3c63a7">图 ${id}</text><text x="83" y="32" font-size="19" font-weight="bold" fill="#182e54">${esc(fig)}</text>${cells}<path fill="none" d="M221 100h12m-5-5 5 5-5 5M443 100h12m-5-5 5 5-5 5" stroke="#627fba" stroke-width="2.5"/></svg>`;
}
module.exports={cover,figure,esc};

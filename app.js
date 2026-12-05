// Candy Motorsport Heritage Archive: navigation and page rendering.

const revisionLedgerBlocks=archive[6].blocks.splice(10); const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));const $=id=>document.getElementById(id);const groups=[['Home','home'],['Meet the Team','team'],['F1 Seasons','seasons'],['Trophy Cabinet','champ'],['Liveries Collection','liveries'],['Team History','history'],['Media Gallery','gallery'],['Chapters','chapters'],['Update archive','update']];let extra=[];try{extra=JSON.parse(localStorage.getItem('candyArchiveNotes')||'[]')}catch{};const sections=()=>archive.concat(extra);const tbl=(rows,champion2024,champion2025,champion2025Constructor)=>'<div class="tablewrap"><table>'+rows.map((r,i)=>'<tr>'+r.map((c,j)=>{const trophy=champion2024&&i>0&&j===1&&c===champion2024?' <span class="champion-trophy" title="2024 World Drivers&#39; Champion" aria-label="2024 World Drivers&#39; Champion">🏆</span>':champion2025&&i>0&&j===1&&c===champion2025?' <span class="champion-trophy" title="2025 World Drivers&#39; Champion" aria-label="2025 World Drivers&#39; Champion">🏆</span>':champion2025Constructor&&i>0&&j===1&&c===champion2025Constructor?' <span class="champion-trophy" title="2025 World Constructors&#39; Champion" aria-label="2025 World Constructors&#39; Champion">🏆</span>':'';return `<${i?'td':'th'}>${esc(c)}${trophy}</${i?'td':'th'}>`}).join('')+'</tr>').join('')+'</table></div>';const blocks=bs=>bs.map(b=>b.type==='table'?tbl(b.rows,b.champion2024,b.champion2025,b.champion2025Constructor):b.type==='image'?`<img src="${b.src}" alt="Archive illustration" loading="lazy">`:b.type==='heading'?`<h3>${esc(b.text)}</h3>`:`<p>${esc(b.text).replace(/\n/g,'<br>')}</p>`).join('');const links=ids=>ids.map(i=>`<div class="entry"><button class="link" onclick="go('s${i}')">${esc(sections()[i].title)} →</button></div>`).join('');const by=re=>sections().map((s,i)=>re.test(s.title)?i:-1).filter(i=>i>=0);const panel=(title,body)=>`<section class="panel"><h2>${title}</h2>${body}</section>`;const dropdown=(title,body)=>
  `<details class="race-report">
    <summary>${esc(title)}</summary>
    <div class="race-report-content">${body}</div>
  </details>`;const stat=(n,v)=>`<div class="stat"><small>${n}</small><strong>${v}</strong></div>`;const latest=archive[archive.length-1];const artwork=latest.blocks.find(b=>b.type==='image');
const standardLiveryPhoto=`<figure class="cm01-photo"><img src="assets/images/cm01-standard-2024.png" alt="Candy Motorsport CM-01 standard 2024 Formula One livery, white and electric pink" loading="lazy"><figcaption>CM-01 · Official standard 2024 livery</figcaption></figure>`;
const lasVegasSugarJackpotPhoto=`<figure class="cm01-photo"><a href="assets/images/las-vegas-sugar-jackpot-2024.png" target="_blank" rel="noopener noreferrer" title="View full-size Sugar Jackpot Las Vegas concept artwork"><img src="assets/images/las-vegas-sugar-jackpot-2024.png" alt="Candy Motorsport CM-01 Sugar Jackpot Las Vegas 2024 special livery, photorealistic night-race concept under the Strip lights" loading="lazy"></a><figcaption>Sugar Jackpot · Las Vegas Grand Prix 2024 · Photorealistic concept render</figcaption></figure>`;
const austinAmericanSugarPhoto=`<figure class="cm01-photo"><a href="assets/images/austin-american-sugar-2024.png" target="_blank" rel="noopener noreferrer" title="View full-size American Sugar Austin concept artwork"><img src="assets/images/austin-american-sugar-2024.png" alt="Candy Motorsport 2024 American Sugar Austin Grand Prix special livery, photorealistic concept showing pink, blue and white Formula One car in motion at Circuit of the Americas" loading="lazy"></a><figcaption>American Sugar · United States Grand Prix 2024 · Concept render (race debut pending)</figcaption></figure>`;
const team=[{"name":"Pierre Gasly","group":"Race Drivers","role":"Car 1","nation":"France","expiry":"2026","photo":"assets/images/19b7f4a4d4455d.jpg","overall":"84","seasons":{"2024":["Drivers' Championship: P3 · 287 points","2 Grand Prix wins"],"2025":["Drivers' Championship: P2 · 205 points (after Round 14)","5 Grand Prix wins · Bahrain, Monaco, Canada, Great Britain and Hungary","Canada 2025: P1 from P3 · 1:13.332 · 25 points","Monaco 2025: P1 from pole · 1:19.095 · 25 points","4 Formula One poles in 2025: Monaco · 1:10.254, Barcelona · 1:11.657, Austria · 1:01.742 and Belgium · 1:51.264","Austria qualifying: Pole · 1:01.742 · cloudy, just 0.009s ahead of Ricciardo","Barcelona race: P18 from pole · 1:15.671 · 0 points · reason unreported","Barcelona qualifying: Pole · 1:11.657 · cloudy; front row locked out with Ricciardo","2025 podiums: 7 · Bahrain P1, Imola P2, Monaco P1, Canada P1, Britain P1, Hungary P1 and Belgium P2","Belgian Grand Prix: P2 from pole · clear skies · 1:43.652 · 18 points","Hungary: P1 from P3 · partly cloudy · 1:15.752 · 25 points · takes Drivers Championship lead","British Grand Prix: P1 from P5 · light rain · 1:30.423 · 25 points · one-two with Ricciardo","Austria race: P4 from pole · 1:04.655 · 12 points","Imola: P2 from P2 · 1:15.233 · 18 points","Miami Grand Prix: P6 from P10 · 8 points · reported lap 1:30.453","2025 team total: 387 Constructors' points after Belgium"]}},{"name":"Daniel Ricciardo","group":"Race Drivers","role":"Car 2 · 2024–2025 (mutual departure)","nation":"Australia","expiry":"Mutual departure after 2025","photo":"assets/images/d2f7de893e3918.jpg","overall":null,"seasons":{"2024":["Drivers' Championship: P5 · 223 points","3 Grand Prix wins · 6 pole positions"],"2025":["Drivers' Championship: P4 · 182 points (after Round 14)","8 Grand Prix podiums · Bahrain P3, Miami P2, Monaco P2, Canada P3, Spain P3, Austria P2, Britain P2 and Belgium P3","Belgian Grand Prix: P3 from P4 · clear skies · 1:43.661 · 15 points","British Grand Prix: P2 from P2 · light rain · 1:30.509 · 18 points · one-two with Gasly","Hungary: P4 from P6 · partly cloudy · 1:16.038 · 12 points","Austria race: P2 from P2 · 1:04.458 · 18 points","Barcelona race: P3 from P2 · 1:14.507 · 15 points","Canada 2025: P3 from P2 · 1:13.329 · 15 points","Barcelona qualifying: P2 · 1:11.678 · 0.021s behind Gasly","Austria qualifying: P2 · 1:01.751 · 0.009s behind Gasly","Monaco 2025: P2 from P2 · 1:19.574 · 18 points","Imola: P4 from P4 · 1:15.399 · 12 points","Miami Grand Prix: P2 from P6 · 18 points · reported lap 1:30.072","1 pole position · Japan","Sugar Clouds special-livery podium · Miami, 4 May 2025"]}},{"name":"Kimi Antonelli","group":"Race Drivers","role":"Car 2 · joining 2026","nation":"Italy","expiry":"Not announced","photo":"assets/images/kimi-antonelli-candy-motorsport-2026.png","overall":null,"seasons":{"2026":["Confirmed to partner Pierre Gasly as Candy Motorsport's second race driver","Arriving from the Mercedes affiliate programme","Replacing Daniel Ricciardo after a mutual agreement between driver and team","Overall rating and contract terms not yet confirmed"]}},{"name":"Abbi Pulling","group":"Driver Academy","role":"Affiliate driver","nation":"United Kingdom","expiry":"Contract through 2029","photo":"assets/images/21838d794821c8.jpg","overall":"63","seasons":{"2024":["4 Formula One FP1 appearances"],"2025":["Formula 3 · Rodin Motorsport","FP1 programme: 3 of 3 completed","Australia FP1: P9 · 1:20.669","Austria FP1: P9 · 1:07.383","Mexico FP1: P16 · 1:20.409"]}},{"name":"Jean-Philippe Moulin","group":"Driver Academy","role":"Affiliate driver","nation":"Belgium","expiry":"2025","photo":"assets/images/af8115b2c1bef8.jpg","overall":"81","seasons":{"2024":["3 Formula One FP1 appearances"],"2025":["Formula 2 · Campos Racing","Bahrain FP1: P1 · 1:35.648","Emilia Romagna FP1: P4 · 1:17.561","Netherlands FP1: P6 · 1:14.060","FP1 programme: 3 of 3 completed","80 OVR · increased from 79","81 OVR · latest increase from 80","Departing for Ferrari in 2026"]}},{"name":"Nikola Tsolov","group":"Driver Academy","role":"Affiliate driver","nation":"Bulgaria","expiry":"2028","photo":"assets/images/nikola-tsolov-candy-motorsport-new.png","overall":"67","seasons":{"2024":["No FP1 appearances recorded"],"2025":["Formula 3 · ART Grand Prix","Japan FP1: P5 · 1:32.277","Barcelona FP1: P7 · 1:17.978","Italy FP1: P17 · 1:26.208","FP1 programme: 3 of 3 completed","Contract extended through 2028 (announced 2025)","67 OVR · increased from 66"]}},{"name":"Hamda Al Qubaisi","group":"Driver Academy","role":"Affiliate driver · 2025","nation":"United Arab Emirates","expiry":"Through 2028","photo":"assets/images/hamda-al-qubaisi-candy-motorsport.png","overall":"60","seasons":{"2025":["Joined Candy Motorsport's academy","FP1 programme: 1 of 3 confirmed","British Grand Prix FP1: P15 · 1:32.220 · clear skies","Remaining planned: Abu Dhabi; Canada outing not completed","60 OVR · increased from 59"]}},{"name":"Ollie Bearman","group":"Driver Academy","role":"Affiliate driver · joining 2026","nation":"United Kingdom","expiry":"Not announced","photo":"assets/images/ollie-bearman-candy-motorsport-headshot.png","overall":null,"seasons":{"2026":["Confirmed as a Candy Motorsport Affiliate Driver for 2026","Engineering, race and simulator development programme planned","FP1 assignments, rating and contract length not announced"]}},{"name":"Caroline Candy","group":"Leadership","role":"Team principal","nation":"United States","expiry":"Undisclosed","detail":"F1 division","photo":"assets/images/b75fe7691fe868.jpg"},{"name":"Victoria Candy","group":"Leadership","role":"Group chair & CEO","nation":"United States","expiry":"Undisclosed","detail":"Group leadership","photo":"assets/images/6d2de59f53b751.jpg"},{"name":"Pierre Waché","group":"Technical & Sporting","role":"Technical chief","nation":"France","expiry":"2026","detail":"93 OVR · Technical department","photo":"assets/images/8f48115d634180.jpg"},{"name":"Peter Prodromou","group":"Technical & Sporting","role":"Head of aerodynamics","nation":"United Kingdom","expiry":"2026","detail":"88 OVR · Aerodynamics department","photo":"assets/images/242189e4c036b4.jpg"},{"name":"Ron Meadows","group":"Technical & Sporting","role":"Sporting director","nation":"United Kingdom","expiry":"2026","detail":"91 OVR · Sporting department","photo":"assets/images/047a06c369ebdd.jpg"},{"name":"Diego Ioverno","group":"Technical & Sporting","role":"Incoming sporting director · 2026","nation":"Italy","expiry":"2030","detail":"Incoming 2026 Sporting Director · Contract through 2030 · Overall not reported","photo":"assets/images/diego-ioverno-candy-motorsport.png"},{"name":"Marcus Dudley","group":"Race Engineering","role":"Car 1 race engineer","nation":"United Kingdom","expiry":"2026","detail":"91 OVR · Pierre Gasly","photo":"assets/images/ec0d302557a240.jpg"},{"name":"Riccardo Adami","group":"Race Engineering","role":"Car 2 race engineer","nation":"Italy","expiry":"2026","detail":"92 OVR · Daniel Ricciardo · contract extended through 2026","photo":"assets/images/9b111b59859f4c.jpg"}];let teamFilter='All';let teamQuery='';let portraits={};function teamPage(){return `<div class="hero"><div class="eyebrow">2025 · Current organisation</div><h1>Meet the Team</h1><p>Meet the people behind Candy Motorsport.</p><p>2025 season update · After Belgium Round 14: Candy Motorsport leads Constructors with 387 points, 36 ahead of Ferrari (351) and 41 ahead of Red Bull (346). Pierre Gasly is P2 in Drivers on 205, just one point behind Leclerc (206), while Ricciardo is P4 on 182. Both Candy Motorsport cars finished on the Belgian Grand Prix podium. The team has also confirmed Ollie Bearman will join the Driver Academy as a 2026 Affiliate Driver. Kimi Antonelli will replace Daniel Ricciardo in the Car 2 race seat for 2026 by mutual agreement, joining from the Mercedes affiliate programme. Diego Ioverno is confirmed as incoming Sporting Director for 2026, contracted through 2030; Ron Meadows remains listed as Sporting Director for the current 2025 season.</p></div><div class="tools"><input class="edit" aria-label="Find team member" placeholder="Find a name or role" oninput="teamQuery=this.value;drawTeam()"><select aria-label="Department" onchange="teamFilter=this.value;drawTeam()">${['All',...new Set(team.map(t=>t.group))].map(g=>`<option ${g===teamFilter?'selected':''}>${g}</option>`).join('')}</select></div><p class="muted">Driver profiles are organised by season. Open 2024 to view debut-season records; 2025 is shown first. FP1 appearances are marked completed or scheduled.</p><div id="teamcards"></div>`}
function driverSeasons(t){if(!t.seasons)return `<p class="person-detail">${esc(t.detail||'')}</p>`;return `<div class="driver-seasons">${Object.keys(t.seasons).sort((a,b)=>Number(b)-Number(a)).map(y=>`<details class="driver-season" ${y==='2025'?'open':''}><summary>${y} Season</summary><ul>${t.seasons[y].map(x=>`<li>${esc(x)}</li>`).join('')}</ul></details>`).join('')}</div>`}
function drawTeam(){let el=$('teamcards');if(!el)return;el.innerHTML=[...new Set(team.map(t=>t.group))].filter(g=>teamFilter==='All'||teamFilter===g).map(g=>{let list=team.map((t,i)=>({...t,i})).filter(t=>t.group===g&&(t.name+' '+t.role).toLowerCase().includes(teamQuery.toLowerCase()));return list.length?`<h2 class="teamheading">${g}</h2><div class="teamgrid ${g==='Race Drivers'?'featured':''}">${list.map(t=>`<article class="person"><div class="portrait">${portraits[t.i]||t.photo?`<img src="${portraits[t.i]||t.photo}" alt="Portrait of ${esc(t.name)}">`:`<span>${t.name.split(' ').map(n=>n[0]).join('')}</span><small>Portrait pending</small>`}</div><div class="personbody"><div class="eyebrow">${esc(t.role)}</div><h2>${esc(t.name)}</h2><p class="person-meta">${esc(t.nation)}${t.overall?' · '+esc(t.overall)+' OVR':''}</p><p class="person-contract"><b>Contract:</b> ${esc(t.expiry)}</p>${driverSeasons(t)}</div></article>`).join('')}</div>`:''}).join('')||'<p>No matching personnel.</p>'}
function setPortrait(i,el){let f=el.files[0];if(!f)return;let reader=new FileReader();reader.onload=()=>{let im=new Image();im.onload=()=>{let c=document.createElement('canvas');let scale=Math.min(1,480/im.width,600/im.height);c.width=im.width*scale;c.height=im.height*scale;c.getContext('2d').drawImage(im,0,0,c.width,c.height);portraits[i]=c.toDataURL('image/jpeg',.85);try{localStorage.setItem('candyPortraits',JSON.stringify(portraits))}catch{alert('Portrait storage unavailable; changes remain for this session only.')}drawTeam()};im.src=reader.result};reader.readAsDataURL(f)};
function go(id){location.hash=id;render()}function render(){let id=location.hash.slice(1)||'home';if(id==='races'){location.replace('#seasons');return;}if(id==='races'){location.replace('#seasons');return;}$('nav').innerHTML=groups.map(([n,k])=>`<button class="${id===k?'active':''}" onclick="go('${k}')">${n}</button>`).join('')+'<small>WEB EDITION 1.2<br>Source archive v4.5<br>Fictional F1 Manager career</small>';let out='';if(id==='home'){out=`<div class="hero"><div class="eyebrow">The Pink Empire · Est. Joliet, Illinois 1985</div><h1>HERITAGE<br>ARCHIVE</h1><p>Our history. Our people. Our journey.</p><small>Sweet on the outside. Ruthless on the inside.</small></div><div class="stats">${stat('2025 Constructors · P3','445 pts')}${stat('F1 victories · all-time','10')}${stat('F1 podiums · all-time','31')}${stat('F1 poles','11')}</div><div class="cols">${panel("Latest weekend update","<h3>Mexico 2025: another double points finish</h3><p>Lando Norris won the Mexican Grand Prix in clear skies ahead of Lewis Hamilton and Valtteri Bottas. Gasly finished P7 from grid P8 (+6) while Ricciardo finished P8 from grid P7 (+4), bringing Candy Motorsport 10 points.</p><p>Ferrari leads Constructors with <b>534 points</b>, Red Bull has at least 481 and Candy Motorsport sits third on 445, 89 points behind Ferrari with four races remaining.</p><p class='muted'>Reported best laps: Gasly 1:17.732, Ricciardo 1:17.678. Verstappen and Hülkenberg retired. Pérez finished P10 and earned +1 point for Haas, as subsequently confirmed.</p><button class='action' onclick='go(&quot;s56&quot;)'>Read Mexican Grand Prix report</button>")}${panel("2025 Championship watch","<p><strong>Ferrari</strong> · 534 pts</p><div class='bar'><span style='width:100%'></span></div><p><strong>Red Bull</strong> · 481 pts</p><div class='bar'><span style='width:90.1%'></span></div><p><strong>Candy Motorsport</strong> · 445 pts</p><div class='bar'><span style='width:83.3%'></span></div><p>89 points behind Ferrari; 36 behind Red Bull.</p><hr><p>Gasly · Drivers' P3 · 237 pts<br>Ricciardo · Drivers' P7 · 208 pts</p><p class='muted'>After Round 20, Mexico. Pérez scored one point for Haas, bringing Haas to 23 and Pérez to 15.</p>")}</div><div class="stats">${stat('Pre-F1 titles','18')}${stat('Pre-F1 wins','247')}${stat('Latest podium GP','Belgium')}${stat('2025 status','Round 20 complete')}</div>${panel('2026 Driver Academy Announcement',`<h3>Ollie Bearman joins Candy Motorsport for 2026</h3><img src="assets/images/ollie-bearman-candy-motorsport-2026-announcement.png" alt="Ollie Bearman joins Candy Motorsport as a 2026 Affiliate Driver: official pink-and-white announcement artwork" loading="lazy" style="width:100%;height:auto;border-radius:12px"><p>British driver Ollie Bearman will join Candy Motorsport as an Affiliate Driver for the 2026 season. The Pink Empire welcomes a new member to its development programme.</p><button class="action" onclick="go('s71')">Read the full announcement</button>`)}${panel('Meet the Team','<button class="action" onclick="go(&quot;team&quot;)">Explore current personnel</button>')}${panel('Explore the archive',links([1,2,4,6,7,9,archive.length-1]))}`}

else if(/^s\d+$/.test(id)&&sections()[+id.slice(1)]){
  const i=+id.slice(1);
  const chapter=sections()[i];
  const chapterNumber=String(i+1).padStart(2,'0');
  const chapterTitle=chapter.title.replace(/^\d+\s+/,'');
  const totalChapters=sections().length;

  out=`
    <div class="chapter-hero">
      <div class="chapter-hero-top">
        <span class="chapter-kicker">
          CANDY MOTORSPORT · HERITAGE ARCHIVE
        </span>
        <span class="chapter-reference">
          RECORD ${chapterNumber}
        </span>
      </div>

      <h1>${esc(chapterTitle)}</h1>

      <p>
        The Pink Empire · Official Historical Collection
      </p>

      <div class="chapter-hero-footer">
        <span>EST. 1985 · JOLIET, ILLINOIS</span>
        <span>
          CHAPTER ${i+1} OF ${totalChapters}
        </span>
      </div>
    </div>

    <div class="chapter-reading-layout">
      <article class="chapter-document">
        <div class="chapter-document-label">
          HISTORICAL RECORD ${chapterNumber}
        </div>

        ${blocks(chapter.blocks)}
      </article>
    </div>

    <nav class="chapter-navigation"
         aria-label="Chapter navigation">

      <button class="chapter-back"
              onclick="go('chapters')">
        ← Back to Chapters
      </button>

      <div class="chapter-navigation-arrows">
        ${i>0?`
          <button class="chapter-nav-button"
                  onclick="go('s${i-1}')">
            ← Previous Chapter
          </button>
        `:''}

        ${i<totalChapters-1?`
          <button class="chapter-nav-button"
                  onclick="go('s${i+1}')">
            Next Chapter →
          </button>
        `:''}
      </div>
    </nav>
  `;
}

else if(id==='seasons'){let season=archive.find(s=>s.title.startsWith('05'));let records=archive.find(s=>s.title.startsWith('06'));let affiliates=archive.find(s=>s.title.startsWith('07'));let gpIds=[8,10,11,12,13,14,15,19,20,21,23,24,26,27,28,29,30,31,32,33];out=`<div class="hero"><div class="eyebrow">Season archive · 2024 inaugural Formula One campaign</div><h1>F1 Seasons</h1><p>Every campaign, every milestone. The Pink Empire's Formula One story.</p>
<div class="season-tabs">
  <button class="season-tab active" onclick="go('seasons')">
    2024 Season
  </button>
  <button class="season-tab" onclick="go('season2025')">
    2025 Season
</button>
  <button class="season-tab" onclick="go('season2026')">2026 Season</button>
</div></div><div class="stats">${stat('Races Logged','24')}${stat('Victories','5')}${stat('Podiums','16')}${stat('Pole positions','6')}</div>${panel("2024 · Inaugural season","<p>Candy Motorsport's first Formula One season delivered a remarkable breakthrough. Across 24 Grands Prix, the team claimed <b>five victories, six pole positions and 16 individual podiums</b>, establishing itself as a front-running contender in its debut campaign. Milestones included its first Grand Prix win in Miami and a landmark one-two finish in Monaco.</p><p>The Pink Empire ended 2024 <b>third in the Constructors' Championship with 510 points</b>, behind Ferrari (604) and Red Bull (614). Pierre Gasly secured <b>P3 in the Drivers' Championship with 287 points</b>, while Daniel Ricciardo finished <b>P5 with 223 points</b>. Their combined performances gave Candy Motorsport a strong foundation for its second season.</p><p>At the front of the field, <b>Max Verstappen retained the World Drivers' Championship</b> and <b>Red Bull retained the World Constructors' Championship</b>. Candy Motorsport closed its inaugural year with another double points finish in Abu Dhabi, completing a season defined by victories, podiums, academy opportunities and resilience.</p><p class='muted'>Final 2024 career results after 24 Grands Prix. This is a fictional F1 Manager career archive, not real-world Formula One results.</p><button class='action' onclick=\"go('s5')\">Open full 2024 season chapter</button>")}${dropdown('Race-by-Race Results',tbl(season.blocks.find(b=>b.type==='table').rows))}${dropdown('2024 Grand Prix Reports',   gpIds.map(i => {     const report = archive[i];     return `<details class="race-report">       <summary>${[   'Round 5 - Chinese Grand Prix | 21st April 2024',   'Round 6 - Miami Grand Prix | 5th May 2024',   'Round 7 - Emilia-Romagna Grand Prix | 19th May 2024',   'Round 8 - Monaco Grand Prix | 26th May 2024',   'Round 9 - Canadian Grand Prix | 9th June 2024',   'Round 10 - Spanish Grand Prix | 23rd June 2024',   'Round 11 - Austrian Grand Prix | 30th June 2024', 'Round 12 - British Grand Prix | 7th July 2024', 'Round 13 - Hungarian Grand Prix | 20th July 2024', 'Round 14 - Belgian Grand Prix | 28th July 2024', 'Round 15 - Dutch Grand Prix | 23rd August 2024', 'Round 16 - Italian Grand Prix | 1st September 2024', 'Round 17 - Azerbaijan Grand Prix | 15th September 2024', 'Round 18 - Singapore Grand Prix | 22nd September 2024', 'Round 19 - United States Grand Prix | 20th October 2024', 'Round 20 - Mexican Grand Prix | 27th October 2024', 'Round 21 - São Paulo Grand Prix | 3rd November 2024', 'Round 22 - Las Vegas Grand Prix | 23rd November 2024', 'Round 23 - Qatar Grand Prix | 1st December 2024', 'Round 24 - Abu Dhabi Grand Prix | 8th December 2024' ][gpIds.indexOf(i)]}</summary>       <div class="race-report-content">         ${blocks(report.blocks)}       </div>     </details>`;   }).join('') )}${dropdown("2024 Drivers' Championship Standings","<table><thead><tr><th>Pos</th><th>Driver</th><th>Constructor</th><th>Points</th></tr></thead><tbody><tr><td>1</td><td>Max Verstappen <span class='champion-trophy' title='2024 World Drivers&#39; Champion' aria-label='2024 World Drivers&#39; Champion'>🏆</span></td><td>Red Bull</td><td>442</td></tr><tr><td>2</td><td>Carlos Sainz</td><td>Ferrari</td><td>327</td></tr><tr><td>3</td><td>Pierre Gasly</td><td>Candy Motorsport</td><td>287</td></tr><tr><td>4</td><td>Charles Leclerc</td><td>Ferrari</td><td>277</td></tr><tr><td>5</td><td>Daniel Ricciardo</td><td>Candy Motorsport</td><td>223</td></tr><tr><td>6</td><td>Lando Norris</td><td>McLaren</td><td>189</td></tr><tr><td>7</td><td>Sergio Pérez</td><td>Red Bull</td><td>172</td></tr><tr><td>8</td><td>Oscar Piastri</td><td>McLaren</td><td>136</td></tr><tr><td>9</td><td>Lewis Hamilton</td><td>Mercedes</td><td>128</td></tr><tr><td>10</td><td>Yuki Tsunoda</td><td>RB</td><td>94</td></tr><tr><td>11</td><td>George Russell</td><td>Mercedes</td><td>48</td></tr><tr><td>12</td><td>Fernando Alonso</td><td>Aston Martin</td><td>43</td></tr><tr><td>13</td><td>Lance Stroll</td><td>Aston Martin</td><td>36</td></tr><tr><td>14</td><td>Ayumu Iwasa</td><td>RB</td><td>10</td></tr><tr><td>15</td><td>Alexander Albon</td><td>Williams</td><td>7</td></tr><tr><td>16</td><td>Valtteri Bottas</td><td>Kick Sauber</td><td>2</td></tr><tr><td>17</td><td>Esteban Ocon</td><td>Alpine</td><td>2</td></tr><tr><td>18</td><td>Nico Hülkenberg</td><td>Haas</td><td>0</td></tr><tr><td>19</td><td>Kevin Magnussen</td><td>Haas</td><td>0</td></tr><tr><td>20</td><td>Zhou Guanyu</td><td>Kick Sauber</td><td>0</td></tr><tr><td>21</td><td>Logan Sargeant</td><td>Williams</td><td>0</td></tr><tr><td>22</td><td>Victor Martins</td><td>Alpine</td><td>0</td></tr></tbody></table><p class='muted'>Final standings after the Abu Dhabi Grand Prix, 8 December 2024. Max Verstappen is officially the 2024 World Drivers' Champion. Reported Grand Prix points only; no unreported fastest-lap points added.</p>")}${dropdown("2024 Constructors' Championship Standings","<table><thead><tr><th>Pos</th><th>Constructor</th><th>Points</th></tr></thead><tbody><tr><td>1</td><td>Red Bull <span class='champion-trophy' title='2024 World Constructors&#39; Champion' aria-label='2024 World Constructors&#39; Champion'>🏆</span></td><td>614</td></tr><tr><td>2</td><td>Ferrari</td><td>604</td></tr><tr><td>3</td><td>Candy Motorsport</td><td>510</td></tr><tr><td>4</td><td>McLaren</td><td>325</td></tr><tr><td>5</td><td>Mercedes</td><td>176</td></tr><tr><td>6</td><td>RB</td><td>104</td></tr><tr><td>7</td><td>Aston Martin</td><td>80</td></tr><tr><td>8</td><td>Williams</td><td>7</td></tr><tr><td>9</td><td>Kick Sauber</td><td>2</td></tr><tr><td>10</td><td>Alpine</td><td>2</td></tr><tr><td>11</td><td>Haas</td><td>0</td></tr></tbody></table><p class='muted'>Final standings after the Abu Dhabi Grand Prix, 8 December 2024. Candy Motorsport finished P3 on 510 points, 94 behind Ferrari. Red Bull are the 2024 Constructors' Champions.</p>")}${dropdown('2024 Championship Records & Statistics',blocks(records.blocks))}${dropdown('Affiliate Driver Outings',blocks(affiliates.blocks))}${dropdown('2024 Liveries','<h3>Standard 2024 Livery | CM-01</h3>' + blocks(archive[9].blocks.slice(0,1)) + '<div class="season-livery-photo">'+standardLiveryPhoto+'</div>' + blocks(archive[9].blocks.slice(1,8)) + `
  <h3>Austin Grand Prix | American Sugar</h3>
  <p>Pink, blue and white angular stripes honour American racing heritage and the team's Illinois roots.</p>
  <div class="season-livery-photo">${austinAmericanSugarPhoto}</div>
  <p class="muted">Photorealistic design visual, not an actual race photograph. Austin debut pending.</p>

  <h3>Las Vegas Grand Prix | Sugar Jackpot</h3>
  <p>The special livery features vivid red, electric pink, gold-yellow, green and black geometric graphics inspired by the spectacle of the Las Vegas Strip.</p>
  <div class="season-livery-photo">${lasVegasSugarJackpotPhoto}</div>
  <p class="muted">Photorealistic night-race concept render, not an actual race photograph. Race debut pending.</p>
`)}${dropdown('2024 Driver & Team Announcements',
  [16,17,18,22,25,34].map(i => `
    <article class="panel">
      <h3>${esc(archive[i].title.replace(/^\d+\s+/,''))}</h3>
      ${blocks(archive[i].blocks)}
    </article>
  `).join('')
)}`}
  else if(id==='season2025'){
  const completed2025Races=archive.filter(chapter=>/^\d+\s+Round \d+ - .* Grand Prix \| .* 2025$/.test(chapter.title)).filter(chapter=>chapter.blocks.some(block=>block.type==='table'&&block.rows?.[0]?.[0]==='Session'&&block.rows.some(row=>row[0]==='Race'&&row[1]!=='Pending'&&row[2]!=='Pending'))).length;
  out=`<div class="hero">
    <div class="eyebrow">Season archive · 2025 Formula One campaign</div>
    <h1>F1 Seasons</h1>
    <p>Every campaign, every milestone. The Pink Empire's Formula One story.</p>
    <div class="season-tabs">
      <button class="season-tab" onclick="go('seasons')">2024 Season</button>
      <button class="season-tab active" onclick="go('season2025')">2025 Season</button>
      <button class="season-tab" onclick="go('season2026')">2026 Season</button>
    </div>
  </div>
  <div class="stats">${stat('Races Logged',String(completed2025Races))}${stat('Victories','5')}${stat('Podiums','15')}${stat('Pole positions','5')}</div>
  ${panel('2025 · Second Formula One season',`<p>Candy Motorsport's second Formula One season delivered <b>five Grand Prix victories, five pole positions and 15 individual podiums</b> across 24 Grands Prix. Pierre Gasly secured all five wins at Bahrain, Monaco, Canada, Great Britain and Hungary. Despite a more challenging final stretch, the team closed the campaign with consecutive double-points finishes at Qatar and Abu Dhabi.</p><p>The Pink Empire ended 2025 <b>third in the Constructors' Championship with 473 points</b>, behind Ferrari (697) and Red Bull (562), and <b>63 points ahead of McLaren (410)</b>. Pierre Gasly finished <b>P6 in the Drivers' Championship with 257 points</b>, while Daniel Ricciardo secured <b>P7 with 216 points</b>. Their combined totals reconcile to Candy Motorsport's 473 championship points.</p><p>At the front of the field, <b>Charles Leclerc won the 2025 World Drivers' Championship with 395 points</b>, clinching the title at Las Vegas, while <b>Ferrari won the World Constructors' Championship</b> at Abu Dhabi. Both Candy Motorsport drivers overcame 21-place grid penalties in the season finale, recovering from P21 and P22 to finish seventh and eighth.</p><p class="muted">Final 2025 career results after 24 Grands Prix. This is a fictional F1 Manager career archive, not real-world Formula One results.</p><button class="action" onclick="go('s60')">Open full 2025 season finale chapter</button>`)}
  ${dropdown('2025 Driver & Team Lineup', `<p>Complete 2025 career-season grid: 11 constructors and 22 race drivers, confirmed by Candy Motorsport management.</p>${blocks(archive[67].blocks.slice(2,3))}<p class="muted">Career-save roster; championship standings are recorded separately as race results become available.</p>`)}
  ${dropdown('Race-by-Race Results',`<div class="tablewrap"><table><thead><tr><th>Round</th><th>Grand Prix</th><th>Gasly</th><th>Ricciardo</th><th>Team points</th><th>Total</th></tr></thead><tbody><tr><td>1</td><td>Bahrain</td><td>P1 · 25</td><td>P3 · 15</td><td>40</td><td>40</td></tr><tr><td>2</td><td>Saudi Arabia</td><td>P5 · 10</td><td>P9 · 2</td><td>12</td><td>52</td></tr><tr><td>3</td><td>Australia</td><td>P8 · 4</td><td>P6 · 8</td><td>12</td><td>64</td></tr><tr><td>4</td><td>Japan</td><td>P7 · 6</td><td>P8 · 4</td><td>10</td><td>74</td></tr><tr><td>5</td><td>China</td><td>P8 · 4</td><td>P4 · 12</td><td>16</td><td>90</td></tr><tr><td>6</td><td>Miami</td><td>P6 · 8</td><td>P2 · 18</td><td>26</td><td>116</td></tr><tr><td>7</td><td>Emilia Romagna</td><td>P2 · 18</td><td>P4 · 12</td><td>30</td><td>146</td></tr><tr><td>8</td><td>Monaco</td><td>P1 · 25</td><td>P2 · 18</td><td>43</td><td>189</td></tr><tr><td>9</td><td>Canada</td><td>P1 · 25</td><td>P3 · 15</td><td>40</td><td>229</td></tr><tr><td>10</td><td>Spain</td><td>P18 · 0</td><td>P3 · 15</td><td>15</td><td>244</td></tr><tr><td>11</td><td>Austria</td><td>P4 · 12</td><td>P2 · 18</td><td>30</td><td>274</td></tr><tr><td>12</td><td>Great Britain</td><td>P1 · 25</td><td>P2 · 18</td><td>43</td><td>317</td></tr><tr><td>13</td><td>Hungary</td><td>P1 · 25</td><td>P4 · 12</td><td>37</td><td>354</td></tr><tr><td>14</td><td>Belgium</td><td>P2 · 18</td><td>P3 · 15</td><td>33</td><td>387</td></tr><tr><td>15</td><td>Netherlands</td><td>P9 · 2</td><td>P6 · 8</td><td>10</td><td>397</td></tr><tr><td>16</td><td>Italy</td><td>P7 · 6</td><td>P4 · 12</td><td>18</td><td>415</td></tr><tr><td>17</td><td>Azerbaijan</td><td>P4 · 12</td><td>P18 · 0</td><td>12</td><td>427</td></tr><tr><td>18</td><td>Singapore</td><td>P16 · 0</td><td>P13 · 0</td><td>0</td><td>427</td></tr><tr><td>19</td><td>United States</td><td>P7 · 6</td><td>P9 · 2</td><td>8</td><td>435</td></tr><tr><td>20</td><td>Mexico</td><td>P7 · 6</td><td>P8 · 4</td><td>10</td><td>445</td></tr><tr><td>21</td><td>São Paulo</td><td>P21 DNF · 0</td><td>P11 · 0</td><td>0</td><td>445</td></tr><tr><td>22</td><td>Las Vegas</td><td>P6 · 8</td><td>P22 DNF · 0</td><td>8</td><td>453</td></tr><tr><td>23</td><td>Qatar</td><td>P7 · 6</td><td>P8 · 4</td><td>10</td><td>463</td></tr><tr><td>24</td><td>Abu Dhabi</td><td>P7 · 6</td><td>P8 · 4</td><td>10</td><td>473</td></tr></tbody></table></div><p class="muted">All 24 rounds complete. Final Constructors' Championship: Candy Motorsport P3 · 473 points.</p>`)}
  ${dropdown('2025 Grand Prix Reports', archive.filter(chapter => /^\d+\s+Round \d+ - .* Grand Prix \| .* 2025$/.test(chapter.title)).map(chapter => `<details class="race-report"><summary>${esc(chapter.title.replace(/^\d+\s+/, ''))}</summary><div class="race-report-content">${blocks(chapter.blocks)}</div></details>`).join(''))}
 ${dropdown("2025 Drivers\u0027 Championship Standings", blocks([{...archive[60].blocks.find(x=>x.type==="table"&&x.rows[0][0]==="Pos"&&x.rows[0][1]==="Driver"&&x.rows[0][2]==="Constructor"),champion2025:"Charles Leclerc"}]))}
${dropdown("2025 Constructors\u0027 Championship Standings", blocks([{...archive[60].blocks.find(x=>x.type==="table"&&x.rows[0][0]==="Pos"&&x.rows[0][1]==="Constructor"&&x.rows.length===12),champion2025Constructor:"Ferrari"}]))}
  ${dropdown('2025 Championship Records & Statistics',`<h3>2025 Season Snapshot · Final standings</h3>${tbl([['Metric','Final 2025'],['Grands Prix completed',String(completed2025Races)+' of 24'],['Grand Prix victories','5 · Gasly: Bahrain, Monaco, Canada, Great Britain and Hungary'],['Individual podiums','15 · Gasly seven, Ricciardo eight'],['Pole positions','5 · Ricciardo Japan; Gasly Monaco, Spain, Austria and Belgium'],['Constructors Championship','P3 · 473 points'],['Pierre Gasly','P6 · 257 points'],['Daniel Ricciardo','P7 · 216 points'],['World Drivers Champion','Charles Leclerc · Ferrari · 395 points'],['World Constructors Champion','Ferrari · 697 points'],['Academy FP1 appearances','10 confirmed · Moulin three; Tsolov three; Pulling three; Hamda once']])}<p class="muted">Final records after the Abu Dhabi Grand Prix, Round 24 of 24. Both championship classifications have been confirmed; the academy's originally scheduled Canadian and Abu Dhabi appearances for Hamda were not reported as completed.</p>`)}
  ${dropdown('Affiliate Driver Outings', `<p><b>Approved 2025 FP1 plan:</b> 12 scheduled outings, three per academy driver and six substitutions per car. Completed: Moulin P1 at Bahrain (1:35.648, cloudy); Pulling P9 at Australia (1:20.669, cloudy); Tsolov P5 at Japan (1:32.277, partly cloudy); Moulin P4 at Imola (1:17.561, cloudy); Tsolov P7 at Barcelona (1:17.978, cloudy); Pulling P9 at Austria (1:07.383, cloudy); Hamda P15 at Silverstone (1:32.220, clear skies). Moulin finished P6 at Netherlands (1:14.060, clear skies) and Tsolov finished P17 at Italy (1:26.208, cloudy), each completing three planned outings. Ten of twelve originally scheduled outings now have confirmed results, including Abbi Pulling P16 at Mexico (1:20.409, cloudy), completing three of three appearances. The planned Canada outing by Hamda did not occur as scheduled.</p>${blocks(archive[69].blocks.slice(2))}`)}  ${dropdown('2025 Liveries', `
  <h3>Standard 2025 Livery | C40</h3>
  <p>Hot pink and white bodywork, bold yellow wings and C40 anniversary branding define Candy Motorsport's standard 2025 design.</p>
  <div class="season-livery-photo">
    <figure class="cm01-photo">
      <a href="assets/images/c40-standard-livery-2025.png" target="_blank" rel="noopener noreferrer" title="View full-size C40 standard livery artwork">
        <img src="assets/images/c40-standard-livery-2025.png" alt="Candy Motorsport C40 standard 2025 livery at the Illinois home testing circuit, photorealistic concept artwork" loading="lazy" onerror="this.closest('a').style.display='none';this.closest('figure').querySelector('.livery-upload-pending').style.display='block'">
      </a>
      <p class="muted livery-upload-pending" style="display:none">Image asset awaiting upload to the website repository.</p>
      <figcaption>C40 · Standard 2025 livery · Illinois home testing circuit · photorealistic concept render</figcaption>
    </figure>
  </div>
  <h3>2025 · Special Edition Collection</h3>
  <p>Four 2025 special-edition liveries celebrate Candy Motorsport's confectionery heritage and the cultures of each host nation. Sakura Sugar honours Japan's spring sweets, Sugar Clouds captures Miami's pastel candy skies, and Belgium's Praline Royale celebrates the Belgian praline and the classic chocolate ballotin. Sugar Rocket takes its American launch-party inspiration to Austin with an electric splash of magenta, cyan, blue and neon green.</p>
  ${[62,63,64,65].map(i => `
    <h3>${esc(archive[i].title.split(' | ').slice(1).join(' | '))}</h3>
    ${blocks(archive[i].blocks.slice(1).filter(b => !((i===64 || i===65) && b.type==='image')))}
    ${i===64?`
      <div class="season-livery-photo">
        <figure class="cm01-photo">
          <a href="assets/images/praline-royale-belgium-2025.png" target="_blank" rel="noopener noreferrer" title="View Praline Royale Belgium 2025 concept artwork">
            <img src="assets/images/praline-royale-belgium-2025.png" alt="Candy Motorsport C40 Praline Royale metallic praline-brown Belgian Grand Prix special livery racing at Spa-Francorchamps" loading="lazy" onerror="this.closest('a').style.display='none';this.closest('figure').querySelector('.livery-upload-pending').style.display='block'">
          </a>
          <p class="muted livery-upload-pending" style="display:none">Praline Royale artwork awaiting upload to assets/images/praline-royale-belgium-2025.png.</p>
          <figcaption>Praline Royale · Belgian Grand Prix 2025 · Spa-Francorchamps action concept artwork</figcaption>
        </figure>
      </div>`:''}
    ${i===65?`
      <div class="season-livery-photo">
        <figure class="cm01-photo">
          <a href="assets/images/sugar-rocket-united-states-2025.png" target="_blank" rel="noopener noreferrer" title="View Sugar Rocket United States 2025 concept artwork">
            <img src="assets/images/sugar-rocket-united-states-2025.png" alt="Candy Motorsport C40 Sugar Rocket magenta white cyan and blue United States Grand Prix special livery at Circuit of the Americas with wheels blurred in motion" loading="lazy" onerror="this.closest('a').style.display='none';this.closest('figure').querySelector('.livery-upload-pending').style.display='block'">
          </a>
          <p class="muted livery-upload-pending" style="display:none">Sugar Rocket artwork awaiting upload to assets/images/sugar-rocket-united-states-2025.png.</p>
          <figcaption>Sugar Rocket · United States Grand Prix 2025 · Circuit of the Americas action concept artwork</figcaption>
        </figure>
      </div>` :''}
    ${i===63?`
      <div class="season-livery-photo">
        <figure class="cm01-photo">
          <a href="assets/images/sugar-clouds-miami-2025.png" target="_blank" rel="noopener noreferrer" title="View Sugar Clouds Miami 2025 concept artwork">
            <img src="assets/images/sugar-clouds-miami-2025.png" alt="Candy Motorsport C40 Sugar Clouds pastel blue and pink Miami Grand Prix special livery in a photorealistic action concept" loading="lazy" onerror="this.closest('a').style.display='none';this.closest('figure').querySelector('.livery-upload-pending').style.display='block'">
          </a>
          <p class="muted livery-upload-pending" style="display:none">Sugar Clouds artwork awaiting upload to assets/images/sugar-clouds-miami-2025.png.</p>
          <figcaption>Sugar Clouds · Miami Grand Prix 2025 · Miami racing action concept artwork</figcaption>
        </figure>
      </div>`:''}
    ${i===62?`
      <div class="season-livery-photo">
        <figure class="cm01-photo">
          <a href="assets/images/sakura-sugar-japan-2025.png" target="_blank" rel="noopener noreferrer" title="View Sakura Sugar 2025 concept artwork">
            <img src="assets/images/sakura-sugar-japan-2025.png" alt="Candy Motorsport C40 Sakura Sugar Japanese Grand Prix special livery in a photorealistic Suzuka racing concept" loading="lazy" onerror="this.closest('a').style.display='none';this.closest('figure').querySelector('.livery-upload-pending').style.display='block'">
          </a>
          <p class="muted livery-upload-pending" style="display:none">Sakura Sugar concept artwork awaiting upload to assets/images/sakura-sugar-japan-2025.png.</p>
          <figcaption>Sakura Sugar · Japanese Grand Prix 2025 · Suzuka action concept artwork</figcaption>
        </figure>
      </div>`:''}
  `).join('')}
`)}
${dropdown('2025 Driver & Team News', `
  <p><strong>Team announcements and personnel news</strong> · Driver signings, contract renewals, academy updates and partnerships. Open any story below for the full report.</p>
  <h3>2026 · Looking Ahead</h3>
  <article class="panel">
    <h3>Diego Ioverno to join Candy Motorsport as Sporting Director in 2026</h3>
    <p>Announced in 2025: Diego Ioverno will join from Ferrari as Sporting Director for the 2026 season, with a contract through 2030. Ron Meadows remains in his 2025 sporting role.</p>
    <a href="assets/images/diego-ioverno-sporting-director-announcement-2025.png" target="_blank" rel="noopener noreferrer" title="View Diego Ioverno 2025 announcement poster"><img src="assets/images/diego-ioverno-sporting-director-announcement-2025.png" alt="Candy Motorsport announces Diego Ioverno joining from Ferrari as Sporting Director for 2026" loading="lazy" style="display:block;max-width:440px;width:100%;height:auto;border-radius:12px;margin:12px auto" onerror="this.closest('a').style.display='none';this.closest('article').querySelector('.image-pending').style.display='block'"></a>
    <p class="muted image-pending" style="display:none">Announcement artwork awaiting upload: assets/images/diego-ioverno-sporting-director-announcement-2025.png</p>
    <button class="action" onclick="go('s72')">Read Diego Ioverno's full 2025 announcement</button>
  </article>
  <article class="panel">
    <h3>Ollie Bearman joins the Driver Academy for 2026</h3>
    <p>The British driver is confirmed as a 2026 Affiliate Driver. His FP1 commitments and contract length have not been announced.</p>
    <img src="assets/images/ollie-bearman-candy-motorsport-2026-announcement.png" alt="Candy Motorsport 2026 Ollie Bearman affiliate driver announcement" loading="lazy" style="display:block;max-width:360px;width:100%;height:auto;border-radius:12px;margin:12px auto">
    <button class="action" onclick="go('s71')">Read Ollie Bearman's full announcement</button>
  </article>
  <article class="panel">
    <h3>Breaking News: Jean-Philippe Moulin to join Ferrari in 2026</h3>
    <p>Candy Motorsport confirms that Affiliate Driver Jean-Philippe Moulin will depart at the end of 2025 to join Ferrari in 2026. The team thanks him for his contribution to its driver development programme.</p>
    <button class="action" onclick="go('s73')">Read Jean-Philippe Moulin's full 2025 announcement</button>
  </article>
  <article class="panel">
    <h3>Nikola Tsolov extends Candy Motorsport contract through 2028</h3>
    <p>Announced in 2025: Bulgarian Affiliate Driver Nikola Tsolov has extended his stay with Candy Motorsport through 2028, one year beyond his previously recorded 2027 expiry. His driver-development programme continues.</p>
    <button class="action" onclick="go('s74')">Read Nikola Tsolov's full contract announcement</button>
  </article>
  <h3>2025 · Team & Personnel</h3>
  ${dropdown('Ron Meadows · Contract Extended to 2026', '<p>Sporting Director Ron Meadows has extended his Candy Motorsport contract through 2026.</p>'+blocks(archive[70].blocks.slice(1)))}
  ${dropdown('Driver Academy · F2 and F3 Placements', blocks(archive[68].blocks.slice(1)))}
  ${dropdown('Hamda Al Qubaisi · Academy Arrival', blocks(archive[35].blocks.slice(1)))}
  <h3>2025 · Junior Driver Programme</h3>
  <p>Ten of twelve originally planned affiliate FP1 outings have confirmed results by the end of the 2025 season. Abbi Pulling completed her third appearance at Mexico (P16 in FP1, 1:20.409, cloudy). Moulin, Tsolov and Pulling completed three appearances each; Hamda Al Qubaisi completed the confirmed British Grand Prix FP1. Her scheduled Canadian and Abu Dhabi sessions were not reported as completed. Full confirmed results and the original schedule are available below.</p>
  ${dropdown('Confirmed FP1 Outings · Results', blocks(archive[69].blocks.slice(6)))}
  ${dropdown('Planned FP1 Schedule · All 24 Rounds', blocks(archive[69].blocks.slice(2,6)))}
  <h3>2025 · Partners & Line-up</h3>
  ${dropdown('2025 Grand Prix Grid · 11 Teams / 22 Drivers', blocks(archive[67].blocks.slice(1)))}
  ${dropdown('Visa & Supporting Partners · 2025', blocks(archive[66].blocks.slice(1)))}
  ${dropdown('Ferrari · Powertrain Partnership', blocks(archive[36].blocks.slice(1)))}
`)}`;
}

else if(id==='season2026'){
  out=`<div class="hero">
    <div class="eyebrow">Season archive · 2026 Formula One campaign</div>
    <h1>F1 Seasons</h1>
    <p>Every campaign, every milestone. The Pink Empire's Formula One story.</p>
    <div class="season-tabs">
      <button class="season-tab" onclick="go('seasons')">2024 Season</button>
      <button class="season-tab" onclick="go('season2025')">2025 Season</button>
      <button class="season-tab active" onclick="go('season2026')">2026 Season</button>
    </div>
  </div>
  <div class="stats">${stat('Races Logged',String(archive.filter(chapter=>/^\d+\s+Round \d+ - .* Grand Prix \| .* 2026$/.test(chapter.title)).filter(chapter=>chapter.blocks.some(block=>block.type==='table'&&block.rows?.[0]?.[0]==='Session'&&block.rows.some(row=>row[0]==='Race'&&row[1]!=='Pending'&&row[2]!=='Pending'))).length))}${stat('Victories','Pending')}${stat('Podiums','Pending')}${stat('Pole positions','Pending')}</div>
  ${panel('2026 · Third Formula One season','<p>Candy Motorsport enters its third Formula One season with Pierre Gasly and new signing Kimi Antonelli as its race drivers. Antonelli joins from the Mercedes affiliate programme to replace Daniel Ricciardo, who departs the race seat by mutual agreement. Ferrari remains the confirmed Candy Motorsport powertrain manufacturer for 2026, continuing the partnership established at the 2024 debut of the team. The 24-round 2026 calendar has been confirmed and all dated Grand Prix report tabs are prepared. Race results and performance statistics will be recorded as the season progresses.</p>')}
  ${dropdown('2026 Driver & Team Lineup','<p>Candy Motorsport confirms Pierre Gasly in Car 1 and Kimi Antonelli in Car 2 for 2026. Antonelli joins from the Mercedes affiliate programme and replaces Daniel Ricciardo following mutual agreement. Diego Ioverno joins as Sporting Director, contracted through 2030. The remaining Formula One grid has not been confirmed.</p>')}
  ${dropdown('Race-by-Race Results','<p>The 2026 calendar contains 24 confirmed rounds from Bahrain on 28 February to Abu Dhabi on 6 December. Race results and points will be entered as they are reported; no races have been completed in the archive.</p>')}
  ${dropdown('2026 Grand Prix Reports', archive.filter(chapter => /^\d+\s+Round \d+ - .* Grand Prix \| .* 2026$/.test(chapter.title)).map(chapter => `<details class="race-report"><summary>${esc(chapter.title.replace(/^\d+\s+/, ''))}</summary><div class="race-report-content">${blocks(chapter.blocks)}</div></details>`).join(''))}
  ${dropdown("2026 Drivers' Championship Standings",'<p>2026 Drivers\' Championship standings pending the start of the season.</p>')}
  ${dropdown("2026 Constructors' Championship Standings",'<p>2026 Constructors\' Championship standings pending the start of the season.</p>')}
  ${dropdown('2026 Championship Records & Statistics',`<h3>2026 Season Snapshot · Pending</h3>${tbl([['Metric','2026 status'],['Grands Prix completed','Pending'],['Grand Prix victories','Pending'],['Individual podiums','Pending'],['Pole positions','Pending'],['Constructors points','Pending'],['Drivers standings','Pending'],['Academy FP1 appearances','Pending']])}`)}
  ${dropdown('Affiliate Driver Outings','<p>The 2026 affiliate FP1 programme, appearances and results are pending confirmation.</p>')}
  ${dropdown('2026 Liveries',`
    <h3>C41 | Official 2026 Main Livery</h3><p>The 2026 C41 uses a clean white base, signature Candy pink rear bodywork and rear wing, a striking yellow nose and lower accents, and exposed black aerodynamic surfaces. The new design continues the C24 and C40 heritage in a sharper style for Pierre Gasly and Kimi Antonelli.</p><figure class="livery-feature"><a href="assets/images/c41-standard-livery-2026.png" target="_blank" rel="noopener noreferrer"><img src="assets/images/c41-standard-livery-2026.png" alt="Candy Motorsport C41 2026 main livery at Illinois home test circuit, wheels motion blurred" loading="lazy" onerror="this.closest('a').style.display='none';this.closest('figure').querySelector('.livery-pending').style.display='block'"></a><p class="livery-pending" style="display:none">C41 artwork awaiting upload to assets/images/c41-standard-livery-2026.png.</p><figcaption>C41 · Official 2026 main livery · Illinois home circuit · Concept render</figcaption></figure>
    <h3>2026 · Special Edition Collection</h3>
    <p>Four proposed candy-inspired liveries are under creative consideration: Hundreds & Thousands (Australia), Torrone Rush (Italy), Lapis After Dark (Singapore) and Neon Rock (Las Vegas). These concepts remain unapproved and have not been deployed; calendar rounds are subject to verification.</p>
  `)}
  ${dropdown('2026 Driver & Team News',`
    <h3>BREAKING | Kimi Antonelli joins Candy Motorsport for 2026</h3>
    <p>Antonelli will partner Pierre Gasly in the 2026 race-driver line-up, arriving from the Mercedes affiliate programme. Daniel Ricciardo and Candy Motorsport mutually agreed his departure from Car 2 after the 2025 season. His results and achievements remain part of the team's history.</p>
    <button class="action" onclick="go('s75')">Read the full Antonelli announcement</button>
    <h3>2026 · Ferrari Powertrain Partnership</h3>
    <div class="eyebrow">OFFICIAL TEAM NEWS · 2026</div>
    <h3>Candy Motorsport and Ferrari Continue Powertrain Partnership</h3>
    <p>Candy Motorsport confirms that Ferrari will continue as the team’s powertrain manufacturer for the 2026 Formula One season, the third year of the partnership.</p>
    <p>Following the team’s third-place finish in the 2025 Constructors’ Championship with <b>473 points</b>, the two organisations maintain their relationship as Formula One enters a new technical and power-unit regulation era.</p>
    <p>The Ferrari-powered 2026 campaign will feature <b>Pierre Gasly and Kimi Antonelli</b> as Candy Motorsport’s race drivers. Antonelli succeeds Daniel Ricciardo following a mutually agreed departure.</p>
    <p><b>A sweeter future, powered by Ferrari.</b></p>
    <p class="muted">2026 continuation confirmed. Financial terms, technical specifications and the partnership’s duration beyond 2026 have not been announced.</p>
    <h3>2026 · Ferrari Powertrain Details</h3>
    <p><strong>Manufacturer:</strong> Ferrari<br><strong>Status:</strong> Continuing for 2026<br><strong>Partnership began:</strong> 2024 F1 debut<br><strong>Confirmed term:</strong> 2026 season</p>
    <p>Further contractual and supply details have not been provided.</p>
    <h3>2026 · Team & Personnel</h3>
    <p>Diego Ioverno will take over as Sporting Director from 2026, with a contract running through 2030. This is a future appointment; Ron Meadows remains Sporting Director in 2025. Diego's overall rating has not been supplied.</p>
    <p>Jean-Philippe Moulin will leave Candy Motorsport after 2025 to join Ferrari for 2026. His precise Ferrari role has not been announced.</p>
    <p>Nikola Tsolov has signed an affiliate contract extension through 2028, announced during the 2025 season. His 2026 FP1 commitments have not yet been confirmed.</p>
    <h3>2026 · Junior Driver Programme</h3>
    <p>2026 academy placements, FP1 appearances and results are pending.</p>
    <h3>2026 · Partners & Line-up</h3>
    <p>Candy Motorsport's 2026 race drivers are Pierre Gasly (Car 1) and Kimi Antonelli (Car 2). Other constructors' line-ups and 2026 partners will be documented when confirmed.</p>
  `)}
  `;
}

else if(id==='champ'){
  const honours=archive[3].blocks, record=archive[6].blocks;
  const trophySection=(title,body)=>`<section class="panel trophy-section"><h2>${title}</h2>${body}</section>`;
  const victoryTable=record.find(b=>b.type==='table'&&b.rows[0][0]==='Win no.');
  const podiumTable=record.find(b=>b.type==='table'&&b.rows[0][0]==='No.');
  const seasonTable=record.find(b=>b.type==='table'&&b.rows[0][0]==='Season');
  const poleRows=[["Grand Prix","Date","Driver","Pole lap","Conditions"],["Miami","4 May 2024","Daniel Ricciardo","1:38.085","Moderate rain"],["Emilia-Romagna","18 May 2024","Daniel Ricciardo","1:20.385","Heavy rain"],["Monaco","25 May 2024","Daniel Ricciardo","1:09.327","Partly cloudy"],["Canada","8 Jun 2024","Daniel Ricciardo","1:09.969","Not recorded"],["Great Britain","6 Jul 2024","Daniel Ricciardo","1:26.049","Cloudy"],["Netherlands","24 Aug 2024","Daniel Ricciardo","1:09.153","Partly cloudy"],["Japan","6 Apr 2025","Daniel Ricciardo","1:28.739","Moderate rain"],["Monaco","24 May 2025","Pierre Gasly","1:10.254","Moderate rain"],["Spain","21 Jun 2025","Pierre Gasly","1:11.657","Cloudy"],["Austria","28 Jun 2025","Pierre Gasly","1:01.742","Cloudy"],["Belgium","26 Jul 2025","Pierre Gasly","1:51.264","Moderate rain"]];
  out=`
    <div class="hero trophy-hero"><div class="eyebrow">Candy Motorsport · Est. 1985</div><h1>THE TROPHY CABINET</h1><p>Four decades of racing heritage, with Formula One records updated through Belgian Grand Prix 2025.</p></div>
    <div class="stats trophy-stats">
      ${stat('Historic Championships','18')}
      ${stat('Pre-F1 Race Wins','247')}
      ${stat('Formula One Victories','10')}
      ${stat('F1 Individual Podiums','31')}
      ${stat('Formula One Poles','11')}
    </div>
    ${trophySection('🏆 Champions\u0027 Gallery',`<p>18 confirmed titles from the pre-F1 era, 1988–2023. These are historic championships, not Formula One world titles.</p>${dropdown('Explore All 18 Championship Titles',blocks(honours.slice(0,1))) }`)}
    ${trophySection('🥇 Heritage Race Victories',`<p>247 pre-F1 race wins and landmark victories including Daytona and the 24 Hours of Le Mans LMP2 class.</p>${blocks(honours.slice(1,4))}`)}
    ${trophySection('🏎️ Formula One | Season Breakdown',`<p>2024 is complete; 2025 race results and championship points reflect fourteen completed Grands Prix through Belgium, with Gasly P2 and Ricciardo P3. Podiums count individual driver finishes, so a double podium adds two.</p>${blocks([seasonTable])}<p class="muted">Career totals: 10 wins, 11 poles, 31 individual podiums and 897 reported Grand Prix points across 38 completed race weekends. No Formula One world championship titles recorded.</p>`)}
    ${trophySection('🏁 Grand Prix Victories',`<p>Five wins in 2024, followed by Pierre Gasly's Bahrain, Monaco, Canada, Great Britain and Hungary victories in 2025.</p>${dropdown('All Ten Formula One Victories',blocks([victoryTable]))}`)}
    ${trophySection('🥉 Podiums & Trophies',`<p>16 individual podiums in 2024; in 2025 Gasly P1 Bahrain, P2 Imola, P1 Monaco, P1 Canada, P1 Great Britain, P1 Hungary and P2 Belgium, and Ricciardo P3 Bahrain, P2 Miami, P2 Monaco, P3 Canada, P3 Spain, P2 Austria, P2 Great Britain and P3 Belgium.</p>${dropdown('All 31 Individual Formula One Podiums',blocks([podiumTable]))}`)}
    ${trophySection('⏱️ Pole Positions',`<p>Eleven poles in total: Ricciardo holds seven (six in 2024, Japan 2025) and Gasly four (Monaco, Spain, Austria and Belgium 2025). At Spielberg, Gasly took pole in cloudy conditions with a 1:01.742, just 0.009 seconds ahead of teammate Ricciardo (1:01.751), giving Candy Motorsport its fourth F1 front-row lockout. In the Austrian race, Ricciardo finished P2 and Gasly P4.</p>${dropdown('Formula One Pole Position Register',tbl(poleRows))}`)}
    ${trophySection('📊 Championship Record',`<p><b>2024:</b> Candy Motorsport finished P3 in the Constructors' Championship (510 points); Pierre Gasly P3 in the Drivers' Championship (287 points), Daniel Ricciardo P5 (223 points).</p><p><b>2025 after Belgium:</b> Candy Motorsport leads Constructors with 387 points, 36 ahead of Ferrari (351) and 41 ahead of Red Bull (346). Gasly P2 in Drivers on 205 points, one behind Leclerc, and Ricciardo P4 on 182.</p><p class="muted">No F1 Drivers' or Constructors' World Championship titles won to date. The 2025 championship standings reflect fourteen completed Grands Prix through Belgium.</p>`)}
    ${trophySection('⭐ Legendary Milestones',`<p>From the founding of Candy Motorsport to its first Grand Prix win and the first race of the 2025 campaign.</p>${dropdown('Explore Historical Milestones',blocks(record.filter(b=>b.type==='heading'&&b.text==='Milestone register').length?record.slice(record.findIndex(b=>b.type==='heading'&&b.text==='Milestone register'),record.findIndex(b=>b.type==='heading'&&b.text==='Revision ledger')):[]))}`)}
  `;
}
else if(id==='ledger'){out=`<div class="hero"><div class="eyebrow">Heritage Archive · Change history</div><h1>REVISION LEDGER</h1><p>A chronological record of archive updates and the protocol for maintaining our history.</p></div>${panel('Revision history',blocks(revisionLedgerBlocks))}<div class="tools"><button class="action" onclick="go('champ')">Back to championships & trophies</button></div>`}
else if(id==='team'){out=teamPage()}
else if(id==='gallery'){
  const photos=[{src:'assets/images/cm01-standard-2024.png',chapter:'CM-01 · Standard 2024 Livery',chapterId:9},{src:'assets/images/las-vegas-sugar-jackpot-2024.png',chapter:'Sugar Jackpot · Las Vegas 2024 concept render',chapterId:9},...sections().flatMap((section,i)=>
    section.blocks
      .filter(b=>b.type==='image')
      .map(b=>({
        src:b.src,
        chapter:b.src==='assets/images/austin-american-sugar-2024.png' ? 'American Sugar · 2024 Austin concept render' : section.title,
        chapterId:i
      }))
  )];

  const photoCard=(photo,i)=>`
    <div class="gallery-card">
      <a href="${esc(photo.src)}" target="_blank"
         rel="noopener noreferrer"
         title="Open full-size photograph">
        <img src="${esc(photo.src)}"
             alt="${esc(photo.chapter)}"
             loading="lazy">
      </a>
      <div class="gallery-caption">
        <small>ARCHIVE IMAGE ${String(i+1).padStart(2,'0')}</small>
        <h3>${esc(photo.chapter.replace(/^\d+\s+/,''))}</h3>
        <button class="link"
                onclick="go('s${photo.chapterId}')">
          Explore archive chapter →
        </button>
      </div>
    </div>
  `;

  out=`
    <div class="hero">
      <div class="eyebrow">
        Candy Motorsport · The visual archive
      </div>
      <h1>THE MEDIA GALLERY</h1>
      <p>Forty years of ambition. One Pink Empire.
      Explore the photographs and artwork preserving
      Candy Motorsport's racing story.</p>
    </div>

    <div class="stats">
      ${stat('Archive Images',photos.length)}
      ${stat('Founded','1985')}
      ${stat('F1 Debut','2024')}
      ${stat('Our Heritage','Joliet, Illinois')}
    </div>

    ${panel('Through the Lens',`
      <p>From distinctive racing colours to
      unforgettable Formula One moments,
      this collection celebrates the people,
      machines and milestones of Candy Motorsport.</p>
      <p class="muted">
        Select any photograph to view the original
        image, or explore its archive chapter
        to discover the story behind it.
      </p>
    `)}

    <section class="panel">
      <h2>📸 The Photographic Collection</h2>
      <p>Official images preserved in the
      Candy Motorsport Heritage Archive.</p>

      <div class="media-exhibition">
        ${photos.map(photoCard).join('') ||
          '<p>No photographs have been archived yet.</p>'}
      </div>
    </section>

    ${panel('The Collection Continues',`
      <p>The Media Gallery will expand as new
      photographs, special liveries and historic
      racing moments are added to the archive.</p>
      <p>Every image is another chapter in
      the story of the Pink Empire.</p>
    `)}
  `;
}

else if(id==='update'){out='<h1>Update archive</h1><article><p>Add a new historical entry. Entries are saved in this browser only, and can be exported as JSON for backup or future updates. The source chapters remain unchanged.</p><label>Entry title<br><input class="edit" id="nt" placeholder="British Grand Prix"></label><p><label>Details<textarea id="nb"></textarea></label></p><button class="action" onclick="add()">Save entry</button><div class="tools"><button class="action" onclick="exportNotes()">Export entries</button><label>Import entries <input type="file" accept=".json" onchange="importNotes(this)"></label></div><p id="msg" role="status"></p>'+links(extra.map((_,i)=>archive.length+i))+'</article>'}
else{let re={history:/^0[1-4]/,races:/Grand Prix|inaugural season/,champ:/Championship|records|honour roll/,people:/family leadership|Formula One project|Affiliate|renewal|line-up/,liveries:/livery/,news:/renewal|line-up/,timeline:/Living Formula One/}[id];let ids=re?by(re):sections().map((_,i)=>i);out = id === 'history'   ? `<div class="hero">        <div class="eyebrow">Candy Motorsport · Est. 1985</div>        <h1>Team History</h1>        <p>The story of the Pink Empire, from its origins in Joliet to its arrival in Formula One.</p>      </div>` +     ids.map(i => {       const chapter = sections()[i];       return `<article class="panel">         <h2>${esc(chapter.title)}</h2>         ${blocks(chapter.blocks)}       </article>`;     }).join('')   : '<h1>' + esc(groups.find(g => g[1] === id)?.[0] || 'All chapters') +     '</h1>' + panel('Browse records', links(ids));

if(id==='chapters'){
  const chapters=sections();

  const chapterCard=(chapter,i)=>{
    const preview=chapter.blocks
      .find(b=>b.type==='text' && b.text.length>60);

    
const description=(()=>{
  if(!preview) {
    return 'Explore this historical archive record.';
  }

  const text=preview.text
    .replace(/\s+/g,' ')
    .trim();

  if(text.length<=160) return text;

  const excerpt=text.slice(0,160);
  const sentenceEnd=Math.max(
    excerpt.lastIndexOf('. '),
    excerpt.lastIndexOf('! '),
    excerpt.lastIndexOf('? ')
  );

  if(sentenceEnd>=80) {
    return excerpt.slice(0,sentenceEnd+1);
  }

  const wordEnd=excerpt.lastIndexOf(' ');

  return excerpt.slice(0,wordEnd>0?wordEnd:160)
    .replace(/[,:;–-]+$/,'')+'…';
})();


    return `
      <article class="chapter-card">
        <div class="chapter-number">
          RECORD ${String(i+1).padStart(2,'0')}
        </div>
        <h3>${esc(chapter.title.replace(/^\d+\s+/,''))}</h3>
        <p>${esc(description)}</p>
        <button class="action" onclick="go('s${i}')">
          Explore Chapter →
        </button>
      </article>
    `;
  };

  out=`
    <div class="hero">
      <div class="eyebrow">
        Candy Motorsport · Historical records
      </div>
      <h1>CHAPTERS</h1>
      <p>Explore the stories, milestones and
      defining moments behind the Pink Empire.</p>
    </div>

    <div class="stats">
      ${stat('Archive Records',chapters.length)}
      ${stat('Founded','1985')}
      ${stat('Formula One Debut','2024')}
      ${stat('Home','Joliet, Illinois')}
    </div>

    ${panel('The Historical Library',`
      <p>Every great racing organisation has a
      story worth preserving. Discover the people,
      achievements and defining moments that
      shaped Candy Motorsport.</p>
      <p class="muted">
        Select any chapter to explore its complete
        historical record.
      </p>
    `)}

    <section class="panel">
      <h2>📚 Explore the Archive</h2>
      <div class="chapters-grid">
        ${chapters.map(chapterCard).join('')}
      </div>
    </section>
  `;
}

     if(id==='liveries'){
  const liveries=archive[9].blocks;

  out=`
    <div class="livery-page">
    <div class="hero livery-hero">
      <div class="eyebrow">Candy Motorsport · Racing identity</div>
      <h1>The Liveries Collection</h1>
      <p>From our signature electric pink to special
      editions celebrating the cities and circuits
      of Formula One.</p>
    </div>

    <div class="livery-highlights">
      <div><small>2026 main livery</small><strong>C41</strong><span>White · Pink · Yellow</span></div>
      <div><small>2025 main livery</small><strong>C40</strong><span>Pink · White · Yellow</span></div>
      <div><small>2024 main livery</small><strong>C24</strong><span>White · Pink</span></div>
    </div>

    <section class="livery-section">
      <div class="livery-heading"><div><small>2026 · CURRENT MAIN DESIGN</small><h2>C41 · Official 2026 Livery</h2></div><span class="livery-pill">Current</span></div>
      <p>The C41 carries the Candy Motorsport identity into 2026 with a bright white body, bold yellow nose, vivid pink rear bodywork and wing, and black aerodynamic detailing. Building on the C24 and C40 main liveries, it introduces a cleaner, more assertive look for Gasly and Antonelli.</p>
      <figure class="livery-feature">
        <a href="assets/images/c41-standard-livery-2026.png" target="_blank" rel="noopener noreferrer"><img src="assets/images/c41-standard-livery-2026.png" alt="C41 Candy Motorsport 2026 main livery in motion on Illinois home circuit" loading="lazy" onerror="this.closest('a').style.display='none';this.closest('figure').querySelector('.livery-pending').style.display='block'"></a>
        <p class="livery-pending" style="display:none">C41 artwork awaiting upload to assets/images/c41-standard-livery-2026.png.</p>
        <figcaption>C41 · 2026 main livery · Illinois home circuit · Concept artwork</figcaption>
      </figure>
    </section>
    <section class="livery-section">
      <div class="livery-heading"><div><small>2025 · HERITAGE</small><h2>C40 · Standard 2025 Livery</h2></div><span class="livery-pill muted-pill">Archive</span></div>
      <p>The C40 identity combines signature pink and white bodywork with yellow wings and the new anniversary branding.</p>
      <figure class="livery-feature">
        <a href="assets/images/c40-standard-livery-2025.png" target="_blank" rel="noopener noreferrer"><img src="assets/images/c40-standard-livery-2025.png" alt="Candy Motorsport C40 2025 standard livery at Illinois test circuit, photorealistic concept" loading="lazy" onerror="this.closest('a').style.display='none';this.closest('figure').querySelector('.livery-pending').style.display='block'"></a>
        <p class="livery-pending" style="display:none">Image awaiting upload to website repository.</p>
        <figcaption>2025 standard design · Illinois home testing circuit · concept render</figcaption>
      </figure>
    </section>
    <section class="livery-section">
      <div class="livery-heading"><div><small>2024 · HERITAGE</small><h2>C24 · Standard 2024 Livery</h2></div><span class="livery-pill muted-pill">Archive</span></div>
      ${standardLiveryPhoto}
      <p>White bodywork, sweeping electric-pink graphics and exposed black aerodynamics established the team's inaugural Formula One identity.</p>
    </section>

    ${panel('2024 · Special Edition Collection',`
      <p>Four distinctive designs, each celebrating
      a particular race weekend while preserving
      the Pink Empire's signature personality.</p>

      ${dropdown('Miami Grand Prix | Sugar Vice',
        blocks(liveries.slice(1,5)))}

      ${dropdown('British Grand Prix | Sherbert Lemon',
        blocks(liveries.slice(5,9)))}

      ${dropdown('United States Grand Prix · American Sugar',`
        <h3>Texas-inspired racing colours</h3>
        <p>Electric pink meets blue and white in
        bold angular graphics inspired by American
        motorsport and the team's Illinois roots.</p>
        <p>The design celebrates Candy Motorsport's
        journey from Walter Candy's Joliet workshop
        to the Formula One grid.</p>
        <p><b>Status:</b> Designed in-game.
        Grand Prix debut pending.</p>
        ${austinAmericanSugarPhoto}
        <p class="muted">Photorealistic design concept; actual race-weekend photography and debut confirmation are still pending.</p>
      `)}

      ${dropdown('Las Vegas Grand Prix · Sugar Jackpot',`
        <h3>Las Vegas after dark</h3>
        <p>Vivid red, electric pink, gold-yellow, green and black geometric patterns evoke the lights and spectacle of the Las Vegas Strip.</p>
        <p><b>Status:</b> Designed in-game. Grand Prix debut pending.</p>
        ${lasVegasSugarJackpotPhoto}
        <p class="muted">Photorealistic design concept depicting the car under Las Vegas night-race lights; not an actual race photograph.</p>
      `)}
    `)}

    ${panel('2025 · Special Edition Collection',`
      <p>Four named special-edition liveries for the 2025 campaign. Sakura Sugar, Sugar Clouds, Praline Royale and Sugar Rocket are featured in the 2025 special-edition collection; race-weekend use is recorded separately.</p>
      ${dropdown('Japanese Grand Prix | Sakura Sugar', `
        ${blocks(archive[62].blocks.slice(1))}
        <figure class="livery-feature">
          <a href="assets/images/sakura-sugar-japan-2025.png" target="_blank" rel="noopener noreferrer" title="View Sakura Sugar Suzuka concept artwork">
            <img src="assets/images/sakura-sugar-japan-2025.png" alt="Candy Motorsport 2025 Sakura Sugar Japanese Grand Prix special livery at Suzuka, photorealistic racing concept" loading="lazy" onerror="this.closest('a').style.display='none';this.closest('figure').querySelector('.livery-pending').style.display='block'">
          </a>
          <p class="livery-pending" style="display:none">Sakura Sugar artwork awaiting upload to assets/images/sakura-sugar-japan-2025.png.</p>
          <figcaption>Sakura Sugar · Japanese Grand Prix 2025 · Suzuka concept artwork</figcaption>
        </figure>
      `)}
      ${dropdown('Miami Grand Prix | Sugar Clouds', `
        ${blocks(archive[63].blocks.slice(1))}
        <figure class="livery-feature">
          <a href="assets/images/sugar-clouds-miami-2025.png" target="_blank" rel="noopener noreferrer" title="View Sugar Clouds Miami concept artwork">
            <img src="assets/images/sugar-clouds-miami-2025.png" alt="Candy Motorsport 2025 Sugar Clouds Miami Grand Prix special livery in a photorealistic racing action concept" loading="lazy" onerror="this.closest('a').style.display='none';this.closest('figure').querySelector('.livery-pending').style.display='block'">
          </a>
          <p class="livery-pending" style="display:none">Sugar Clouds artwork awaiting upload to assets/images/sugar-clouds-miami-2025.png.</p>
          <figcaption>Sugar Clouds · Miami Grand Prix 2025 · Racing action concept artwork</figcaption>
        </figure>
      `)}
      ${dropdown('Belgium Grand Prix | Praline Royale', blocks(archive[64].blocks))}
      ${dropdown('United States Grand Prix | Sugar Rocket', `
        ${blocks(archive[65].blocks.filter(b=>b.type!=='image'))}
        <figure class="livery-feature">
          <a href="assets/images/sugar-rocket-united-states-2025.png" target="_blank" rel="noopener noreferrer" title="View Sugar Rocket United States 2025 concept artwork">
            <img src="assets/images/sugar-rocket-united-states-2025.png" alt="Candy Motorsport 2025 Sugar Rocket livery concept at Circuit of the Americas with the C40 at speed and motion-blurred wheels" loading="lazy" onerror="this.closest('a').style.display='none';this.closest('figure').querySelector('.livery-pending').style.display='block'">
          </a>
          <p class="livery-pending" style="display:none">Sugar Rocket concept artwork awaiting upload to assets/images/sugar-rocket-united-states-2025.png.</p>
          <figcaption>Sugar Rocket · United States Grand Prix 2025 · COTA action concept artwork</figcaption>
        </figure>
      `)}
    `)}
      </div>
  `;
}
;if(id==='races')out+=panel('2024 season results',tbl(archive.find(s=>s.title.startsWith('05')).blocks.find(b=>b.type==='table').rows));if(id==='timeline')out+=blocks(archive.find(s=>s.title.startsWith('06')).blocks)}$('main').innerHTML=out+'<footer>Candy Motorsport · fictional career archive · Source: Heritage Archive Edition 9.7 · Not affiliated with Formula One.</footer>';if(id==='team'){teamQuery='';drawTeam()}}
function add(){let t=$('nt').value.trim(),b=$('nb').value.trim();if(!t||!b)return $('msg').textContent='Enter a title and details.';extra.push({title:t,blocks:[{type:'text',text:b}]});save();render();$('msg').textContent='Entry added.'}function save(){try{localStorage.setItem('candyArchiveNotes',JSON.stringify(extra))}catch{alert('Browser storage unavailable. Export entries before closing.')}}function exportNotes(){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(extra,null,2)],{type:'application/json'}));a.download='candy-archive-updates.json';a.click()}async function importNotes(el){try{let x=JSON.parse(await el.files[0].text());if(!Array.isArray(x)||!x.every(s=>typeof s.title==='string'&&Array.isArray(s.blocks)&&s.blocks.every(b=>b.type==='text'&&typeof b.text==='string')))throw Error();extra=x;save();render()}catch{alert('Invalid archive update file')}}$('search').addEventListener('input',e=>{let q=e.target.value.trim().toLowerCase();if(!q)return render();let ids=sections().map((s,i)=>[s,i]).filter(([s])=>(s.title+' '+s.blocks.map(b=>b.text||b.rows?.flat().join(' ')||'').join(' ')).toLowerCase().includes(q)).map(x=>x[1]);$('main').innerHTML='<h1>Search results</h1><p>'+ids.length+' matching chapters</p>'+panel('Results',links(ids)||'No matching records.')});window.addEventListener('hashchange',()=>{$('search').value='';render()});render();

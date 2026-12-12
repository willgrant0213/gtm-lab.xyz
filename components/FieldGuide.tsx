import { companyDemos, type CompanyDemoId } from "../lib/company-demos";
import { out2winAccounts } from "../lib/out2win";

const paths = {
  folder: "M3 6a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2ZM3 10h18",
  compass: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM16.4 7.6l-2.8 6-6 2.8 2.8-6Z",
  plus: "M12 5v14M5 12h14", menu:"M3 6h18M3 12h18M3 18h18",
  home:"M3 10 12 3l9 7v11h-7v-7h-4v7H3Z",
  book:"M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14",
  Overview:"M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  Market:"M2 5l7-2 6 2 7-2v16l-7 2-6-2-7 2ZM9 3v16M15 5v16",
  ICP:"M15 8a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0ZM4 21a7.5 7.5 0 0 1 15 0M17 11l2 2 4-5",
  Accounts:"M4 21V4h11v17M15 10h5v11M2 21h20M8 8h3M8 12h3M8 16h3",
  "Priority Accounts":"m12 2 3 6.5 7 1-5 5 1.2 7-6.2-3.4-6.2 3.4 1.2-7-5-5 7-1Z",
  Pipeline:"M3 4h18l-7 9v6l-4 2v-8Z", Campaigns:"M3 9h5l12-5v15L8 14H3ZM8 9v5l2 6H6l-2-6",
  Messaging:"M21 14a4 4 0 0 1-4 4H9l-6 4V8a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4ZM8 9h8M8 13h5",
  Insights:"M5 19v-6M12 19V5M19 19V9",
};
export function Icon({ name }: { name: keyof typeof paths }) {
  return <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]} /></svg>;
}

export function Brand({ onHome }: { onHome?: () => void }) {
  const mark = <>
    <svg aria-hidden="true" width="40" height="34" viewBox="0 0 40 34" fill="currentColor">
      <path d="m0 30 17-28 5 8-4 7-1-2-9 15zm12 0L26 7l14 23h-8l-6-10-6 10z" />
      <circle cx="26" cy="27" r="3.2" fill="#e97c39"/>
    </svg>GTM Lab
  </>;
  return onHome
    ? <button className="guide-brand" aria-label="GTM Lab home" onClick={onHome}>{mark}</button>
    : <a href="#top" className="guide-brand" aria-label="GTM Lab home">{mark}</a>;
}

export function Summit() {
  return <div className="summit" aria-hidden="true">
    <svg viewBox="0 0 1100 620" preserveAspectRatio="none">
      <circle cx="894" cy="155" r="108" fill="#f7b461" />
      <g stroke="#809c9b" fill="none" strokeWidth="1" opacity=".56">
        <circle cx="894" cy="155" r="129" strokeDasharray="2 6" />
        <path d="M514 94h586M756 0v190M109 270h575M404 148v230" strokeDasharray="5 8" />
        <path d="M396 270h16m-8-8v16M749 94h14m-7-7v14"/>
      </g>
      <image href="/range.webp" width="1100" height="620"/>
      <g strokeLinejoin="round" strokeLinecap="round">
        <path d="M757 115V51" stroke="#132c42" strokeWidth="4"/>
        <path d="M759 51q17-10 36-4t33-1l-10 13 10 14q-14 5-33 0t-36 5Z" fill="#dc6027"/>
        <path d="M763 644Q774 581 635 539T603 443Q720 402 632 365T612 294Q741 235 716 193Q707 164 757 115" stroke="#fffdf0" strokeWidth="4" strokeDasharray="8 10" fill="none"/>
        {[[635,539],[663,391],[612,294],[716,193],[757,115]].map(([cx,cy])=><circle key={cy} cx={cx} cy={cy} r="9" fill="#e46629" stroke="#fff" strokeWidth="4"/>)}
      </g>
    </svg>
  </div>;
}

export type CaseId = CompanyDemoId | "out2win";
const sectors = {nike:"Retail", out2win:"Sports marketing", anduril:"Defense technology", decagon:"Customer support AI"};
export function Cover({ id }: { id: CaseId }) {
  return <div className={"cover cover-"+id}>
    <svg aria-hidden="true" viewBox="0 0 300 150" preserveAspectRatio="xMidYMid slice">
      {id==="decagon" && <g fill="none" stroke="currentColor" strokeWidth="1.2">{Array.from({length:42},(_,i)=>
        <path key={i} d={`M-10 ${106-i} C80 ${130-i*3.4} 83 ${-100+i*6.4} 168 ${74+i*1.4} S250 ${17-i*2} 320 ${68+i*1.3}`}/>)}</g>}
      {id==="nike" && <g fill="none" stroke="currentColor" transform="rotate(-27 145 75)">
        {Array.from({length:10},(_,i)=><rect key={i} x={-35-i*15} y={55-i*15} width={270+i*30} height={158+i*30} rx={79+i*15} strokeWidth="2"/>)}
        <path d="M26 54v-84M80 54v-84M134 54v-84M186 60l20-90" strokeWidth="1.4"/>
        <path d="M95 25h80" strokeWidth="12" strokeDasharray="3 8"/>
      </g>}
      {id==="out2win" && <g stroke="currentColor" fill="none" strokeWidth="2" transform="rotate(-22 155 94)">
        {Array.from({length:13},(_,i)=><circle key={i} cx="149" cy="100" r={86+i*8} strokeWidth="1.3"/>)}
        <circle cx="149" cy="100" r="77" strokeWidth="4"/>
        <path d="M72 100h154M149 23v154M94 45q73 55 0 110M204 45q-73 55 0 110" strokeWidth="4"/>
      </g>}
      {id==="anduril" && <g stroke="currentColor" fill="none">
        {Array.from({length:17},(_,i)=><ellipse key={i} transform="rotate(-20 164 135)" cx="164" cy="135" rx={Math.abs(Math.cos(Math.PI*i/32))*110} ry="110"/>)}
        {Array.from({length:16},(_,i)=><path key={i} transform="rotate(-20 164 135)" d={`M${164-Math.sqrt(12100-(i*13-100)**2)} ${i*13+35}q${Math.sqrt(12100-(i*13-100)**2)} 25 ${Math.sqrt(12100-(i*13-100)**2)*2} 0`}/>)}
        <ellipse transform="rotate(-23 160 88)" cx="160" cy="88" rx="165" ry="36" strokeWidth="2"/><circle cx="262" cy="16" r="6" fill="currentColor"/>
      </g>}
    </svg>
  </div>;
}

const guides = [
  { id:"out2win" as const,name:"Out2Win", subtitle:"Finding brands for athlete-led campaigns", count:out2winAccounts.length, priority:3 },
  ...companyDemos.map(({id,name,subtitle,accounts})=>({id,name,subtitle,count:accounts.length,priority:2}))
] as const;

export function CaseGallery(){
  return <section id="cases" className="guide-gallery guide-width" aria-labelledby="cases-heading">
    <div className="guide-title"><h2 id="cases-heading">Case studies</h2><span><Icon name="book"/>Public research · Independent proposals</span></div>
    <div className="guide-grid">{guides.map(({id,name,subtitle,count,priority})=>
      <a className="guide-case" key={id} href={"/"+id}>
        <Cover id={id}/>
        <div><small>{sectors[id]}</small><h3>{name}</h3><p>{subtitle}</p><span>{count} accounts · {priority} priorities</span></div>
      </a>
    )}</div>
    <div className="guide-caption"><strong>Four companies. Four commercial stories.</strong> Explore sourced company context, real account candidates and proposed next actions. These cases are manually researched snapshots, with private operating results left unknown.</div>
  </section>;
}

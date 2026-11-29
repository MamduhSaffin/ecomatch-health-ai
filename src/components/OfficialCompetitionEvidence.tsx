import React, { useState } from 'react';
import { officialEvidence as d } from '../data/officialCompetitionEvidence';

const palette = ['#10b981','#60a5fa','#f59e0b','#e879f9','#22d3ee','#f87171'];
type Series = { name: string; values: number[] };
const card = 'min-w-0 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0D192B] p-4 sm:p-6';
const footer = 'Organiser-supplied synthetic competition data | Not actual national healthcare performance.';
function LinePlot({ title, labels, series, unit }: {title:string; labels:string[]; series:Series[]; unit:string}) {
  const all = series.flatMap(s=>s.values);
  const low=Math.min(...all), high=Math.max(...all), spread=Math.max(high-low,1);
  const min=Math.max(0,low-spread*.12), max=high+spread*.12;
  const x=(i:number)=>48+584*i/Math.max(1,labels.length-1);
  const y=(v:number)=>190-160*(v-min)/(max-min);
  return <figure className={card}>
    <h4 className="font-semibold text-slate-900 dark:text-white">{title}</h4>
    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{unit}</p>
    <svg viewBox="0 0 660 228" className="mt-3 w-full h-auto" role="img" aria-label={title+'; see data table for exact values'}>
      {[0,1,2,3,4].map(i=>{const value=min+(max-min)*i/4;return <g key={i}><line x1="48" x2="632" y1={y(value)} y2={y(value)} stroke="currentColor" opacity=".14"/><text x="43" y={y(value)+4} fontSize="11" fill="currentColor" textAnchor="end">{Number(value.toPrecision(3))}</text></g>})}
      {labels.map((label,i)=>((i===0||i===labels.length-1||i%Math.ceil(labels.length/7)===0)&&<text key={label} x={x(i)} y="213" fontSize="10" fill="currentColor" textAnchor={i===0?'start':i===labels.length-1?'end':'middle'}>{label}</text>))}
      {series.map((s,i)=><polyline key={s.name} fill="none" stroke={palette[i%palette.length]} strokeWidth="2.8" strokeLinejoin="round" points={s.values.map((v,j)=>x(j)+','+y(v)).join(' ')}/>)}
    </svg>
    <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs">{series.map((s,i)=><span key={s.name} className="inline-flex items-center gap-1.5"><span className="w-3 h-1 rounded" style={{backgroundColor:palette[i%palette.length]}}/>{s.name}</span>)}</div>
    <details className="mt-4 text-xs"><summary className="cursor-pointer font-semibold">Inspect exact values</summary><div className="mt-2 overflow-x-auto"><table className="w-full text-left"><thead><tr><th className="p-2">Period</th>{series.map(s=><th key={s.name} className="p-2">{s.name}</th>)}</tr></thead><tbody>{labels.map((label,i)=><tr key={label} className="border-t border-slate-200 dark:border-slate-700"><td className="p-2">{label}</td>{series.map(s=><td key={s.name} className="p-2 tabular-nums">{s.values[i].toLocaleString('en-US',{maximumFractionDigits:2})}</td>)}</tr>)}</tbody></table></div></details>
    <figcaption className="mt-3 text-[11px] text-slate-500 dark:text-slate-400">{footer}</figcaption>
  </figure>;
}
function Scatter() {
 const maxX=Math.ceil(Math.max(...d.scatter.map(p=>p[0]))/5)*5;
 return <figure className={card}><h4 className="font-semibold">Vacancies versus burnout</h4><p className="text-sm mt-1">1,484 region-year survey observations; Pearson r = {d.correlation.toFixed(3)}.</p>
 <svg viewBox="0 0 660 240" className="w-full h-auto mt-3" role="img" aria-label="Scatterplot of vacancy percentage versus burnout index for all 1484 observations">
 {[0,25,50,75,100].map(v=><g key={v}><line x1="50" x2="630" y1={195-v*1.65} y2={195-v*1.65} stroke="currentColor" opacity=".15"/><text x="43" y={199-v*1.65} textAnchor="end" fontSize="11" fill="currentColor">{v}</text></g>)}
 {Array.from({length:5},(_,i)=>i*maxX/4).map(v=><text key={v} x={50+580*v/maxX} y="214" fontSize="11" textAnchor="middle" fill="currentColor">{v.toFixed(1)}%</text>)}
 {d.scatter.map((p,i)=><circle key={i} cx={50+580*p[0]/maxX} cy={195-p[1]*1.65} r="2.1" fill="#10b981" opacity=".35"/>)}
 <text x="330" y="232" fontSize="11" fill="currentColor" textAnchor="middle">Vacancy rate (%)</text><text x="9" y="115" transform="rotate(-90 9 115)" fontSize="10" fill="currentColor" textAnchor="middle">Burnout index</text>
 </svg><figcaption className="text-xs text-slate-500 dark:text-slate-400">Pooled association, not causation. {footer}</figcaption></figure>
}
const tabs=['Acute care','Elective recovery','Spending','Workforce','Disease trends'] as const;
type Tab=typeof tabs[number];
export function OfficialCompetitionEvidence(){
 const [tab,setTab]=useState<Tab>('Acute care');
 const p=d.phase;const minEd=Math.min(...d.ed),minEdQuarter=d.quarters[d.ed.indexOf(minEd)];
 const peak=Math.max(...d.burnout), peakYear=d.years[d.burnout.indexOf(peak)];
 const change=(d.waitGlobal[3]-d.waitGlobal[1])/d.waitGlobal[1]*100;
 return <section id="official-evidence" className="scroll-mt-20 border-y border-slate-200 dark:border-slate-800 py-12 sm:py-16 bg-slate-50 dark:bg-[#08101E]">
 <div className="max-w-7xl mx-auto px-4 sm:px-6">
 <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">10Alytics Global Hackathon 2026 / Track 1 Health</p>
 <h2 className="mt-3 text-3xl font-bold tracking-tight">Official competition evidence</h2>
 <p className="mt-3 max-w-3xl text-sm text-slate-600 dark:text-slate-300">Healthcare Capacity, Supplies and Waste. Explore healthcare-system recovery, operational pressure and workforce sustainability using the organiser's five supplied datasets.</p>
 <div className="mt-5 rounded-lg border border-emerald-500/30 p-4 text-sm bg-emerald-500/5"><strong>Evidence boundary:</strong> 32 countries, 212 fictional regions, 5,936 quarterly performance records and 1,484 workforce records (2018–2024). All performance values are synthetic. The separate EcoMatch inventory demonstration is not derived from these records.</div>
 <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-3">{[
 ['Acute ICU change','+10.15 pp'],['2019–2021 elective wait','+87.7%'],['Peak burnout',peak.toFixed(2)+'/100'],['Vacancy / burnout r',d.correlation.toFixed(3)]
 ].map(([label,value])=><div key={label} className={card}><p className="text-xs text-slate-500 dark:text-slate-400">{label}</p><p className="mt-2 text-xl sm:text-2xl font-bold tabular-nums">{value}</p></div>)}</div>
 <div className="mt-6 rounded-xl border border-slate-200 dark:border-slate-700 p-4 sm:p-5"><h3 className="font-bold">Board recommendation</h3><p className="mt-2 text-sm">Prioritise elective recovery and workforce retention together. Benchmark recovery across countries and investigate operational bottlenecks. Pilot human-approved surplus redistribution only after obtaining batch-level stock, expiry, transport and procurement records.</p></div>
 <div className="mt-8 flex flex-wrap gap-2" aria-label="Analysis areas">{tabs.map(t=><button type="button" key={t} aria-pressed={tab===t} onClick={()=>setTab(t)} className={'rounded-lg px-3 py-2 text-sm font-medium border '+(tab===t?'bg-emerald-600 text-white border-emerald-600':'border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800')}>{t}</button>)}</div>
 <div className="mt-5 grid grid-cols-1 lg:grid-cols-2 gap-4">
 {tab==='Acute care'&&<>
 <LinePlot title="ICU occupancy by pandemic phase" labels={p.map(x=>x.name)} series={[{name:'ICU occupancy',values:p.map(x=>x.icu)}]} unit="Percent; equal-country mean"/>
 <LinePlot title="Emergency department four-hour performance" labels={d.quarters} series={[{name:'ED within four hours',values:d.ed}]} unit={'Percent; lowest '+minEd.toFixed(2)+'% in '+minEdQuarter}/>
 <LinePlot title="Recorded respiratory illness" labels={d.quarters} series={[{name:'Respiratory consultations',values:d.resp}]} unit="Percent of population per quarter"/>
 <div className={card}><h4 className="font-semibold">Country-level ICU shock</h4><p className="text-xs mt-2">Percentage-point change from pre-pandemic to acute phase.</p><div className="mt-3 max-h-80 overflow-auto"><table className="w-full text-sm"><thead><tr><th className="text-left p-2">Country</th><th className="text-right">Change (pp)</th></tr></thead><tbody>{[...d.countryChanges].sort((a,b)=>b.icuDelta-a.icuDelta).map(c=><tr key={c.country} className="border-t border-slate-200 dark:border-slate-700"><td className="p-2">{c.country}</td><td className="text-right tabular-nums">{c.icuDelta.toFixed(2)}</td></tr>)}</tbody></table></div><p className="mt-2 text-xs">{footer}</p></div></>}
 {tab==='Elective recovery'&&<>
 <LinePlot title="Elective waiting time: UK versus EU" labels={d.years} series={[{name:'UK',values:d.waitUk},{name:'EU',values:d.waitEu},{name:'All countries',values:d.waitGlobal}]} unit="Weeks; average of regional medians, not pooled patient median"/>
 <LinePlot title="Nordic and German recovery, quarterly" labels={d.recoveryQuarters} series={d.recovery} unit="Weeks"/>
 <div className={card+' lg:col-span-2'}><h4 className="font-semibold">2019 versus 2021 across 32 countries</h4><p className="mt-2 text-sm">All 32 increased; 10 were within ±2 weeks of the unrounded mean increase (8.277 weeks). Global change approximately {change.toFixed(1)}% using rounded chart values. Similarity threshold is analyst-defined.</p><div className="mt-3 max-h-96 overflow-auto"><table className="w-full text-sm"><thead><tr><th className="text-left p-2">Country</th><th className="text-right">2019</th><th className="text-right">2021</th><th className="text-right">Change</th></tr></thead><tbody>{d.countryChanges.map(c=><tr key={c.country} className="border-t border-slate-200 dark:border-slate-700"><td className="p-2">{c.country}</td><td className="text-right">{c.wait2019}</td><td className="text-right">{c.wait2021}</td><td className="text-right">{c.waitDelta}</td></tr>)}</tbody></table></div><p className="mt-2 text-xs">{footer}</p></div></>}
 {tab==='Spending'&&<><LinePlot title="Annualised health spending: UK versus EU" labels={d.years} series={[{name:'UK',values:d.spendUk},{name:'EU',values:d.spendEu}]} unit="USD per person per year; not summed quarterly"/><div className={card}><h4 className="font-semibold">Whole-period spending</h4><p className="text-2xl font-bold mt-4">UK ${d.spendMeanUk.toLocaleString()} / EU ${d.spendMeanEu.toLocaleString()}</p><p className="mt-3 text-sm">Spending differences are descriptive and do not establish the cause of waiting times. The dataset contains annualised per-capita expenditure, not procurement transactions.</p><p className="mt-4 text-xs">{footer}</p></div></>}
 {tab==='Workforce'&&<><LinePlot title="Annual burnout trajectory" labels={d.years} series={[{name:'All countries',values:d.burnout}]} unit={'Index out of 100; peak '+peakYear}/><Scatter/><LinePlot title="UK versus EU vacancy rates" labels={d.years} series={[{name:'UK',values:d.vacancyUk},{name:'EU',values:d.vacancyEu}]} unit="Percent of funded posts"/><LinePlot title="UK versus other high-income burnout" labels={d.years} series={[{name:'UK',values:d.burnoutUk},{name:'Other high-income',values:d.burnoutOtherHi}]} unit="Index out of 100"/></>}
 {tab==='Disease trends'&&<><LinePlot title="Recorded cardiovascular prevalence by WHO region" labels={d.years} series={d.cvd} unit="Crude prevalence (%)"/><LinePlot title="Recorded diabetes prevalence by WHO region" labels={d.years} series={d.diabetes} unit="Age-adjusted prevalence (%)"/><LinePlot title="Recorded cancer incidence by income group" labels={d.years} series={d.cancer} unit="Annualised cases per 100,000; crude rate"/><div className={card}><h4 className="font-semibold">Interpretation limits</h4><p className="mt-3 text-sm">Recorded incidence depends on diagnosis and recording, not just disease occurrence. Crude cardiovascular and cancer figures are not age-standardised. Eastern Mediterranean and South-East Asia each represent one country in this dataset.</p></div></>}
 </div>
 <details className="mt-6 rounded-xl border border-slate-200 dark:border-slate-700 p-4 text-sm"><summary className="cursor-pointer font-semibold">Methodology and provenance</summary><p className="mt-3">Facts were joined separately to country and date dimensions using validated keys. Regional records are averaged within country-quarter or country-year, then countries are equally weighted; not population-weighted. Workforce is annual Q4, not quarterly. Pearson correlation uses all region-year pairs. EU membership is fixed at end-2024. No causal claims. Chart values rounded to two decimals; headline deltas calculated before rounding.</p><p className="mt-3">Source: CHALLENGE_BRIEF.docx, DATA_DICTIONARY.md, country.csv, date.csv, health_system.csv, fact_health_performance.csv and workforce.csv. {footer}</p></details>
 <div className="mt-6 rounded-xl border border-amber-500/30 p-4 text-sm"><strong>Supply and environmental limitation:</strong> Official data contains no batch inventory, wastage mass, procurement transactions or measured emissions. The separate inventory simulator illustrates a proposed intervention and must not be treated as official or observed environmental impact.</div>
 </div></section>
}

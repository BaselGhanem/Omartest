import assert from 'node:assert/strict';
import {generateDataset} from '../data.mjs';
import {createAnalytics} from '../analytics.mjs';
const data=generateDataset();
const {query}=createAnalytics(data);
assert.equal(data.rows.length,300000);
assert.equal(data.customers.length,1200);
assert.equal(data.reps.length,24);
assert.equal(data.products.length,52);
assert.equal(data.roles.length,5);
for(const year of [2025,2026])assert.equal(query('country',{year,period:'FULL'}).kpis.transactions,150000);
const current={year:2026,period:'YTD',month:12};
const mr=query('mr',{...current,area:'Gardens'});
const supervisor=query('supervisor',{...current,area:'Gardens',rep:data.roles.find(x=>x.id==='mr').repId});
assert.deepEqual([mr.kpis.eligible,mr.kpis.active,mr.opportunities.length,mr.kpis.coverage],[10,4,6,.4]);
assert.deepEqual(mr.kpis,supervisor.kpis);
const national=query('country',current);
assert.ok(national.kpis.growth>.14);
assert.deepEqual(new Set(national.groups.unit.map(x=>x.id)),new Set(['pharma','derma']));
assert.ok(Math.abs(national.groups.unit.reduce((n,x)=>n+x.net,0)-national.kpis.net)<.01);
assert.ok(Math.abs(national.groups.unit.reduce((n,x)=>n+x.target,0)-national.kpis.target)<.02);
assert.ok(national.groups.team.find(t=>t.id==='Southern Territory').net/national.groups.team.find(t=>t.id==='Southern Territory').target<.85);
assert.equal(query('country',{...current,year:2025}).kpis.growth,null);
assert.ok(Math.abs(query('pharma',current).kpis.net+query('derma',current).kpis.net-national.kpis.net)<.01);
console.log('PASS dataset, scopes, matched periods, national sales, coverage and target story');

assert.equal(new Set(data.customers.map(x=>x.name)).size,1200);
assert.ok(data.customers.every(x=>/^صيدلية [\p{Script=Arabic} ]+$/u.test(x.name) && !/\p{Number}/u.test(x.name)));
for(const {id} of data.roles){
 const view=query(id,current);
 assert.ok(view.groups.customer.length>0);
 assert.ok(view.groups.customer.every(x=>x.label.startsWith('صيدلية ')));
 assert.ok(view.facets.customer.every(x=>x.label.startsWith('صيدلية ')));
}
console.log('PASS 1,200 distinct Arabic-only pharmacy names, no digits, all five role scopes');

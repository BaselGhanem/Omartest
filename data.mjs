/**
 * Jordan-only fictional data for the Derma Pella Sales demo. Product names
 * follow the supplied public profile; all sell prices, account names,
 * employees, activity, targets and transactions below are invented.
 */
// Fictional Jordan-style names; no real pharmacy records or numbered labels.
const pharmacyFirst=['ريم','نور','ليان','رنا','ديما','هبة','سلمى','لمى','بيان','مرح','رغد','تالا','حنين','دانا','رزان','امل','اسراء','علا','سارة','نادين','ياسمين','شهد','جنى','روان'];
const pharmacyFamily=['النشاش','الشرفات','العساف','البدور','الزيود','الكيلاني','العواملة','الخوالدة','الزعبي','الحداد','العجلوني','الطوالبة','العبادي','الرفاعي','الجبور','العكايلة','الشوابكة','الحراحشة','العزام','الحموري','السرحان','المبيضين','الخطيب','العلي','البشير'];
const pharmacyStem=['زهرة','روضة','نسيم','نبع','شروق','اشراقة','واحة','نخبة','جوهرة','لؤلؤة','نجمة','تاج','دار','سراج','منارة','سما','عبق','كنوز','افق','ربيع','بشائر','سنابل','ظلال','روابي'];
const pharmacyTheme=['الياسمين','الزيتون','العافية','الشفاء','الندى','الصفا','الريحان','الوادي','الكرمل','الغد','النور','البلد','السرو','الورد','الحياة','البيلسان','الاقحوان','الرمان','الربوة','الشمس','السنابل','المروج','الفجر','الربى','النخيل'];
function pharmacyName(index){
  if(index===0)return "صيدلية مازن النشاش";
  if(index===20)return "صيدلية ماهر العساف";
  const n=(index*37+41)%1200, i=(n>>1)%24, j=Math.floor(n/48);
  return 'صيدلية '+(n%2?pharmacyFirst[i]+' '+pharmacyFamily[j]:pharmacyStem[i]+' '+pharmacyTheme[j]);
}
export const AS_OF = '2026-12-07';
export const ROWS_PER_YEAR = 150_000;

const portfolio = [
  ['Pharmaceuticals','pharma',[
    'Spotex Gel','Florexa Cream','Triderma Cream','Tacrus Ointment','Eramax Mild Gel','Aquax-H Cream',
    'Adacline Gel','Acnipare Gel','Ticozal Cream','Ticozal Oral Gel'
  ]],
  ['Medical Devices','pharma',[
    'Cornex Gel','Gengicure Gel','Delice Solution','Wound-Eaz Cream','Glide Gel','Gengicure Solution',
    'Gengicure Hemogel','Osto-aid Cream','Nasal Care Ointment'
  ]],
  ['Hair & Skin','derma',['Sorafine Cremogel','Mostal Solution','Mostal Lashes & Brows','Mostal Foam']],
  ['Aquax','derma',['Aquax Cream','Aquax Whitening','Aquax Repellent','Aquax Deo']],
  ['Photoblock & Foam','derma',['Photoblock Cream','Photoblock Plus','Photoblock Gel','Aquax Plus Foam','Sorafine Foam','Photoblock Foam']],
  ['Face Care','derma',[
    'Luminous Cream','Acne Care Gel','Sunscreen Advance','Acne Wash','Facial Cleanser Normal Skin',
    'Facial Cleanser Sensitive & Dry','Instant Youth Cream','Anti-Wrinkles Cream','Lip Plumper Balm','Under Eye Gel',
    'Lightening Cream','Firm Eye Cream','Charcoal Mask'
  ]],
  ['Body Care','derma',[
    'Intimate Brightening','Intimate Shave','Calm Cream','Hand Repair Cream','Hand and Nail Cream','Delicate Care Ointment'
  ]]
];

const members = [
  ['Leen Nassar','Omar Al-Sahil','Salma Al-Fayhaa','Rami Al-Mada'],
  ['Lina Al-Sindian','Kareem Fairouz','Hala Al-Rimal','Layth Al-Saraya'],
  ['Tala Al-Barq','Yazan Al-Waha','Hind Al-Tall','Bashar Al-Sama'],
  ['Dima Al-Safaa','Jad Al-Naseem','Sana Al-Qamar','Faris Al-Murooj'],
  ['Nour Al-Yasmin','Mazen Al-Sahl','Ayla Al-Ward','Adel Al-Matar'],
  ['Lana Al-Rabee','Khaled Al-Falak','Reem Al-Fanar','Zaid Al-Baydar']
];

const geography = [
  {name:'Amman Central', supervisor:'Central District', territory:[
    ['Amman','Gardens','Shmeisani',"Tla' Al Ali",'Khalda','Abdali'],
    ['Amman','Sweifieh','Um Uthaina','Deir Ghbar','7th Circle','Jabal Amman'],
    ['Amman','Khalda','Dabouq','Um Al Summaq','Al Kursi','Bayader'],
    ['Amman','Rabieh','Jubaiha','Sports City','Abu Nseir','Sweileh']]},
  {name:'Amman East', supervisor:'Central District', territory:[
    ['Amman','Marj Al Hamam','Naour','Al Bunayyat','Yadoudeh','Airport Road'],
    ['Amman','Tabarbour','Tareq','Basman','Al Hashmi','Al Nuzha'],
    ['Amman','Al Yarmouk','Al Ashrafieh','Ras Al Ain','Al Qweismeh','Al Wehdat'],
    ['Amman','Sahab','Al Muwaqqar','Jawa','Al Jiza','Al Jweideh']]},
  {name:'Northern Territory', supervisor:'North District', territory:[
    ['Irbid','Irbid City','Al-Husn','University Street','Sareeh','Beit Ras'],
    ['Irbid','Ramtha','Aydoun','Kafr Yuba','Bushra','Hakama'],
    ['Jerash','Jerash City','Souf','Sakib','Balila','Al Mastaba'],
    ['Ajloun','Ajloun City','Anjara','Kufranjah','Sakhrah','Ain Janna']]},
  {name:'Zarqa & Mafraq', supervisor:'East District', territory:[
    ['Zarqa','New Zarqa','Old Zarqa','Al-Madina','Al Jabal Al Abyad','Prince Hassan District'],
    ['Zarqa','Russeifa','Jabal Al Amir Faisal','Awajan','Al Yajouz','Al Hashemiyah'],
    ['Zarqa','Azraq','Birayn','Al Duleil','Al Sukhna','Al Jneneh'],
    ['Mafraq','Mafraq City','Balama','Rehab','Umm Al Jimal','Manshiyat Bani Hasan']]},
  {name:'Balqa & Madaba', supervisor:'East District', territory:[
    ['Balqa','Salt City','Fuheis','Mahis','Allan','Yarqa'],
    ['Balqa','Deir Alla','South Shuna','Al Arda','Al Subayhi','Ain Al Basha'],
    ['Madaba','Madaba City','Mleih','Dhiban','Maain','Al Faisaliah'],
    ['Madaba','Madaba City','Jalul','Al Areed','Libb','Al Jurayna']]},
  {name:'Southern Territory', supervisor:'South District', territory:[
    ['Karak','Karak City','Muta','Al Mazar Al Janubi','Ayy','Al Qasr'],
    ['Tafilah','Tafilah City','Busaira','Al Hasa','Al Ais','Dana'],
    ["Ma'an","Ma'an City",'Wadi Musa','Shoubak','Al Jafr','Al Husseiniyah'],
    ['Aqaba','Aqaba City','Al Shalalah','Al Rashidiyah','Quweira','Al Disah']]}
];

const monthShape = [.89,.9,1.01,1.08,1.14,1.15,1.17,1.10,.98,.94,.97,1.06];
const dayCounts = [31,28,31,30,31,30,31,31,30,31,30,31];
const priceShape = [[1.64,9.91],[1.43,6.82],[2.37,15.63],[2.94,6.96],[3.23,11.27],[2.53,22.34],[3.06,10.94]];
const round3 = n => Math.round(n * 1000) / 1000;
const pad = (n, width = 2) => String(n).padStart(width, '0');

function prng(seed){
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const take = (list,rng) => list[Math.floor(rng()*list.length)];
function picker(items, weight){
  let total = 0;
  const breakpoints = items.map((item,i)=>total+=weight(item,i));
  return rng=>{
    const draw=rng()*total;
    let low=0,high=breakpoints.length-1;
    while(low<high){const mid=(low+high)>>>1;if(draw<breakpoints[mid])high=mid;else low=mid+1}
    return items[low];
  };
}

function productSeason(product, m){
  if (/Photoblock|Sunscreen|Repellent/.test(product.name)) return [.54,.6,.9,1.28,1.58,1.8,1.7,1.58,1.12,.76,.62,.52][m];
  if (/Aquax Cream|Sorafine|Repair Cream|Sensitive|Tacrus/.test(product.name)) return [1.42,1.23,1.06,.98,.85,.7,.73,.77,.91,1.05,1.24,1.4][m];
  if (/Acni|Acne|Adacline|Eramax|Spotex/.test(product.name)) return [.85,.9,.92,.98,.99,.93,1.06,1.27,1.39,1.2,1.05,.98][m];
  if (/Mostal/.test(product.name)) return [.95,.97,1.01,1,1,1.04,1.06,1.08,1.17,1.18,1.13,1.12][m];
  return [.94,.98,1.05,1.05,1,1,1.02,1,1.04,1.01,1.03,1.08][m];
}

export function generateDataset(){
  const rng = prng(0x352f17);
  const products=[];
  for(const [category,unit,names] of portfolio){
    const [floor,ceiling]=priceShape[portfolio.findIndex(group=>group[0]===category)];
    for(const name of names){
      const target=/(Mostal|Youth|Photoblock Plus|Tacrus|Florexa)/.test(name);
      products.push({id:'SKU-'+pad(products.length+1,3),name,category,unit,price:round3(floor+(ceiling-floor)*(target ? .64+.33*rng():.11+.79*rng()))});
    }
  }
  const reps=geography.flatMap((team,t)=>team.territory.map((_area,j)=>({
    id:'MR-'+pad(t*4+j+1),name:members[t][j],team:team.name,supervisor:team.supervisor
  })));
  const roles=[
    {id:'mr',label:'Medical Representative',person:reps[0].name,description:'Individual pharmacies, product coverage and daily territory follow-up.',repId:reps[0].id},
    {id:'supervisor',label:'Sales Supervisor',person:'Nadia Al-Rayhan',description:'Central District performance, territory coverage and representative coaching.',supervisor:reps[0].supervisor},
    {id:'pharma',label:'Business Unit Manager - Pharmaceuticals & Medical Devices',person:'Samer Al-Nakhil',description:'Pharmaceutical and medical-device portfolio performance.'},
    {id:'derma',label:'Business Unit Manager - Dermocosmetics',person:'Rana Al-Qasab',description:'Skin care, hair care, sun protection and personal care.'},
    {id:'country',label:'Jordan Country Manager',person:'Tareq Al-Shorouq',description:'Jordan-wide commercial performance across all teams and categories.'}
  ];
  const customers=reps.flatMap((rep,ri)=>{
    const [governorate,...areas]=geography[Math.floor(ri/4)].territory[ri%4];
    return Array.from({length:50},(_,j)=>{
      const idx=ri*50+j;
      return {id:'PH-'+pad(idx+1,4),name:pharmacyName(idx),area:areas[Math.floor(j/10)],governorate,segment:j%10<2?'A':j%10<6?'B':'C',repId:rep.id};
    });
  });
  const rows=[],targets=[];
  const heroProduct=products.findIndex(p=>p.name==='Photoblock Plus');
  const promoProduct=products.findIndex(p=>p.name==='Aquax Cream');
  const repNumber=new Map(reps.map((r,i)=>[r.id,i]));
  const productNumber=new Map(products.map((p,i)=>[p.id,i]));
  for(const year of [2025,2026]){
    const random=prng(0x19572231+year);
    const productBase=products.map((p,i)=>.45+Math.pow(random(),2)*1.65+((i === heroProduct || i === promoProduct) ? .7 : 0));
    const annualTotals=Array.from({length:reps.length},()=>new Float64Array(products.length));
    const yearStart=rows.length;
    const repPick=picker(reps.map((_,i)=>i),(ri)=>[1.37,1.06,1.12,.91,.92,.67][Math.floor(ri/4)]*(.81+(ri%4)*.15));
    const weightSum=monthShape.reduce((a,b)=>a+b,0);
    // Some accounts buy regularly, some are dormant, and a smaller group
    // intentionally churns year over year. Never use real pharmacy records.
    const allowed=customers.map((customer,i)=>{
      if(i<10)return year===2025||i<4;
      return ((i * 17 + year * 31) % 100) >= (customer.segment==='A'?3:customer.segment==='B'?7:15);
    });
    for(let m=0;m<12;m++){
      const monthKey=year+'-'+pad(m+1)+'-';
      const count=m===11?ROWS_PER_YEAR-(rows.length-yearStart):Math.round(ROWS_PER_YEAR*monthShape[m]/weightSum);
      const datePool=Array.from({length:dayCounts[m]},(_,n)=>monthKey+pad(n+1));
      const priceShift=year===2026?1.055:1;
      const byRep=Array.from({length:reps.length},(_,ri)=>{
        const group=Math.floor(ri/4);
        return picker(products,(product,pi)=>productBase[pi]*productSeason(product,m)*(product.unit==='derma'?[1.17,.96,.96,.8,1.09,1.06][group]:[.91,1.1,1.05,1.18,.93,.96][group]));
      });
      const byCustomer=reps.map((_,ri)=>{
        const offset=ri*50;
        let choices=customers.slice(offset,offset+50).filter((_c,j)=>allowed[offset+j]&&(ri===0&&j<4||((offset+j)*23+(m+1)*29+year)%100>=(m===11?14:22)));
        if(!choices.length)choices=customers.slice(offset,offset+50).filter((_c,j)=>allowed[offset+j]);
        return picker(choices,c=>c.segment==='A'?2.4:c.segment==='B'?1.28:.65);
      });
      const previousSales=[];
      for(let line=0;line<count;line++){
        let ri,customer,product,date;
        // Stable, discoverable story: the representative and supervisor can
        // both drill into the same four active and six uncovered Gardens accounts.
        if(m===11&&line<4){
          ri=0;customer=customers[line];product=products[heroProduct];date=datePool[line+1];
        }else{
          ri=repPick(random);customer=byCustomer[ri](random);product=byRep[ri](random);date=take(datePool,random);
        }
        let units,value,bonus=0;
        if(line>=4&&previousSales.length&&random()<.026){
          const origin=take(previousSales,random);
          ri=repNumber.get(origin.repId);
          customer=customers[Number(origin.customerId.slice(3))-1];
          product=products[productNumber.get(origin.productId)];
          date=date<origin.date?origin.date:date;
          units=-Math.max(1,Math.floor(origin.units*(.12+random()*.55)));
          value=round3(origin.value/origin.units*units);
        }else{
          const demand=(year===2026?1.08:1)*(Math.floor(ri / 4) === 5 ? .89 : 1);
          const tier=customer.segment==='A'?1.21:customer.segment==='B'?1:.74;
          units=Math.max(1,Math.round((2+Math.pow(random(),1.61)*34)*tier*demand));
          bonus=units>=5&&random()<.30?Math.floor(units*(.11+.26*random())):0;
          value=round3(units*product.price*priceShift*(.88+random()*.15));
        }
        const row={date,year,productId:product.id,customerId:customer.id,repId:reps[ri].id,value,units,bonus};
        rows.push(row);
        annualTotals[ri][productNumber.get(product.id)]+=value;
        if(units>0)previousSales.push(row);
      }
    }
    for(let ri=0;ri<reps.length;ri++){
      const group=Math.floor(ri/4);
      // The Southern Territory has a visibly ambitious demo target, so
      // managers have a useful coaching scenario rather than identical KPIs.
      const expectedAchievement=[1.07,1.01,.98,.94,1.04,.75][group] + (ri%4-.8)*.016;
      for(let pi=0;pi<products.length;pi++){
        const product=products[pi],monthlyWeights=monthShape.map((weight,i)=>weight*productSeason(product,i));
        const sum=monthlyWeights.reduce((a,b)=>a+b,0);
        const annualTarget=Math.max(90,annualTotals[ri][pi]/expectedAchievement);
        for(let mi=0;mi<12;mi++){
          targets.push({year,month:mi+1,repId:reps[ri].id,productId:product.id,value:round3(annualTarget*monthlyWeights[mi]/sum)});
        }
      }
    }
  }
  return {products,customers,reps,roles,rows,targets,asOf:AS_OF};
}

import{describe,expect,it}from'vitest';
import{emptyClinicalCase}from'./types';
import{reasonClinically}from'./reasoningEngine';

describe('Clinical Reasoning Engine safety and eligibility rules',()=>{
 it('does not recommend trauma or panic measures from nonspecific somatic symptoms',()=>{
  const result=reasonClinically({...emptyClinicalCase,presentingProblem:'ضيق تنفس وخفقان مع أرق وتوتر'});
  expect(result.scales.map(x=>x.id)).toContain('GAD-7');
  expect(result.scales.map(x=>x.id)).toContain('ISI');
  expect(result.scales.map(x=>x.id)).not.toContain('PCL-5');
  expect(result.scales.map(x=>x.id)).not.toContain('PDSS');
 });
 it('recommends PCL-5 only after an eligible trauma is recorded',()=>{
  const without=reasonClinically({...emptyClinicalCase,presentingProblem:'كوابيس وتجنب بعد حادث',traumaExposure:'غير مقيم'});
  const withTrauma=reasonClinically({...emptyClinicalCase,presentingProblem:'كوابيس وتجنب بعد حادث',traumaExposure:'نعم'});
  expect(without.scales.map(x=>x.id)).not.toContain('PCL-5');
  expect(withTrauma.scales.map(x=>x.id)).toContain('PCL-5');
 });
 it('recommends PDSS only after sudden episodes are recorded',()=>{
  const result=reasonClinically({...emptyClinicalCase,presentingProblem:'خفقان وخوف',suddenEpisodes:'نعم'});
  expect(result.scales.map(x=>x.id)).toContain('PDSS');
 });
 it('places explicit imminent risk before routine reasoning',()=>{
  const result=reasonClinically({...emptyClinicalCase,presentingProblem:'حزن',risk:'لدي خطة انتحار ووسيلة متاحة'});
  expect(result.safety.level).toBe('عاجل');
  expect(result.interventions).toHaveLength(1);
  expect(result.interventions[0]).toContain('السلامة');
 });
 it('explains every hypothesis and links it to evidence',()=>{
  const result=reasonClinically({...emptyClinicalCase,presentingProblem:'قلق وتوتر مستمر',duration:'ثمانية أشهر',impairment:'غياب عن العمل'});
  expect(result.hypotheses.length).toBeGreaterThan(0);
  for(const hypothesis of result.hypotheses){expect(hypothesis.rationale.length).toBeGreaterThan(0);expect(hypothesis.evidenceIds.length).toBeGreaterThan(0)}
 });
});

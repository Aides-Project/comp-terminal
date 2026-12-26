import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import manifest from '../component/component.json' with {type:'json'}
import results from './fixtures/results.json' with {type:'json'}

function read(entry) {
  return JSON.parse(readFileSync(new URL('../component/' + entry.entry, import.meta.url), 'utf8'))
}

const connector = manifest.connectors[0]
const page = read(manifest.views[0])
const {operations} = read(connector)

test('The native view can issue exactly two explicit actions and never starts a process on refresh', () => {
  assert.deepEqual(manifest.views[0].requires,['connector:'+connector.id])
  assert.equal(page.dataSources,undefined)
  assert.equal(page.refresh,undefined)
  assert.deepEqual(page.actions.map(item => item.operation), ['location','entries'])
  const controls = page.layout.flatMap(group => group.children ?? [])
  assert.deepEqual(controls.filter(item => item.type === 'button').map(item => item.action),
                   page.actions.map(item => item.id))
  for (const action of page.actions) assert.deepEqual(action.input,{})
})

test('The two process grants cover only fixed arguments on the host folder', () => {
  assert.deepEqual(operations.map(op => op.execution),[
    {adapter:'cli',program:'/bin/pwd',arguments:['-P']},
    {adapter:'cli',program:'/bin/ls',arguments:['-1']}
  ])
  for (const op of operations) {
    assert.deepEqual(op.input,{type:'object',properties:{},additionalProperties:false})
    assert.deepEqual(op.effects,['read','execute'])
    assert.deepEqual(op.availability,['view','agent'])
    assert.ok(op.examples.some(value => /[一-龥]/u.test(value)))
    assert.ok(op.examples.some(value => /^[A-Z]/.test(value)))
    assert.equal(manifest.minAidesVersion,'0.8.3')
    assert.equal(op.connection,undefined)
  }
})

test('Only successful bounded output is a result. Empty directories are valid.', () => {
  for (const op of operations) {
    const {exitCode,output} = op.output.properties
    const accepted = value => exitCode.enum.includes(value.exitCode) &&
      typeof value.output === 'string' && Buffer.byteLength(value.output) <= output.maxLength
    assert.ok(accepted(results[op.id]))
    assert.ok(accepted({exitCode:0,output:''}))
    assert.ok(!accepted({exitCode:1,output:'permission denied'}))
    assert.ok(!accepted({exitCode:0,output:'x'.repeat(65537)}))
  }
})

test('Output formats only follow the corresponding explicit operation',()=>{
  const results=page.layout.filter(item=>item.type==='result')
  assert.deepEqual(results.map(item=>[item.action,item.columns.output.format]),[['show','path'],['list','lines']])
})

test('Chat selects only verified status from the two fixed receipts, without a replay action', () => {
  assert.deepEqual(page.chat, ['location', 'entries'].map(operation => ({
    mode: 'summary', connector: 'folder', operation, layout: 'text', fields: ['exitCode']
  })))
  for (const card of page.chat) {
    const op = operations.find(item => item.id === card.operation)
    assert.deepEqual(op.output.required, ['exitCode', 'output'])
    assert.deepEqual(op.output.properties.exitCode, {type:'integer', enum:[0]})
    assert.equal(op.output.additionalProperties, false)
    const action = page.actions.find(item => item.operation === op.id)
    const result = page.layout.find(item => item.type === 'result' && item.action === action.id)
    assert.deepEqual(result.fields, ['exitCode', 'output'])
    assert.equal(result.columns.exitCode.label, '@l10n:inspect.exitCode')
  }
  assert.ok(page.layout.some(node => node.type === 'text' && node.text === '@l10n:inspect.attribution'))
})


import { test } from 'node:test'
import assert from 'node:assert/strict'
import validateApplication from './validateApplication.js'

test('valid application should pass validation', () => {
  const result = validateApplication({
    company: 'Google',
    position: 'Software Engineer',
    status: 'Applied'
  })

  assert.equal(result.isValid, true)
  assert.deepEqual(result.errors, {})
})

test('missing company should fail validation', () => {
  const result = validateApplication({
    company: '',
    position: 'Developer'
  })

  assert.equal(result.isValid, false)
  assert.ok(result.errors.company)
})

test('missing position should fail validation', () => {
  const result = validateApplication({
    company: 'Google',
    position: ''
  })

  assert.equal(result.isValid, false)
  assert.ok(result.errors.position)
})

test('invalid status should fail validation', () => {
  const result = validateApplication({
    company: 'Google',
    position: 'Developer',
    status: 'Unknown'
  })

  assert.equal(result.isValid, false)
  assert.ok(result.errors.status)
})

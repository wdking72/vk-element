import { expect, test } from 'vitest'
test('common', () => {
  const name = 'vkelement'
  expect(1).toBe(1)
  expect(name).toBe('vkelement')
})
test('number', () => {
  expect(1).toBeLessThan(2)
  expect(3).toBeGreaterThan(2)
})
test('true or false', () => {
  expect(1).toBeTruthy()
  expect(0).toBeFalsy()
})
// toBe 是严格相等，对象报错（地址不同）； toEqual 是值相等

test('object', () => {
  expect({ name: 'vkelement' }).toEqual({ name: 'vkelement' })
})

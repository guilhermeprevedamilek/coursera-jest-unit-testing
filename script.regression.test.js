// Regression test for commit cb9a60b5 ("test: setup before and after the tests")
// That commit introduced the `isCity` helper and changed script.js to export
// `{ getPeople, isCity }` instead of the bare `getPeople` function.
//
// Before the fix, `require('./script')` returned the `getPeople` function
// directly, so destructuring `isCity` yielded `undefined` and any call to it
// threw "isCity is not a function". These tests lock in both the new export
// shape and the documented behaviour of `isCity`, so a regression that removes
// the helper (or reverts the module exports) fails here.

const { getPeople, isCity } = require('./script')

describe('regression cb9a60b5: script module exports', () => {
  test('exports getPeople as a function', () => {
    expect(typeof getPeople).toBe('function')
  })

  test('exports isCity as a function', () => {
    expect(typeof isCity).toBe('function')
  })
})

describe('regression cb9a60b5: isCity behaviour', () => {
  let db

  beforeEach(() => {
    db = ['Vienna', 'London', 'San Juan', 'Medllin']
  })

  afterEach(() => {
    db = []
  })

  test('returns true when the city is present in the db', () => {
    expect(isCity('Vienna', db)).toBe(true)
    expect(isCity('London', db)).toBe(true)
    expect(isCity('San Juan', db)).toBe(true)
  })

  test('returns false when the city is not present in the db', () => {
    expect(isCity('Paris', db)).toBe(false)
    expect(isCity('vienna', db)).toBe(false) // case sensitive
    expect(isCity('', db)).toBe(false)
  })

  test('returns false when the db is empty', () => {
    expect(isCity('Vienna', [])).toBe(false)
  })
})

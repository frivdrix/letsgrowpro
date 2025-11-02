import '@testing-library/jest-dom'
import { configure } from '@testing-library/react'

const originalWarn = console.warn
const originalError = console.error


const UNWANTED_WARNINGS = [
  'Warning: `ReactDOMTestUtils.act` is deprecated in
]

console.warn = (...args) => {
  if (typeof args[0] === 'string' && UNWANTED_WARNINGS
    return
  }
  originalWarn.call(console, ...args)
}

console.error = (...args) => {
  if (typeof args[0] === 'string' && UNWANTED_WARNINGS
    return
  }
  originalError.call(console, ...args)
}
configure({ 
  testIdAttribute: 'data-testid',
})



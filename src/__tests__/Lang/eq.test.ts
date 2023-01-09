import { eq } from '../../Lang'

const object = { a: 1 }
const other = { a: 1 }

console.log(eq(object, object))
// => true

console.log(eq(object, other))
// => false

console.log(eq('a', 'a'))
// => true

console.log(eq('a', Object('a')))
// => false

console.log(eq(NaN, NaN))
// => true

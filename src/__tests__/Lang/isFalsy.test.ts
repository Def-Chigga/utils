import { isFalsy } from '../../Lang'

console.log(isFalsy(false))
console.log(isFalsy(0))
console.log(isFalsy(-0))
console.log(isFalsy(0n))
console.log(isFalsy(''))
console.log(isFalsy(``))
console.log(isFalsy(null))
console.log(isFalsy(undefined))
console.log(isFalsy(NaN))

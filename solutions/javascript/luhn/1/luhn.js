//
// This is only a SKELETON file for the 'Luhn' exercise. It's been provided as a
// convenience to get you started writing code faster.
//

export const valid = (input) => {
  const numAndSpaceReg = /^[\d\s]+$/
  const number = input.replace(/\s/g, '').split('').reverse()
  if (!numAndSpaceReg.test(input) || number.length < 2) {
    return false
  }
  const sumAllDigits = number.map((num, index) => {
    return (index > 0 && index % 2 !== 0) ? num * 2 : Number(num)
  }).reduce((sum, digit) => {
    return digit > 9 ? sum += digit - 9 : sum += digit
  }, 0)
  return sumAllDigits % 10 === 0
};
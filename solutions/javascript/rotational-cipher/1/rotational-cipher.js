//
// This is only a SKELETON file for the 'Rotational Cipher' exercise. It's been provided as a
// convenience to get you started writing code faster.
//

export const rotate = (input, shift) => {
  let result = ""
  for (let char of input) {
    result += shiftLetter(char, shift)
  }
  return result
};

function shiftLetter(letter, shift) {
  const lowerAlphabet = 'abcdefghijklmnopqrstuvwxyz'
  const upperAlphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
  let character = lowerAlphabet.indexOf(letter)
  if (character !== -1) {
    return lowerAlphabet[(character + shift) % 26]
  }

  character = upperAlphabet.indexOf(letter)
  if (character !== -1) {
    return upperAlphabet[(character + shift) % 26]
  }
  return letter
}
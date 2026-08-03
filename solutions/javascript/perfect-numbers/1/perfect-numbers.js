//
// This is only a SKELETON file for the 'Perfect Numbers' exercise. It's been provided as a
// convenience to get you started writing code faster.
//

export const classify = (number) => {
  if (number < 1) {
    throw new Error('Classification is only possible for natural numbers.')
  }
  let sum = 0
  for (let i = number / 2; i > 0; i--) {
    if (number % i === 0) {
      sum += i
    }
  }
  return number < sum ? 'abundant' : number > sum ? 'deficient' : 'perfect'
};

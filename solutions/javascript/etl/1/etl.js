//
// This is only a SKELETON file for the 'ETL' exercise. It's been provided as a
// convenience to get you started writing code faster.
//

export const transform = (legacyScores) => {
  const scores = {}
  Object.keys(legacyScores).forEach((points) => {
    legacyScores[points].forEach((letter) => {
      scores[letter.toLowerCase()] = +points
    })
  })
  return scores
};

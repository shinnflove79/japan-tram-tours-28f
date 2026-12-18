import trip from './enodenRailTrip.json'

const { fares } = trip
export const enodenTripFares = {
  direct: [fares.kamakuraHase, fares.haseEnoshima, fares.enoshimaFujisawa],
  extension: [fares.kamakuraHase, fares.haseEnoshima, fares.enoshimaShichiri, fares.shichiriKamakura],
}

export const enodenVisitCosts = {
  direct: enodenTripFares.direct.reduce((total, fare) => total + fare, 0) + fares.buddha + fares.hasedera,
  extension: fares.dayPass + fares.buddha + fares.hasedera,
}

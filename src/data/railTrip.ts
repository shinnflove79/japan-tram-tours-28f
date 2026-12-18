import trip from './hakoneRailTrip.json'
export const hakoneRailTrip = trip
export const hakoneRailFares = {
  direct: trip.fares.baseEachWay * 2,
  viaGora: trip.fares.baseEachWay + trip.fares.goraExtra + trip.fares.goraBack,
}

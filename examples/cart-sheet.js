import Path from '../lib/path/index.js'

function sheet(from, to, floor, topology) {
  if (typeof Path.routeCost !== 'function') return 'route missing'
  const passable = (x, y) => Object.prototype.hasOwnProperty.call(floor, x + ',' + y)
  const cost = (x, y) => floor[x + ',' + y]
  return Path.routeCost(from[0], from[1], to[0], to[1], passable, cost, topology)
}

const hall = { '0,0': 1, '1,0': 1, '2,0': 1, '3,0': 1 }
const mud = {
  '0,0': 1, '1,0': 1, '2,0': 5, '3,0': 5, '4,0': 1, '5,0': 1,
  '0,1': 1, '1,1': 1, '2,1': 1, '3,1': 1, '4,1': 1, '5,1': 1
}
const notch = {
  '0,0': 1, '1,1': 1,
  '0,-1': 1, '1,-1': 1, '2,-1': 1,
  '2,0': 1, '2,1': 1
}
const skew = { '0,0': 1, '1,0': 1, '0,1': 1, '1,1': 1 }

const hallLine = sheet([0, 0], [3, 0], hall, 4)
const mudLine = sheet([0, 0], [5, 0], mud, 4)
const notchLine = sheet([0, 0], [1, 1], notch, 8)
const skewLine = sheet([0, 0], [1, 1], skew, 8)
console.log('hall', hallLine)
console.log('mud', mudLine)
console.log('notch', notchLine)
console.log('skew', skewLine)
if ([hallLine, mudLine, notchLine, skewLine].some((line) => String(line).includes('route missing'))) console.log('route missing')

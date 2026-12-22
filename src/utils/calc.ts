// The maths behind the calculator pages, kept apart from the screens so it can be checked on its own

// Money is worked out in cents. Each share is rounded up so the group never pays short.
export const splitBill = (bill: number, tipPercent: number, people: number, roundUp = false) => {
  const billCents = Math.round(Math.max(0, bill) * 100)
  const tipCents = Math.round(billCents * Math.max(0, tipPercent) / 100)
  const totalCents = billCents + tipCents
  const count = Math.max(1, Math.floor(people))
  let shareCents = Math.ceil(totalCents / count)
  if (roundUp) shareCents = Math.ceil(shareCents / 100) * 100
  return {
    tip: tipCents / 100,
    total: totalCents / 100,
    perPerson: shareCents / 100,
    extra: (shareCents * count - totalCents) / 100
  }
}

// Score needed on the final. Rounded up to one decimal so it never falls just short.
export const neededOnFinal = (current: number, target: number, weight: number) => {
  const w = weight / 100
  return Math.ceil(((target - current * (1 - w)) / w) * 10 - 1e-6) / 10
}

export const courseGrade = (current: number, finalScore: number, weight: number) => {
  const w = weight / 100
  return Math.round((current * (1 - w) + finalScore * w) * 10) / 10
}

// Nether portals use one block in the Nether for every eight in the Overworld, on X and Z only
export const convertPortal = (x: number, z: number, from: 'overworld' | 'nether') =>
  from === 'overworld'
    ? { x: Math.floor(x / 8), z: Math.floor(z / 8) }
    : { x: Math.floor(x) * 8, z: Math.floor(z) * 8 }

// How far (in blocks) the game looks for an existing portal in the dimension you arrive in
export const portalSearchRadius = (edition: 'java' | 'bedrock', arrivingIn: 'overworld' | 'nether') =>
  edition === 'java' && arrivingIn === 'nether' ? 16 : 128

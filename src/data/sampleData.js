const analysisYears = Array.from({ length: 35 }, (_, index) => 1990 + index)

const monthLabels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const regions = ['Taiwan', 'Arizona', 'Oregon', 'Japan']
const companies = ['TSMC', 'Intel']

const round = value => Math.round(value)
const clamp = (value, min, max) => Math.max(min, Math.min(max, value))

const rainfallFactors = {
  Taiwan: [0.78, 0.72, 0.68, 0.8, 1.05, 1.24, 1.28, 1.18, 0.98, 0.84, 0.74, 0.7],
  Arizona: [0.46, 0.42, 0.39, 0.35, 0.31, 0.26, 0.25, 0.27, 0.3, 0.34, 0.39, 0.44],
  Oregon: [0.95, 0.88, 0.82, 0.76, 0.72, 0.68, 0.64, 0.66, 0.7, 0.78, 0.88, 0.94],
  Japan: [0.88, 0.82, 0.77, 0.8, 0.94, 1.08, 1.12, 1.03, 0.92, 0.87, 0.84, 0.86],
}

const monthlyBase = {
  Taiwan: 190,
  Arizona: 34,
  Oregon: 112,
  Japan: 138,
}

export const rainfallData = analysisYears.map(year => {
  const t = year - 1990
  const trend = 1 - t * 0.0022
  const cycle = Math.sin(t / 2.8) * 0.08 + Math.cos(t / 6.1) * 0.05

  const regionSeries = Object.fromEntries(
    regions.map(region => {
      const annual = clamp(
        monthlyBase[region] * 12 * trend * (1 + cycle) + (region === 'Taiwan' ? 90 : region === 'Arizona' ? -10 : region === 'Oregon' ? 36 : 58),
        12,
        3200,
      )

      const monthly = monthLabels.map((_, monthIndex) => {
        const monthlyCycle = 1 + Math.sin((monthIndex / 12) * Math.PI * 2 + t / 4.2) * 0.18
        return round((annual / 12) * rainfallFactors[region][monthIndex] * monthlyCycle)
      })

      return [region, { annual: round(annual), monthly }]
    }),
  )

  return {
    year,
    ...regionSeries,
  }
})

export const waterConsumptionData = analysisYears.map(year => {
  const t = year - 1990
  const techCycle = Math.sin(t / 4.8) * 0.04 + Math.cos(t / 9.5) * 0.03
  const tsmcWater = clamp(220 + t * 18.2 + t * t * 0.09 + tsmcAdjustment(t) + techCycle * 110, 180, 1900)
  const intelWater = clamp(180 + t * 11.3 + t * t * 0.05 + intelAdjustment(t) + techCycle * 75, 150, 1300)

  // Realistic recycling / conservation rates (expressed as fractions)
  // TSMC: stabilizes around ~85-90%
  // Intel: trends toward >100% equivalent (conservation + restoration)
  const tsmcRecycleRate = clamp(0.84 + Math.min(t, 34) * 0.0012 + Math.sin(t / 5.5) * 0.007, 0.82, 0.9)
  const intelRecycleRate = clamp(0.9 + Math.min(t, 34) * 0.002 + Math.cos(t / 6.2) * 0.01, 0.88, 1.15)

  return {
    year,
    TSMC: round(tsmcWater),
    Intel: round(intelWater),
    TSMCRecycleRate: Number((tsmcRecycleRate * 100).toFixed(1)),
    IntelRecycleRate: Number((intelRecycleRate * 100).toFixed(1)),
  }
})

export const marketEconomyData = analysisYears.map(year => {
  const t = year - 1990
  const cycle = Math.sin(t / 2.4) * 8 + Math.cos(t / 7.2) * 5
  const shock = year === 2001 ? -8 : year === 2008 ? -14 : year === 2020 ? 10 : year === 2022 ? -12 : 0

  const marketIndex = round(100 + t * 4.8 + cycle + shock)
  const priceIndex = Number((1.2 + t * 0.058 + Math.sin(t / 3.1) * 0.12 + shock * 0.02).toFixed(2))
  const supplyDemandGap = Number((8 + Math.sin(t / 2.2) * 3.4 + Math.cos(t / 6.1) * 1.8 + shock * 0.3).toFixed(1))
  const economicDependency = round(42 + t * 1.45 + Math.sin(t / 4.4) * 6 + Math.max(0, shock * -0.5))

  return {
    year,
    marketIndex,
    priceIndex,
    supplyDemandGap,
    economicDependency,
  }
})

export const waterStressRegions = [
  { region: 'Taiwan', stress: 78, reservoirDependency: 86, drought: 'High', x: 69, y: 42 },
  { region: 'Arizona', stress: 91, reservoirDependency: 94, drought: 'Critical', x: 21, y: 53 },
  { region: 'Oregon', stress: 43, reservoirDependency: 38, drought: 'Moderate', x: 17, y: 37 },
  { region: 'Japan', stress: 66, reservoirDependency: 61, drought: 'Elevated', x: 82, y: 40 },
  { region: 'South Korea', stress: 58, reservoirDependency: 55, drought: 'Elevated', x: 77, y: 37 },
  { region: 'Singapore', stress: 72, reservoirDependency: 79, drought: 'High', x: 73, y: 62 },
]

export const supplyReductionData = analysisYears.map(year => {
  const t = year - 1990
  const cycle = Math.sin(t / 4.1) * 4.4 + Math.cos(t / 8.2) * 2.1
  const extraCost = clamp(18 + t * 6.5 + t * t * 0.08 + cycle + (year >= 2020 ? (year - 2019) * 2.8 : 0), 14, 420)
  const shortageRisk = clamp(12 + t * 1.8 + cycle * 1.5 + (year >= 2020 ? 8 : 0), 8, 96)
  const priceIncrease = Number((0.8 + t * 0.045 + cycle * 0.02).toFixed(2))

  return {
    year,
    extraCost: round(extraCost),
    shortageRisk: round(shortageRisk),
    priceIncrease,
  }
})

export const years = analysisYears
export const monthNames = monthLabels
export const regionNames = regions
export const companyNames = companies

function tsmcAdjustment(t){
  return t > 15 ? t * 4.2 : t * 2.8
}

function intelAdjustment(t){
  return t > 18 ? t * 2.1 : t * 1.8
}

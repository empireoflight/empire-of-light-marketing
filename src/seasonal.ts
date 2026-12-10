/** The holiday snow stops at the start of January (Pacific). Delete this file and the snow in HomePage.tsx when you no longer want it at all. */
const SNOW_ENDS = Date.parse('2027-01-01T00:00:00-08:00')

export const isSnowSeason = () => Date.now() < SNOW_ENDS

// The board keeps its 20 rows, even in saves from the longer campaign.
export const lastWave = 60
export const prismWave = wave => wave>0 && wave%(wave>lastWave ? 20 : 10)===0

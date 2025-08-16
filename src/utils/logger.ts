export const logger = {
    info: (mdg: string) => console.log(`\x1b[32m[INFO]\x1b[0m ${mdg}`),
    error: (mdg: string) => console.error(`\x1b[31m[ERROR]\x1b[0m ${mdg}`)
}
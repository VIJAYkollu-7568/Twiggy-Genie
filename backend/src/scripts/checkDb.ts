import 'dotenv/config'
import { PrismaClient } from '@prisma/client'

// Connection probe: exits 0 with a row count when the database answers,
// exits 1 with the Prisma error code/message when it does not.

const prisma = new PrismaClient()

async function main(): Promise<void> {
  const result = await prisma.$queryRaw<{ tables: bigint }[]>`
    SELECT COUNT(*)::bigint AS tables
    FROM information_schema.tables
    WHERE table_schema = 'public'
  `
  const tables = Number(result[0]?.tables ?? 0)
  console.log(
    `[db-check] connected; public schema reports ${tables} table(s)`
  )
}

main()
  .catch((error: unknown) => {
    const code = (error as { code?: string }).code ?? 'UNKNOWN'
    const message = (error as { message?: string }).message ?? String(error)
    console.error(`[db-check] connection failed (${code}): ${message}`)
    process.exitCode = 1
  })
  .finally(() => {
    void prisma.$disconnect()
  })

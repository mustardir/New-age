import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

async function main() {
  console.log('Seeding investment packages...')
  
  const packages = [
    {
      name: 'Conservative',
      description: 'Low-risk treasury and bond allocation.',
      minAmount: 100,
      apy: 4.5,
      riskLevel: 'LOW',
      allocation: JSON.stringify({ "TBILLS": 80, "USDC": 20 }),
    },
    {
      name: 'Balanced',
      description: 'Moderate risk with mixed crypto and index funds.',
      minAmount: 500,
      apy: 8.2,
      riskLevel: 'MEDIUM',
      allocation: JSON.stringify({ "BTC": 30, "ETH": 20, "STOCKS": 50 }),
    },
    {
      name: 'Aggressive Crypto',
      description: 'High-risk yield farming and leveraged crypto assets.',
      minAmount: 1000,
      apy: 15.4,
      riskLevel: 'HIGH',
      allocation: JSON.stringify({ "ETH": 40, "SOL": 30, "DEFI": 30 }),
    }
  ]

  for (const pkg of packages) {
    await prisma.investmentPackage.upsert({
      where: { id: pkg.name.toLowerCase().replace(' ', '-') },
      update: {},
      create: {
        id: pkg.name.toLowerCase().replace(' ', '-'),
        ...pkg
      }
    })
  }

  console.log('Seed completed successfully.')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })

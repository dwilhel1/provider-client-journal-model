import "dotenv/config";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "./generated/prisma/client";

const adapter = new PrismaBetterSqlite3({ url: "file:./dev.db" });
const prisma = new PrismaClient({ adapter });

async function main() {
    // Query 1: All clients for a given provider
    const providerWithClients = await prisma.provider.findFirst({
        where: { name: "Alice Smith" },
        include: {
            clients: { include: { client: true } },
        },
    });
    console.log("1. Alice's clients:", providerWithClients?.clients.map(pc => pc.client.name));

    // Query 2: All providers for a given client
    const clientWithProviders = await prisma.client.findFirst({
        where: { name: "Carol White" },
        include: {
            providers: { include: { provider: true } },
        },
    });
    console.log("2. Carol's providers:", clientWithProviders?.providers.map(pc => pc.provider.name));

    // Query 3: All journal entries for a given client, sorted by date
    const clientJournalEntries = await prisma.journalEntry.findMany({
        where: { client: { name: "Carol White" } },
        orderBy: { createdAt: "asc" },
    });
    console.log("3. Carol's journal entries:", clientJournalEntries.map(e => e.text));

    // Query 4: All journal entries across all clients of a given provider, sorted by date
    const providerJournalEntries = await prisma.journalEntry.findMany({
        where: {
            client: {
                providers: {
                    some: { provider: { name: "Alice Smith" } },
                },
            },
        },
        orderBy: { createdAt: "asc" },
        include: { client: true },
    });
    console.log("4. Journal entries across Alice's clients:");
    providerJournalEntries.forEach(e => console.log(`   [${e.client.name}] ${e.text}`));
}

main()
    .catch(console.error)
    .finally(() => prisma.$disconnect());
import "dotenv/config";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "./generated/prisma/client";

const adapter = new PrismaBetterSqlite3({ url: "file:./dev.db" });
const prisma = new PrismaClient({ adapter });

async function main() {
    // Create providers
    const alice = await prisma.provider.create({
        data: { name: "Alice Smith", email: "alice@healthie.com" },
    });

    const bob = await prisma.provider.create({
        data: { name: "Bob Jones", email: "bob@healthie.com" },
    });

    // Create clients
    const carol = await prisma.client.create({
        data: { name: "Carol White", email: "carol@example.com" },
    });

    const dave = await prisma.client.create({
        data: { name: "Dave Brown", email: "dave@example.com" },
    });

    // Enroll clients with providers (with plans)
    await prisma.providerClient.createMany({
        data: [
            { providerId: alice.id, clientId: carol.id, plan: "premium" },
            { providerId: alice.id, clientId: dave.id, plan: "basic" },
            { providerId: bob.id, clientId: carol.id, plan: "basic" }, // Carol has two providers
        ],
    });

    // Create journal entries
    await prisma.journalEntry.createMany({
        data: [
            { clientId: carol.id, text: "Feeling great today, stuck to my meal plan." },
            { clientId: carol.id, text: "Struggled a bit but got back on track." },
            { clientId: dave.id, text: "First journal entry, excited to start!" },
        ],
    });

    console.log("Seed complete!");
}

main()
    .catch(console.error)
    .finally(() => prisma.$disconnect());

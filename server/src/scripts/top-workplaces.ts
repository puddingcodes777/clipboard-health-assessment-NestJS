import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

interface Result { name: string; shifts: number }

async function main() {
    const rows = await prisma.shift.groupBy({
        by: ["workplaceId"],
        where: { cancelledAt: null, workplace: { is: { status: 0 } } },
        _count: { id: true },
        orderBy: { _count: { id: "desc" } },
        take: 3,
    });

    const result: Result[] = [];

    for (const r of rows) {
        const workplace = await prisma.workplace.findUnique({ where: { id: r.workplaceId } });
        if (!workplace) continue;
        result.push({ name: workplace.name, shifts: r._count.id });
    }

    console.log(JSON.stringify(result, null, 2));
}

main()
    .then(async () => {
        await prisma.$disconnect();
        process.exit(0);
    })
    .catch(async (error) => {
        console.error(error);
        await prisma.$disconnect();
        process.exit(1);
    });

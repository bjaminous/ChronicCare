import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    const userCount = await prisma.user.count();
    const patientCount = await prisma.patient.count();
    const medecinCount = await prisma.medecin.count();
    const specificMedecin = await prisma.medecin.findFirst({
        include: {
            user: true,
            patients: true
        }
    });

    console.log('--- DATABASE DIAGNOSIS ---');
    console.log(`Total Users: ${userCount}`);
    console.log(`Total Patients: ${patientCount}`);
    console.log(`Total Medecins: ${medecinCount}`);

    if (specificMedecin) {
        console.log(`Example Medecin: ${specificMedecin.user.firstName} ${specificMedecin.user.lastName} (ID: ${specificMedecin.id})`);
        console.log(`Assigned Patients to this Medecin: ${specificMedecin.patients.length}`);
    }

    const unassignedPatients = await prisma.patient.count({
        where: { assignedMedecinId: null }
    });
    console.log(`Unassigned Patients: ${unassignedPatients}`);

    const allPatients = await prisma.patient.findMany({
        include: { user: true }
    });
    console.log('Patients List:');
    allPatients.forEach(p => {
        console.log(`- ${p.user.firstName} ${p.user.lastName} (Assigned to Medecin ID: ${p.assignedMedecinId})`);
    });
}

main()
    .catch(e => console.error(e))
    .finally(() => prisma.$disconnect());

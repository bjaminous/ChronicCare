import prisma from './src/config/database';
import { Role } from '@prisma/client';

async function main() {
  const users = await prisma.user.count();
  const patients = await prisma.user.count({ where: { role: Role.PATIENT } });
  const medecins = await prisma.user.count({ where: { role: Role.MEDECIN } });
  
  console.log(`Total: ${users}`);
  console.log(`Patients: ${patients}`);
  console.log(`Medecins: ${medecins}`);
}

main();

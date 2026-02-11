import { prisma } from './db';
import type { Pet, PetProfile } from '@/types/index';

export async function getPetsByUserId(userId: string): Promise<Pet[]> {
  const pets = await prisma.pet.findMany({
    where: { userId },
  });

  return pets;
}

export async function getPetById(petId: string): Promise<Pet | null> {
  const pet = await prisma.pet.findUnique({
    where: { id: petId },
  });

  return pet;
}

export async function createPet(
  userId: string,
  data: PetProfile
): Promise<Pet> {
  const pet = await prisma.pet.create({
    data: {
      userId,
      ...data,
    },
  });

  return pet;
}

export async function updatePet(
  petId: string,
  data: Partial<PetProfile>
): Promise<Pet> {
  const pet = await prisma.pet.update({
    where: { id: petId },
    data,
  });

  return pet;
}

export async function deletePet(petId: string): Promise<void> {
  await prisma.pet.delete({
    where: { id: petId },
  });
}

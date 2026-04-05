import { prisma } from '../prismaClient'

export type CreateUsuarioInput = {
  nome: string
  email: string
  senha: string
}

async function create(data: CreateUsuarioInput) {
  return prisma.usuario.create({ data })
}

async function getByEmail(email: string) {
  return prisma.usuario.findUnique({ where: { email } })
}

async function getById(id: number) {
  return prisma.usuario.findUnique({ where: { id } })
}

export const usuariosRepository = {
  create,
  getByEmail,
  getById,
}


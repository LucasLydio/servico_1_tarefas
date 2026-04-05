import { prisma } from '../prismaClient'

export type CreateTarefaInput = {
  titulo: string
  usuarioId: number
}

async function create(data: CreateTarefaInput) {
  return prisma.tarefa.create({ data })
}

async function listByUsuarioId(usuarioId: number) {
  return prisma.tarefa.findMany({
    where: { usuarioId },
    orderBy: { id: 'desc' },
  })
}

async function getByIdAndUsuarioId(id: number, usuarioId: number) {
  return prisma.tarefa.findFirst({ where: { id, usuarioId } })
}

async function markConcluida(id: number, usuarioId: number) {
  return prisma.tarefa.updateMany({
    where: { id, usuarioId },
    data: { concluida: true },
  })
}

export const tarefasRepository = {
  create,
  listByUsuarioId,
  getByIdAndUsuarioId,
  markConcluida,
}


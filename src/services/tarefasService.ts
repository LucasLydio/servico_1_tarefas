import { AppError } from '../utils/AppError'
import { tarefasRepository } from '../repositories/tarefasRepository'

export type CreateTarefaDto = {
  titulo: string
}

async function create(usuarioId: number, dto: CreateTarefaDto) {
  if (!dto.titulo || !dto.titulo.trim()) throw new AppError('titulo é obrigatório', 400)
  return tarefasRepository.create({ titulo: dto.titulo.trim(), usuarioId })
}

async function list(usuarioId: number) {
  return tarefasRepository.listByUsuarioId(usuarioId)
}

async function concluir(usuarioId: number, tarefaId: number) {
  const result = await tarefasRepository.markConcluida(tarefaId, usuarioId)
  if (result.count === 0) throw new AppError('Tarefa não encontrada', 404)
  const tarefa = await tarefasRepository.getByIdAndUsuarioId(tarefaId, usuarioId)
  if (!tarefa) throw new AppError('Tarefa não encontrada', 404)
  return tarefa
}

export const tarefasService = {
  create,
  list,
  concluir,
}


import { Response } from 'express'
import { AuthenticatedRequest } from '../middlewares/auth'
import { tarefasService } from '../services/tarefasService'

export class TarefasController {
  async create(req: AuthenticatedRequest, res: Response): Promise<Response> {
    const { titulo } = req.body ?? {}
    const tarefa = await tarefasService.create(req.user.id, { titulo })
    return res.status(201).json({ success: true, data: tarefa })
  }

  async list(req: AuthenticatedRequest, res: Response): Promise<Response> {
    const tarefas = await tarefasService.list(req.user.id)
    return res.status(200).json({ success: true, data: tarefas })
  }

  async concluir(req: AuthenticatedRequest, res: Response): Promise<Response> {
    const tarefaId = Number(req.params.id)
    if (!Number.isInteger(tarefaId) || tarefaId <= 0) return res.status(400).json({ message: 'id inválido' })

    const tarefa = await tarefasService.concluir(req.user.id, tarefaId)
    return res.status(200).json({ success: true, data: tarefa })
  }
}

export default new TarefasController()


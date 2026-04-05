import { Router } from 'express'

import { requireAuth } from '../middlewares/auth'
import TarefasController from '../controllers/tarefasController'
import { asyncHandler } from '../utils/asyncHandler'

const router = Router()

router.use(requireAuth)

router.post('/', asyncHandler(TarefasController.create))
router.get('/', asyncHandler(TarefasController.list))
router.patch('/:id/concluir', asyncHandler(TarefasController.concluir))

export default router


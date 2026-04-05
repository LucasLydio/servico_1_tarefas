import { Request, Response } from 'express'
import { authService } from '../services/authService'

export class AuthController {
  async register(req: Request, res: Response): Promise<Response> {
    const { nome, email, senha } = req.body ?? {}
    const user = await authService.register({ nome, email, senha })
    return res.status(201).json({ success: true, data: user })
  }

  async login(req: Request, res: Response): Promise<Response> {
    const { email, senha } = req.body ?? {}
    const result = await authService.login({ email, senha })
    return res.status(200).json({ success: true, data: result })
  }
}

export default new AuthController()


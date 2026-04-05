import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

import { AppError } from '../utils/AppError'
import { usuariosRepository } from '../repositories/usuariosRepository'
import { requireEnv } from '../config/env'

export type RegisterInput = {
  nome: string
  email: string
  senha: string
}

export type LoginInput = {
  email: string
  senha: string
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0
}

function isValidEmail(value: string) {
  return value.includes('@') && value.includes('.')
}

async function register(input: RegisterInput) {
  if (!isNonEmptyString(input?.nome)) throw new AppError('nome é obrigatório', 400)
  if (!isNonEmptyString(input?.email)) throw new AppError('email é obrigatório', 400)
  const email = input.email.trim().toLowerCase()
  if (!isValidEmail(email)) throw new AppError('email inválido', 400)
  if (!isNonEmptyString(input?.senha)) throw new AppError('senha é obrigatória', 400)

  const existing = await usuariosRepository.getByEmail(email)
  if (existing) throw new AppError('Email já cadastrado', 409)

  const senhaHash = await bcrypt.hash(input.senha, 10)
  const user = await usuariosRepository.create({
    nome: input.nome,
    email,
    senha: senhaHash,
  })

  return { id: user.id, nome: user.nome, email: user.email }
}

async function login(input: LoginInput) {
  if (!isNonEmptyString(input?.email)) throw new AppError('email é obrigatório', 400)
  if (!isNonEmptyString(input?.senha)) throw new AppError('senha é obrigatória', 400)

  const email = input.email.trim().toLowerCase()
  const user = await usuariosRepository.getByEmail(email)
  if (!user) throw new AppError('Credenciais inválidas', 401)

  const ok = await bcrypt.compare(input.senha, user.senha)
  if (!ok) throw new AppError('Credenciais inválidas', 401)

  const token = jwt.sign({}, requireEnv('JWT_SECRET'), {
    subject: String(user.id),
    expiresIn: '1d',
  })

  return { token }
}

export const authService = {
  register,
  login,
}

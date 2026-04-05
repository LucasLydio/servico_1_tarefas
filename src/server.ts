import './config/env'

import express from 'express'
import corsMiddleware from './adapters/http/cors'
import { errorHandler } from './middlewares/errorHandler'
import authRouter from './routes/auth'
import tarefasRouter from './routes/tarefas'

const app = express()
app.use(express.json())
app.use(corsMiddleware)
app.options('*', corsMiddleware)

app.get('/health', (_req, res) => res.status(200).json({ ok: true }))

app.use('/auth', authRouter)
app.use('/tarefas', tarefasRouter)

app.use(errorHandler)

if (require.main === module) {
  const port = Number(process.env.PORT ?? 3001)
  app.listen(port, () => {
    console.log(`API listening on http://localhost:${port}`)
  })
}

export default app


import { config } from '@keystone-6/core'
import { lists } from './schema'
import { withAuth, session } from './auth'
import { env } from './config/env'

export default withAuth(
  config({
    ui: { isDisabled: true },
    db: {
      provider: 'postgresql',
      url: env.DATABASE_URL,
    },
    lists,
    session,
    server: {
      cors: {
        origin: [env.FRONTEND_URL],
        credential: true
      }
    }
  })
)

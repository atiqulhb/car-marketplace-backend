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
    storage: {
      images: {
        kind: 'local',
        type: 'image',
        generateUrl: path => `http://localhost:3000/images${path}`,
        serverRoute: {
          path: '/images',
        },
        storagePath: 'public/images',
      }
    },
    server: {
      cors: {
        origin: ['http://localhost:3001'],
        credential: true
      }
    }
  })
)

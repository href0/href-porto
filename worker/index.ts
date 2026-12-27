import { EmailMessage } from 'cloudflare:email'
import type { WorkerEnv } from './env'
import { handleContact } from './contact'

export default {
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    const url = new URL(request.url)
    if (url.pathname === '/api/contact') {
      const sender = env.SEND_EMAIL
      return handleContact(request, env, sender ? async (from, to, mime) => {
        await sender.send(new EmailMessage(from, to, mime))
      } : undefined)
    }
    return env.ASSETS.fetch(request)
  },
}

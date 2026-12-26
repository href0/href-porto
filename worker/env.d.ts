import type { EmailMessage } from 'cloudflare:email'

export interface SendEmailBinding {
  send(message: EmailMessage): Promise<void>
}

export interface AssetsFetcher {
  fetch(request: Request | string): Promise<Response>
}

export interface WorkerEnv {
  ASSETS: AssetsFetcher
  SEND_EMAIL?: SendEmailBinding
  CONTACT_DESTINATION_EMAIL?: string
}

interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> }
}

export default {
  fetch(request: Request, env: Env) {
    if (new URL(request.url).pathname.startsWith('/api/')) {
      return new Response(null, { status: 410 })
    }
    return env.ASSETS.fetch(request)
  },
}

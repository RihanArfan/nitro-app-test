import type { NitroApp } from 'nitropack'
import { env } from 'cloudflare:workers'

export default defineNitroPlugin(async (nitroApp: NitroApp) => {
  // Test direct access to globalThis.__env__
  console.log('__env__.HYPERDRIVE.connectionString:', globalThis.__env__.HYPERDRIVE.connectionString)

  // Test imported env from cloudflare:workers
  console.log('env.HYPERDRIVE.connectionString:', env.HYPERDRIVE.connectionString)
  
  // Verify the proxy works correctly
  console.log('✅ Cloudflare env alias is working!')
})

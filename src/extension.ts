import { exec } from 'node:child_process'
import { promisify } from 'node:util'
import {
  type ExtensionContext,
  LanguageClient,
  type LanguageClientOptions,
  type ServerOptions,
  services,
  window,
  workspace,
} from 'coc.nvim'

const execAsync = promisify(exec)

interface SourceKitConfig {
  enable: boolean
  commandPath: string
  toolchainPath: string
  sdkPath: string
  sdk: string
  targetArch: string
  args: string[]
  env: Record<string, string>
}

async function which(bin: string): Promise<string | undefined> {
  const cmd = process.platform === 'win32' ? `where ${bin}` : `command -v ${bin}`
  try {
    const { stdout } = await execAsync(cmd)
    return stdout
      .split(/\r?\n/)
      .find((l) => l.trim().length > 0)
      ?.trim()
  } catch {
    return undefined
  }
}

async function resolveCommandPath(configured: string): Promise<string | undefined> {
  if (configured) return configured

  if (process.platform === 'darwin') {
    try {
      const { stdout } = await execAsync('xcrun --find sourcekit-lsp')
      const found = stdout.trim()
      if (found) return found
    } catch {
      // fall through to PATH lookup
    }
  }

  return which('sourcekit-lsp')
}

async function resolveSdkPath(sdk: string): Promise<string | undefined> {
  try {
    const { stdout } = await execAsync(`xcrun --sdk ${sdk} --show-sdk-path`)
    return stdout.trim() || undefined
  } catch {
    return undefined
  }
}

export async function activate(context: ExtensionContext): Promise<void> {
  const config = workspace
    .getConfiguration()
    .get<SourceKitConfig>('sourcekit', {} as SourceKitConfig)

  if (config.enable === false) return

  const commandPath = await resolveCommandPath(config.commandPath)
  if (!commandPath) {
    void window.showErrorMessage(
      'Cannot find sourcekit-lsp. Install Xcode 11.4+ or a Swift toolchain, or set `sourcekit.commandPath` in your coc-config.',
    )
    return
  }

  const args: string[] = []

  if (config.sdkPath) {
    args.push('-Xswiftc', '-sdk', '-Xswiftc', config.sdkPath)
  } else if (config.sdk) {
    const computed = await resolveSdkPath(config.sdk)
    if (computed) {
      args.push('-Xswiftc', '-sdk', '-Xswiftc', computed)
    } else {
      void window.showWarningMessage(
        `Cannot find SDK path for '${config.sdk}'. Change 'sourcekit.sdk' or set 'sourcekit.sdkPath' in your coc-config.`,
      )
    }
  }

  if (config.targetArch) {
    args.push('-Xswiftc', '-target', '-Xswiftc', config.targetArch)
  }

  if (Array.isArray(config.args) && config.args.length > 0) {
    args.push(...config.args)
  }

  const env: Record<string, string> = { ...config.env }
  if (config.toolchainPath && !env.SOURCEKIT_TOOLCHAIN_PATH) {
    env.SOURCEKIT_TOOLCHAIN_PATH = config.toolchainPath
  }

  const serverOptions: ServerOptions = {
    command: commandPath,
    args,
    options: { env: { ...process.env, ...env } },
  }

  const clientOptions: LanguageClientOptions = {
    documentSelector: ['swift'],
  }

  const client = new LanguageClient('sourcekit', 'sourcekit', serverOptions, clientOptions)

  context.subscriptions.push(services.registerLanguageClient(client))
}

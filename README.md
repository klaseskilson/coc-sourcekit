# coc-sourcekit

[sourcekit-lsp] extension for [coc.nvim] — Swift language support in Vim/Neovim.

[coc.nvim]: https://github.com/neoclide/coc.nvim
[sourcekit-lsp]: https://github.com/swiftlang/sourcekit-lsp

## Requirements

- Neovim or Vim with [coc.nvim] installed.
- A Swift toolchain that ships `sourcekit-lsp`:
  - macOS: Xcode 11.4+ or [Swiftly]/swift.org toolchain.
  - Linux: a [swift.org] toolchain (Swift 5.6+ recommended).
- Node.js 20+ (required by recent coc.nvim).

[Swiftly]: https://www.swift.org/install/
[swift.org]: https://www.swift.org/install/

## Install

In Vim or Neovim:

```vim
:CocInstall coc-sourcekit
```

On macOS the extension auto-discovers `sourcekit-lsp` via `xcrun --find sourcekit-lsp`. Elsewhere it falls back to your `PATH`. Override with `sourcekit.commandPath` if needed.

## Features

Whatever [sourcekit-lsp] supports for the toolchain you point it at: completion, diagnostics, hover, go-to-definition, references, rename, code actions, and more. Works best inside an SwiftPM package or generated `compile_commands.json` project.

## Configuration

Open `:CocConfig` and set any of:

| Key | Description | Default |
|-----|-------------|---------|
| `sourcekit.enable` | Enable the extension | `true` |
| `sourcekit.commandPath` | Path to `sourcekit-lsp` | `xcrun --find sourcekit-lsp` on macOS, else first on `PATH` |
| `sourcekit.toolchainPath` | Swift toolchain path (sets `SOURCEKIT_TOOLCHAIN_PATH`) | `""` |
| `sourcekit.sdkPath` | Path to an SDK (passed as `-Xswiftc -sdk`) | `""` |
| `sourcekit.sdk` | SDK name resolved via `xcrun --sdk <name> --show-sdk-path` | `""` |
| `sourcekit.targetArch` | Target triple, e.g. `x86_64-apple-ios17.0-simulator` | `""` |
| `sourcekit.args` | Extra args passed to `sourcekit-lsp` | `[]` |
| `sourcekit.env` | Env vars merged into the LSP process | `{}` |
| `sourcekit.trace.server` | LSP trace level: `off` / `messages` / `verbose` | `off` |

### Picking a toolchain

To use a specific toolchain (e.g. a swift.org snapshot):

```jsonc
{
  "sourcekit.toolchainPath": "/Library/Developer/Toolchains/swift-latest.xctoolchain",
  "sourcekit.env": {
    "SOURCEKIT_LOGGING": "3"
  }
}
```

See the sourcekit-lsp docs on [logging] and [toolchain selection].

[logging]: https://github.com/swiftlang/sourcekit-lsp/blob/main/Documentation/Development.md#print-sourcekit-logs
[toolchain selection]: https://github.com/swiftlang/sourcekit-lsp/blob/main/Documentation/Development.md#selecting-the-toolchain

## Development

```sh
npm install
npm run build         # bundle via esbuild + tsc --noEmit
npm run build:watch   # rebuild on change
npm run link:add      # symlink into ~/.config/coc/extensions
npm run check         # biome lint + format check
npm run fix           # biome auto-fix
```

The build is bundled with [esbuild]; type-checking runs with `tsc --noEmit`. Linting/formatting is unified under [Biome] — no ESLint or Prettier.

[esbuild]: https://esbuild.github.io
[Biome]: https://biomejs.dev

Open a Swift file in Vim. View logs with [`:CocOpenLog`].

To tail logs outside Vim, source `.env` first:

```sh
source .env       # sets NVIM_COC_LOG_FILE=./coc.log
nvim some.swift   # in one split
tail -f coc.log   # in another
```

[`:CocOpenLog`]: https://github.com/neoclide/coc.nvim/blob/master/doc/coc.txt

## Acknowledgements

- [josa42] for [coc-go] (used as the starting template) and [coc-sh].

[josa42]: https://github.com/josa42
[coc-go]: https://github.com/josa42/coc-go
[coc-sh]: https://github.com/josa42/coc-sh

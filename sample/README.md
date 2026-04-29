# Sample

Tiny SwiftPM package for exercising `coc-sourcekit`.

```sh
cd sample
swift build           # generates index store; helps sourcekit-lsp
nvim Sources/Sample/Sample.swift
```

In nvim try: `K` (hover), `gd` (definition), `<C-]>` (jump), `:CocList diagnostics`, completion inside `Greeter` / `Math`.

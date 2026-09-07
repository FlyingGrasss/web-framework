# Component Registry

`registry/registry.json` describes the original minimal-white component source under `packages/ui/src` using the shadcn registry format.

The current repository validates registry identity and source paths. Publishing generated registry item JSON is a later release step; do not hand-author generated consumer artifacts.

The registry intentionally uses the shadcn distribution model without adopting default shadcn visual styling. Components use native HTML where possible and Base UI for complex interaction behavior.

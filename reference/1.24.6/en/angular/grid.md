# Grid

Native mobile grid with accessible controls and shared design tokens.

Package: minerva-design@1.24.6

Renderer: angular

Locale: en

## Provenance

```json
{
  "schemaVersion": "2.0.0",
  "packageVersion": "1.24.6",
  "sourceCommit": "5b345623fcc3b80eb6ad11a771fa74340f5ada98",
  "sourceDigest": "sha256:7c8ae213428c636ea908835493072e3ed7f621b3dd48a93daa9ab3e53112d584",
  "referenceSourceDigest": "sha256:64e4024affe1895ebf7c70710d0d398bcceb11d061453ae722d6c9f8f849b88e"
}
```

Type references resolve through the [type graph](/minerva-design/reference/1.24.6/types.json) or getType() from minerva-design/contracts.

## Documentation

## Grid

Support: n/a

React Native-specific extension, outside the shared web component API; use minerva-design/native for this component.

## GridItem

Support: beta

Native Angular: MnGridItem. Native standalone component/directive; see platform tests for validated scope.

### Import

```json
{
  "specifier": "minerva-design/angular",
  "exports": [
    "MnGridItem"
  ],
  "kind": "named"
}
```

### props

```json
[
  {
    "name": "span",
    "typeText": "number",
    "required": false,
    "source": "packages/angular/src/components/foundations/index.ts"
  },
  {
    "name": "fullWidth",
    "typeText": "boolean",
    "required": false,
    "source": "packages/angular/src/components/foundations/index.ts"
  }
]
```

### slots

```json
[
  {
    "name": "default"
  }
]
```

## Installation and initialization

See [installation](./setup.md). Styles and root providers belong in the application entry. Renderer support and host testing do not imply native-device certification.

# Grid

Native mobile grid with accessible controls and shared design tokens.

Package: minerva-design@1.24.5

Renderer: uni

Locale: en

## Provenance

```json
{
  "schemaVersion": "2.0.0",
  "packageVersion": "1.24.5",
  "sourceCommit": "37ec393c35f02b032a7211026cda81dc90132f85",
  "sourceDigest": "sha256:7c8ae213428c636ea908835493072e3ed7f621b3dd48a93daa9ab3e53112d584",
  "referenceSourceDigest": "sha256:7580c3c628e5cc293f46c75b53ac39ad13c1467d5b06b00c85bfc71ecdfb8a99"
}
```

Type references resolve through the [type graph](/minerva-design/reference/1.24.5/types.json) or getType() from minerva-design/contracts.

## Documentation

## Grid

Support: n/a

React Native-specific extension, outside the shared web component API; use minerva-design/native for this component.

## GridItem

Support: beta

Native grid child with full row and optional column/row spans. Native wrapper replaces DOM asChild cloning. Component tests, H5 tests in happy-dom and the official uni-app WeChat SDK compilation fixture pass. Physical-device E2E and other native targets are not verified.

### Import

```json
{
  "specifier": "minerva-design/uni",
  "exports": [
    "GridItem"
  ],
  "kind": "named"
}
```

### props

```json
[
  {
    "name": "fullWidth",
    "typeText": "boolean | undefined",
    "required": false
  },
  {
    "name": "columnSpan",
    "typeText": "number | undefined",
    "required": false
  },
  {
    "name": "rowSpan",
    "typeText": "number | undefined",
    "required": false
  }
]
```

### slots

```json
[
  {
    "name": "default",
    "typeText": "{}"
  }
]
```

## Installation and initialization

See [installation](./setup.md). Styles and root providers belong in the application entry. Renderer support and host testing do not imply native-device certification.

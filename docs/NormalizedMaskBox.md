
# NormalizedMaskBox

NormalizedMaskBox 的公开协议结构。 / Public contract for normalized mask box.

## Properties

Name | Type
------------ | -------------
`x` | number
`y` | number
`width` | number
`height` | number

## Example

```typescript
import type { NormalizedMaskBox } from '@lingya-ai/agents-sdk'

// TODO: Update the object below with actual values
const example = {
  "x": null,
  "y": null,
  "width": null,
  "height": null,
} satisfies NormalizedMaskBox

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as NormalizedMaskBox
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



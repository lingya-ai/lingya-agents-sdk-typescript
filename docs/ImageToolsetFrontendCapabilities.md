
# ImageToolsetFrontendCapabilities

ImageToolsetFrontendCapabilities 的公开协议结构。 / Public contract for image toolset frontend capabilities.

## Properties

Name | Type
------------ | -------------
`enabled` | boolean
`canReferenceEdit` | boolean
`maxReferenceImages` | number
`regionEditStrategy` | string
`supportsLockRegion` | boolean

## Example

```typescript
import type { ImageToolsetFrontendCapabilities } from '@lingya-ai/agents-sdk'

// TODO: Update the object below with actual values
const example = {
  "enabled": null,
  "canReferenceEdit": null,
  "maxReferenceImages": null,
  "regionEditStrategy": null,
  "supportsLockRegion": null,
} satisfies ImageToolsetFrontendCapabilities

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ImageToolsetFrontendCapabilities
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



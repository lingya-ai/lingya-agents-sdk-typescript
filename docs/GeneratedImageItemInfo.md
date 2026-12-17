
# GeneratedImageItemInfo

GeneratedImageItemInfo 的公开协议结构。 / Public contract for generated image item info.

## Properties

Name | Type
------------ | -------------
`fileId` | number
`path` | string
`fileName` | string
`mimeType` | string
`width` | number
`height` | number

## Example

```typescript
import type { GeneratedImageItemInfo } from '@lingya-ai/agents-sdk'

// TODO: Update the object below with actual values
const example = {
  "fileId": null,
  "path": null,
  "fileName": null,
  "mimeType": null,
  "width": null,
  "height": null,
} satisfies GeneratedImageItemInfo

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as GeneratedImageItemInfo
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



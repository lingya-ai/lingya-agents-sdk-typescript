
# ImageEditIntent

ImageEditIntent 的公开协议结构。 / Public contract for image edit intent.

## Properties

Name | Type
------------ | -------------
`sourcePath` | string
`sourceFileId` | number
`resolvedSourceFileId` | number
`sourceFileName` | string
`sourceMimeType` | string
`sourceFileSize` | number
`editMode` | string
`maskBoxes` | [Array&lt;NormalizedMaskBox&gt;](NormalizedMaskBox.md)
`maskFileId` | number
`maskPath` | string
`maskFileName` | string
`maskFileSize` | number

## Example

```typescript
import type { ImageEditIntent } from '@lingya-ai/agents-sdk'

// TODO: Update the object below with actual values
const example = {
  "sourcePath": null,
  "sourceFileId": null,
  "resolvedSourceFileId": null,
  "sourceFileName": null,
  "sourceMimeType": null,
  "sourceFileSize": null,
  "editMode": null,
  "maskBoxes": null,
  "maskFileId": null,
  "maskPath": null,
  "maskFileName": null,
  "maskFileSize": null,
} satisfies ImageEditIntent

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ImageEditIntent
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



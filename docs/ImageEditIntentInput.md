
# ImageEditIntentInput

ImageEditIntentInput 的公开协议结构。 / Public contract for image edit intent input.

## Properties

Name | Type
------------ | -------------
`sourcePath` | string
`sourceFileId` | number
`editMode` | string
`maskBoxes` | [Array&lt;NormalizedMaskBox&gt;](NormalizedMaskBox.md)
`maskFileId` | number

## Example

```typescript
import type { ImageEditIntentInput } from '@lingya-ai/agents-sdk'

// TODO: Update the object below with actual values
const example = {
  "sourcePath": null,
  "sourceFileId": null,
  "editMode": null,
  "maskBoxes": null,
  "maskFileId": null,
} satisfies ImageEditIntentInput

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ImageEditIntentInput
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



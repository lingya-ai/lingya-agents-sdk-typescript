
# ImageGenerationExtensionContent

ImageGenerationExtensionContent 的公开协议结构。 / Public contract for image generation extension content.

## Properties

Name | Type
------------ | -------------
`fileId` | number
`fileIds` | Array&lt;number&gt;
`items` | [Array&lt;GeneratedImageItemInfo&gt;](GeneratedImageItemInfo.md)
`capabilities` | [ImageToolsetFrontendCapabilities](ImageToolsetFrontendCapabilities.md)

## Example

```typescript
import type { ImageGenerationExtensionContent } from '@lingya-ai/agents-sdk'

// TODO: Update the object below with actual values
const example = {
  "fileId": null,
  "fileIds": null,
  "items": null,
  "capabilities": null,
} satisfies ImageGenerationExtensionContent

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ImageGenerationExtensionContent
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



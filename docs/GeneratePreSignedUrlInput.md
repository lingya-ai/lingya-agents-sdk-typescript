
# GeneratePreSignedUrlInput

GeneratePreSignedUrlInput 的公开协议结构。 / Public contract for generate pre signed url input.

## Properties

Name | Type
------------ | -------------
`fileName` | string
`module` | string
`contentMd5` | string
`fileId` | number
`sizeBytes` | number
`metadata` | { [key: string]: any; }

## Example

```typescript
import type { GeneratePreSignedUrlInput } from '@lingya-ai/agents-sdk'

// TODO: Update the object below with actual values
const example = {
  "fileName": null,
  "module": null,
  "contentMd5": null,
  "fileId": null,
  "sizeBytes": null,
  "metadata": null,
} satisfies GeneratePreSignedUrlInput

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as GeneratePreSignedUrlInput
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



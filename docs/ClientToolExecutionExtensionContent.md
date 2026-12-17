
# ClientToolExecutionExtensionContent

ClientToolExecutionExtensionContent 的公开协议结构。 / Public contract for client tool execution extension content.

## Properties

Name | Type
------------ | -------------
`callId` | string
`toolName` | string
`outcome` | string
`summary` | string

## Example

```typescript
import type { ClientToolExecutionExtensionContent } from '@lingya-ai/agents-sdk'

// TODO: Update the object below with actual values
const example = {
  "callId": null,
  "toolName": null,
  "outcome": null,
  "summary": null,
} satisfies ClientToolExecutionExtensionContent

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ClientToolExecutionExtensionContent
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)




# ClientToolResultInput

ClientToolResultInput 的公开协议结构。 / Public contract for client tool result input.

## Properties

Name | Type
------------ | -------------
`callId` | string
`conversationId` | string
`messageId` | string
`status` | string
`output` | { [key: string]: any; }
`errorMessage` | string
`updatedContext` | [ClientContextInput](ClientContextInput.md)
`updatedTools` | [Array&lt;ClientToolDefinitionInput&gt;](ClientToolDefinitionInput.md)

## Example

```typescript
import type { ClientToolResultInput } from '@lingya-ai/agents-sdk'

// TODO: Update the object below with actual values
const example = {
  "callId": null,
  "conversationId": null,
  "messageId": null,
  "status": null,
  "output": {applied=[/amount], currentRevision=v2},
  "errorMessage": null,
  "updatedContext": null,
  "updatedTools": null,
} satisfies ClientToolResultInput

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ClientToolResultInput
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



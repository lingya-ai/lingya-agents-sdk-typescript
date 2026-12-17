
# ClientToolCallStatusOutput

ClientToolCallStatusOutput 的公开协议结构。 / Public contract for client tool call status output.

## Properties

Name | Type
------------ | -------------
`pending` | boolean
`callId` | string
`toolCallId` | string
`toolName` | string
`arguments` | { [key: string]: any; }
`serverNow` | Date
`remainingSeconds` | number

## Example

```typescript
import type { ClientToolCallStatusOutput } from '@lingya-ai/agents-sdk'

// TODO: Update the object below with actual values
const example = {
  "pending": null,
  "callId": null,
  "toolCallId": null,
  "toolName": null,
  "arguments": {amount=500},
  "serverNow": null,
  "remainingSeconds": null,
} satisfies ClientToolCallStatusOutput

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ClientToolCallStatusOutput
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



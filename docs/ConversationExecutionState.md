
# ConversationExecutionState

ConversationExecutionState 的公开协议结构。 / Public contract for conversation execution state.

## Properties

Name | Type
------------ | -------------
`state` | string
`epoch` | number
`messageId` | string
`userActionRequired` | boolean
`userActionToolName` | string
`terminalReason` | string
`heartbeatTime` | Date

## Example

```typescript
import type { ConversationExecutionState } from '@lingya-ai/agents-sdk'

// TODO: Update the object below with actual values
const example = {
  "state": null,
  "epoch": null,
  "messageId": null,
  "userActionRequired": null,
  "userActionToolName": null,
  "terminalReason": null,
  "heartbeatTime": null,
} satisfies ConversationExecutionState

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ConversationExecutionState
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



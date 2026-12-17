
# AiChatAwaitingClientActionBriefEvent

AiChatAwaitingClientActionBriefEvent 的公开协议结构。 / Public contract for ai chat awaiting client action brief event.

## Properties

Name | Type
------------ | -------------
`type` | string
`callId` | string
`toolCallId` | string
`toolName` | string
`arguments` | { [key: string]: any; }
`serverNow` | Date
`timeoutSeconds` | number

## Example

```typescript
import type { AiChatAwaitingClientActionBriefEvent } from '@lingya-ai/agents-sdk'

// TODO: Update the object below with actual values
const example = {
  "type": null,
  "callId": null,
  "toolCallId": null,
  "toolName": null,
  "arguments": {baseRevision=v1, ops=[{op=replace, path=/amount, value=500}]},
  "serverNow": null,
  "timeoutSeconds": null,
} satisfies AiChatAwaitingClientActionBriefEvent

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as AiChatAwaitingClientActionBriefEvent
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



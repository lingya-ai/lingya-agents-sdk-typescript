
# AiChatAwaitingInputBriefEvent

AiChatAwaitingInputBriefEvent 的公开协议结构。 / Public contract for ai chat awaiting input brief event.

## Properties

Name | Type
------------ | -------------
`type` | string
`toolCallId` | string
`toolName` | string
`questionId` | string
`question` | string
`options` | [Array&lt;AskUserQuestionOption&gt;](AskUserQuestionOption.md)
`multiple` | boolean
`serverNow` | Date
`timeoutSeconds` | number
`questionDetails` | string
`questions` | [Array&lt;AskUserQuestionItem&gt;](AskUserQuestionItem.md)

## Example

```typescript
import type { AiChatAwaitingInputBriefEvent } from '@lingya-ai/agents-sdk'

// TODO: Update the object below with actual values
const example = {
  "type": null,
  "toolCallId": null,
  "toolName": null,
  "questionId": null,
  "question": null,
  "options": null,
  "multiple": null,
  "serverNow": null,
  "timeoutSeconds": null,
  "questionDetails": null,
  "questions": null,
} satisfies AiChatAwaitingInputBriefEvent

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as AiChatAwaitingInputBriefEvent
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



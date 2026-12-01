
# ConversationReferenceCandidate

ConversationReferenceCandidate 的公开协议结构。 / Public contract for conversation reference candidate.

## Properties

Name | Type
------------ | -------------
`conversationId` | string
`title` | string
`messageCount` | number
`lastUpdateTime` | Date

## Example

```typescript
import type { ConversationReferenceCandidate } from '@lingya-ai/agents-sdk'

// TODO: Update the object below with actual values
const example = {
  "conversationId": null,
  "title": null,
  "messageCount": null,
  "lastUpdateTime": null,
} satisfies ConversationReferenceCandidate

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ConversationReferenceCandidate
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



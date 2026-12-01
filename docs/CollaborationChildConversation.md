
# CollaborationChildConversation

CollaborationChildConversation 的公开协议结构。 / Public contract for collaboration child conversation.

## Properties

Name | Type
------------ | -------------
`child` | [CollaborationChildSummary](CollaborationChildSummary.md)
`messages` | [ConversationMessagePage](ConversationMessagePage.md)

## Example

```typescript
import type { CollaborationChildConversation } from '@lingya-ai/agents-sdk'

// TODO: Update the object below with actual values
const example = {
  "child": null,
  "messages": null,
} satisfies CollaborationChildConversation

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as CollaborationChildConversation
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)




# AiChatUserQueryBriefEvent

AiChatUserQueryBriefEvent 的公开协议结构。 / Public contract for ai chat user query brief event.

## Properties

Name | Type
------------ | -------------
`type` | string
`query` | string
`attachments` | [Array&lt;MediaAttachment&gt;](MediaAttachment.md)
`referenceConversations` | [Array&lt;ConversationReference&gt;](ConversationReference.md)
`imageEditIntents` | [Array&lt;ImageEditIntent&gt;](ImageEditIntent.md)
`elementAnnotations` | [Array&lt;ElementAnnotation&gt;](ElementAnnotation.md)
`selectedSkills` | [Array&lt;SelectedSkillView&gt;](SelectedSkillView.md)
`turnMode` | [UserMessageTurnMode](UserMessageTurnMode.md)
`executionType` | string
`createdTime` | Date

## Example

```typescript
import type { AiChatUserQueryBriefEvent } from '@lingya-ai/agents-sdk'

// TODO: Update the object below with actual values
const example = {
  "type": null,
  "query": null,
  "attachments": null,
  "referenceConversations": null,
  "imageEditIntents": null,
  "elementAnnotations": null,
  "selectedSkills": null,
  "turnMode": null,
  "executionType": null,
  "createdTime": null,
} satisfies AiChatUserQueryBriefEvent

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as AiChatUserQueryBriefEvent
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)




# AiChatInput

AiChatInput 的公开协议结构。 / Public contract for ai chat input.

## Properties

Name | Type
------------ | -------------
`query` | string
`conversationId` | string
`chatModelSpec` | [ChatModelSpec](ChatModelSpec.md)
`files` | [Array&lt;AiChatFileRef&gt;](AiChatFileRef.md)
`planMode` | boolean
`goalMode` | boolean
`referenceConversations` | [Array&lt;ConversationReferenceInput&gt;](ConversationReferenceInput.md)
`conversationGroupId` | number
`clientMessageId` | string
`imageEditIntents` | [Array&lt;ImageEditIntentInput&gt;](ImageEditIntentInput.md)
`clientTools` | [Array&lt;ClientToolDefinitionInput&gt;](ClientToolDefinitionInput.md)
`clientContext` | [ClientContextInput](ClientContextInput.md)
`placement` | [AgentMessagePlacementIntent](AgentMessagePlacementIntent.md)
`elementAnnotations` | [Array&lt;ElementAnnotationInput&gt;](ElementAnnotationInput.md)
`selectedSkills` | [Array&lt;SelectedSkillInput&gt;](SelectedSkillInput.md)
`planApprovalResume` | [PlanApprovalResumeInput](PlanApprovalResumeInput.md)

## Example

```typescript
import type { AiChatInput } from '@lingya-ai/agents-sdk'

// TODO: Update the object below with actual values
const example = {
  "query": null,
  "conversationId": null,
  "chatModelSpec": null,
  "files": null,
  "planMode": null,
  "goalMode": null,
  "referenceConversations": null,
  "conversationGroupId": null,
  "clientMessageId": null,
  "imageEditIntents": null,
  "clientTools": null,
  "clientContext": null,
  "placement": null,
  "elementAnnotations": null,
  "selectedSkills": null,
  "planApprovalResume": null,
} satisfies AiChatInput

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as AiChatInput
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



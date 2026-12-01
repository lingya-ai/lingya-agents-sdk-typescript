
# CollaborationChildSummary

CollaborationChildSummary 的公开协议结构。 / Public contract for collaboration child summary.

## Properties

Name | Type
------------ | -------------
`kind` | string
`agentId` | string
`parentConversationId` | string
`title` | string
`lifecycle` | string
`dispatchPaused` | boolean
`pauseReason` | string
`executionState` | string
`queuedMessageCount` | number
`latestRunId` | string
`lastUpdateTime` | Date

## Example

```typescript
import type { CollaborationChildSummary } from '@lingya-ai/agents-sdk'

// TODO: Update the object below with actual values
const example = {
  "kind": null,
  "agentId": null,
  "parentConversationId": null,
  "title": null,
  "lifecycle": null,
  "dispatchPaused": null,
  "pauseReason": null,
  "executionState": null,
  "queuedMessageCount": null,
  "latestRunId": null,
  "lastUpdateTime": null,
} satisfies CollaborationChildSummary

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as CollaborationChildSummary
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)




# KnowledgeEndCitationItem

KnowledgeEndCitationItem 的公开协议结构。 / Public contract for knowledge end citation item.

## Properties

Name | Type
------------ | -------------
`type` | string
`referenceId` | number
`documentId` | number
`knowledgeBaseId` | number
`versionId` | number

## Example

```typescript
import type { KnowledgeEndCitationItem } from '@lingya-ai/agents-sdk'

// TODO: Update the object below with actual values
const example = {
  "type": null,
  "referenceId": null,
  "documentId": null,
  "knowledgeBaseId": null,
  "versionId": null,
} satisfies KnowledgeEndCitationItem

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as KnowledgeEndCitationItem
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



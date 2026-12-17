
# KnowledgeCitation

KnowledgeCitation 的公开协议结构。 / Public contract for knowledge citation.

## Properties

Name | Type
------------ | -------------
`type` | string
`chunkId` | number
`fromSubchunk` | boolean
`mainChunkScore` | number
`matchedSubchunks` | [Array&lt;SubchunkMatch&gt;](SubchunkMatch.md)
`score` | number
`source` | string
`referenceId` | number
`entityId` | number
`name` | string
`entityType` | string
`description` | string
`communityId` | number
`title` | string
`summary` | string
`claimId` | number
`subject` | string
`predicate` | string
`value` | string
`rawJson` | string

## Example

```typescript
import type { KnowledgeCitation } from '@lingya-ai/agents-sdk'

// TODO: Update the object below with actual values
const example = {
  "type": null,
  "chunkId": null,
  "fromSubchunk": null,
  "mainChunkScore": null,
  "matchedSubchunks": null,
  "score": null,
  "source": null,
  "referenceId": null,
  "entityId": null,
  "name": null,
  "entityType": null,
  "description": null,
  "communityId": null,
  "title": null,
  "summary": null,
  "claimId": null,
  "subject": null,
  "predicate": null,
  "value": null,
  "rawJson": null,
} satisfies KnowledgeCitation

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as KnowledgeCitation
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



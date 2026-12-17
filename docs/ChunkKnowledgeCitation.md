
# ChunkKnowledgeCitation

ChunkKnowledgeCitation 的公开协议结构。 / Public contract for chunk knowledge citation.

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

## Example

```typescript
import type { ChunkKnowledgeCitation } from '@lingya-ai/agents-sdk'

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
} satisfies ChunkKnowledgeCitation

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ChunkKnowledgeCitation
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)




# EntityKnowledgeCitation

EntityKnowledgeCitation 的公开协议结构。 / Public contract for entity knowledge citation.

## Properties

Name | Type
------------ | -------------
`type` | string
`entityId` | number
`name` | string
`entityType` | string
`description` | string
`referenceId` | number

## Example

```typescript
import type { EntityKnowledgeCitation } from '@lingya-ai/agents-sdk'

// TODO: Update the object below with actual values
const example = {
  "type": null,
  "entityId": null,
  "name": null,
  "entityType": null,
  "description": null,
  "referenceId": null,
} satisfies EntityKnowledgeCitation

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as EntityKnowledgeCitation
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



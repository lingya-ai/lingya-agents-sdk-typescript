
# UnknownKnowledgeCitation

UnknownKnowledgeCitation 的公开协议结构。 / Public contract for unknown knowledge citation.

## Properties

Name | Type
------------ | -------------
`type` | string
`rawJson` | string

## Example

```typescript
import type { UnknownKnowledgeCitation } from '@lingya-ai/agents-sdk'

// TODO: Update the object below with actual values
const example = {
  "type": null,
  "rawJson": null,
} satisfies UnknownKnowledgeCitation

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as UnknownKnowledgeCitation
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



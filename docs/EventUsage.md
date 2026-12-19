
# EventUsage

EventUsage 的公开协议结构。 / Public contract for event usage.

## Properties

Name | Type
------------ | -------------
`inputTokens` | number
`outputTokens` | number
`totalTokens` | number
`promptTokens` | number
`completionTokens` | number
`inputTokenBreakdown` | [InputTokenBreakdown](InputTokenBreakdown.md)
`reasoningTokens` | number

## Example

```typescript
import type { EventUsage } from '@lingya-ai/agents-sdk'

// TODO: Update the object below with actual values
const example = {
  "inputTokens": null,
  "outputTokens": null,
  "totalTokens": null,
  "promptTokens": null,
  "completionTokens": null,
  "inputTokenBreakdown": null,
  "reasoningTokens": null,
} satisfies EventUsage

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as EventUsage
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



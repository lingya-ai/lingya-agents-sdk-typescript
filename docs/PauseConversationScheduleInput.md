
# PauseConversationScheduleInput

PauseConversationScheduleInput 的公开协议结构。 / Public contract for pause conversation schedule input.

## Properties

Name | Type
------------ | -------------
`reason` | string
`expectedRevision` | number

## Example

```typescript
import type { PauseConversationScheduleInput } from '@lingya-ai/agents-sdk'

// TODO: Update the object below with actual values
const example = {
  "reason": null,
  "expectedRevision": null,
} satisfies PauseConversationScheduleInput

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as PauseConversationScheduleInput
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



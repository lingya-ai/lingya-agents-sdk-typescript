
# UpdateConversationScheduleInput

UpdateConversationScheduleInput 的公开协议结构。 / Public contract for update conversation schedule input.

## Properties

Name | Type
------------ | -------------
`expectedRevision` | number
`title` | string
`prompt` | string
`fireAt` | string
`cron` | string

## Example

```typescript
import type { UpdateConversationScheduleInput } from '@lingya-ai/agents-sdk'

// TODO: Update the object below with actual values
const example = {
  "expectedRevision": null,
  "title": null,
  "prompt": null,
  "fireAt": null,
  "cron": null,
} satisfies UpdateConversationScheduleInput

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as UpdateConversationScheduleInput
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



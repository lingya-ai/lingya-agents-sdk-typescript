
# ConversationScheduleExtensionContent

ConversationScheduleExtensionContent 的公开协议结构。 / Public contract for conversation schedule extension content.

## Properties

Name | Type
------------ | -------------
`operation` | string
`schedule` | [ConversationScheduleExtensionItem](ConversationScheduleExtensionItem.md)
`schedules` | [Array&lt;ConversationScheduleExtensionItem&gt;](ConversationScheduleExtensionItem.md)
`hasNext` | boolean

## Example

```typescript
import type { ConversationScheduleExtensionContent } from '@lingya-ai/agents-sdk'

// TODO: Update the object below with actual values
const example = {
  "operation": null,
  "schedule": null,
  "schedules": null,
  "hasNext": null,
} satisfies ConversationScheduleExtensionContent

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ConversationScheduleExtensionContent
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



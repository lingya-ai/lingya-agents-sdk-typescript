
# ConversationScheduleExtensionItem

ConversationScheduleExtensionItem 的公开协议结构。 / Public contract for conversation schedule extension item.

## Properties

Name | Type
------------ | -------------
`scheduleUk` | string
`kind` | string
`status` | string
`title` | string
`fireAt` | string
`cron` | string
`zone` | string
`nextFireTime` | string
`lastFireTime` | string
`revision` | number

## Example

```typescript
import type { ConversationScheduleExtensionItem } from '@lingya-ai/agents-sdk'

// TODO: Update the object below with actual values
const example = {
  "scheduleUk": null,
  "kind": null,
  "status": null,
  "title": null,
  "fireAt": null,
  "cron": null,
  "zone": null,
  "nextFireTime": null,
  "lastFireTime": null,
  "revision": null,
} satisfies ConversationScheduleExtensionItem

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ConversationScheduleExtensionItem
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



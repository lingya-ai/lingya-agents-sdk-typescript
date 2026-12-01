
# ConversationSchedule

ConversationSchedule 的公开协议结构。 / Public contract for conversation schedule.

## Properties

Name | Type
------------ | -------------
`scheduleUk` | string
`kind` | string
`status` | string
`title` | string
`prompt` | string
`fireAt` | string
`cron` | string
`zone` | string
`nextFireTime` | Date
`lastFireTime` | Date
`pausedTime` | Date
`cancelledTime` | Date
`revision` | number
`createdTime` | Date
`lastUpdateTime` | Date
`lastFire` | [ConversationScheduleFire](ConversationScheduleFire.md)
`missedTime` | Date

## Example

```typescript
import type { ConversationSchedule } from '@lingya-ai/agents-sdk'

// TODO: Update the object below with actual values
const example = {
  "scheduleUk": null,
  "kind": null,
  "status": null,
  "title": null,
  "prompt": null,
  "fireAt": null,
  "cron": null,
  "zone": null,
  "nextFireTime": null,
  "lastFireTime": null,
  "pausedTime": null,
  "cancelledTime": null,
  "revision": null,
  "createdTime": null,
  "lastUpdateTime": null,
  "lastFire": null,
  "missedTime": null,
} satisfies ConversationSchedule

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ConversationSchedule
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



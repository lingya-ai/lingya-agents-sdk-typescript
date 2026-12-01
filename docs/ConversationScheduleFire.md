
# ConversationScheduleFire

ConversationScheduleFire 的公开协议结构。 / Public contract for conversation schedule fire.

## Properties

Name | Type
------------ | -------------
`fireUk` | string
`scheduledFireTime` | Date
`lateSeconds` | number
`wakeMode` | string
`wakeModeSource` | string
`wakeDeliveredTime` | Date
`status` | string
`errorMessage` | string
`createdTime` | Date

## Example

```typescript
import type { ConversationScheduleFire } from '@lingya-ai/agents-sdk'

// TODO: Update the object below with actual values
const example = {
  "fireUk": null,
  "scheduledFireTime": null,
  "lateSeconds": null,
  "wakeMode": null,
  "wakeModeSource": null,
  "wakeDeliveredTime": null,
  "status": null,
  "errorMessage": null,
  "createdTime": null,
} satisfies ConversationScheduleFire

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ConversationScheduleFire
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



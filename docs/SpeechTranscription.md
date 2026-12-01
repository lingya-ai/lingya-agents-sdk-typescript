
# SpeechTranscription

SpeechTranscription 的公开协议结构。 / Public contract for speech transcription.

## Properties

Name | Type
------------ | -------------
`taskId` | string
`state` | string
`text` | string
`durationMillis` | number
`provider` | string
`failureCode` | string
`failureMessage` | string

## Example

```typescript
import type { SpeechTranscription } from '@lingya-ai/agents-sdk'

// TODO: Update the object below with actual values
const example = {
  "taskId": null,
  "state": null,
  "text": null,
  "durationMillis": null,
  "provider": null,
  "failureCode": null,
  "failureMessage": null,
} satisfies SpeechTranscription

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SpeechTranscription
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)




# SpeechTranscriptionInput

SpeechTranscriptionInput 的公开协议结构。 / Public contract for speech transcription input.

## Properties

Name | Type
------------ | -------------
`fileId` | number
`asrConfigId` | number
`clientRequestId` | string
`audio` | [SpeechAudioProfile](SpeechAudioProfile.md)
`language` | string
`waitMillis` | number

## Example

```typescript
import type { SpeechTranscriptionInput } from '@lingya-ai/agents-sdk'

// TODO: Update the object below with actual values
const example = {
  "fileId": null,
  "asrConfigId": null,
  "clientRequestId": null,
  "audio": null,
  "language": null,
  "waitMillis": null,
} satisfies SpeechTranscriptionInput

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SpeechTranscriptionInput
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



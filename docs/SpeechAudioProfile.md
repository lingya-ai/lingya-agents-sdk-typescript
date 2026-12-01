
# SpeechAudioProfile

SpeechAudioProfile 的公开协议结构。 / Public contract for speech audio profile.

## Properties

Name | Type
------------ | -------------
`format` | string
`channels` | number
`sampleRateHz` | number
`durationMillis` | number
`sizeBytes` | number

## Example

```typescript
import type { SpeechAudioProfile } from '@lingya-ai/agents-sdk'

// TODO: Update the object below with actual values
const example = {
  "format": null,
  "channels": null,
  "sampleRateHz": null,
  "durationMillis": null,
  "sizeBytes": null,
} satisfies SpeechAudioProfile

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SpeechAudioProfile
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



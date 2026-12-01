
# AgentsSpeechConfig

AgentsSpeechConfig 的公开协议结构。 / Public contract for agents speech config.

## Properties

Name | Type
------------ | -------------
`asrConfigId` | number
`provider` | string
`maxDurationMillis` | number
`maxFileSizeBytes` | number
`supportedLanguages` | Array&lt;string&gt;

## Example

```typescript
import type { AgentsSpeechConfig } from '@lingya-ai/agents-sdk'

// TODO: Update the object below with actual values
const example = {
  "asrConfigId": null,
  "provider": null,
  "maxDurationMillis": null,
  "maxFileSizeBytes": null,
  "supportedLanguages": null,
} satisfies AgentsSpeechConfig

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as AgentsSpeechConfig
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



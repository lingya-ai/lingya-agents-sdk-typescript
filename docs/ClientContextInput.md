
# ClientContextInput

ClientContextInput 的公开协议结构。 / Public contract for client context input.

## Properties

Name | Type
------------ | -------------
`type` | string
`revision` | string
`summary` | string
`state` | { [key: string]: any; }

## Example

```typescript
import type { ClientContextInput } from '@lingya-ai/agents-sdk'

// TODO: Update the object below with actual values
const example = {
  "type": form,
  "revision": null,
  "summary": null,
  "state": {amount=500},
} satisfies ClientContextInput

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ClientContextInput
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



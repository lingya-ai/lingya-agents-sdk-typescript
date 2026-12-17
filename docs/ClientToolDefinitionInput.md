
# ClientToolDefinitionInput

ClientToolDefinitionInput 的公开协议结构。 / Public contract for client tool definition input.

## Properties

Name | Type
------------ | -------------
`name` | string
`description` | string
`inputSchema` | { [key: string]: any; }
`readOnly` | boolean
`timeoutSeconds` | number

## Example

```typescript
import type { ClientToolDefinitionInput } from '@lingya-ai/agents-sdk'

// TODO: Update the object below with actual values
const example = {
  "name": form_patch_fields,
  "description": Apply RFC 6902 JSON Patch operations to the host form.,
  "inputSchema": {type=object, properties={amount={type=number}}},
  "readOnly": null,
  "timeoutSeconds": null,
} satisfies ClientToolDefinitionInput

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ClientToolDefinitionInput
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



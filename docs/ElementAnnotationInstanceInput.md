
# ElementAnnotationInstanceInput

ElementAnnotationInstanceInput 的公开协议结构。 / Public contract for element annotation instance input.

## Properties

Name | Type
------------ | -------------
`domPath` | string
`itemKey` | string
`occurrenceIndex` | number
`occurrenceTotal` | number

## Example

```typescript
import type { ElementAnnotationInstanceInput } from '@lingya-ai/agents-sdk'

// TODO: Update the object below with actual values
const example = {
  "domPath": main > section:nth-of-type(1) > button,
  "itemKey": null,
  "occurrenceIndex": null,
  "occurrenceTotal": null,
} satisfies ElementAnnotationInstanceInput

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ElementAnnotationInstanceInput
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



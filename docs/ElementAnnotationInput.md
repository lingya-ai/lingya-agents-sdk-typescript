
# ElementAnnotationInput

ElementAnnotationInput 的公开协议结构。 / Public contract for element annotation input.

## Properties

Name | Type
------------ | -------------
`id` | string
`file` | string
`line` | number
`column` | number
`componentName` | string
`callerComponentName` | string
`targetKind` | string
`tagName` | string
`text` | string
`routePath` | string
`stack` | [Array&lt;ElementAnnotationFrameInput&gt;](ElementAnnotationFrameInput.md)
`activeFrameIndex` | number
`definition` | [ElementAnnotationFrameInput](ElementAnnotationFrameInput.md)
`instance` | [ElementAnnotationInstanceInput](ElementAnnotationInstanceInput.md)
`note` | string

## Example

```typescript
import type { ElementAnnotationInput } from '@lingya-ai/agents-sdk'

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "file": src/pages/Home.tsx,
  "line": 24,
  "column": null,
  "componentName": null,
  "callerComponentName": null,
  "targetKind": null,
  "tagName": null,
  "text": null,
  "routePath": null,
  "stack": null,
  "activeFrameIndex": null,
  "definition": null,
  "instance": null,
  "note": null,
} satisfies ElementAnnotationInput

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ElementAnnotationInput
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



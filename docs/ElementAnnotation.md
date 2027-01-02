
# ElementAnnotation

ElementAnnotation 的公开协议结构。 / Public contract for element annotation.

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
`stack` | [Array&lt;ElementAnnotationFrame&gt;](ElementAnnotationFrame.md)
`activeFrameIndex` | number
`definition` | [ElementAnnotationFrame](ElementAnnotationFrame.md)
`instance` | [ElementAnnotationInstance](ElementAnnotationInstance.md)
`note` | string

## Example

```typescript
import type { ElementAnnotation } from '@lingya-ai/agents-sdk'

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
} satisfies ElementAnnotation

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ElementAnnotation
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



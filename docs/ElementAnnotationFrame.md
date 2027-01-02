
# ElementAnnotationFrame

ElementAnnotationFrame 的公开协议结构。 / Public contract for element annotation frame.

## Properties

Name | Type
------------ | -------------
`file` | string
`line` | number
`column` | number
`componentName` | string
`callerComponentName` | string
`kind` | string
`tagName` | string

## Example

```typescript
import type { ElementAnnotationFrame } from '@lingya-ai/agents-sdk'

// TODO: Update the object below with actual values
const example = {
  "file": src/pages/Home.tsx,
  "line": 24,
  "column": null,
  "componentName": null,
  "callerComponentName": null,
  "kind": definition,
  "tagName": null,
} satisfies ElementAnnotationFrame

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ElementAnnotationFrame
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



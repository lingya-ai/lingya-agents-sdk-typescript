
# SelectedSkillView

SelectedSkillView 的公开协议结构。 / Public contract for selected skill view.

## Properties

Name | Type
------------ | -------------
`id` | string
`title` | string
`source` | string
`planFirst` | boolean

## Example

```typescript
import type { SelectedSkillView } from '@lingya-ai/agents-sdk'

// TODO: Update the object below with actual values
const example = {
  "id": builtin:data-analysis,
  "title": null,
  "source": null,
  "planFirst": null,
} satisfies SelectedSkillView

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SelectedSkillView
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



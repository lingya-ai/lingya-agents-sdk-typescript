
# AskUserQuestionItem

AskUserQuestionItem 的公开协议结构。 / Public contract for ask user question item.

## Properties

Name | Type
------------ | -------------
`question` | string
`questionDetails` | string
`options` | [Array&lt;AskUserQuestionOption&gt;](AskUserQuestionOption.md)
`multiple` | boolean

## Example

```typescript
import type { AskUserQuestionItem } from '@lingya-ai/agents-sdk'

// TODO: Update the object below with actual values
const example = {
  "question": null,
  "questionDetails": null,
  "options": null,
  "multiple": null,
} satisfies AskUserQuestionItem

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as AskUserQuestionItem
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



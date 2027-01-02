
# AskUserQuestionItemAnswer

AskUserQuestionItemAnswer 的公开协议结构。 / Public contract for ask user question item answer.

## Properties

Name | Type
------------ | -------------
`question` | string
`selectedOptions` | Array&lt;string&gt;
`customInput` | string

## Example

```typescript
import type { AskUserQuestionItemAnswer } from '@lingya-ai/agents-sdk'

// TODO: Update the object below with actual values
const example = {
  "question": null,
  "selectedOptions": null,
  "customInput": null,
} satisfies AskUserQuestionItemAnswer

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as AskUserQuestionItemAnswer
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



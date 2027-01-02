
# AskUserQuestionExtensionContent

AskUserQuestionExtensionContent 的公开协议结构。 / Public contract for ask user question extension content.

## Properties

Name | Type
------------ | -------------
`selectedOptions` | Array&lt;string&gt;
`customInput` | string
`answers` | [Array&lt;AskUserQuestionItemAnswer&gt;](AskUserQuestionItemAnswer.md)

## Example

```typescript
import type { AskUserQuestionExtensionContent } from '@lingya-ai/agents-sdk'

// TODO: Update the object below with actual values
const example = {
  "selectedOptions": null,
  "customInput": null,
  "answers": null,
} satisfies AskUserQuestionExtensionContent

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as AskUserQuestionExtensionContent
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



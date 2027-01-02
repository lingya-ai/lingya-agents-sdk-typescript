
# PlanApprovalResult

PlanApprovalResult 的公开协议结构。 / Public contract for plan approval result.

## Properties

Name | Type
------------ | -------------
`success` | boolean
`requiresContinuation` | boolean
`message` | string

## Example

```typescript
import type { PlanApprovalResult } from '@lingya-ai/agents-sdk'

// TODO: Update the object below with actual values
const example = {
  "success": null,
  "requiresContinuation": null,
  "message": null,
} satisfies PlanApprovalResult

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as PlanApprovalResult
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



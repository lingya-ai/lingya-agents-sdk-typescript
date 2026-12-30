
# ChartBoxplotColumns

ChartBoxplotColumns 的公开协议结构。 / Public contract for chart boxplot columns.

## Properties

Name | Type
------------ | -------------
`minColumn` | string
`q1Column` | string
`medianColumn` | string
`q3Column` | string
`maxColumn` | string

## Example

```typescript
import type { ChartBoxplotColumns } from '@lingya-ai/agents-sdk'

// TODO: Update the object below with actual values
const example = {
  "minColumn": null,
  "q1Column": null,
  "medianColumn": null,
  "q3Column": null,
  "maxColumn": null,
} satisfies ChartBoxplotColumns

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ChartBoxplotColumns
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



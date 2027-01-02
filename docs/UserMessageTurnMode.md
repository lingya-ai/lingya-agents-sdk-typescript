
# UserMessageTurnMode

用户消息的单轮显式模式回执（PLAN 计划模式 / GOAL 目标模式）；仅由技能 planFirst 派生的计划执行不记录为 PLAN。 / Explicit single-turn mode receipt for a user message (PLAN or GOAL); plan execution derived solely from a skill\'s planFirst flag is not recorded as PLAN.

## Properties

Name | Type
------------ | -------------

## Example

```typescript
import type { UserMessageTurnMode } from '@lingya-ai/agents-sdk'

// TODO: Update the object below with actual values
const example = {
} satisfies UserMessageTurnMode

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as UserMessageTurnMode
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



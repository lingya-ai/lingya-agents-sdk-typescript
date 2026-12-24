
# AgentMessagePlacementIntent

提交消息时请求的投递位置意图：QUEUE 按普通顺序排队，STEER 在存在活动回合时尽量插入当前执行。 / Requested message delivery placement intent: QUEUE queues sequentially; STEER attempts to steer an active turn.

## Properties

Name | Type
------------ | -------------

## Example

```typescript
import type { AgentMessagePlacementIntent } from '@lingya-ai/agents-sdk'

// TODO: Update the object below with actual values
const example = {
} satisfies AgentMessagePlacementIntent

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as AgentMessagePlacementIntent
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



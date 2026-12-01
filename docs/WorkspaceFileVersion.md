
# WorkspaceFileVersion

WorkspaceFileVersion 的公开协议结构。 / Public contract for workspace file version.

## Properties

Name | Type
------------ | -------------
`fileId` | number
`workspaceVersionId` | string
`versionNumber` | number
`changeType` | string
`size` | number
`fileName` | string
`mimeType` | string
`contentMd5` | string
`contentSha256` | string
`committedTime` | Date
`sourceMessageId` | string
`sourceConversationId` | string
`lastToolCallId` | string

## Example

```typescript
import type { WorkspaceFileVersion } from '@lingya-ai/agents-sdk'

// TODO: Update the object below with actual values
const example = {
  "fileId": null,
  "workspaceVersionId": null,
  "versionNumber": null,
  "changeType": null,
  "size": null,
  "fileName": null,
  "mimeType": null,
  "contentMd5": null,
  "contentSha256": null,
  "committedTime": null,
  "sourceMessageId": null,
  "sourceConversationId": null,
  "lastToolCallId": null,
} satisfies WorkspaceFileVersion

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as WorkspaceFileVersion
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



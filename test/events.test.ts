import assert from 'node:assert/strict';
import test from 'node:test';
import { decodeAiChatBriefEvent, decodeToolExtension } from '../src/events';

test('preserves unknown event JSON', () => {
    const raw = '{"type":"future-event","value":42}';
    assert.deepEqual(decodeAiChatBriefEvent(raw), { type: 'future-event', rawJson: raw });
});

test('internal model messages are outside the published event union', () => {
    for (const type of ['chat-client-request', 'chat-client-response']) {
        const rawJson = JSON.stringify({ type });
        assert.deepEqual(decodeAiChatBriefEvent(rawJson), { type, rawJson });
    }
});

test('preserves unknown tool-extension JSON', () => {
    const raw = '{"category":"future-tool","content":{"value":42}}';
    assert.deepEqual(decodeToolExtension(raw), { category: 'future-tool', rawJson: raw });
});

test('recognizes every published tool-extension category', () => {
    const categories = [
        'planApproval', 'askUserQuestion', 'imageGeneration', 'sqlQuery', 'sqlQueryResult', 'sqlChartResult',
        'mathFormula', 'mathResult', 'jsRunScript', 'jsRunScriptResult', 'skillResource', 'taskProgress',
        'conversationSchedule', 'knowledgeCitation', 'clientToolExecution',
    ];
    for (const category of categories) {
        const raw = JSON.stringify({ category });
        assert(!('rawJson' in decodeToolExtension(raw)), category);
    }
});

test('decodes tool-execution-awaiting-client-action and user-steer as known brief events', () => {
    const clientActionRaw = JSON.stringify({
        type: 'tool-execution-awaiting-client-action',
        callId: 'call-1',
        toolCallId: 'tc-1',
        toolName: 'form_patch_fields',
        arguments: { baseRevision: 'v1', ops: [{ op: 'replace', path: '/amount', value: 500 }] },
        timeoutSeconds: 60,
    });
    const clientAction = decodeAiChatBriefEvent(clientActionRaw);
    assert.equal(clientAction.type, 'tool-execution-awaiting-client-action');
    assert(!('rawJson' in clientAction));

    const steerRaw = JSON.stringify({
        type: 'user-steer',
        steerMessageId: 'msg-2',
        query: 'change the amount to 600',
        imageEditIntents: [{ sourcePath: 'attachments/a.png', editMode: 'REFERENCE_EDIT' }],
    });
    const steer = decodeAiChatBriefEvent(steerRaw);
    assert.equal(steer.type, 'user-steer');
    assert(!('rawJson' in steer));
});

test('decodes tool-execution with updated planApproval, imageGeneration, conversationSchedule, and knowledgeCitation extensions', () => {
    const samples = [
        { category: 'planApproval', content: { previewFileId: 1, serverNow: '2026-01-01T00:00:00Z', approvalTimeoutAt: '2026-01-01T00:30:00Z', approved: false, feedback: 'revise step 2' }, specialRender: true },
        { category: 'imageGeneration', content: { fileId: 10, fileIds: [10, 11], items: [{ fileId: 10, path: 'images/a.png', fileName: 'a.png', mimeType: 'image/png', width: 512, height: 512 }], capabilities: { enabled: true, canReferenceEdit: true, maxReferenceImages: 4, regionEditStrategy: 'PIXEL_MASK', supportsLockRegion: true } }, specialRender: true },
        { category: 'conversationSchedule', content: { operation: 'CREATE_ONCE', schedule: { scheduleUk: 'sch-1', kind: 'ONCE', status: 'ENABLED', title: 'Remind', fireAt: '2026-01-02T09:00:00', cron: null, zone: 'Asia/Shanghai', nextFireTime: '2026-01-02T01:00:00Z', lastFireTime: null, revision: 1 }, schedules: [], hasNext: false }, specialRender: false },
        { category: 'knowledgeCitation', content: [{ type: 'CHUNK', chunkId: 1, fromSubchunk: false, matchedSubchunks: [], score: 0.9, source: 'VECTOR', referenceId: 1 }], specialRender: false },
    ];
    for (const extension of samples) {
        const decoded = decodeToolExtension(JSON.stringify(extension));
        assert.equal(decoded.category, extension.category);
        assert(!('rawJson' in decoded));
    }
});

test('normalizes nested unknown tool-execution extension and unknown knowledge citation', () => {
    const unknownExtRaw = JSON.stringify({
        type: 'tool-execution',
        toolId: 'tool-1',
        toolName: 'lf_fs_write',
        status: 'Success',
        action: 'WRITE',
        extension: { category: 'lingfangFileChange', content: { filePath: 'a.ts', action: 'WRITE' }, specialRender: false },
    });
    const decoded = decodeAiChatBriefEvent(unknownExtRaw);
    assert.equal(decoded.type, 'tool-execution');
    if (decoded.type === 'tool-execution' && !('rawJson' in decoded)) {
        assert.ok(decoded.extension && 'rawJson' in decoded.extension);
        assert.equal(decoded.extension.category, 'lingfangFileChange');
    } else {
        assert.fail('expected tool-execution event');
    }

    const citationRaw = JSON.stringify({
        category: 'knowledgeCitation',
        content: [
            { type: 'CHUNK', chunkId: 1, fromSubchunk: false, matchedSubchunks: [], score: 0.9, source: 'VECTOR', referenceId: 1 },
            { type: 'FUTURE_CITATION', id: 99 },
        ],
        specialRender: false,
    });
    const citationExt = decodeToolExtension(citationRaw);
    assert.equal(citationExt.category, 'knowledgeCitation');
    if (citationExt.category === 'knowledgeCitation' && !('rawJson' in citationExt)) {
        assert.equal(citationExt.content.length, 2);
        assert.equal((citationExt.content[1] as { type: string; rawJson?: string }).type, 'FUTURE_CITATION');
        assert.ok((citationExt.content[1] as { rawJson?: string }).rawJson?.includes('"id":99'));
    } else {
        assert.fail('expected knowledgeCitation extension');
    }
});

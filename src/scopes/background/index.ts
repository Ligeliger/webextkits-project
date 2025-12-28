import { useMessages } from "./hooks/useMessages";
import { extId, hostMatches } from "@/const";
import { SchemaType, schema } from "@/schema/index";
import { injectExtensionData } from "@webextkits/messages-center/hooks";
import { useAutoFillBuckets } from "@webextkits/storage-local";
import {browser} from 'webextension-polyfill';

console.log('background js loaded');
injectExtensionData({
  hostMatch: hostMatches,
  extensionId: extId,
  isDev: import.meta.env.DEV,
});

useAutoFillBuckets<SchemaType>(schema);
useMessages();

chrome.scripting.registerContentScripts([
  {
    id: `inject-${extId}-module`,
    js: ["externals.js", "injects/index.js"],
    css: ["injects/index.css"],
    matches: hostMatches,
    runAt: "document_end",
    //  @ts-ignore
    world: "MAIN",
  },
]);



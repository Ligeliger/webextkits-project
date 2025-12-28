import { extId } from "@/const";
import { useMessageBridgeContentScript } from "@webextkits/messages-center/contentScript";
import browser from 'webextension-polyfill';


useMessageBridgeContentScript(extId);


console.log('content script loaded');




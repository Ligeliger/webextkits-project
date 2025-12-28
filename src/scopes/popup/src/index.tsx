import { App } from "./App";
import React from "react";
import ReactDOM from "react-dom/client";
import browser from 'webextension-polyfill';


const Root = document.createElement("div");
document.body.append(Root);

ReactDOM.createRoot(Root).render(<App />);

// const btn = document.getElementById('btn');
// btn?.addEventListener('click',()=>{
//       browser.runtime.sendMessage({
//             type : 'ALERT'
//       });
// })

// const titleDiv = document.getElementById('title')!

// async function loadTitle() {
//   const [tab] = await browser.tabs.query({
//     active: true,
//     currentWindow: true,
//   })

//   if (!tab?.id) return;

//   const res = await browser.tabs.sendMessage(tab.id, {
//     type: 'GET_TITLE',
//   })

//   titleDiv.textContent = `当前页面标题：${res.title}`
// }

// loadTitle();

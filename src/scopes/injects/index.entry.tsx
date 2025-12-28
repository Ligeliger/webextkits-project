import { App } from "./index/App";
import React from "react";
import ReactDOM from "react-dom/client";
import { extId } from "@/const";
import { BackgroundMessageType, InjectMessageType } from "@/messageType";
import { MessagesInstance } from "@webextkits/messages-center/inject";
import './index.css';

const mc = new MessagesInstance<InjectMessageType, BackgroundMessageType>(
  extId,
  true,
);
//因为inject只是注册一个监听器，所以没有用到里面的app组件
// const Root = document.createElement("div");
// document.body.append(Root);
document.addEventListener('mouseup',()=>{
      const selection = window.getSelection();

      if( !selection || selection.isCollapsed) return;
      console.log(selection);
      const text = selection.toString().trim();
      if( !text) return;
      console.log(text);
      try{
            const range = selection.getRangeAt(0);
            const span  = document.createElement('span');
            span.className = 'highlight';
            range.surroundContents(span);
            selection.removeAllRanges();
            const url = location.href; 
            mc.send('addRecord',{
                  isDone : false,
                  content : text,
                  id : new Date().getTime(),
                  url : url
            })  
      }catch(err){
            console.warn(err);
      }


});
// ReactDOM.createRoot(Root).render(
//   <React.StrictMode>
//     <App />
//   </React.StrictMode>,
// );

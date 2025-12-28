import { extId } from "@/const";
import { InjectMessageType, BackgroundMessageType } from "@/messageType";
import { schema, SchemaType } from "@/schema/index";
import { MessageInstance } from "@webextkits/messages-center/background";
import { useStorageLocal } from "@webextkits/storage-local";
import {TodoData} from '../../../schema/index';

const mc = new MessageInstance<InjectMessageType, BackgroundMessageType>(
  extId,
  true,//当有信息的时候在控制台打印
);

const { updateBucket, setBucket, getBucket, deleteBucket } =useStorageLocal<SchemaType>(schema);

export function useMessages() {
  //下面两个信息是程序原来的，我没有删
  // mc.on("readUserName", async () => {
  //   const user = await getBucket("user");
  //   return user.name;
  // });

  // mc.on("setUserName", (name: string) => {
  //   return updateBucket("user", (bucket) => {
  //     bucket.name = name;
  //     return bucket;
  //   });
  // });

  //这个是todilist的：
  mc.on('addRecord',(todoData : TodoData)=>{
    return updateBucket('todoList',(bucket)=>{
      if(!bucket){
        bucket = [];
      }
      console.log('bucket:',bucket);
      bucket.push(todoData);
      return bucket;
    })
  })
}

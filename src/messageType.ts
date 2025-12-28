import {TodoData} from './schema/index';
export type InjectMessageType = {
  readUserName(): Promise<string>;
  setUserName(name: string): Promise<void>;
  addRecord(todoData : TodoData): Promise<void>;
};

export type BackgroundMessageType = {};

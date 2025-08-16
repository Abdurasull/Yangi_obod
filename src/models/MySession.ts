import { Context } from "telegraf";

export interface MySession {
    awaiting?: string;
    id?: string;
}

export interface MyContext extends Context {
    session?: MySession;
    match?: RegExpMatchArray;
}

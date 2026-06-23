export interface Message {
  role: "user" | "model";
  content: string;
  toolCalls?: Array<Record<any, any>>;
}

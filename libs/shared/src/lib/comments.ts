export interface IComment {
  id: number;
  text: string;
  likes: number;
}

export interface CreateCommentInput {
  text: string;
}

export type AppData = IComment[];

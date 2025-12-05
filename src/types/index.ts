export interface Note {
  id: string;
  title: string;
  content: string;
  type: 'text' | 'link';
  url?: string;
  linkPreview?: LinkPreview;
  category?: string;
  tags?: string[];
  createdAt: Date;
  updatedAt: Date;
  isPinned: boolean;
}

export interface LinkPreview {
  title: string;
  description: string;
  image: string;
  url: string;
  domain: string;
}

export type RootStackParamList = {
  MainTabs: undefined;
  AddNote: {noteId?: string};
  NoteDetail: {note: Note};
};

export type MainTabParamList = {
  Home: undefined;
  Categories: undefined;
  Search: undefined;
  Settings: undefined;
};

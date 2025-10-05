import { notes } from '../../data';

interface Note {
  id: number;
  name: string;
  content?: string;
  createdAt: Date;
  updatedAt: Date;
  isArchived: boolean;
  tags?: string[];
}

// interface CreateNote {
//   title: string;
//   content?: string;
// }

type CreateNote = Pick<Note, "name" | "content" >;

export function addNote(note: CreateNote) {
  if(note.name === "" || note.name === undefined) {
    throw new Error("Title is required");
  }

  const newNote: Note = {
    id: notes.length + 1,
    name: note.name,
    content: note.content,
    createdAt: new Date(),
    updatedAt: new Date(),
    isArchived: false,
  }


  notes.push(newNote);
}
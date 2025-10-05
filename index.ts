import { addNote } from './src/features/notes/add-note';
import { notes } from './src/data';

addNote({
  name: "Note 1",
  content: "This is the content of note 1",
})

addNote({
  name: "Note 2",
  content: "This is the content of note 2",
})

addNote({
  name: "Note 3",
})




console.log(notes);
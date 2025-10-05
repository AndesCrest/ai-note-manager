interface Note {
  id: number;
  name: string;
  content?: string;
  createdAt: Date;
  updatedAt: Date;
  isArchived: boolean;
  tags?: string[];
}

export const notes: Note[] = [{
  id: 1,
  name: "Note 1",
  content: "This is the content of note 1",
  createdAt: new Date(),
  updatedAt: new Date(),
  isArchived: false,
  tags: ["tag1", "tag2"],
}, {
  id: 2,
  name: "Note 2",
  content: "This is the content of note 2",
  createdAt: new Date(),
  updatedAt: new Date(),
  isArchived: false,
  tags: ["tag3", "tag4"],
}, {
  id: 3,
  name: "Note 3",
  createdAt: new Date(),
  updatedAt: new Date(),
  isArchived: false,
  tags: ["tag5", "tag6"],
}];
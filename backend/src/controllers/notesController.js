import Note from "../models/noteModel.js";

// @desc      Get all notes
// @route     GET /api/notes
// @access    Private
export const getAllNotes = async (req, res) => {
  try {
    const notes = await Note.find().sort({ createdAt: -1 });

    return res.status(200).json(notes);
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json({ message: "Server Error: Error fetching notes" });
  }
};

// @desc      Create a new note
// @route     POST /api/notes
// @access    Private
export const createNote = async (req, res) => {
  try {
    const { title, content } = req.body;

    if (!title || !content) {
      return res.status(400).json({ message: "Please fill in all fields" });
    }

    const note = await Note.create({
      title,
      content,
    });

    res.status(201).json(note);
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json({ message: "Server Error: Error creating note" });
  }
};

// @desc      Update a note by ID
// @route     PUT /api/notes/:id
// @access    Private
export const updateNote = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }

    if (req.body.title) {
      note.title = req.body.title;
    }

    if (req.body.content) {
      note.content = req.body.content;
    }

    await note.save();

    return res.status(200).json(note);
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json({ message: "Server Error: Error updating note" });
  }
};

// @desc      Delete a note by ID
// @route     DELETE /api/notes/:id
// @access    Private
export const deleteNote = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }

    await note.deleteOne();

    return res.status(200).json({ message: "Note deleted", note });
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json({ message: "Server Error: Error deleting note" });
  }
};

// @desc      Get a note by ID
// @route     GET /api/notes/:id
// @access    Private
export const getNoteById = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }

    return res.status(200).json(note);
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json({ message: "Server Error: Error fetching note" });
  }
};

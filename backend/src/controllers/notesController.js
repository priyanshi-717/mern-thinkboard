export const getAllNotes = async (req, res) => {
    res.status(200).send("notes fetched successfully");
}

export const createNote = async (req,res) => {
    res.status(201).json({
        message: "created a note successfully"
    })
}

export const updateNote = async (req, res) => {
    res.status(200).json({
        message: "updated a note successfully"
    })
}

export const deleteNote = async (req,res) => {
    message: "deleted a note successfully"
}
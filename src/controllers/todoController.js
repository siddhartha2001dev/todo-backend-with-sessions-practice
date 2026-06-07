import todoSchema from "../models/todoSchema.js";



export const createTodo = async (req, res) => {

    try {
        const { title, description } = req.body;
        const newTodo = await todoSchema.create({ title, description, userId: req.userId });
        return res.status(201).json({
            success: true,
            message: "Todo created successfully!",
            data: newTodo
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    };
};


export const getAllTodo = async (req, res) => {

    try {
        const allTodo = await todoSchema.find({ userId: req.userId });
        return res.status(201).json({
            success: true,
            message: "Todo fetched successfully!",
            data: allTodo
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}


export const deleteTodo = async (req, res) => {

    try {
        const todoId = req.params.id;
        const delTodo = await todoSchema.findOneAndDelete({ todoId, userId: req.userId });
        return res.status(201).json({
            success: true,
            message: "Todo deleted successfully!",
            data: delTodo
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }

}

export const updateTodo = async (req, res) => {
    try {
        const todoId = req.params.id;
        const { title, description } = req.body;
        const newTodo = await todoSchema.findOneAndUpdate({ _id: todoId, userId: req.userId }, { title, description });
        return res.status(200).json({
            success: true,
            message: "Todo updated successfully!",
            data: newTodo
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    };
};
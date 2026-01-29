import {
    createUserService,
    getAllUsersService,
    getUserByIdService,
    updateUserService,
    deleteUserService
} from "../models/usermodel.js";
const handleResponse = (res, data, statusCode = 200) => {
    res.status(statusCode).json(data);
}

export const createUser = async (req, res, next) => {
    try {
        const { username, email } = req.body;   
        const newUser = await createUserService(username, email);
        handleResponse(res, newUser, 201);
    } catch (error) {
        next(error);
    }   
};

export const getAllUsers = async (req, res, next) => {
    try {
        const users = await getAllUsersService();
        handleResponse(res, users);
    } catch (error) {
        next(error);
    }
};

export const getUserById = async (req, res, next) => {          
    try {
        const { id } = req.params;
        const user = await getUserByIdService(id);
        if (!user) {
            const error = new Error("User not found");  
            error.statusCode = 404;
            throw error;

        }
        handleResponse(res, user);
    } catch (error) {
        next(error);
    }   
};

export const updateUser = async (req, res, next) => {
    try {
        const { id } = req.params;  
        const { username, email } = req.body;
        const updatedUser = await updateUserService(id, username, email);
        if (!updatedUser) {
            const error = new Error("User not found");

            error.statusCode = 404;

            throw error;
        }
        handleResponse(res, updatedUser);
    }
    catch (error) {
        next(error);
    }
};

export const deleteUser = async (req, res, next) => {
    try {
        const { id } = req.params;

        const deletedUser = await deleteUserService(id);
        if (!deletedUser) {
            const error = new Error("User not found");
            error.statusCode = 404;
            throw error;
        }
        handleResponse(res, deletedUser);

    } catch (error) {
        next(error);
    }   

};

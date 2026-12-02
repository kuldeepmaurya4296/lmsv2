'use server'
import dbConnect from "@/lib/dbConnect";
import Category from "@/models/Category";
import mongoose from "mongoose";
import { revalidatePath } from "next/cache";
import { cache } from "react";

export async function createCategory(title) {
    try {
        await dbConnect();

        // Check if the title is a non-empty string
        if (typeof title !== "string" || title.trim().length === 0) {
            throw new Error("Invalid category title.");
        }

        // Check if the category title is unique
        const existingCategory = await Category.findOne({ title });
        if (existingCategory) {
            throw new Error("Category title must be unique.");
        }

        // Create a new category
        const category = new Category({ title });

        // Save the new category
        const savedCategory = await category.save();

        // console.log('Category created successfully!');
        revalidatePath(`/courses`);
        revalidatePath(`/courses/[courseId]`, "page");


        return { success: true, data: JSON.parse(JSON.stringify(savedCategory)) };
    } catch (err) {
        console.error('Error creating category:', err);
        throw { success: false, message: err.message };
    }
}

export async function updateCategory(categoryId, title) {
    try {
        await dbConnect();

        // Check if the categoryId is a valid MongoDB ObjectId
        if (!mongoose.isValidObjectId(categoryId)) {
            throw new Error("Invalid category ID.");
        }

        // Check if the title is a non-empty string
        if (typeof title !== "string" || title.trim().length === 0) {
            throw new Error("Invalid category title.");
        }

        // Find the category by ID
        const category = await Category.findById(categoryId);

        // Check if the category exists
        if (!category) {
            throw new Error("Category not found.");
        }

        // Update the category title
        category.title = title;

        // Save the updated category
        const updatedCategory = await category.save();

        // console.log('Category updated successfully!');
        revalidatePath(`/courses/[courseId]`, "page");

        return { success: true, data: JSON.parse(JSON.stringify(updatedCategory)) };
    } catch (err) {
        console.error('Error updating category:', err);
        throw { success: false, message: err.message };
    }
}

export async function deleteCategory(categoryId) {
    try {
        await dbConnect();

        // Check if the categoryId is a valid MongoDB ObjectId
        if (!mongoose.isValidObjectId(categoryId)) {
            throw new Error("Invalid category ID.");
        }

        // Find the category by ID
        const category = await Category.findById(categoryId);

        // Check if the category exists
        if (!category) {
            throw new Error("Category not found.");
        }

        // Delete the category
        await category.remove();

        // console.log('Category deleted successfully!');
        revalidatePath(`/courses/[courseId]`, "page");

        return { success: true, message: "Category deleted successfully!" };
    } catch (err) {
        console.error('Error deleting category:', err);
        throw { success: false, message: err.message };
    }
}


export const getAllCategories = cache(async () => {
    await dbConnect();

    // Retrieve all categories from the database
    const categories = await Category.find({});

    // console.log('All categories retrieved successfully!');
    return categories;
});

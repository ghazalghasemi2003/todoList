import { boolean, object, string } from "zod";

export const createTaskSchema = object({
    title: string().nonempty("Title is required"),
    description: string().min(1,"Description is required").max(300),
    completed: boolean().default(false)
})
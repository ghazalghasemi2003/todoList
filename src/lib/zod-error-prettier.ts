import { flattenError, type ZodError } from "zod";

export function zodErrorPrettier(error: ZodError){
    let errors: string[] = []
    const fieldError = flattenError(error).fieldErrors
    for(const key in fieldError){
        errors.push(fieldError[key as keyof typeof fieldError][0])
    }
    return errors
}
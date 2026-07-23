import { createTask, getTasks } from "../api/task-api"
import { displayTaskMessages } from "../lib/display-task-messages"
import { removeTaskMessages } from "../lib/remove-task-messages"
import { zodErrorPrettier } from "../lib/zod-error-prettier"
import { createTaskSchema } from "../validation/task-schema"
import { initialTaskList } from "./task-list"

const form = document.querySelector<HTMLFormElement>("#task-form")

export function initialCreateTaskForm(){
    form?.addEventListener("submit",async (ev)=>{
        ev.preventDefault()
        const target = ev.target as HTMLFormElement
        const formData = new FormData(target)
        const validation = createTaskSchema.safeParse(Object.fromEntries(formData.entries()))
        if(!validation.success){
            const errors = zodErrorPrettier(validation.error)
            displayTaskMessages("error","messages-container",...errors)
        }else{
            await createTask(validation.data)
            // console.log(validation.data);
            removeTaskMessages("messages-container")
            displayTaskMessages("success","messages-container","task created successfully")
            target.reset()
            initialTaskList()
        }
        
    })
}
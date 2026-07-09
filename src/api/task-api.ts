import type { TaskPostInterface } from "../types/task-type"

export async function createTask(data: TaskPostInterface){
    const response = await fetch("https://6a4f682af45d5352b6115e61.mockapi.io/todo",{
        method: "POST",
        body: JSON.stringify(data)
    })
    const js = await response.json()
    return {success: true , ...js}
}

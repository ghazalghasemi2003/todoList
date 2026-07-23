import type { TaskGetInterface, TaskPostInterface } from "../types/task-type"

export async function createTask(data: TaskPostInterface){
    const response = await fetch("https://6a4f682af45d5352b6115e61.mockapi.io/todo",{
        method: "POST",
        headers:{
            "content-type":"application/json"
        },
        body: JSON.stringify(data)
    })
    const js = await response.json()
    return {success: true , ...js}
}

export async function getTasks(){
    const response = await fetch("https://6a4f682af45d5352b6115e61.mockapi.io/todo")
    const js: TaskGetInterface[] = await response.json()
    return js
}
export async function getTask(id:string){
    const response = await fetch(`https://6a4f682af45d5352b6115e61.mockapi.io/todo/${id}`)
    const js:TaskGetInterface = await response.json()
    return js
}

export async function removeList(id:string){
    await fetch(`https://6a4f682af45d5352b6115e61.mockapi.io/todo/${id}`,{
        method: "DELETE"
    })
}

export async function updateList(id:string){
    await fetch(`https://6a4f682af45d5352b6115e61.mockapi.io/todo/${id}`,{
        method: "PUT",
        headers:{
            "content-type":"application/json"
        },
        body: JSON.stringify({
            completed: true
        })
    })
}
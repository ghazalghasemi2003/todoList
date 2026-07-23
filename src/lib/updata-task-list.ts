import { getTask } from "../api/task-api";

export async function updataTaskList(id: string , btn: HTMLButtonElement){
    const singleTask = await getTask(id)
    if(singleTask.completed == true){
        btn.classList.add("hidden")
    }
}
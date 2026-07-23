// import { getTask, getTasks, removeList, updateList } from "../api/task-api";
// import { initialLucide } from "../lib/lucide";
// import { removeTaskMessages } from "../lib/remove-task-messages";

// export async function initialTaskList(){
//     const container = document.getElementById("task-list")
//     if(container){
//         container.innerHTML=""

//         const list = await getTasks()
//         if(list.length == 0){
//             const emptyList = `<p class="shadow w-fit p-2 rounded badge badge-soft badge-primary">Task is empty!</p>`
//             container.insertAdjacentHTML("beforeend",emptyList)
//         }else{
//             list.forEach((t)=>{
//                 const task = `
//                     <div class="flex flex-col gap-2 shadow-xl rounded">
//                         <div class="flex flex-col gap-2">
//                             <h2 class="text-xl font-semibold">${t.title}</h2>
//                             <p>${t.description}</p>
//                         </div>
//                         <div class="flex items-center gap-2 ">
//                             <button data-btn-remove class="btn btn-error" value=${t.id}><i width="20" hight="20" data-lucide="trash-2"></i></button>
//                             <button data-btn-completed class="btn btn-accent" value=${t.id}><i data-lucide="square-check"></i></button>
//                         </div>
//                     </div>
//                 `
//                 container.insertAdjacentHTML("beforeend",task)
//                 initialLucide()
//             })

//             const removeButtons = document.querySelectorAll<HTMLButtonElement>("[data-btn-remove]")
//             removeButtons.forEach((removeButton)=>{
//                 removeButton.addEventListener("click",async ()=>{
//                     await removeList(removeButton.value)
//                     removeTaskMessages("messages-container")
//                     initialTaskList()
//                 })
//             })

//             const completedButtons = document.querySelectorAll<HTMLButtonElement>("[data-btn-completed]")
//             completedButtons.forEach(async(completedButton)=>{
//                 completedButton.addEventListener("click",async (ev)=>{
//                     const target = ev.currentTarget as HTMLButtonElement
//                     await updateList(target.value)
//                     initialTaskList()
//                 })
//                 const singleTask = await getTask(completedButton.value)
//                 if(singleTask.completed == true){
//                     completedButton.classList.add("hidden")
//                 }
//             })
//         }
//     }
// }
// *********************************************************************************************************
import { getTask, getTasks, removeList, updateList } from "../api/task-api";
import { initialLucide } from "../lib/lucide";
import { removeTaskMessages } from "../lib/remove-task-messages";

export async function initialTaskList(){
    const container = document.getElementById("task-list")
    if(container){
        container.innerHTML=""

        const list = await getTasks()
        
        if(list.length == 0){
            const emptyList = `<p class="shadow w-fit p-2 rounded badge badge-soft badge-primary">Task is empty!</p>`
            container.insertAdjacentHTML("beforeend",emptyList)
        }else{
            list.sort((a,b)=>Number(a.completed) - Number(b.completed))
            list.forEach((t)=>{
                if(t.completed == true){
                    const task = `
                    <div class="flex flex-col gap-2 shadow-xl rounded">
                        <div class="flex flex-col gap-2">
                            <h2 class="text-xl font-semibold">${t.title}</h2>
                            <p>${t.description}</p>
                        </div>
                        <div class="flex items-center gap-2 ">
                            <button data-btn-remove class="btn btn-error" value=${t.id}><i width="20" hight="20" data-lucide="trash-2"></i></button>
                        </div>
                    </div>
                    `
                    container.insertAdjacentHTML("beforeend",task)
                    initialLucide()
                }else{
                    const task = `
                    <div class="flex flex-col gap-2 shadow-xl rounded">
                        <div class="flex flex-col gap-2">
                            <h2 class="text-xl font-semibold">${t.title}</h2>
                            <p>${t.description}</p>
                        </div>
                        <div class="flex items-center gap-2 ">
                            <button data-btn-remove class="btn btn-error" value=${t.id}><i width="20" hight="20" data-lucide="trash-2"></i></button>
                            <button data-btn-completed class="btn btn-accent" value=${t.id}><i data-lucide="square-check"></i></button>
                        </div>
                    </div>
                    `
                    container.insertAdjacentHTML("beforeend",task)
                    initialLucide()
                } 
            })

            const removeButtons = document.querySelectorAll<HTMLButtonElement>("[data-btn-remove]")
            removeButtons.forEach((removeButton)=>{
                removeButton.addEventListener("click",async ()=>{
                    await removeList(removeButton.value)
                    removeTaskMessages("messages-container")
                    initialTaskList()
                })
            })

            const completedButtons = document.querySelectorAll<HTMLButtonElement>("[data-btn-completed]")
            
            completedButtons.forEach(async(completedButton)=>{
                completedButton.addEventListener("click",async (ev)=>{
                    const target = ev.currentTarget as HTMLButtonElement
                    await updateList(target.value)
                    initialTaskList()
                })
                const singleTask = await getTask(completedButton.value)
                if(singleTask.completed == true){
                    completedButton.classList.add("hidden")
                }
            })
        }
    }
}
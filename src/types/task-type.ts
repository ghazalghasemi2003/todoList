export interface TaskPostInterface{
    title: string;
    description: string;
    completed: boolean;
}
export interface TaskGetInterface{
    title: string;
    description: string;
    completed: boolean;
    id:string;
}
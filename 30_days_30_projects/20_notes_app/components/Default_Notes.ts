export type Note = {
    id:number;
    title:string;
    content:string;
}


const defaultNotes:Note[] = [
    {
        id: 1,
        title: "Grocery List",
        content: "Milk, Eggs, Bread, Apples",
    },
    {
        id: 2,
        title: "Meeting Notes",
        content: "Discuss new project timeline, assign tasks to team",
    },
    {
        id: 3,
        title: "Idea for App",
        content: "Develop a note-taking app with a clean and minimalist design",
    },
    {
        id: 4,
        title: "To-Do List",
        content: "Buy groceries, call mom, clean the house",
    }
]





export default defaultNotes
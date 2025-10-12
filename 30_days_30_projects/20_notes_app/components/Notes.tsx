'use client'

import { useEffect, useState } from "react"
import defaultNotes from "./Default_Notes";
import { Note } from "./Default_Notes";
import { Button } from "./ui/button";
import { Label } from "./ui/label";
import { FilePenIcon, TrashIcon } from "lucide-react";
import Spline from "@splinetool/react-spline";
import {motion} from "framer-motion"


// Custom hook to manage localStorage with state
function useLocalStorage<T>(key:string, initialValue:T){
    // State to store the value
    const [storedValue, setStoredValue] = useState<T>(initialValue)

    // useEffect to load stored value from localStorage when the component mounts
    useEffect(() => {
        if (typeof window !== 'undefined'){
            try {
                const item = window.localStorage.getItem(key);
                if(item){
                    setStoredValue(JSON.parse(item))
                }
            }
            catch (error){
                console.log(error)
            }
        }
    }, [key]);
    
    // Function to set a new value both in state and localStorage

    const setValue = (value:T | ((val:T) => T)) => {
        try {
            const valueToStore =
                value instanceof Function ? value(storedValue) : value;
            setStoredValue(valueToStore);
            if (typeof window !== "undefined") {
                window.localStorage.setItem(key, JSON.stringify(valueToStore));
            }
        } catch (error) {
            console.error(error);
        }
    }

    return [storedValue, setValue] as const;
}

export default function NotesApp() {

    // State to manage notes using localStorage
    const [notes, setNotes] = useState<Note[]>(defaultNotes)

    // State to manage new note input
    const [newNote, setNewNote] = useState<{ title: string; content: string }>({
        title: "",
        content: "",
    });

    // State to manage the ID of the note being edited
    const [editingNoteId, setEditingNoteId] = useState<number | null>(null);
  
    // State to check if the component is mounted
    const [isMounted, setIsMounted] = useState<boolean>(false);

    // useEffect to set the component as mounted
    useEffect(() => {
      setIsMounted(true);
    }, []);

    // Function to handle adding a new note
    const handleAddNote = (): void => {
        if (newNote.title.trim() && newNote.content.trim()) {
        const newNoteWithId = { id: Date.now(), ...newNote };
        setNotes([...notes, newNoteWithId]);
        setNewNote({ title: "", content: "" });
        }
    };

    // Function to handle editing a note
    const handleEditNote = (id: number): void => {
      const noteToEdit = notes.find((note) => note.id === id);
      if (noteToEdit) {
        setNewNote({ title: noteToEdit.title, content: noteToEdit.content });
        setEditingNoteId(id);
      }
    };

    // Function to handle updating a note
    const handleUpdateNote = (): void => {
      if (newNote.title.trim() && newNote.content.trim()) {
        setNotes(
          notes.map((note) =>
            note.id === editingNoteId
              ? { id: note.id, title: newNote.title, content: newNote.content }
              : note
          )
        );
        setNewNote({ title: "", content: "" });
        setEditingNoteId(null);
      }
    };

    // Function to handle deleting a note
    const handleDeleteNote = (id: number): void => {
        setNotes(notes.filter((note) => note.id !== id));
    };

    // Return null if the component is not mounted to avoid SSR issues
    if (!isMounted) {
        return null;
    }

return (
    <>
        <div className="flex flex-col h-screen w-full relative z-[10]">
            {/* BG-Graphics */}
            <div className="absolute z-[-10] top-20 w-full h-screen flex justify-center items-center">

                <Spline
                    scene="https://prod.spline.design/oim9PTzYXpmy-HkY/scene.splinecode"
                    className="scale-100"
                />
            </div>
            {/* Head */}
            <header className="px-4 py-2 shadow-lg text-center bg-gray-300 backdrop-blur-lg">
                <motion.h1 className="text-4xl font-bold "
                initial={{opacity:0, y:-50}}
                animate={{opacity:1, y:0}}
                transition={{
                    type:"spring",
                    stiffness:100,
                    damping:20,
                    delay:0.3,
                    duration:2.8,
                }}
                >
                    Note<span className="text-[#213afe]"> App.</span>
                </motion.h1>
                <motion.p className="font-semibold "
                    initial={{opacity:0, x:500}}
                    animate={{opacity:1, x:0}}
                    transition={{
                        type:"spring",
                        stiffness:100,
                        damping:20,
                        delay:0.3,
                        duration:3.8,
                    }}
                >
                    Add your notes here to remember them
                </motion.p>
            </header>

            {/* Main */}
            <main className="flex p-4 flex-col flex-1 justify-center items-center ">
                <motion.div 
                    className="mb-4 p-8 rounded-lg bg-white/30 backdrop-blur-md shadow-lg hover:border-[#213afe] border-2"
                    initial={{opacity:0, x:-500}}
                    animate={{opacity:1, x:0}}
                    transition={{
                        type:"spring",
                        stiffness:100,
                        damping:20,
                        delay:0.3,
                        duration:2.8,
                    }}
                >
                    {/* Input for note title */}
                    <Label id="title" className="mb-1 text-lg font-semibold">Title:</Label>
                    <input
                        type="text"
                        placeholder="Enter your note title"
                        value={newNote.title || ""}
                        onChange={(e) => setNewNote({...newNote, title:e.target.value})}
                        className="w-full max-w-full rounded-md border border-input bg-background p-2 text-foreground focus:outline-[#213afe] focus:ring-1 focus:ring-primary"
                        id="title"
                    />
                    
                    {/* Textarea for note content */}
                    <Label id="Content" className="mb-1 text-lg font-semibold">Content:</Label>
                    <textarea
                        placeholder="Enter your note content"
                        value={newNote.content || ""}
                        onChange={(e) =>
                          setNewNote({ ...newNote, content: e.target.value })
                        }
                        className="mt-2 w-full rounded-md border border-input bg-background p-2 text-foreground focus:outline-[#213afe] focus:ring-1 focus:ring-primary"
                        rows={4}
                        id="Content"
                    />

                    {/* Button to add or update note */}
                    {editingNoteId === null ? (
                        <Button onClick={handleAddNote} className="mt-2 bg-[#213afe] hover:bg-[#213afe]/80">
                            Add Note
                        </Button>
                    ):(
                        <Button onClick={handleUpdateNote} className="mt-2 bg-[#213afe] hover:bg-[#213afe]/80">
                            Updated Note
                        </Button>
                    )}
                </motion.div>

                {/* Display list of notes */}
                <span className="max-w-md w-full h-0.5 bg-[#213afe] my-10"></span>
                    <h2 className="text-2xl font-semibold mb-4">Your Notes:</h2>
                <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4 ">
                    {notes.map((note) => (
                        // Card
                        <motion.div 
                            key={note.id}
                            className="p-4 hover:border-[#213afe] border-2 shadow-[#213afe]/20 shadow-lg hover:scale-105 transition-all duration-500 bg-white/30 backdrop-blur-md flex flex-col gap-6 rounded-xl"
                            initial={{ opacity: 0, x: -150 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{
                                type: "spring",
                                stiffness: 100,
                                damping: 25,
                                delay: 1 + note.id * 0.2,
                                duration: 0.5,
                            }} 
                        >
                            <div className="flex items-center justify-between">
                                <h2 className="text-lg font-medium">{note.title}</h2>
                                <div className="flex items-center justify-center gap-2">
                                    <Button
                                        variant="ghost"
                                        size={"icon"}
                                        onClick={()=>handleEditNote(note.id)}
                                        className="hover:bg-[#213afe] hover:text-white"
                                    >
                                        <FilePenIcon className="w-4 h-4"/>
                                    </Button>
                                    <Button
                                        variant="ghost"
                                        size={"icon"}
                                        onClick={()=>handleDeleteNote(note.id)}
                                        className="hover:bg-red-800 hover:text-white"
                                    >
                                        <TrashIcon className="w-4 h-4"/>
                                    </Button>
                                </div>
                            </div>
                            <p className="mt-2 text-muted-foreground">{note.content}</p>
                        </motion.div>
                    ))}
                </div>
            </main>
            {/* Footer */}
            <div className="flex flex-col items-center">
                <span className="max-w-md w-full h-0.5 bg-[#213afe] mt-5"></span>
                <p className="my-5 text-sm font-semibold">Made by Osama Bin Adnan with ❤️. All rights reserved</p>
            </div>
        </div>
    </>
  )
}

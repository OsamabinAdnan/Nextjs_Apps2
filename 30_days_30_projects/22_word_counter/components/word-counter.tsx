'use client'

import { ChangeEvent, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";
import Spline from "@splinetool/react-spline";
import { motion } from "framer-motion";


export default function WordCounter() {

    // State to manage the input text
    const [text, setText] = useState<string>("")

    // Function to handle text input changes
    const handleTextChange =(event:ChangeEvent<HTMLTextAreaElement>) => {
        setText(event.target.value)
    };

    // Function to clear the input text
    const clearText = () => {
        setText("");
    };

    // Calculate word count
    const wordCount = text
    .trim()
    .split(/\s+/)
    .filter((word) => word).length;

    // Calculate character count
    const charCount = text.length;

    // JSX return statement rendering the Word Counter UI
  return (
    <>
        <div className="relative flex flex-col items-center justify-center h-screen gap-6 z-100">
            <Spline
                scene="https://draft.spline.design/bjuHAU1RYmPurOPv/scene.splinecode"
                className="absolute top-0 left-0 w-full h-full -z-10"
            />
            <Card className="w-full max-w-md bg-white/50 backdrop-blur-sm border border-white">
                <CardHeader className="text-center">
                    <CardTitle className="text-4xl font-bold">Text Analysis</CardTitle>
                    <CardDescription className="text-md font-semibold text-black">
                        Enter text and see the word and character count.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {/* Textarea for input text */}
                    <Textarea
                        id="text-input"
                        placeholder="Enter your text here..."
                        className="h-32 resize-none placeholder:text-black border border-white focus:placeholder:text-black"
                        value={text}
                        onChange={handleTextChange}
                    />
                    {/* Display word and character count */}
                    <motion.div 
                        className="text-center space-y-4"
                        initial={{ opacity: 0 , y: 200}}
                        animate={{ opacity: 1 , y: 0}}
                        transition={
                            { 
                                duration: 1.8,
                                delay: 0.8,
                                ease: "easeInOut"
                            }
                        }
                    >
                        <div className="text-2xl font-semibold">
                            <span id="word-count" className="text-violet-700">{wordCount}</span> words, {" "}
                            <span id="char-count" className="text-violet-700">{charCount}</span> characters
                        </div>
                        {/* Button to clear the input text */}
                        <Button 
                            onClick={clearText}
                            className="bg-violet-700 hover:bg-purple-700 hover:scale-105 transition-all duration-300 ease-in-out"
                        >
                            Clear
                        </Button>
                    </motion.div>
                </CardContent>
            </Card>
        </div>
    </>
  )
}

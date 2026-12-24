import express from 'express'
import 'dotenv/config'
const app = express()

const port = process.env.PORT;
app.get('/',(req,res)=>{
    res.send("Page Working")
})

app.get('/profile',(req,res)=>{
    res.send("This is a profile page")
})
app.get('/api/jokes',(req,res)=>{
    const jokes = [
    {
        id: 1,
        category: "Programming",
        question: "Why do programmers prefer dark mode?",
        answer: "Because light attracts bugs!"
    },
    {
        id: 2,
        category: "Programming",
        question: "Why did the JavaScript developer wear glasses?",
        answer: "Because he couldn't C#!"
    },
    {
        id: 3,
        category: "Technology",
        question: "What does a computer do when it's hungry?",
        answer: "It eats chips!"
    },
    {
        id: 4,
        category: "Programming",
        question: "Why was the JavaScript developer sad?",
        answer: "Because he didn't Node how to Express himself!"
    },
    {
        id: 5,
        category: "General",
        question: "Why don't skeletons fight each other?",
        answer: "They don't have the guts!"
    },
    {
        id: 6,
        category: "General",
        question: "What do you call a fake noodle?",
        answer: "An impasta!"
    },
    {
        id: 7,
        category: "Programming",
        question: "Why do programmers hate nature?",
        answer: "It has too many bugs!"
    },
    {
        id: 8,
        category: "Technology",
        question: "Why did the computer go to the doctor?",
        answer: "Because it had a virus!"
    },
    {
        id: 9,
        category: "General",
        question: "What did one wall say to the other wall?",
        answer: "I'll meet you at the corner!"
    },
    {
        id: 10,
        category: "Programming",
        question: "What is a programmer's favorite place to hang out?",
        answer: "The Foo Bar!"
    },
    {
        id: 11,
        category: "General",
        question: "Why can't your nose be 12 inches long?",
        answer: "Because then it would be a foot!"
    },
    {
        id: 12,
        category: "Programming",
        question: "Why did the developer go broke?",
        answer: "Because he used up all his cache!"
    },
    {
        id: 13,
        category: "General",
        question: "What do you call cheese that isn't yours?",
        answer: "Nacho cheese!"
    },
    {
        id: 14,
        category: "Technology",
        question: "Why was the smartphone wearing glasses?",
        answer: "Because it lost its contacts!"
    },
    {
        id: 15,
        category: "Programming",
        question: "What is the biggest lie in programming?",
        answer: "It works on my machine!"
    }
];
res.send(jokes)
})

app.listen(port,()=>{
    console.log(`The app is runing on http://localhost:${port}`)
})
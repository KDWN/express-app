import mongoose from "mongoose";

const personSchema = mongoose.Schema({
    name: String,
    age: Number,
    email: String,
})

export const Person = mongoose.model("Person", personSchema)
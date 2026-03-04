# Mongoose One-to-Few Relationship Demo

This project demonstrates how to implement a **One-to-Few relationship** in MongoDB using **Mongoose** in a Node.js environment.
It showcases how a parent document can embed a small number of related child documents within a single collection.

In this example, a **User document acts as the parent**, and each user can have multiple **embedded address documents**. The project also demonstrates how new child documents can be dynamically added and saved using Mongoose.

## Features

* Implementation of **One-to-Few relationships** using embedded documents
* **Parent–child schema design** with Mongoose
* Dynamic addition of child documents to the parent document
* Example of saving documents to MongoDB using **Mongoose models**

## Tech Stack

* **Node.js** – JavaScript runtime environment
* **MongoDB** – NoSQL database
* **Mongoose** – ODM (Object Data Modeling) library for MongoDB

## Project Structure

```
project-folder
│
├── user.js        # Mongoose schema and demo logic
├── package.json
└── README.md
```

## Example

A user document with multiple addresses:

```json
{
  "username": "Pattyyyyyy",
  "addresses": [
    { "location": "Australia", "city": "Brisbane" },
    { "location": "India", "city": "Hyderabad" }
  ]
}
```

## Learning Purpose

This project is created as part of learning **MongoDB relationships in Mongoose**, specifically how to model **One-to-Few relationships using embedded documents**.

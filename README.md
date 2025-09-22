# Basic Informational Site Server

> This project is a simple informational website server built with pure Node.js as part of The Odin Project's full-stack curriculum.

This server is designed to serve different HTML pages based on the user's URL request. It demonstrates the fundamentals of creating a web server, handling routing, and serving static files using only the core modules of Node.js, without any external frameworks like Express.

## Features

-   **Static Page Serving**: Serves `index.html`, `about.html`, and `contact-me.html`.
-   **Basic Routing**: Routes requests for `/`, `/about`, and `/contact-me` to the appropriate pages.
-   **404 Handling**: Serves a custom `404.html` page for any URL that is not recognized.

## Technologies Used

-   **Node.js**: The runtime environment for executing the server-side JavaScript code.
-   **Core Node Modules**:
    -   `http`: For creating the HTTP server.
    -   `fs` (File System): For reading the HTML files from the disk.
    -   `url`: For parsing the request URL to determine the path.
    -   `path`: For handling and transforming file paths.
-   **HTML**: For the content of the web pages.

## Setup and Usage

To run this project locally on your machine:

1.  **Clone the repository:**
    ```bash
    git clone [https://github.com/YOUR_USERNAME/YOUR_REPOSITORY_NAME.git](https://github.com/YOUR_USERNAME/YOUR_REPOSITORY_NAME.git)
    ```

2.  **Navigate to the project directory:**
    ```bash
    cd YOUR_REPOSITORY_NAME
    ```

3.  **Start the server:**
    ```bash
    node index.js
    ```

4.  **View the site:**
    Open your web browser and navigate to `http://localhost:8080`.

## Learning Goals

This project served as practice for understanding:

-   The fundamentals of how a back-end server works.
-   Creating and managing an HTTP server in Node.js.
-   Handling requests and responses manually.
-   Implementing a basic routing system without a framework.
-   The asynchronous nature of Node.js, especially when reading files.

## Acknowledgments

This project was completed as part of [The Odin Project](https://www.theodinproject.com/)'s curriculum.
const heading = React.createElement(
  "h1",
  { id: "heading" },
  "Hello World from React"
);
console.log(heading);
//if we do console.log(heading), we will get an object
//React.createElement() takes 3 arguments:1. HTML tag name,2. attributes in the form of an object,3. content inside the HTML tag

const root = ReactDOM.createRoot(document.getElementById("root"));
console.log(root);
//if we do console.log(root), we will get a root object
//ReactDOM.createRoot() takes 1 argument:1. HTML element where we want to render our react code

root.render(heading);

const heading2 = React.createElement(
  "div",
  { id: "parent" },

  [React.createElement(
    "div",
    { id: "child" },
    [React.createElement("h1", {}, "I am h1 tag"), React.createElement("h2", {}, "I am h2 tag") ]
  ),
  React.createElement(
    "div",
    { id: "child2" },
    [React.createElement("h1", {}, "I am h1 tag"), React.createElement("h2", {}, "I am h2 tag") ]
  )
]
);
const root2 = ReactDOM.createRoot(document.getElementById("root2"));
root2.render(heading2);

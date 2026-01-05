const heading=React.createElement(
    "div",
    {id:"parent"},
    React.createElement(
        "div",
        {id:"child1"},
        "This is first child of parent",
        React.createElement(
            "p",
            {id:"para"},
            "Hey there! I am React here"
        )    
    ),
    
);
const root=ReactDOM.createRoot(document.getElementById("root"));
root.render(heading)
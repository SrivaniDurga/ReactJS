const heading=React.createElement(
    "div",
    {id:"parent"},
    [
      React.createElement(
        "div",
        {id:"child1"},
        "This is first child of parent",[
          React.createElement(
            "h2",
            {id:"heading2"},
            "Hey there! I am React here"),
          React.createElement("p",
            {id:"para"},
            "Learning React is interesting"),
        ]),

        React.createElement(
        "div",
        {id:"child2"},
        "This is second child of parent",[
          React.createElement(
            "h3",
            {id:"heading3"},
            "Hey there! I am React here"),
          React.createElement("p",
            {id:"para2"},
            "Learning React is interesting"), 
        ]),
    ]);

    
const root=ReactDOM.createRoot(document.getElementById("root"));
root.render(heading)
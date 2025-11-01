import React from "react";
import Card from "./components/Card";
import dataa from "./data.json";

const App = () => {
    let items = [];

    // for (let i = 0; i < dataa.length; i++) {
    //     items.push(<Card name={dataa[i].name} title={dataa[i].title} desc={dataa[i].desc} />);
    // }
    items = dataa.map((items) => <Card name={items.name} title={items.title} desc={items.desc} />);
    return (
        <div>
            <h1 className="headingstyle text">bismillah</h1>
            {items}
        </div>
    );
};

export default App;

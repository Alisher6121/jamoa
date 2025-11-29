import { useState } from "react";

function Card() {
    return <h1>Card componenti</h1>;
}

function Button() {
    return <h1>Button componenti</h1>
}

function UserInfo() {
    return <h1>UserInfo componenti</h1>
}

function Salom(props) {
    return <h1>Salom, {props.name}</h1>
}

function Counter() {
    const [son, setSon] = useState(0);

    return (
        <div>
            <h1>{son}</h1>
            <button onClick={() => setSon(son + 1)}>+</button>
            <button onClick={() => setSon(son - 1)}>-</button>
        </div>
    )
}
export {Card, Button, UserInfo, Salom, Counter};
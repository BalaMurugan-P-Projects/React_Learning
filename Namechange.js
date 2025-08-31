
import {usesate, useState} from 'react';
const NameChange = () => {
    const [name,setname] = useState("");
    return (
        <div>
            <input type="text" placeholder="Enter your Name" value={name} onChange={(e) => setname(e.target.value)} />
            <p>Hello , {name}</p>
        </div>
    );
}
export default NameChange;
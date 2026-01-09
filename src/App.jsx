import React, { useState } from 'react'
import QrCode from './QrCode'

function App() {
    const [data, setData] = useState('');

    const InputCSS = {
        padding: "5px",
        border: "2px solid red"
    }

    const handleChannge = (e) => {
        setData(e.target.value);
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        setData(data)
    }


    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input type="text" placeholder="Enter your name "value={data} style={InputCSS} onChange={handleChannge(e)} />
                <button type='submit' >click</button>
            </form>
            {
                data ? <p>{data}</p> : <></>
            }
            <QrCode />
        </div>
    )
}

export default App

import React, {useEffect, useState} from "react";
import {useNavigate} from "react-router-dom";

export default function StartPage () {
    const navigate = useNavigate();
    return (
        <div>
            StartPage
            <button onClick={()=>{navigate('/home')}}>start planning your menu</button>
        </div>

    )
}
import React from 'react'
import styleAbout from "./about.module.css";
export default function Welcome() {
    return (
        <div>
            <div className={styleAbout.welcome}>
                <h5>Who Are We</h5>
                <h1>Welcome To Flone</h1>
                <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
            </div>
        </div>
    )
}

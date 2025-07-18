import styleContact from "./contact.module.css"
import { FaPhoneAlt } from "react-icons/fa";
import { IoEarthSharp } from "react-icons/io5";
import { FaLocationDot } from "react-icons/fa6";
import { FaFacebookF } from "react-icons/fa";
import { FaPinterestP } from "react-icons/fa";
import { FaTumblr } from "react-icons/fa";
import { FaVimeoV } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { Link } from "react-router-dom"




function Contact() {
    return (
        <>
            <div className={styleContact.title}>
                <p><Link to="/home" >home</Link> /contact</p>
            </div>
            <div className={styleContact.column}>
                <div className={styleContact.connect}>
                    <div className={styleContact.row}>
                        <div className={styleContact.connect_column}>
                            <ul>
                                <li>
                                    <div className={styleContact.icon}><FaPhoneAlt /></div>
                                    <div className={styleContact.content}>
                                        <p>+012 345 678 102</p>
                                        <p>+012 345 678 102</p>
                                    </div>
                                </li>
                                <li>
                                    <div className={styleContact.icon}><IoEarthSharp /></div>
                                    <div className={styleContact.content}>
                                        <p>yourname@email.com<br /></p>
                                        <p>yourwebsitename.com</p>
                                    </div>
                                </li>
                                <li> <div className={styleContact.icon}><FaLocationDot /></div>
                                    <div className={styleContact.content}>
                                        <p>Address goes here,</p>
                                        <p>street, Crossroad 123.</p>
                                    </div>
                                </li>
                            </ul>
                        </div>
                        
                    </div>
                    <div className={styleContact.follow}>
                        <h2>
                            Follow Us
                        </h2>
                        <ul>
                            <li><a href="#"><FaFacebookF /></a></li>
                            <li><a href="#"><FaPinterestP /></a></li>
                            <li><a href="#"><FaTumblr /></a></li>
                            <li><a href="#"><FaVimeoV /></a></li>
                            <li><a href="#"><FaTwitter /></a></li>
                        </ul>
                    </div>
                </div>
                <div className={styleContact.form}>
                    <h2>Get In Touch</h2>
                     <form className={styleContact.format}>
                        <input
                            type="name"
                            placeholder="name"
                            className={styleContact.input}
                            required
                        />
                        <input
                            type="email"
                            placeholder="Email"
                            className={styleContact.input}
                            required
                        />
                        <input
                            type="subject"
                            placeholder="subject"
                            className={styleContact.subject}
                            required
                        />
                        <textarea className={styleContact.text} placeholder="your massage"></textarea>
                        <button className={styleContact.style} type="submit">SEND</button>
                    </form>
                </div>
            </div>
        </>
    )
}
export default Contact;
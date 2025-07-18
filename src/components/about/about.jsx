import styleAbout from "./about.module.css";
import { Link } from "react-router-dom"
import { FaRegArrowAltCircleRight } from "react-icons/fa";
import img1 from "../home/images/banner-1.jpg";
import img2 from "../home/images/banner-2.jpg";
import img3 from "../home/images/banner-3.jpg";
import { RiProjectorLine } from "react-icons/ri";
import { TfiCup } from "react-icons/tfi";
import { FaRegLightbulb, FaRegSmile } from "react-icons/fa";
import CountUp from "react-countup";

import { FaPhoneAlt } from "react-icons/fa";
import { IoEarthSharp } from "react-icons/io5";
import { FaLocationDot } from "react-icons/fa6";
import { FaFacebookF } from "react-icons/fa";
import { FaPinterestP } from "react-icons/fa";
import { FaTumblr } from "react-icons/fa";
import { FaVimeoV } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import logo1 from "../home/images/brand-logo-1.png"
import logo2 from "../home/images/brand-logo-2.png"
import logo3 from "../home/images/brand-logo-3.png"
import logo4 from "../home/images/brand-logo-4.png"
import logo5 from "../home/images/brand-logo-5.png"
import Welcome from "./welcome";
import Acc from "../home/componentPages/Accessories";
import Team from "./team";
function About() {
    return (
        <>
            <div className={styleAbout.title}>
                <p><Link to="/home">home</Link> / About</p>
            </div>

           
            <Welcome />
            <Acc />
           

          

            <div className={styleAbout.about_our}>
                <div className={styleAbout.row}>
                    <div className={styleAbout.column}>
                        <h3>Our Vision</h3>
                        <p>Flone provides how all this mistaken idea of denouncing pleasure and praising pain was born and will give you a complete account of the system.</p>
                    </div>
                    <div className={styleAbout.column}>
                        <h3>Our Mission</h3>
                        <p>We aim to provide the best services with high standards to fulfill the needs and satisfaction of our customers.</p>
                    </div>
                    <div className={styleAbout.column}>
                        <h3>Our Values</h3>
                        <p>We believe in quality, integrity, and innovation while maintaining a sustainable and friendly work environment.</p>
                    </div>
                </div>
            </div>

            <div className={styleAbout.funfact_area}>
                <div className={styleAbout.container}>
                    <div className={styleAbout.row}>
                        <div className={styleAbout.column}>
                            <div className={styleAbout.count}>
                                <div className={styleAbout.icon}>
                                    <RiProjectorLine style={{ fontSize: "40px" }} />
                                </div>
                                <h2 className="count">
                                    <CountUp start={1} end={360} duration={5} />
                                </h2>
                                <span className={styleAbout.name}>project done</span>
                            </div>
                        </div>
                        <div className={styleAbout.column}>
                            <div className={styleAbout.count}>
                                <div className={styleAbout.icon}>
                                    <TfiCup style={{ fontSize: "40px" }} />
                                </div>
                                <h2 className="count">
                                    <CountUp start={1} end={690} duration={5} />
                                </h2>
                                <span className={styleAbout.name}>cups of coffee</span>
                            </div>
                        </div>
                        <div className={styleAbout.column}>
                            <div className={styleAbout.count}>
                                <div className={styleAbout.icon}>
                                    <FaRegLightbulb style={{ fontSize: "40px" }} />
                                </div>
                                <h2 className="count">
                                    <CountUp start={1} end={100} duration={5} />
                                </h2>
                                <span className={styleAbout.name}>branding</span>
                            </div>
                        </div>
                        <div className={styleAbout.column}>
                            <div className={styleAbout.count}>
                                <div className={styleAbout.icon}>
                                    <FaRegSmile style={{ fontSize: "40px" }} />
                                </div>
                                <h2 className="count">
                                    <CountUp start={1} end={420} duration={5} />
                                </h2>
                                <span className={styleAbout.name}>happy clients</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Team />
            {/* our team */}
            {/* <div className={styleAbout.container}>
                <div className={styleAbout.row}>
                <div className={styleAbout.column}>
                    <div className={styleAbout.image}>
                        <image src={team1} alt="team1" />
                    </div>
                    <div className={styleAbout.content}>
                        <h4>Mr.Mike Banding</h4>
                        <span>Manager</span>
                    </div>
                    </div>
                    <div className={styleAbout.column}>
                        <div className={styleAbout.image}>
                            <image src={team1} alt="team1" />
                        </div>
                        <div className={styleAbout.content}>
                            <h4>Mr.Mike Banding</h4>
                            <span>Manager</span>
                        </div>
                    </div>
                    <div className={styleAbout.column}>
                        <div className={styleAbout.image}>
                            <image src={team1} alt="team1" />
                        </div>
                        <div className={styleAbout.content}>
                            <h4>Mr.Mike Banding</h4>
                            <span>Manager</span>
                        </div>
                    </div>
                    <div className={styleAbout.column}>
                        <div className={styleAbout.image}>
                            <image src={team1} alt="team1" />
                        </div>
                        <div className={styleAbout.content}>
                            <h4>Mr.Mike Banding</h4>
                            <span>Manager</span>
                        </div>
                    </div>

                </div>
           </div>  */}
        
            {/* logo brands */}
            <div className={styleAbout.logoBrand}>
                <div className={styleAbout.logo }><img src={logo1} alt="logo band" /></div>
                <div className={styleAbout.logo }><img src={logo2} alt="logo band" /></div>
                <div className={styleAbout.logo }><img src={logo3} alt="logo band" /></div>
                <div className={styleAbout.logo }><img src={logo4} alt="logo band" /></div> 
                <div className={styleAbout.logo}><img src={logo5} alt="logo band" /></div> 
            </div>
        </>
    );
}

export default About;

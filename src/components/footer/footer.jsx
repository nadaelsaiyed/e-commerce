import styleFooter from "./footer.module.css"
import img from "../home/images/logo.png"
function Footer() {
    return (
        <>
            <footer className={styleFooter.footer}>
                <div className={styleFooter.column}>
                    <img src={img} alt="logo image"></img>
                    <p>© 2025 Flone.
                    All Rights Reserved</p>
                </div>
                <div className={styleFooter.column}>
                    <h4>ABOUT US</h4>
                    <ul className={styleFooter.row}>
                        <li><a href="#">About us</a></li>
                        <li><a href="#">Store location</a></li>
                        <li><a href="#">Contact</a></li>
                        <li><a href="#">Orders tracking</a></li>
                    </ul>
                </div>
                <div className={styleFooter.column}>
                    <h4>USEFUL LINKS</h4>
                    <ul className={styleFooter.row}>
                        <li><a href="#">Returns</a></li>
                        <li><a href="#">Support Policy</a></li>
                        <li><a href="#">Size guide</a></li>
                        <li><a href="#">FAQs</a></li>
                    </ul>
                </div>
                <div className={styleFooter.column}>
                    <h4>FOLLOW US</h4>
                    <ul className={styleFooter.row}>
                        <li><a href="#">Facebook</a></li>
                        <li><a href="#">Twitter</a></li>
                        <li><a href="#">Instagram</a></li>
                        <li><a href="#">Youtube</a></li>
                    </ul>
                </div>
            </footer>
        </>
    )
}
export default Footer;

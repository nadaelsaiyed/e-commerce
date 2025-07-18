import style from '../style/acc.module.css'
import { FaRegArrowAltCircleRight } from "react-icons/fa";
import img1 from "../images/banner-1.jpg"
import img2 from "../images/banner-2.jpg"
import img3 from "../images/banner-3.jpg"
function Acc() {
    return (
        <>
            <div className={style.accessories}>
                <div className={`${style.acc} ${style.one}`}>
                    <img src={img1}></img>
                    <div className={style.content}>
                        <h2> watches</h2>
                        <p>Starting at <span>$99.00</span></p>
                        <FaRegArrowAltCircleRight style={{ color: "#915342", fontSize: "20px" }} />

                    </div>
                </div>
                <div className={`${style.acc} ${style.two}`}>
                        <img src={img2}></img>
                    <div className={style.content}>
                        <h2> Plo Bag</h2>
                        <p>Starting at <span>$99.00</span></p>
                        <FaRegArrowAltCircleRight style={{ color: "#915342", fontSize: "20px" }} />
                    </div>
                </div>
                <div className={`${style.acc} ${style.three}`}>
                        <img src={img3}></img>
                    <div className={style.content}>
                        <h2> Sunglass</h2>
                        <p>Starting at <span> $99.00</span></p>
                        <FaRegArrowAltCircleRight style={{ color: "#915342", fontSize: "20px" }} />

                    </div>
                </div>
            </div>
        </>
    )
}
export default Acc
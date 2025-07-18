import stylehero from '../style/hero.module.css'
const shop = () => {
    alert("if you want shop please login")
}
function Hero() {
    return (
        <>
            <div className={stylehero.hero}>
                <div className={stylehero.content}>
                    <h3>___________Sale Off 40%</h3>
                    <h1 class="animated"> Summer Offer <br /> 2020 Collection</h1>
                    <button onClick={shop}>shop now</button>
                </div>
            </div>
           
        </>
    )
}
export default Hero;

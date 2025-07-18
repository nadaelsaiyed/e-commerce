import styleBlog from "../style/blog.module.css"
import img1 from "../images/blog-1.jpg"
import img2 from "../images/blog-2.jpg"
import img3 from "../images/blog-3.jpg"
function Blog() {
    return (
        <>
            <div className={styleBlog.blog}>
                <h2 className={styleBlog.title}>__________ Our Blog __________ </h2>
                <div className={styleBlog.group}>
                <div className={styleBlog.card}>
                    <div className={styleBlog.image}>
                            <img src={img1} href="blog image"></img>
                    </div>
                    
                    <div className={styleBlog.content}>
                        <h3>
                            <a href="#">A guide to latest trends</a>
                        </h3>
                        <p>By Admin</p>
                    </div>
                </div>
                <div className={styleBlog.card}>
                        <div className={styleBlog.image}>
                            <img src={img2} href="blog image"></img>
                        </div>
                    <div className={styleBlog.content}>
                        <h3>
                            <a href="#">Five ways to lead a happy life</a>
                        </h3>
                        <p>By Admin</p>
                    </div>
                </div>
                <div className={styleBlog.card}>
                        <div className={styleBlog.image}>
                            <img src={img3} href="blog image"></img>
                        </div>
                    <div className={styleBlog.content}>
                        <h3>
                            <a href="#">Tips on having a happy life</a>
                        </h3>
                        <p>By Admin</p>
                    </div>
                </div>
                </div>
            </div>
        </>
    )
}
export default Blog;
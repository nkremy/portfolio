import "./Footer.css";
import footer_logo from "../../Assets/footer_logo.png";
import user_icon from "../../Assets/user_logo.png";
export  function  Footer(){
    return (
        <div className="footer">
            <div className="footer-top">
                <div className="footer-top-left">
                    <img src={footer_logo} alt="" width={40}/>
                    <p>Lorem ipsum dolalias voluptatem possimus inventore culpa quos?</p>
                </div>
                <div className="footer-top-right">
                    <div className="footer-email-input">
                        <img src={user_icon} alt="" width={25} />
                        <input type="email" name="email" placeholder="your email" id="" />
                    </div>
                    <div className="footer-subscribe">Subscribe</div>
                </div>
            </div>
            <hr />
            <div className="footer-bottom">
                <div className="footer-bottom-right">
                    <p> Term of services</p>
                    <p> Privacy Policy</p>
                    <p> Conect with me</p>
                </div>
                <p className="footer-bottom-left">
                    @ 2023 remy nguela .all right for a job in your compani
                </p>
            </div>
        </div>
    )
}
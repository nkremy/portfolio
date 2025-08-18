import "./Contact.css";
import theme_pattern from '../../Assets/theme_pattern.jpg';
import mail_icon from "../../Assets/mail.png";
import location_icon from "../../Assets/localisation.png";
import call_icon from "../../Assets/call.png";

export function Contact(){

     const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);

    formData.append("access_key", "9d9ab4e9-15d0-402f-a1d2-98bc5be87da4");

    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: json
    }).then((res) => res.json());

    if (res.success) {
      alert(res.message);
    }
  };

    return(
        <div className="contact" id="contact">
            <div className="contact-title">
                <h1>Get in touch</h1>
                <img src={theme_pattern} alt="" width={100} height={20} />
            </div>
            <div className="contact-section">
                <div className="contact-left">
                    <h1>Let's talk</h1>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Assur adipisicing elit. Assur adipisicing elit. Assumenda repellat saepe ex distinctio obcaecati, itaque culpa incidunt! Explicabo quasi iste accusantium aperiam alias odit laudantium, commodi pariatur! Officia, in blanditiis?</p>
                    <div className="contact-details">
                        <div className="contact-detail">
                            <img src={mail_icon} alt="" width={40} />
                            <p>goodev@gmail.com</p>
                        </div>
                        <div className="contact-detail">
                            <img src={location_icon} alt=""  width={40}/>
                            <p>+237 645422323</p>
                        </div>
                        <div className="contact-detail">
                            <img src={call_icon} alt="" width={40} />
                            <p> CAMEROUN DOUALA</p>
                        </div>
                    </div>
                </div>
                <form action="" onSubmit={onSubmit} className="contact-right">
                    <label htmlFor="">Your Name</label>
                    <input type="text" placeholder="enter your name" name="name" />
                    <label htmlFor="">Your email</label>
                    <input type="email" placeholder="enter your email " name="email" />
                    <label htmlFor="">Your Message here</label>
                    <textarea name="message" id=""  rows="8" placeholder="enter your message"></textarea>
                    <button type="submit" className="contact-submit"> Submit now</button>
                </form>
            </div>
        </div>
    )
}
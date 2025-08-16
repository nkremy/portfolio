import './MyWork.css';
import theme_pattern from '../../Assets/theme_pattern.jpg';
import mywork_data from '../../Assets/mywork_data';
import arrow_icon from "../../Assets/logo.png";

export function MyWork(){
    return (
        <div className="mywork" id='work'>
            <div className="mywork-title">
                <h1>My Latest Work</h1>
                <img src={theme_pattern} alt="" width={100} height={20} />
            </div>
            <div className="mywork-container">
                {mywork_data.map((work,index)=>{
                    return <img key={index} src={work.w_img} alt="" height={200} width={350} />
                })}
            </div>
            <div className='mywork-showmore'>
                <p>Show More</p>
                <img src={arrow_icon} alt="" height={20} />
            </div>
        </div>
    )
}
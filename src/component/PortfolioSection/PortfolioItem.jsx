import { SwiperSlide } from "swiper/react"
import SwiperSlider from "../SwiperSlider/SwiperSlider"

export const PortfolioItem = ({item}) => {
    return(
        <div className="portfolio-item">
            <div className="item-image">
                <img src={item.image} alt={item.name} />
            </div>
            <div className="item-content">
                <div className="item-label">
                    <h4 className="user-name">{item.name}</h4>
                    <h5 className="profession">{item.profession}</h5>
                </div>
                <a className="arrow" href={item.path}>
                    <img src="/images/BlueArrow.svg" alt="arrow" />
                </a>
            </div>
        </div>
    )
}
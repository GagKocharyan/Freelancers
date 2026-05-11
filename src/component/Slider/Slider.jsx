import { useContext } from "react"
import { GeneralContext } from "../../context/GeneralContext"

export const Slider = ({list, slide, action, sliderPerVew}) => {
    const start = (slide - 1) * sliderPerVew 
    const end = start + sliderPerVew
    
    if(action === 'work') {
        return(
            <div className="slider" style={{display: 'grid', gridTemplateColumns: `repeat(${sliderPerVew}, 1fr)`}}>
                {list.slice(start, end).map((item) => (
                    <article key={item.id} className="slide">
                        <div className="slide-image">
                            <img src={item.image} alt={item.label} />
                        </div>
                        <h3 className="slide-title">{item.label}</h3>
                        <p className="slide-description">{item.description}</p>
                        <div className="slide-actions">
                            <p className="bid">
                                <span>Higest bid</span>
                                <span>${item.price}</span>
                            </p>
                            <a className="slide-link accent" href="/">Apply now</a>
                        </div>
                    </article>
                ))}
            </div>
        )
    }
}
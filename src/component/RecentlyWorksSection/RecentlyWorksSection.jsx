import { useContext, useState } from 'react'
import { Slider } from '../Slider/Slider'
import './RecentlyWorksSection.css'
import { GeneralContext } from '../../context/GeneralContext'

const actionList = [
    {
        id: 1,
        label: 'Logo Design',
        description: 'Need a professional logo with writing underneath for our jewellery company',
        price: 500,
        image: '/images/WorkOptions/MaterialUi.png'
    },

    {
        id: 2,
        label: 'Graphic Design',
        description: 'We need a graphic designer with UI/UX skills for our Furniture company',
        price: 500,
        image: '/images/WorkOptions/CanvaApp.png'
    },

    {
        id: 3,
        label: 'Need a SEO',
        description: 'Need a SEO for our company who will let our company to a higher level',
        price: 300,
        image: '/images/WorkOptions/Account.png'
    }
]

export const RecentlyWorksSection = () => {
    const [slide, setSlide] = useState(1)
    const {screenWidth} = useContext(GeneralContext)
    console.log(screenWidth)
    const sliderPerVew = screenWidth < 510 ? 1 : screenWidth < 768 ? 2 : 3

    const pages = Math.floor(actionList.length / sliderPerVew)
    const remaining = actionList.length - slide * sliderPerVew

    const prev = () => {
        if(slide === 1) return
        setSlide(prev => prev - 1)
    }

    const next = () => {
        setSlide(prev => prev + 1)
    }

    return(
        <section className='recently-section'>
            <div className="recently-section__container">
                <div className="recently-top">
                    <div className="recently-title">
                        <h3 className='section-subtitle'>The latest freelance work!</h3>
                        <h2 className='section-title'>Recently Posted <span className='accent'>Works</span></h2>
                    </div>
                    <div className="recently-slider__buttons">
                        <button disabled={slide === 0} className='slider-button arrow' onClick={prev}>
                            <img src="/images/BlueArrow.svg" alt="blue arrow" />
                        </button>
                        <button disabled={remaining <=  0} className='slider-button accent-bg arrow' onClick={next}>
                            <img src="/images/WhiteArrow.svg" alt="white arrow" />
                        </button>
                    </div>
                </div>
                        <Slider list={actionList} slide={slide} action='work' sliderPerVew={sliderPerVew}/>
            </div>
        </section>
    )
}
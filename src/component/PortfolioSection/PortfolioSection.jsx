import SwiperSlider from '../SwiperSlider/SwiperSlider'
import './PortfolioSection.css'

const portfoliosList =  [
    {
        id: 1,
        name: 'Bunny.design',
        profession: 'UI/UX Designer',
        image: '/images/Portfolios/BunnyDesign.png'
    },

    {
        id: 2,
        name: 'Bhaskar Tiwari',
        profession: 'Graphic Designer',
        image: '/images/Portfolios/BhaskarTiwari.png'
    },

    {
        id: 3,
        name: 'Aksara Joshi',
        profession: 'Graphic Designer',
        image: '/images/Portfolios/AksaraJoshi.png'
    }
]


export const PortfolioSection = () => {

    return(
        <section className='portfolio-section'>
            <div className='portfolio-section__container'>
                <div className="section-top">
                    <h3 className='section-subtitle'>Logos, websites, book covers & more!</h3>
                    <h2 className='section-title'>Checkout The Best <span className='accent'>Portfolios</span> Here</h2>
                </div>
                <SwiperSlider slides={portfoliosList} />
            </div>
        </section>
    )
}
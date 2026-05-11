import { useContext } from 'react'
import './CatigoriesSection.css'
import { GeneralContext } from '../../context/GeneralContext'

const categories = [
    {
        id: 1,
        label: 'Graphic&Design',
        path: '/',
        image: 'images/Categories/Graphic&Design.png'
    },

    {
        id: 2,
        label: 'Cartoon Animation',
        path: '/',
        image: 'images/Categories/CartoonAnimation.png'
    },

    {
        id: 3,
        label: 'Illustration',
        path: '/',
        image: 'images/Categories/Illustration.png'
    },

    {
        id: 4,
        label: 'Flyers & Vouchers',
        path: '/',
        image: 'images/Categories/Flyers&Vouchers.png'
    },

    {
        id: 5,
        label: 'Logo Design',
        path: '/',
        image: 'images/Categories/LogoDesign.png'
    },

    {
        id: 6,
        label: 'Social graphics',
        path: '/',
        image: 'images/Categories/SocialGraphics.png'
    },

    {
        id: 7,
        label: 'Article writing',
        path: '/',
        image: 'images/Categories/ArticleWriting.png'
    },

    {
        id: 8,
        label: 'Video Editing',
        path: '/',
        image: 'images/Categories/VideoEditing.png'
    }
]

export const CatigoriesSection = () => {
    const {screenWidth} = useContext(GeneralContext)
    const perView = screenWidth < 510 ? 1 : screenWidth < 768 ? 4 : 8

    return(
        <section className='categories-section'>
            <div className="categories-section__container">
                <h2 className='section-title'>Choose Different <span className='accent'>Category</span></h2>
                <div 
                    className='categories-block'>                
                {categories.slice(0, perView).map((item) => (
                    <div className="category" key={item.id} style={{
                        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5)), url(${item.image})`
                    }}>
                        <h3 className='category-label'>{item.label}</h3>
                    </div>
                ))}
                </div>
                <button className='link accent-bg'>More Categories</button>
            </div>
        </section>
    )
}
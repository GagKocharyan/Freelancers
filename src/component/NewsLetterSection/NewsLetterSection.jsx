import './NewsLetterSection.css'

export const NewsLetterSection = () => {
    return(
        <section className="newsletter-section">
            <div className="newsletter-section__container">
                <div className="section-top">
                    <h2 className="section-title">Newsletter Subscription</h2>
                    <p className="section-subtitle">Subscribe to our newsletter to get new freelance work and projects</p>
                    </div>
                    <form className='newsletter-form'>
                        <input className='input' type="email" placeholder='Enter your email address' name='email'/>
                        <button className='link'>Subscribe</button>
                    </form>
            </div>
        </section>
    )
}
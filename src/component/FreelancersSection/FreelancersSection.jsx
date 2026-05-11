import './FreelancersSection.css'
export const FreelancersSection = () => {
    return(
        <section className="freelancers-section">
            <div className="freelancers-section__container">
                <div className="freelancers-section__image-block">
                    <div className="freelancers-section__image">
                        <img src="/images/Freelancers.png" alt="" />
                    </div>
                    <div className="freelancers-property">
                        <strong className="accent">500+</strong>
                        <span>freelancers</span>
                    </div>
                    <div className="freelancers-property">
                        <strong className="accent">300+</strong>
                        <span>freelancers work Posted</span>
                    </div>
                </div>
                <div className="freelancers-section__content">
                    <h2 className="section-title">Find The Best <span className="accent">Freelancers</span> Here</h2>
                    <p className='freelancers-section__description'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut erat bibendum ornare urna, cursus eget convallis. Feugiat imperdiet posuere justo, ultrices interdum
                    sed orci nunc, mattis. Ipsum viverra viverra neque adipiscing arcu, quam dictum. Dui mi viverra dui, sit accumsan, tincidunt massa. Dui cras magnis.</p>
                </div>
            </div>
        </section>
    )
}
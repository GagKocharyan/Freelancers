import './ActionsSection.css'

export const ActionsSection = () => {

    const actionsList = [
        {
            id: 1,
            image: "/images/Actions/CreateAccount.png",
            label: "Create Account",
            description: "First you have to create a account  here",
        },
        {
            id: 2,
            image: "/images/Actions/SearchWork.png",
            label: "Search Work",
            description: "Search the best freelance work here",
        },
        {
            id: 3,
            image: "/images/Actions/SaveAndApply.png",
            label: "Save and Apply",
            description: "Apply or save and start your work",
        }
    ]

    return(
        <section className="actions-section">
            <div className="actions-section__container">
                {actionsList.map((action) => (
                    <div className="action" key={action.id}>
                        <div className="action-image">
                            <img src={action.image} alt="/" />
                        </div>
                        <h3 className='action-label'>{action.label}</h3>
                        <p className='action-description'>{action.description}</p>
                    </div>
                ))}
            </div>
        </section>
    )
}
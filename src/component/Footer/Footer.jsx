import './Footer.css'
import Instagram from '../../assets/Images/Socials/Instagram.svg?react'
import Facebook from '../../assets/Images/Socials/Facebook.svg?react'
import Twitter from '../../assets/Images/Socials/Twitter.svg?react'
import Location from '../../assets/Images/Address/Location.svg?react'
import Phone from '../../assets/Images/Address/Phone.svg?react'
import Email from '../../assets/Images/Address/Email.svg?react'

const socialsList = [
    {
        label: 'Instagram',
        path: 'https://instagram.com',
        icon: <Instagram />
    },

    {   
        label: 'Twitter',
        path: 'https://x.com',
        icon: <Twitter />
    },
    
    {
        label: 'Facebook',
        path: 'https://facebook.com',
        icon: <Facebook />
    }
]

const navList = [
    {
        title: "For Clients",
        list: [
            {
                label: 'Find Freelancers',
                path: '#'
            },

            {
                label: 'Post Project',
                path: '#'
            },
            
            {
                label: 'Refund Policy',
                path: '#'
            },

            {
                label: 'Privacy Policy',
                path: '#'
            },
        ],
    },
    {
        title: 'For Freelancers',
        list: [
            {
                label: 'Find Work',
                path: '#',
            },

            {
                label: 'Create Account',
                path: '#',
            },
        ],
    },
];

const addressList = [
    {
        label: 'Kenya',
        path: '#',
        icon: <Location />
    },

    {
        label: '+25470000000',
        path: 'tel:+25470000000',
        icon: <Phone />
    },

    {
        label: 'bluelance@gmail.com',
        path: 'mailto:bluelance@gmail.com',
        icon: <Email />
    }
]

export const Footer = () => {
    return(
        <footer className='footer'>
            <div className='footer__container'>
                <div className='footer-top'>
                    <div className="footer-content">
                        <div className="logo">
                            <a href="/">
                            <img src="/images/logo.png" alt="logo" />
                            </a>
                        </div>
                        <p className='footer-text'>Powerful Freelance Marketplace System with ability to change the Users (Freelancers & Clients)
                        </p>
                        <ul className='socials-list'>
                            {socialsList.map((item) => (
                                <li key={item.path}>
                                    <a href={item.path}>{item.icon}</a>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <nav className='footer-nav'>
                        {navList.map((block) => (
                            <div className='footer-list-block'>
                                <h3 className='footer-block-title'>{block.title}</h3>
                                <ul className='footer-list'>
                                    {block.list.map((item) => (
                                        <li>
                                            <a href={item.path}>{item.label}</a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        
                        ))}
                        <address>
                            <h3 className='footer-block-title'>Call Us</h3>
                            <ul className='address-list'>
                                {addressList.map((item) => (
                                    <li>
                                        <a href={item.path}>
                                            {item.icon}
                                            <span>{item.label}</span>
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </address>
                    </nav>
                </div>
                <div className='footer-bottom'>
                    <p>2022 Spacelance. All right reserved</p>
                </div>
            </div>
        </footer>
    )
}
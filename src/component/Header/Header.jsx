import "./Header.css";
import { Navbar } from "../Navbar/Navbar";

export const Header = () => {
  return (
    <header className="header">
      <div className="header__container">
        <Navbar />


        {false && <div className="parent">
          <div>
            <h1 className="h1">
              Are you looking for Freelancers?
            </h1>{" "}
            <br />{" "}
            <p className="p">
              Hire Great Freelancers, Fast. Spacelance helps <br /> you hire
              elite freelancers at a moment's notice
            </p>{" "}
            <br /> <br /> <br />
            <button className="button-header">Hire a freelancer</button>
            <div className="div-for__input">
              <form className="button">
                <input
                  className="input"
                  type="text"
                  placeholder="search freelance work"
                />
                <button>
                  <img
                    className="image-png"
                    src="/images/image.png"
                    alt="/"
                  />
                </button>
              </form>
            </div>
          </div>
          <div>
            <img
              align="right"
              className="working"
              src="/images/Working.png"
              alt="/"
            />
          </div>
        </div>}



          <section className="header-section">
              <div className="header-content">
                <div className="header-title">
                    <h1 className="page-title">Are you looking for Freelancers?</h1>
                    <p>Hire Great Freelancers, Fast. Spacelance helps you hire
                       elite freelancers at a moment's notice</p>
                </div>

              <div className="header-actions">
                  <a className="link" href="/">Hire a freelancer</a>
                  <form className="header-form">
                      <input type="search" placeholder="search freelance work"/>
                      <button className="form-button">
                          <img src="/images/image.png" alt="search loop image" />
                      </button>
                  </form>
              </div>  
              </div>

              <div className="header-image">
                  <img src="images/Working.png" alt="freelancers" />
              </div>
          </section>
      </div>

      {false && (
        <div className="div-for_groups">
          <button>
            <img src="/public/images/Group1.png" alt="" />
            <h1 className="h1-for__groups">Create Account</h1>
            <p className="p-for__groups">
              First you have to create a <br /> account here
            </p>
          </button>
          <button>
            <img src="/public/images/Group2.png" alt="" />
            <h1 className="h1-for__groups">Search Work</h1>
            <p className="p-for__groups">
              Search the best <br /> freelance work here
            </p>
          </button>
          <button>
            <img src="/public/images/Group3.png" alt="" />
            <h1 className="h1-for__groups">Save And Apply</h1>
            <p className="p-for__groups">
              Apply or save and <br /> start your work
            </p>
          </button>
        </div>
      )}
    </header>
  );
};

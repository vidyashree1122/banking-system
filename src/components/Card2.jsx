import React from "react";

const Card2 = () => {
  return (
    <div className="card2">

      <p className="subtitle">
        BANKING WITH ✡ PURPOSE
      </p>

      <h2>Your goals, our priority</h2>

      <section className="goal-section">

        <div className="goal-card">

          <h3>Select your goal</h3>

          <label>I want to</label>

          <select>
            <option>- Any -</option>
            <option>Borrow against my gold</option>
            <option>Borrow money instantly</option>
            <option>Build or buy a house</option>
            <option>Buy a plot</option>
            <option>Fund my Education</option>
            <option>Save for retirement</option>
            <option>Send money abroad</option>
          </select>

          <div className="bottom-section">

            <button>Show solutions</button>

            <div className="users">
              <div className="avatars">
                <img src="https://randomuser.me/api/portraits/men/1.jpg" alt="" />
                <img src="https://randomuser.me/api/portraits/women/2.jpg" alt="" />
                <img src="https://randomuser.me/api/portraits/men/3.jpg" alt="" />
                <img src="https://randomuser.me/api/portraits/women/4.jpg" alt="" />
              </div>

              <p>
                2.5k+ people <br />
                found it useful
              </p>
            </div>

          </div>

        </div>

        <div className="goal-image">
          <img
            src="https://www.karnatakabank.bank.in/themes/custom/karnataka_bank/assets/images/purpose-img.png"
            alt=""
          />
        </div>

      </section>

    </div>
  );
};

export default Card2;
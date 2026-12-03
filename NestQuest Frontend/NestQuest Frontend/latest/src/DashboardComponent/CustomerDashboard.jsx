import React from 'react'
import "./CustomerDashboard.css"

const CustomerDashboard = () => {

    

  return (
    <div>
      <div className='app-container'>
        <div className='navbar'>
          <div className='leftcontent'>
            <h1>NestQuest</h1>
          </div>
          <div className='rightcontent'>
            <div className="left">
                <h1>logo 1</h1>
            </div>
            <div className="right">
             <h1>logo 2</h1>
            </div>
           
          </div>
        </div>
        <aside className='sidebar'>
          <h1>Menu</h1>

          <ul>
            <li>Dashboard</li>
            <li>Browse Properties</li>
            <li>My Bookings</li>
            <li>My Rentals</li>
            <li>Payments</li>
            <li>My Profile</li>
          </ul>
        </aside>
        <div className='homepage'>
            <h1>Welcome Back , Manish</h1>
           <p> Find your perfect PG with NestQuest </p>

           <div className="subdiv">
            <div className="card1">
                <h3>logo</h3>
                <h3>01</h3>
                <p>total bookings</p>
            </div>
            <div className="card2">
                <h3>logo</h3>
                <h3>01</h3>
                <p>total bookings</p>
            </div>

            <div className="images">
                <h1>Featured Properties</h1>
                <img src="https://images.openai.com/static-rsc-4/MCXCUQvGbMIPnrdpQmOfVK5P35UdvDCmym7Bsof0QeeE5UOnqZCMs1tUqDcnL4UVVsoC02du02wTc5zy41ZmFyAgEMinWqnlQxuTT96OMhCS9sB2AyPXTHH7viqXObAlbJFYU5VYDCQdy40V87QXwX9M3emHHiXgj5VllCAuZ7BGVNsezHLiF1YZZGolSAdq?purpose=fullsize" alt="image 1 loading" />
                <img src="https://images.openai.com/static-rsc-4/YlOihbYh_ICpX-8Oul8h4HWMgARml5MmEnR4cqMVKURCVEaBgLsBq3rKsVqs9QfbtJDFm_nFzyfdbOFgnWxZ0MYgq_ImxvZvy4KHQfPq9S16l2SbFBmrVsexkxrpX8Dj3Exw8QhEa4aYGzpsWQVsQtVy-RZF0s4AmrDK9ZYkCyQ?purpose=inline" alt="image 2 loading" />
                <img src="https://images.openai.com/static-rsc-4/YFPXn0-gbDJtRh5LRXDgf-TBDpiERfTTkXiPxGDY3mpXUcHie7tRmPR4kzC3UoN9YU59u65rYsysUi9hk7m5c4uB48BEyHqyuZT7JY8AhAK9veEXsjAozNpSvz6cNpKKINa3lqXVyEW57UnIHxDHA8Ix1BYtd1ryCprOPwjaJ2VS0wzGJnU7ESYiobD28ANq?purpose=fullsize" alt="image 3 loading" />
                <img src="https://images.openai.com/static-rsc-4/4LWrSIe8OajTarQeczqeqtpcRHSMBUPi8qDvg9bNDB562k_6nuuYoP8Y8SN2vj7axsb-iaaoYjjRTUvRV00KTyReqaxdlkYz0yIzjAJSORJO-S4sCqlp9bxM_zlFiz19-OPKBcfsplNnZqEApeC2Fy0NDQeX_mII8F8B1yJbzXQ?purpose=inline" alt="image 4 loading" />
                <img src="https://images.openai.com/static-rsc-4/YAFv_RYi-n9kitG3B0Y3xIV9G2aV59p2AzewYBBNWZanSNurIukbzM5s2L9or8_kt54gyUQ8ke8d5xqloeYzf7K52tAxAITC5uLb84kAcB5jJckx6CSvS4cg9pfzi1vp9oBw4ZpGtj5krjP3AqJw1fulB9GtM95WrXWf3DpgdE1ksr3hAOzGF-tjZyQA0yl8?purpose=fullsize" alt="image 5 loading" />
            </div>
           </div>
        </div>
      </div>
    </div>
  )
}

export default CustomerDashboard

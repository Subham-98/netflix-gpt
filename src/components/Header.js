import React from 'react'

const Header = () => {
  return (
    <div className="absolute top-0 left-0 w-full z-20">
     <div className="h-24 bg-gradient-to-b from-black/80 to-transparent">

        <img 
        className="w-44"
        src = "https://help.nflxext.com/helpcenter/OneTrust/oneTrust_production_2026-01-09/consent/87b6a5c0-0104-4e96-a291-092c11350111/019ae4b5-d8fb-7693-90ba-7a61d24a8837/logos/dd6b162f-1a32-456a-9cfe-897231c7763c/4345ea78-053c-46d2-b11e-09adaef973dc/Netflix_Logo_PMS.png"
        //src = "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bmV0ZmxpeHxlbnwwfHwwfHx8MA%3D%3D"
        alt = "Netflix logo"
        >
        </img>

</div>

    </div>
  )
}

export default Header
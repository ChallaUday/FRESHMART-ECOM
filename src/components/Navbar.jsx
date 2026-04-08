import logo from "../assets/logo.png";

function NavBar ({ cartCount }){
    return(

        <nav className="navbar">
            <div className="logo-container">
                <img 
                src={logo}
                alt="FreshMart - logo"
                className="logo"
                />
                <h1 style={{ color: "green" }}>FRESHMART</h1>
            </div> 
            <ul className="nav-menu">
                    <li>Home</li>
                    <li>About</li>
                    <li>Help</li>
                    <li>Cart ({cartCount})</li>
                </ul>
            
        </nav>

    );
}

export default NavBar;
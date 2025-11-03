import React from 'react'
// import './App.css'


function App() {
    const handleLogin = () => {
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    console.log('Username:', username);
    console.log('Password:', password);

    if (username === "admin" && password === "admin123") {
        alert("Login Successful!");
    } else {
        alert("Invalid username or password.");
    }
  };
  return (
    <>
   
    <nav className="navbar navbar-expand-lg bg-body-tertiary">
  <div className="container-fluid">
    <a className="navbar-brand" href="#">Navbar</a>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <a className="nav-link active" aria-current="page" href="#">Home</a>
        </li>
        <li className="nav-item">
          <a className="nav-link" href="#">Link</a>
        </li>
        <li className="nav-item dropdown">
          <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            Dropdown
          </a>
          <ul className="dropdown-menu">
            <li><a className="dropdown-item" href="#">Action</a></li>
            <li><a className="dropdown-item" href="#">Another action</a></li>
            <li><hr className="dropdown-divider" /></li>
            <li><a className="dropdown-item" href="#">Something else here</a></li>
          </ul>
        </li>
        <li className="nav-item">
          <a className="nav-link disabled" aria-disabled="true">Disabled</a>
        </li>
      </ul>
      <form className="d-flex" role="search">
        <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search"/>
        <button className="btn btn-outline-success" type="submit">Search</button>
      </form>
    </div>
  </div>
</nav>
 <div class="container">
        <div class="first">

        </div>
        <div class="second">

        </div>
        <div className="third">
            <h1 className="h">Login Here</h1>
            <label className="username" htmlFor="username">username</label>
            <br />
            <input type="text" name="username" placeholder="Email or Phone" id="username" />
            <br /><br />
            <label className="password" htmlFor="password">password</label>
            <br />
            <input type="password" name="password" placeholder="password" id="password" />
            <br /><br />
            <button className="login" onClick={handleLogin}>Log In</button>
            <br />
            {/* <input className="google" type="button" value="Google" />
            <input className="facebook" type="button" value="Facebook" /> */}



        </div>

    </div>

</>
  );
}

export default App;

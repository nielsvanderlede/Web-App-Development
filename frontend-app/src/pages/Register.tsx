// <!DOCTYPE html>
// <html>
//     <head>
//         <title>Game shelf (register)</title>
//         <link rel="stylesheet" href="../css/login-register.css">
//     </head>

//     <body>
//         <div class="wrapper">
//             <form action="">
//                 <h1>Registreren</h1>

//                 <div class="input-box">
//                     <input type="text" placeholder="Naam" required>
//                 </div>
                
//                 <div class="input-box">
//                     <input type="text" placeholder="Email" required>
//                 </div>

//                 <div class="input-box">
//                     <input type="password" placeholder="Wachwoord" required>
//                 </div>

//                 <div class="input-box">
//                     <input type="password" placeholder="herhaal wachtwoord" required>
//                 </div>
//                 <button type="submit" class="btn"><a href="../pages/dashboard.html">registreren</a></button>

//                 <div class="auth-link">
//                     <p>
//                         Al een account? <a href="../index.html">inloggen</a>
//                     </p>
//                 </div>
//             </form>
//     </body>
// </html>

import { Link } from "react-router-dom";
import "../../public/assets/css/login-register.css";

export default function Register() {
    return (
        <main className="auth-page">
            <div className="wrapper">
                <form action="">
                    <h1>Registreren</h1>
                    <div className="input-box">
                        <input type="text" placeholder="Naam" required />
                    </div>
                    <div className="input-box">
                        <input type="text" placeholder="Email" required />
                    </div>
                    <div className="input-box">
                        <input type="password" placeholder="Wachwoord" required />
                    </div>
                    <div className="input-box">
                        <input type="password" placeholder="herhaal wachtwoord" required />
                    </div>
                    <button type="submit" className="btn">
                        <Link to="/dashboard" className="btn-link">
                            registreren
                        </Link>
                    </button>
                    <div className="auth-link">
                        <p>
                            Al een account? <Link to="/login">inloggen</Link>
                        </p>
                    </div>
                </form>
            </div>
        </main>
    );
}

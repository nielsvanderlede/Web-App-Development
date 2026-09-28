// <!DOCTYPE html>
// <html>
//     <head>
//         <title>Game shelf (login)</title>
//         <link rel="stylesheet" href="./css/login-register.css">
//     </head>

//     <body>
//         <div class="wrapper">
//             <form action="">
//                 <h1>Log in</h1>

//                 <div class="input-box">
//                     <input type="text" placeholder="Email" required>
//                 </div>

//                 <div class="input-box">
//                     <input type="password" placeholder="Wachwoord" required>
//                 </div>

//                 <button type="submit" class="btn"><a href="./pages/dashboard.html">inloggen</a></button>

//                 <div class="auth-link">
//                     <p>
//                         Nog geen account? <a href="./pages/register.html">Registreren</a>
//                     </p>
//                 </div>
//             </form>
//     </body>
// </html>
import { Link } from "react-router-dom";
import "../../public/assets/css/login-register.css";

export default function Login() {
    return (
        <main className="auth-page">
            <div className="wrapper">
                <form action="">
                    <h1>Log in</h1>
                    <div className="input-box">
                        <input type="text" placeholder="Email" required />
                    </div>
                    <div className="input-box">
                        <input type="password" placeholder="Wachwoord" required />
                    </div>
                    <button type="submit" className="btn">
                        <Link to="/dashboard" className="btn-link">
                            inloggen
                        </Link>
                    </button>
                    <div className="auth-link">
                        <p>
                            Nog geen account? <Link to="/register">Registreren</Link>
                        </p>
                    </div>
                </form>
            </div>
        </main>
    );
}

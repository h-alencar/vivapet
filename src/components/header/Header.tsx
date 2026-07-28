"use client"

import Link from "next/link";

export default function Header(){
    return (
        <header className="header">




            <div className="header-container">

                <div className="logo">

                    <Link href= "/"> VivaPet </Link>
                </div>

                <nav className="menu"> 

                    <div className="menu-item"> 
                        <span> cuidadores </span>

                        <div className="submenu">
                            <link href="/animais/cadastrar"> Cadastrar animal </link>
                            <link href="/animais/necessidades"> Cadastrar necessidade do animal </link>
                        </div>

                    </div>


                    <div className="menu-item"> 
                        <span> Cuidadores </span>

                        <div className="submenu">
                            <link href="/cuidadores/cadastrar"> Cadastrar cuidador </link>
                            <link href="/cuidadores/vincular"> Vincular cuidador </link>
                        </div>

                    </div>

                    <div className="menu-item"> 
                        <span> Suprimentos </span>

                        <div className="submenu">
                            <link href="/suprimentos/cadastrar"> Cadastrar suprimento </link>
                            <link href="/suprimentos/checar"> Checar suprimento  </link>
                        </div>

                    </div>
                    

                </nav>

                <div className="donations">
                    <link href="/doacoes"> Doações </link>
                </div>



            </div>

        </header>
    );
}
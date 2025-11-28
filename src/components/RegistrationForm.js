import React, { useState } from "react";
import HelpToolTip from "./HelpToolTip";

const RegistrationForm = () => {
    // Estados para controlar la visibilidad de los tooltips
    const [showPasswordTip, setShowPasswordTip] = useState(false);
    const [showUsernameTip, setShowUsernameTip] = useState(false);

    return (
        <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
            <h2>Crear Cuenta Nueva</h2>
            
            {/*Campo de Nombre de Usuario */}
            <div style={{ marginBottom: "15px" }}>
                <label>Nombre de Usuario:
                    <input 
                    type="text" 
                    id="username" 
                    name="username" 
                    style={{ marginLeft: "10px", padding: "5px"}}  
                    placeholder="Ej: Jack" 
                    onFocus={() => setShowUsernameTip(true)} 
                    onBlur={() => setShowUsernameTip(false)}
                    />
                </label>
                <HelpToolTip 
                text="Elige un nombre de usuario único. Será visible para otros usuarios. No use un nombre real completo." 
                visible={showUsernameTip}
                />
            </div>

            {/* Campo de Contraseña */}
            <div style={{marginBottom:'15px'}}>
                <label>
                    Contraseña:
                    <input
                        type="password"
                        style={{marginLeft:'10px', padding:'5px'}}
                        onFocus={() => setShowPasswordTip(true)}
                        onBlur={() => setShowPasswordTip(false)}
                    />
                    <HelpToolTip
                        text="La contraseña debe tener al menos 8 caracteres, incluir una letra mayúscula, una minúscula y un número."
                        visible={showPasswordTip}
                    />
                </label>
            </div>
            <button style={{ backgroundColor: "#9f58b9ff", color: "white", borderColor: "#6f3285ff"}}
            >Registrarse</button>    
        </div> 
    );
}

export default RegistrationForm;
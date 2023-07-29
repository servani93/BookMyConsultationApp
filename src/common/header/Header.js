import React from "react";
import "./Header.css";
import { useState } from "react";
import logo from "../../assets/logo.jpeg"
import Button from '@material-ui/core/Button';
import Login from "../../screens/login/Login";
import Register from "../../screens/register/Register";
import TabContainer from '../../common/tabContainer/TabContainer';
import Modal from 'react-modal';
// import { purple } from "@material-ui/core/colors";

const customStyles = {
    content: {
        padding: 0,
        top: "50%",
        left: "50%",
        right: "auto",
        bottom: "auto",
        marginRight: "-50%",
        transform: "translate(-50%, -50%)",
    },
};


function Header() {
    const [modalIsOpen, setModalIsOpen] = useState(false);
    // const [value, setValue] = useState(0);
    // // const [usernameRequired, setUsernameRequired] = useState("Nodisplay");
    // const [username, setUsername] = useState("");
    // // const [loginPasswordRequired, setLoginPasswordRequired] =
    // //     useState("Nodisplay");
    // const [loginPassword, setLoginPassword] = useState("");
    // // const [firstnameRequired, setFirstnameRequired] = useState("Nodisplay");
    // const [firstname, setFirstname] = useState("");
    // // const [lastnameRequired, setLastnameRequired] = useState("Nodisplay");
    // const [lastname, setLastname] = useState("");
    // // const [emailRequired, setEmailRequired] = useState("Nodisplay");
    // const [email, setEmail] = useState("");
    // const [registerPasswordRequired, setRegisterPasswordRequired] =
    //     useState("Nodisplay");
    // const [registerPassword, setRegisterPassword] = useState("");
    // const [contactRequired, setContactRequired] = useState("Nodisplay");
    // const [contact, setContact] = useState("");
    // const [registrationSuccess, setRegistrationSuccess] = useState(false);
    // const [loggedIn, setLoggedIn] = useState(
        // sessionStorage.getItem("access-token") == null ? false : true
    // );

    //Handler to open the modal
    const openModalHandler = () => {
        setModalIsOpen(true);
    //     setValue(0);
    //     setUsernameRequired("Nodisplay");
    //     setUsername("");
    //     setLoginPasswordRequired("Nodisplay");
    //     setLoginPassword("");
    //     setFirstnameRequired("Nodisplay");
    //     setFirstname("");
    //     setLastnameRequired("Nodisplay");
    //     setLastname("");
    //     setEmailRequired("Nodisplay");
    //     setEmail("");
    //     setRegisterPasswordRequired("Nodisplay");
    //     setRegisterPassword("");
    //     setContactRequired("Nodisplay");
    //     setContact("");
    };

    //Handle to close the modal 
    const closeModalHandler = () => {
        setModalIsOpen(false);
    };


    //Login Functionality
    // const loginClickHandler = async () => {
    //     try {
    //         username === ""
    //             ? setUsernameRequired("blocDisplay")
    //             : setUsernameRequired("Nodisplay");
    //         loginPassword === ""
    //             ? setLoginPasswordRequired("blocDisplay")
    //             : setLoginPasswordRequired("Nodisplay");

    //         const response = await fetch(`${props.baseUrl}auth/login`, {
    //             method: "POST",
    //             headers: {
    //                 Authorization: `Basic ${window.btoa(`${username}:${loginPassword}`)}`,
    //             },
    //         });

    //         if (response.status === 200) {
    //             const data = await response.json();
    //             sessionStorage.setItem("uuid", data.id);
    //             sessionStorage.setItem(
    //                 "access-token",
    //                 response.headers.get("access-token")
    //             );
    //             setLoggedIn(true);
    //             closeModalHandler();
    //         }
    //     } catch (error) {
    //         console.log(error);
    //     }
    // };



    // const inputUsernameChangeHandler = (event) => {
    //     setUsername(event.target.value);
    // };

    // const inputLoginPasswordChangeHandler = (event) => {
    //     setLoginPassword(event.target.value);
    // };

    //Register Functionality

    // const registerClickHandler = async () => {
    //     try {
    //         firstname === ""
    //             ? setFirstnameRequired("blocDisplay")
    //             : setFirstnameRequired("Nodisplay");

    //         lastname === ""
    //             ? setLastnameRequired("blocDisplay")
    //             : setLastnameRequired("Nodisplay");

    //         email === ""
    //             ? setEmailRequired("blocDisplay")
    //             : setEmailRequired("Nodisplay");
    //         registerPassword === ""
    //             ? setRegisterPasswordRequired("blocDisplay")
    //             : setRegisterPasswordRequired("Nodisplay");
    //         contact === ""
    //             ? setContactRequired("blocDisplay")
    //             : setContactRequired("Nodisplay");

    //         if (email && firstname && lastname && contact && registerPassword) {
    //             const dataSignup = JSON.stringify({
    //                 email_address: email,
    //                 first_name: firstname,
    //                 last_name: lastname,
    //                 mobile_number: contact,
    //                 password: registerPassword,
    //             });

    //             const response = await fetch(`${props.baseUrl}signup`, {
    //                 method: "POST",
    //                 body: dataSignup,
    //                 headers: {
    //                     "Content-Type": "application/json",
    //                 },

    //             });

    //             if (response.status === 201) {
    //                 setRegistrationSuccess(true);
    //             }
    //         }
    //     } catch (error) {
    //         console.error(error);
    //     }
    // };

    // const inputFirstNameChangeHandler = (event) => {
    //     setFirstname(event.target.value);
    // };

    // const inputLastNameChangeHandler = (event) => {
    //     setLastname(event.target.value);
    // };

    // const inputEmailChangeHandler = (event) => {
    //     setEmail(event.target.value);
    // };

    // const inputRegisterPasswordChangeHandler = (event) => {
    //     setRegisterPassword(event.target.value);
    // };

    // const inputContactChangeHandler = (event) => {
    //     setContact(event.target.value);
    // };

    // const logoutHandler = (event) => {
    //     sessionStorage.removeItem("uuid");
    //     sessionStorage.removeItem("access-token");
    //     setLoggedIn(loggedIn);
    //     setLoggedIn(false);
    // };



    return (
        <div className="header">
            <div className="left">
                <img src={logo} id="pic" alt="Medical" />
                <div id="title">Doctor Finder</div>
            </div>

            <div className="right">
                {/* {!loggedIn ? (
                    <div className="login-button">
                        <Button
                            variant="contained"
                            color="primary"
                            onClick={openModalHandler}
                        >
                            Login
                        </Button>
                    </div>
                ) : (
                    <div className="login-button">
                        <Button variant="contained" color="secondary" onClick={logoutHandler}>
                           Logout
                        </Button>
                    </div>
                )}  */}
                <div className="login-button">
                    <Button
                        variant="contained"
                        color="primary"
                        onClick={openModalHandler}
                    >
                        Login
                    </Button>
                </div>


            </div>
            <Modal
                ariaHideApp={false}
                isOpen={modalIsOpen}
                contentLabel="Login"
                onRequestClose={closeModalHandler}
                style={customStyles}
            >
                <header className="header" style={{ display: "flex", TextAlign: "right", height: 35, color: "white" }}>Authentication</header>
                <TabContainer label1="LOGIN" label2="REGISTER" content1=<Login/> content2=<Register/> indicatorColor="secondary" />
            </Modal>

        </div>
    );
}
export default Header;
/* eslint-disable no-unused-vars */
import {
  browserLocalPersistence,
  browserSessionPersistence,
  getAuth,
  setPersistence,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { useContext, useState } from "react";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { GlobalContext } from "../../App";
import { app } from "../../firebase.config";
import Logo from "../Logo/Logo";
const Login = () => {
  const { setLoginDetails } = useContext(GlobalContext);
  const [loginCredentials, setLoginCredentials] = useState({
    email: "",
    password: "",
  });
  const [rememberMe, setRememberMe] = useState(false);
  const [isValidEmail, setIsValidEmail] = useState();
  const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
  const navigate = useNavigate();
  const location = useLocation();
  let { from } = location.state || { from: { pathname: "/drivers" } };

  const checkIsFormValid = () => {
    let emailLength = document.getElementById("email").value.length;
    let passwordLength = document.getElementById("password").value.length;

    if (isValidEmail == false || emailLength < 1 || passwordLength < 1) {
      document.getElementById("form-error").style.display = "block";

      if (emailLength < 1) {
        document.getElementById("email").classList.add("error");
      }
      if (passwordLength < 1) {
        document.getElementById("password").classList.add("error");
      }
      return false;
    } else {
      document.getElementById("form-error").style.display = "none";
      document.getElementById("email").classList.remove("error");
      document.getElementById("password").classList.remove("error");
      return true;
    }
  };
  const updateLabel = (label) => {
    const currentLabel = document.getElementById("current-label"); // #login-btn's 1st child / currently displaying label

    const labelUpdateProcedure = () => {
      // creating new label element
      let newLabelElement = document.createElement("p");

      newLabelElement.id = "new-label"; // assigning "new-label" id to it so that it is initially positioned 10rem left of #login-btn

      document.getElementById("login-btn").appendChild(newLabelElement); // appending new label element inside #login-btn
      newLabelElement.innerText = label; // adding new label text

      const newLabel = document.getElementById("new-label"); // #login-btn's 2nd child / new label to be displayed

      newLabel.style.display = "none"; // initially new label element is hidden before current label goes outside of #login-btn

      newLabel.style.transform = "translateX(-10rem)"; // initially new label element is hidden before current label goes outside of #login-btn

      // adding animation to let currentLabel go outside of #login-btn
      currentLabel.style.animation = "fly-out .75s ease-in-out forwards";

      // adding animation to let newLabel come inside of #login-btn
      newLabel.style.animation = "fly-in .75s ease-in-out forwards";
    };
    labelUpdateProcedure();
    setTimeout(() => {
      const newLabel = document.getElementById("new-label"); // #login-btn's 2nd child / new label to be displayed

      // as soon as newLabel comes inside of #login-btn, it's display property is changed to block so that it is displayed as the #login-btn label
      newLabel.style.display = "block";

      // removing previous label
      currentLabel.remove();
      // also removing "new-label" id from it
      newLabel.removeAttribute("id");
      newLabel.setAttribute("id", "current-label");
    }, 750);
  };
  const handleLoginBtnClick = (email, password) => {
    const auth = getAuth(app);
    const currentLabel = document.getElementById("current-label");
    const loginBtn = document.getElementById("login-btn");
    let persistenceMode;
    if (rememberMe) {
      persistenceMode = browserLocalPersistence;
    } else {
      persistenceMode = browserSessionPersistence;
    }

    document.getElementById("exists-error").style.display = "none";
    document.getElementById("form-error").style.display = "none";
    document.getElementById("credentials-error").style.display = "none";
    document.getElementById("signIn-error").style.display = "none";

    if (document.getElementById("password").classList.contains("error")) {
      document.getElementById("password").classList.remove("error");
    }
    currentLabel.innerHTML = `<span class="spinner"></span> Logging In`;
    loginBtn.classList.add("disabled-btn");

    fetch(`http://localhost:3000/sign-in/${email}`)
      .then((response) => response.json())
      .then((isUserExists) => {
        if (isUserExists) {
          setPersistence(auth, persistenceMode).then(async () => {
            signInWithEmailAndPassword(auth, email, password)
              .then((userCredential) => {
                // Signed in
                const user = userCredential.user;
                updateLabel("Login Successful");
                setTimeout(() => {
                  setLoginDetails(user);
                  navigate(from, { replace: true });
                }, 10000);
              })
              .catch((error) => {
                const errorCode = error.code;
                const errorMessage = error.message;
                console.log(errorCode, errorMessage);
                if (errorCode == "auth/invalid-login-credentials") {
                  document.getElementById("credentials-error").style.display =
                    "flex";
                  document.getElementById("password").classList.add("error");
                } else {
                  document.getElementById("signIn-error").innerText =
                    errorMessage;
                  document.getElementById("signIn-error").style.display =
                    "flex";
                }

                loginBtn.classList.remove("disabled-btn");
                updateLabel("Try again");
              });
          });
        } else {
          loginBtn.classList.remove("disabled-btn");
          updateLabel("Try again");
          document.getElementById("exists-error").style.display = "flex";
        }
      });
  };
  const passwordVisibilityToggle = () => {
    const passwordField = document.getElementById("password");
    const passswordShow = document.getElementById("password-show");
    const passswordHide = document.getElementById("password-hide");

    if (passwordField.type == "password") {
      passwordField.type = "text";
      passswordShow.style.display = "none";
      passswordHide.style.display = "block";
    } else if (passwordField.type == "text") {
      passwordField.type = "password";
      passswordShow.style.display = "block";
      passswordHide.style.display = "none";
    }
  };

  return (
    <div className="login-page d-flex flex-column align-items-center justify-content-center ">
      <div className="login-form d-flex flex-column align-items-center justify-content-center">
        <Logo />
        <div className="from-area d-flex flex-column align-items-center justify-content-evenly gap-3">
          <fieldset className="mb-3 ">
            <input
              type="email"
              name="email"
              id="email"
              onChange={(e) =>
                setLoginCredentials({
                  ...loginCredentials,
                  email: e.target.value,
                })
              }
              onBlur={(e) => {
                let email = e.target.value;
                if (email.length > 0) {
                  let isEmailValid = emailRegex.test(email);
                  if (isEmailValid == false) {
                    document.getElementById("email").classList.add("error");
                    document.getElementById("email-error").style.display =
                      "block";
                    setIsValidEmail(false);
                  } else {
                    document.getElementById("email").classList.remove("error");
                    document.getElementById("email-error").style.display =
                      "none";
                    setIsValidEmail(true);
                  }
                }
              }}
            />
            <label htmlFor="email">E-mail Address</label>
            <p className="error-message" id="email-error">
              Invalid e-mail address
            </p>
          </fieldset>
          <fieldset className="password-fieldset">
            <input
              type="password"
              name="password"
              id="password"
              onChange={(e) =>
                setLoginCredentials({
                  ...loginCredentials,
                  password: e.target.value,
                })
              }
              onBlur={(e) => {
                if (e.target.value > 0) {
                  document.getElementById("password").classList.remove("error");
                  document.getElementById("form-error").style.display = "none";
                }
              }}
            />
            <label htmlFor="password">Password</label>
            <div
              id="password-visibility"
              onClick={() => passwordVisibilityToggle()}
            >
              <AiOutlineEye className="icon" id="password-show" />
              <AiOutlineEyeInvisible className="icon" id="password-hide" />
            </div>
          </fieldset>
          <p className="error-message" id="credentials-error">
            Wrong Password
          </p>
          <fieldset id="rememberMe-checkbox">
            <input
              type="checkbox"
              name="rememberMe"
              id="rememberMe"
              onChange={() => setRememberMe(!rememberMe)}
            />
            <label htmlFor="rememberMe">Remember me</label>
          </fieldset>
          <p className="error-message" id="exists-error">
            This user does not exists.
          </p>
          <p className="error-message" id="form-error">
            Please fill-up the form correctly & try again.
          </p>{" "}
          <p className="error-message" id="signIn-error"></p>{" "}
          <div
            className="count-btn"
            id="login-btn"
            onClick={() => {
              const isFormValid = checkIsFormValid();
              if (isFormValid == true) {
                handleLoginBtnClick(
                  loginCredentials.email,
                  loginCredentials.password
                );
              }
            }}
          >
            <p id="current-label">Sign In</p>
          </div>
          <p className="form-link">
            Don&apos;t have an account ?{" "}
            <Link to={"/create-new-account"}>Create a new account.</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;

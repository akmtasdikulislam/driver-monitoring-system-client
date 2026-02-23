/* eslint-disable no-unused-vars */
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { LuImageOff } from "react-icons/lu";
import { Link, useNavigate } from "react-router-dom";
import Logo from "../Logo/Logo";

const CreateNewAccount = () => {
  let setEmailValidity;
  let isPasswordMatched;
  let isProfilePhotoExists;
  const navigate = useNavigate();

  function showPreview(event) {
    if (event.target.files.length > 0) {
      var src = URL.createObjectURL(event.target.files[0]);
      var preview = document.getElementById("profile-photo-preview");
      preview.src = src;
      document.getElementById("no-photo").classList.remove("d-flex");
      document.getElementById("no-photo").style.display = "none";
      preview.style.display = "block";
    }
  }
  const handleSubmitBtn = () => {
    const fullName = document.getElementById("fullName");
    const email = document.getElementById("email");
    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirmPassword");
    const profilePhoto = document.getElementById("profile-photo");
    const formError = document.getElementById("form-error");
    const photoPreview = document.getElementById("preview");
    const currentLabel = document.getElementById("current-label");
    const submitBtn = document.getElementById("login-btn");
    const errorResponse = document.getElementById("errorResponse");

    if (email.value.length > 0 && setEmailValidity == undefined) {
      checkEmailValidation();
    }
    if (
      password.value.length > 0 &&
      confirmPassword.value.length > 0 &&
      isPasswordMatched == undefined
    ) {
      checkPasswordMatched();
    }

    const formData = new FormData();
    console.log("submiting");

    console.log(
      fullName.value.length > 0,
      email.value.length > 0,
      setEmailValidity,
      password.value.length > 0,
      isPasswordMatched,
      profilePhoto.files.length > 0
    );
    if (
      fullName.value.length > 0 &&
      email.value.length > 0 &&
      setEmailValidity &&
      password.value.length > 0 &&
      isPasswordMatched &&
      profilePhoto.files.length > 0
    ) {
      if (formError.style.display == "flex") {
        formError.style.display = "none";
      }
      if (errorResponse.style.display == "flex") {
        errorResponse.style.display = "none";
      }
      submitBtn.classList.add("disabled-btn");
      currentLabel.innerHTML = `<span class="spinner"></span> Submiting`;
      formData.append("fullName", fullName.value);
      formData.append("email", email.value);
      formData.append("password", password.value);
      formData.append("profilePhoto", profilePhoto.files[0]);
      for (var key of formData.entries()) {
        console.log(key[0] + ", " + key[1]);
      }
      var requestOptions = {
        method: "POST",
        body: formData,
        redirect: "follow",
      };

      fetch("http://localhost:3000/create-new-account", requestOptions)
        .then((response) => response.json())
        .then((result) => {
          console.log(result);
          if (result.message) {
            errorResponse.innerText = result.message;
            errorResponse.style.display = "flex";
            submitBtn.classList.remove("disabled-btn");
            updateLabel("Submit again");
          } else {
            updateLabel("Successful!");
            setTimeout(() => {
              location.assign("/login");
            }, 3000);
          }
        })
        .catch((error) => {
          console.log("error", error);
        });
    } else {
      if (fullName.value.length < 1) {
        fullName.classList.add("error");
      }
      if (email.value.length < 1) {
        email.classList.add("error");
      }
      if (password.value.length < 1) {
        password.classList.add("error");
      }
      console.log(profilePhoto.files.length, photoPreview.style.borderColor);
      if (profilePhoto.files.length < 1) {
        photoPreview.style.borderColor = "var(--error-color)";
        isProfilePhotoExists = false;
      }
      formError.style.display = "flex";
    }
  };
  const updateLabel = (label) => {
    const currentLabel = document.getElementById("current-label"); // #login-btn's 1st child / currently displaying label

    const labelUpdateProcedure = () => {
      // creating new label element
      let newLabelElement = document.createElement("p");

      newLabelElement.id = "new-label"; // assigning "new-label" id to it so that it is initially positioned 10rem left of #login-btn

      document.getElementById("login-btn").appendChild(newLabelElement); // appending new label element inside #login-btn
      console.log(label);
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

  const handleOnChange = (event) => {
    const targetElement = event.target;
    const errorExists = targetElement.classList.contains("error");
    if (targetElement.value.length > 0 && errorExists) {
      targetElement.classList.remove("error");
    }
  };
  const checkEmailValidation = () => {
    const email = document.getElementById("email").value;
    if (email.length > 0) {
      const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
      const isEmailValid = emailRegex.test(email);
      const emailErrorMessage = document.getElementById("email-error");
      let isEmailErrorMessageDisplayed;
      if (emailErrorMessage.style.display == "flex") {
        isEmailErrorMessageDisplayed = true;
      } else {
        isEmailErrorMessageDisplayed = false;
      }
      if (isEmailValid) {
        if (isEmailErrorMessageDisplayed) {
          emailErrorMessage.style.display = "none";
        }
        setEmailValidity = true;
      } else if (!isEmailValid && !isEmailErrorMessageDisplayed) {
        emailErrorMessage.style.display = "flex";
        setEmailValidity = false;
      }
    }
  };
  const checkPasswordMatched = () => {
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const passwordErrorMessage = document.getElementById(
      "confirmPassword-error"
    );
    let isPasswordErrorMessageDisplayed;
    if (passwordErrorMessage.style.display == "flex") {
      isPasswordErrorMessageDisplayed = true;
    } else {
      isPasswordErrorMessageDisplayed = false;
    }
    if (password.length > 0 && confirmPassword.length > 0) {
      if (password == confirmPassword) {
        if (isPasswordErrorMessageDisplayed) {
          passwordErrorMessage.style.display = "none";
        }
        isPasswordMatched = true;
      } else if (
        password !== confirmPassword &&
        !isPasswordErrorMessageDisplayed
      ) {
        isPasswordMatched = false;
        passwordErrorMessage.style.display = "flex";
      }
    } else {
      if (confirmPassword.length > 0) {
        document.getElementById("password").classList.add("error");
        passwordErrorMessage.style.display = "flex";
      } else {
        passwordErrorMessage.style.display = "none";
      }
    }
  };
  const passwordVisibilityToggle = (confrimPasswordVisisbilityToggle) => {
    const passwordField = document.getElementById("password");
    const passswordShow = document.getElementById("password-show");
    const passswordHide = document.getElementById("password-hide");
    const confirmPasswordField = document.getElementById("confirmPassword");
    const confirmPassswordShow = document.getElementById(
      "confirmPassword-show"
    );
    const confirmPassswordHide = document.getElementById(
      "confirmPassword-hide"
    );
    if (confrimPasswordVisisbilityToggle == true) {
      if (confirmPasswordField.type == "password") {
        confirmPasswordField.type = "text";
        confirmPassswordShow.style.display = "none";
        confirmPassswordHide.style.display = "block";
      } else if (confirmPasswordField.type == "text") {
        confirmPasswordField.type = "password";
        confirmPassswordShow.style.display = "block";
        confirmPassswordHide.style.display = "none";
      }
    } else {
      if (passwordField.type == "password") {
        passwordField.type = "text";
        passswordShow.style.display = "none";
        passswordHide.style.display = "block";
      } else if (passwordField.type == "text") {
        passwordField.type = "password";
        passswordShow.style.display = "block";
        passswordHide.style.display = "none";
      }
    }
  };
  return (
    <div className="login-page d-flex flex-column align-items-center justify-content-center ">
      <div className="registration-form login-form d-flex flex-column align-items-center justify-content-center">
        <Logo />
        <h4>Create a New Account</h4>
        <div className="from-area d-flex flex-lg-row flex-column flex align-items-center gap-4">
          <div className="field-group-area d-flex flex-column align-items-center justify-content-between gap-sm-4 ">
            <fieldset className="form-input">
              <div id="preview">
                <img id="profile-photo-preview" />
                <div
                  id="no-photo"
                  className="d-flex flex-column align-items-center "
                >
                  <LuImageOff className="icon" />
                  <p>No Photo</p>
                </div>
              </div>
              <label className="count-btn" htmlFor="profile-photo">
                Upload Image
              </label>
              <input
                type="file"
                id="profile-photo"
                accept="image/*"
                onChange={(event) => {
                  showPreview(event);
                  if (isProfilePhotoExists == false) {
                    if (event.target.value.length > 0) {
                      isProfilePhotoExists = true;
                      document.getElementById("preview").style.borderColor =
                        "var(--primary-color)";
                    }
                  }
                }}
              />
            </fieldset>
            <fieldset>
              <input
                type="text"
                name="fyllName"
                id="fullName"
                onChange={(event) => {
                  handleOnChange(event);
                }}
              />
              <label htmlFor="displayName">Full Name</label>
            </fieldset>
          </div>
          <div className="d-flex flex-column align-items-center gap-lg-5 gap-sm-4  field-group-area justify-content-between">
            <fieldset>
              <input
                type="email"
                name="email"
                id="email"
                onChange={(event) => {
                  handleOnChange(event);
                }}
                onBlur={() => {
                  checkEmailValidation();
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
                onChange={(event) => {
                  handleOnChange(event);
                }}
                onBlur={(e) => {
                  checkPasswordMatched();
                }}
              />
              <label htmlFor="password">Password</label>
              <div
                id="password-visibility"
                onClick={() => passwordVisibilityToggle()}
              >
                <AiOutlineEye
                  className="icon"
                  id="password-show"
                  title="Show"
                />
                <AiOutlineEyeInvisible
                  className="icon"
                  id="password-hide"
                  title="Hide"
                />
              </div>
            </fieldset>
            <fieldset className="password-fieldset">
              <input
                type="password"
                name="confirmPassword"
                id="confirmPassword"
                onChange={(event) => {
                  handleOnChange(event);
                }}
                onBlur={() => {
                  checkPasswordMatched();
                }}
              />
              <label htmlFor="confirmPassword">Confirm Password</label>
              <p className="error-message" id="confirmPassword-error">
                Password does not matched.
              </p>
              <div
                id="confirmPassword-visibility"
                onClick={() => passwordVisibilityToggle(true)}
              >
                <AiOutlineEye
                  className="icon"
                  id="confirmPassword-show"
                  title="Show"
                />
                <AiOutlineEyeInvisible
                  className="icon"
                  id="confirmPassword-hide"
                  title="Hide"
                />
              </div>
            </fieldset>
          </div>
        </div>
        <p className="error-message" id="form-error">
          Please fill-up the form correctly & try again.
        </p>
        <p className="error-message" id="errorResponse"></p>
        <div
          className="count-btn"
          id="login-btn"
          onClick={() => {
            handleSubmitBtn();
          }}
        >
          <p id="current-label">Submit</p>
        </div>
        <p className="form-link">
          Already have an account ? <Link to={"/login"}>Login</Link>
        </p>
      </div>
    </div>
  );
};

export default CreateNewAccount;

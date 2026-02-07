import { useEffect, useState } from "react";
import "./A.css";

const disposableDomains = [
  "tempmail.com",
  "mailinator.com",
  "10minutemail.com",
];

const locationData = {
  India: {
    Punjab: ["Ludhiana", "Amritsar", "Ferozpur"],
    Delhi: ["New Delhi", "Dwarka"],
  },
  USA: {
    California: ["Los Angeles", "San Francisco"],
    Texas: ["Houston", "Dallas"],
  },
};

function Form() {
  const [isValid, setIsValid] = useState(false);
  const [flash, setFlash] = useState({ type: "", message: "" });

  const [country, setCountry] = useState("");
  const [stateVal, setStateVal] = useState("");

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordStrength, setPasswordStrength] = useState("");

  useEffect(() => {
    const form = document.querySelector(".needs-validation");

    const validateEmail = () => {
      const email = document.querySelector("#email");
      if (!email.value) return;

      const domain = email.value.split("@")[1];
      email.setCustomValidity(
        disposableDomains.includes(domain)
          ? "Disposable email not allowed"
          : ""
      );
    };

    const validatePhone = () => {
      const phone = document.querySelector("#phone");
      if (!phone.value || !country) return;

      const digits = phone.value.replace(/\D/g, "");

      if (country === "India") {
        if (!digits.startsWith("91") || digits.length !== 12) {
          phone.setCustomValidity(
            "Indian number must start with 91 and have 10 digits after it"
          );
          return;
        }
      }

      if (country === "USA") {
        if (!digits.startsWith("1") || digits.length !== 11) {
          phone.setCustomValidity(
            "USA number must start with 1 and have 10 digits after it"
          );
          return;
        }
      }

      phone.setCustomValidity("");
    };

    const validatePasswords = () => {
      const confirm = document.querySelector("#confirmPassword");
      confirm.setCustomValidity(
        password !== confirmPassword ? "Passwords must match" : ""
      );
    };

    const handleInput = () => {
      validateEmail();
      validatePhone();
      validatePasswords();
      form.classList.add("was-validated");
      setIsValid(form.checkValidity());
    };

    form.addEventListener("input", handleInput);
    return () => form.removeEventListener("input", handleInput);
  }, [country, password, confirmPassword]);

  const getPasswordStrength = (pwd) => {
    if (!pwd) return "";
    if (pwd.length < 6) return "Weak";
    if (/[A-Z]/.test(pwd) && /\d/.test(pwd) && /[@$!%*?&]/.test(pwd))
      return "Strong";
    return "Medium";
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;

    if (!form.checkValidity()) {
      setFlash({
        type: "danger",
        message: "Please correct the highlighted errors.",
      });
      return;
    }

    setFlash({
      type: "success",
      message: "Form submitted successfully 🎉",
    });

    form.reset();
    setCountry("");
    setStateVal("");
    setPassword("");
    setConfirmPassword("");
    setPasswordStrength("");
    setIsValid(false);

    setTimeout(() => setFlash({ type: "", message: "" }), 3000);
  };

  return (
    <div className="form-page">
      <div className="container py-5">
        {flash.message && (
          <div className={`alert alert-${flash.type} text-center`}>
            {flash.message}
          </div>
        )}

        <div className="card form-card mx-auto">
          <div className="card-body">
            <h3 className="text-center mb-4 fw-bold">
              User Registration Form
            </h3>

            <form
              className="row g-3 needs-validation"
              noValidate
              onSubmit={handleSubmit}
            >
              <div className="col-md-4">
                <label>First Name</label>
                <input id="firstName" className="form-control" required />
                <div className="invalid-feedback">Required</div>
              </div>

              <div className="col-md-4">
                <label>Last Name</label>
                <input id="lastName" className="form-control" required />
                <div className="invalid-feedback">Required</div>
              </div>

              <div className="col-md-4">
                <label>Email</label>
                <input id="email" type="email" className="form-control" required />
                <div className="invalid-feedback">
                  Invalid or disposable email
                </div>
              </div>

              <div className="col-md-4">
                <label>Phone Number</label>
                <input
                  id="phone"
                  type="text"
                  className="form-control"
                  required
                  placeholder={
                    country === "India"
                      ? "91XXXXXXXXXX"
                      : country === "USA"
                      ? "1XXXXXXXXXX"
                      : ""
                  }
                />
                <div className="invalid-feedback">
                  Invalid phone number format
                </div>
              </div>

              <div className="col-md-4">
                <label>Age</label>
                <input id="age" type="number" className="form-control" min="18" />
              </div>

              <div className="col-md-4">
                <label>Gender</label>
                <div>
                  <input type="radio" name="gender" required /> Male
                  <input type="radio" name="gender" className="ms-3" /> Female
                  <input type="radio" name="gender" className="ms-3" /> Other
                </div>
                <div className="invalid-feedback d-block">Select gender</div>
              </div>

              <div className="col-md-12">
                <label>Address</label>
                <textarea id="address" className="form-control" required />
              </div>

              <div className="col-md-4">
                <label>Country</label>
                <select
                  id="country"
                  className="form-select"
                  required
                  value={country}
                  onChange={(e) => {
                    setCountry(e.target.value);
                    setStateVal("");
                  }}
                >
                  <option value="">Select</option>
                  <option>India</option>
                  <option>USA</option>
                </select>
                <div className="invalid-feedback">Required</div>
              </div>

              <div className="col-md-4">
                <label>State</label>
                <select
                  id="state"
                  className="form-select"
                  required
                  value={stateVal}
                  disabled={!country}
                  onChange={(e) => setStateVal(e.target.value)}
                >
                  <option value="">Select</option>
                  {country &&
                    Object.keys(locationData[country]).map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                </select>
                <div className="invalid-feedback">Required</div>
              </div>

              <div className="col-md-4">
                <label>City</label>
                <select
                  id="city"
                  className="form-select"
                  required
                  disabled={!stateVal}
                >
                  <option value="">Select</option>
                  {country &&
                    stateVal &&
                    locationData[country][stateVal].map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                </select>
                <div className="invalid-feedback">Required</div>
              </div>

              <div className="col-md-4">
                <label>Password</label>
                <input
                  id="password"
                  type="password"
                  className="form-control"
                  required
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setPasswordStrength(getPasswordStrength(e.target.value));
                  }}
                />
                {passwordStrength && (
                  <small className="fw-bold">
                    Strength: {passwordStrength}
                  </small>
                )}
              </div>

              <div className="col-md-4">
                <label>Confirm Password</label>
                <input
                  id="confirmPassword"
                  type="password"
                  className="form-control"
                  required
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
                <div className="invalid-feedback">
                  Passwords must match
                </div>
              </div>

              <div className="col-12">
                <input id="terms" type="checkbox" required /> I agree to Terms &
                Conditions
                <div className="invalid-feedback d-block">
                  You must agree before submitting
                </div>
              </div>

              <div className="col-12 text-center">
                <button
                  type="submit"
                  className="btn btn-primary px-5"
                  disabled={!isValid}
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Form;

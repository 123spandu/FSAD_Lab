import React from "react";

class RegistrationForm extends React.Component {
    state = { name: "", email: "", password: "", errors: {} };

    validate() {
        const errors = {};
        if (!this.state.name) {
            errors.name = "Name is required";
        } else if (this.state.name.length < 3) {
            errors.name = "Name must be at least 3 letters";
        }

        if (!this.state.email) {
            errors.email = "Email is required";
        } else if (!/^\S+@\S+\.\S+$/.test(this.state.email)) {
            errors.email = "Email is invalid";
        }

        if (!this.state.password) {
            errors.password = "Password is required";
        } else if (this.state.password.length < 8) {
            errors.password = "Password must be at least 8 letters";
        }

        this.setState({ errors });
        return Object.keys(errors).length === 0;
    }

    handleChange = (e) => {
        const { name, value } = e.target;
        this.setState({ [name]: value });
    };

    handleSubmit = (e) => {
        e.preventDefault();
        if (this.validate()) {
            alert("Form submitted!");
            this.setState({ name: "", email: "", password: "", errors: {} });
        }
    }

    render() {
        const { name, email, password, errors } = this.state;

        return (
            <div className="card">
                <h1>Registration Form</h1>
                <form onSubmit={this.handleSubmit} noValidate>
                    <input name="name" placeholder="Name" value={name} onChange={this.handleChange}
                        className={errors.name ? "invalid" : ""} />
                    <div className="error">{errors.name}</div>
                    <input name="email" placeholder="Email" value={email} onChange={this.handleChange}
                        className={errors.email ? "invalid" : ""} />
                    <div className="error">{errors.email}</div>
                    <input name="password" type="password" placeholder="Password" value={password} onChange={this.handleChange}
                        className={errors.password ? "invalid" : ""} />
                    <div className="error">{errors.password}</div>
                    <button type="submit">Register</button>
                </form>
            </div>
        );
    }
}

export default RegistrationForm;
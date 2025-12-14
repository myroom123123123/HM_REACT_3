import React, { Component } from 'react';

const initialState = {
  name: '',
  phone: '',
  errors: {},
};

class OrderForm extends Component {
  state = { ...initialState };

  validate = () => {
    const errors = {};
    // Валідація імені
    if (!this.state.name.trim()) {
      errors.name = 'Імʼя обовʼязкове';
    } else if (this.state.name.length < 3) {
      errors.name = 'Мінімум 3 символи';
    } else if (this.state.name.length > 20) {
      errors.name = 'Максимум 20 символів';
    }
    // Валідація телефону
    if (!this.state.phone.trim()) {
      errors.phone = 'Телефон обовʼязковий';
    } else if (!/^\d+$/.test(this.state.phone)) {
      errors.phone = 'Тільки цифри';
    } else if (this.state.phone.length < 7) {
      errors.phone = 'Мінімум 7 цифр';
    }
    return errors;
  };

  handleChange = e => {
    this.setState({ [e.target.name]: e.target.value });
  };

  handleSubmit = e => {
    e.preventDefault();
    const errors = this.validate();
    if (Object.keys(errors).length > 0) {
      this.setState({ errors });
      return;
    }
    alert('Замовлення відправлено!');
    this.setState({ ...initialState });
  };

  handleReset = () => {
    this.setState({ ...initialState });
  };

  render() {
    const { name, phone, errors } = this.state;
    return (
      <form onSubmit={this.handleSubmit} className="order-form">
        <h3>Форма замовлення</h3>
        <div style={{ marginBottom: 16 }}>
          <label htmlFor="name">Імʼя:</label>
          <input
            type="text"
            id="name"
            name="name"
            value={name}
            onChange={this.handleChange}
            className={errors.name ? 'error' : ''}
          />
          {errors.name && <div className="error-text">{errors.name}</div>}
        </div>
        <div style={{ marginBottom: 16 }}>
          <label htmlFor="phone">Телефон:</label>
          <input
            type="text"
            id="phone"
            name="phone"
            value={phone}
            onChange={this.handleChange}
            className={errors.phone ? 'error' : ''}
          />
          {errors.phone && <div className="error-text">{errors.phone}</div>}
        </div>
        <button type="submit" style={{ marginRight: 8 }}>Відправити</button>
        <button type="button" onClick={this.handleReset}>Скинути</button>
      </form>
    );
  }
}

export default OrderForm;

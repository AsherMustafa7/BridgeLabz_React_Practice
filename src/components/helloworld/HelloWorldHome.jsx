import React from 'react';
import logo from '../../assets/img/BL-logo.svg';
import './HelloWorldHome.css';

// Implements React Getting Started, Data Binding, Event Binding,
// Input Validation, Complete Page Styling, and Home Component (UC 1 - UC 9)
class HelloWorldHome extends React.Component {
  url = 'https://www.bridgelabz.com/';

  constructor(props) {
    super(props);
    this.state = {
      title: 'Hello from BridgeLabz',
      userName: '',
      nameError: '',
    };
  }

  // UC 4: Event Binding - Launch BridgeLabz site in a new tab on logo click
  onClick = ($event) => {
    console.log('BridgeLabz logo clicked!', $event);
    window.open(this.url, '_blank', 'noopener,noreferrer');
  };

  // UC 5 & UC 6: Input onChange Event Binding & Regex Validation (Initial Cap, min 3 letters)
  onNameChange = (event) => {
    const value = event.target.value;
    const nameRegex = new RegExp('^[A-Z]{1}[a-zA-Z\\s]{2,}$');
    this.setState({ userName: value });

    if (value === '' || nameRegex.test(value)) {
      this.setState({ nameError: '' });
    } else {
      this.setState({ nameError: 'Name is Incorrect' });
    }
  };

  render() {
    const displayHeading = this.state.userName
      ? `Hello ${this.state.userName} from BridgeLabz`
      : this.state.title;

    return (
      <div className="bl-page-wrapper">
        <div className="bl-card">
          <h1>{displayHeading}</h1>

          <img
            className="bl-logo"
            src={logo}
            onClick={this.onClick}
            alt="The BridgeLabz logo: a Bridge to Employment through lab works"
            title="Click to visit BridgeLabz"
          />

          <div className="bl-input-box">
            <input
              type="text"
              value={this.state.userName}
              onChange={this.onNameChange}
              placeholder="Enter your name (e.g. Narayan)"
            />
            {this.state.nameError && (
              <span className="error-output">{this.state.nameError}</span>
            )}
          </div>

          <p>At BridgeLabz, we&apos;re a community of</p>
          <ul>
            <li>technologists</li>
            <li>thinkers</li>
            <li>builders</li>
          </ul>

          <p>
            Working together to keep the Tech Employability of Engineers alive and accessible,
            so Tech Companies worldwide can get contributors and creators for Technology
            Solutions. We believe this act of human collaboration across an employability
            platform is essential to individual growth and our collective future.
          </p>

          <p>
            To know about us, visit{' '}
            <a href={this.url} target="_blank" rel="noopener noreferrer">
              BridgeLabz
            </a>{' '}
            to learn even more about our mission i.e. <strong>Employability to all</strong>.
          </p>
        </div>
      </div>
    );
  }
}

export default HelloWorldHome;

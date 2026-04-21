# Secure Password Generator

A modern, client-side password generator built with HTML, CSS, and JavaScript to create strong, customizable 12-character passwords quickly.

## Overview

This project provides a clean web interface for generating passwords based on selected character sets:
- Lowercase letters
- Uppercase letters
- Numbers
- Symbols

Users can choose one or more options and generate a password instantly in the browser.

## Features

- Simple and responsive single-page layout
- Checkbox-based character set customization
- 12-character password generation
- Read-only output field for quick copy/use
- Fully client-side (no backend required)

## Tech Stack

- HTML5
- CSS3
- JavaScript (Vanilla)

## Project Structure

```
.
|-- index.html
|-- style.css
|-- script.js
`-- README.md
```

## Getting Started

### Prerequisites

No dependencies or installation required.

### Run Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/<your-username>/secure-password-generator.git
   ```
2. Open the project folder:
   ```bash
   cd secure-password-generator
   ```
3. Open `index.html` in your browser.

## Usage

1. Select at least one character type (Lower Case, Upper Case, Numbers, Symbols).
2. Click **Generate**.
3. Copy the generated password from the output field.

If no option is selected, the app prompts the user to choose at least one checkbox.

## Security Note

This educational project currently uses `Math.random()` for password generation, which is not cryptographically secure for high-risk production use.

For stronger security, replace it with the Web Crypto API (`crypto.getRandomValues`).

## Future Improvements

- Adjustable password length
- One-click copy-to-clipboard button
- Password strength meter
- Improved validation and UI messaging
- Optional exclude-ambiguous-characters mode

## Contributing

Contributions are welcome.

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Open a pull request

## License

No license file is currently included. Add a `LICENSE` file (for example, MIT) if you plan to distribute or accept external contributions.

## Author

**Ahmed Raza**

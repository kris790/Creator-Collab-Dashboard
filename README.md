# CreatorCollab Dashboard

A lightweight web platform for creators to collaborate, share revenue transparently, and automate payouts. CreatorCollab is designed to simplify the financial complexities of joint creative projects, ensuring fairness and clarity for everyone involved.

 <!-- It's a good practice to add a screenshot here -->

---

## ✨ Key Features and Benefits

*   **Project Management:** Effortlessly create new projects, add descriptions, and manage all your creative endeavors in one place.
*   **Collaborator Management:** Invite team members to your projects and easily manage their roles and access.
*   **Automated Revenue Splits:** Define revenue split percentages for each collaborator. Our system automatically calculates and prepares payouts, ensuring everyone gets their fair share without manual calculations.
*   **Transparent Financials:** A clear and detailed history of all incoming revenue (transactions) and outgoing payments (payouts) for each project.
*   **Seamless Payouts with Stripe:** Integrated with Stripe Connect (simulated) to handle payouts securely and automatically, removing administrative overhead.
*   **Real-Time Analytics:** The dashboard provides both a high-level platform overview and detailed analytics for each individual project, helping you track performance and earnings.
*   **Secure & Responsive:** A clean, modern, and fully responsive user interface with secure user authentication.

---

## 🚀 Installation and Setup

To get a local copy up and running, follow these simple steps.

### Prerequisites

*   [Node.js](https://nodejs.org/en/) (v16 or later recommended)
*   npm or yarn package manager

### Installation

1.  **Clone the repository:**
    ```sh
    git clone https://github.com/your-username/creatorcollab-dashboard.git
    cd creatorcollab-dashboard
    ```

2.  **Install dependencies:**
    ```sh
    npm install
    # or
    yarn install
    ```

3.  **Set up Environment Variables:**
    Create a `.env` file in the root of the project and add your API keys. These are loaded automatically.
    ```env
    # API key for Google Gemini (for future AI features)
    API_KEY="YOUR_GEMINI_API_KEY"

    # API keys for Stripe Connect
    STRIPE_PUBLISHABLE_KEY="pk_test_..."
    STRIPE_SECRET_KEY="sk_test_..."
    ```

4.  **Run the Development Server:**
    ```sh
    npm run start
    # or
    yarn start
    ```
    The application will be available at `http://localhost:3000`.

---

## 📖 How to Use the App

Here's a basic walkthrough of the dashboard's core functionalities:

1.  **Login:** Access the application using the pre-filled credentials (`alice@example.com` / `password123`) to log in as the primary user.

2.  **Dashboard Overview:** After logging in, you are greeted with the "Platform Overview," which shows high-level analytics like total projects, platform revenue, and your personal earnings across all collaborations.

3.  **Create a Project:**
    *   In the left-hand sidebar, click the `+` icon to open the "Create New Project" modal.
    *   Enter a title and a short description for your project and click "Create Project."

4.  **Manage Collaborators & Splits:**
    *   Select your newly created project from the sidebar.
    *   In the "Collaborators" card, click the "Manage" button.
    *   Use the dropdown to add other registered users to the project.
    *   Adjust the revenue percentage for each collaborator using the slider. The "Total Split" indicator will turn green when the percentages add up to 100%.
    *   Click "Save Changes" to confirm the revenue split.

5.  **Track Finances:**
    *   As the project owner, you can use the "Receive Payment" button to simulate new income.
    *   This income appears instantly in the "Transaction History" and updates the "Total Project Revenue."
    *   Pending payouts for all collaborators are automatically generated and listed in the "Payout History" tab.

6.  **Process Payouts:**
    *   When you are ready to pay your collaborators, click the "Process Payouts" button. This will change the status of all "Pending" payouts to "Completed."

---

## 🛠️ Technologies Used

This project leverages a modern, robust tech stack to deliver a seamless user experience.

*   **Frontend:**
    *   **Framework:** [React](https://reactjs.org/)
    *   **Language:** [TypeScript](https://www.typescriptlang.org/)
    *   **Styling:** [Tailwind CSS](https://tailwindcss.com/)
*   **Charting & Visualization:** [Recharts](https://recharts.org/)
*   **Payments API:** [Stripe Connect](https://stripe.com/connect) (Simulated)
*   **AI Integration (Planned):** [Google Gemini API](https://ai.google.dev/) for potential features like AI-powered project descriptions, financial summaries, and revenue forecasting.

---

## 🤝 Contribution Guidelines

Contributions are what make the open-source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

1.  Fork the Project
2.  Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3.  Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4.  Push to the Branch (`git push origin feature/AmazingFeature`)
5.  Open a Pull Request

---

## 📞 Contact and Support

Project Link: [https://github.com/your-username/creatorcollab-dashboard](https://github.com/your-username/creatorcollab-dashboard)

For support, feature requests, or bug reports, please [open an issue](https://github.com/your-username/creatorcollab-dashboard/issues) on the GitHub repository.

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

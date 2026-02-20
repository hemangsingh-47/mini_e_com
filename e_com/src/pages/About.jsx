const About = () => {
  return (
    <div style={{ padding: "40px", maxWidth: "900px", margin: "auto" }}>
      <h2>About This Application</h2>

      <p>
        This Mini eCommerce application is a frontend project built using
        <strong> React</strong> with a focus on clean UI, proper state
        management, and real-world shopping functionality.
      </p>

      <p>
        The application consumes product data from the
        <strong> FakeStore API</strong>, which provides realistic eCommerce
        product information such as product images, prices, categories, and
        descriptions.
      </p>

      <h3>Key Features</h3>
      <ul>
        <li>Product listing with category-based filtering</li>
        <li>Add to cart and remove from cart functionality</li>
        <li>Global cart state management using Context API</li>
        <li>Persistent cart data using localStorage</li>
        <li>Responsive and premium UI inspired by modern eCommerce platforms</li>
        <li>Dark mode support for better user experience</li>
      </ul>

      <h3>Technologies Used</h3>
      <ul>
        <li>React (Functional Components & Hooks)</li>
        <li>React Router for client-side routing</li>
        <li>Context API for global state management</li>
        <li>FakeStore API for mock product data</li>
        <li>CSS for styling and hover interactions</li>
      </ul>

      <h3>Project Purpose</h3>
      <p>
        This project is created for learning and demonstration purposes. It
        showcases how a real-world eCommerce frontend works, including routing,
        state management, API handling, and UI design principles.
      </p>

      <p>
        The goal of this application is to follow best practices in React
        development while keeping the code clean, scalable, and easy to
        understand.
      </p>
    </div>
  );
};

export default About;
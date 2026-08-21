import { Link } from "react-router-dom";

function ThankYou() {
  return (
    <div>
      <h1>Thank You!</h1>
      <p>Your form was submitted successfully.</p>

      <Link to="/">Back to Home</Link>
    </div>
  );
}

export default ThankYou;




import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div>
      <ul className="flex justify-center gap-10 mt-5">
        <Link to="/">
          <li className="bg-amber-400 p-3 rounded-lg">Home</li>
        </Link>

        <Link to="/blog">
          <li className="bg-amber-400 p-3 rounded-lg">Blog</li>
        </Link>

        <Link to="/AddProducts">
          <li className="bg-amber-400 p-3 rounded-lg">AddProducts</li>
        </Link>
      </ul>
    </div>
  );
};

export default Home;





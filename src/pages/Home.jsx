import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import Loading from "../components/Loading";

const Home = () => {
  const url = "https://jsonplaceholder.typicode.com/users";

  const {
    data: products,
    isLoading,
    isError,
    error,
    isFetching,
  } = useQuery({
    queryKey: ["products"],
    queryFn: async () => await axios.get(url),
    retry: 5,
  });

  if (isLoading && isFetching) {
    return <Loading />;
  }

  if (isError) {
    return <h2>{error.message}</h2>;
  }

  return (
    <>
      <div className="cover">
        <div className="container">
          <div className="product_box">
            {products.data.map((product) => (
              <div className="product_card" key={product.id}>
                <p className="text">{product.name}</p>
                <h3 className="username">{product.username}</h3>
                <a className="email"> {product.email}</a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;

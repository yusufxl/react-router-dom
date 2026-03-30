import axios from 'axios'
import Loading from '../components/Loading'
import { useQuery } from '@tanstack/react-query'

const Cars = () => {
 const url = 'https://jsonplaceholder.typicode.com/todos'
  
 const { data:products, isLoading, isError,error, isFetching } = useQuery({
    queryKey: ['products'],
    queryFn: async () => await axios.get(url),
    retry: 5


  })

if (isLoading && isFetching) {
return <Loading/>
  
}

if (isError) {
  return <h2>{error.message}</h2>
}
  return (
    <>
        <div className="container">
      <div className="product_box1">
        {
          products.data.map(product =>(
            <div className="product_card2" key={product.id}>
              <h4 className='username2'>{product.id}</h4>
              <p className='text2'>{product.title}</p>
            </div>
          ))
        }
      </div>
    </div>
    </>
  )
}

export default Cars
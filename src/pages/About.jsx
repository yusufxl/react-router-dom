import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import Loading from '../components/Loading'

const About = () => {
  const url = 'https://jsonplaceholder.typicode.com/posts'
  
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
            <div className="product_card1" key={product.id}>
              <p className='text1'>{product.title}</p>
              <h3 className='username1'>{product.body}</h3>
            </div>
          ))
        }
      </div>
    </div>
    </>
  )
}

export default About
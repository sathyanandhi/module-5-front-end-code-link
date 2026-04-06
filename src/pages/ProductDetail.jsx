import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FaShoppingCart } from "react-icons/fa";

import { Link, useNavigate ,useParams} from "react-router-dom";
// import './ProductCard.css'; // Assume basic CSS for cards

const ProductDetail = () => {
     const { id } = useParams();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
        const [category,setCategory]=useState("All");
              const[search,setSearch]=useState("");

 useEffect(()=>{
getproductdetails();
  },[])
const getproductdetails=async()=>{
try{
  const token=localStorage.getItem("token");
  console.log(token);
  
  const res=await axios.get("https://module-5-end-backend-deployment.onrender.com/products/getproduct",{
    headers:{Authorization:`Bearer ${token}` }
  })
  console.log(res.data.result);
  
  setProducts(res.data.result)
  
        setLoading(false);
}
catch(err)
{
  console.log("Error in data",err);
  
}}
//   useEffect(() => {
//     // Axios request to fetch backend data
//       const token=localStorage.getItem("token");
//   console.log(token);
//     axios.get('http://localhost:3000/products/getproduct',{
//     headers:{Authorization:`Bearer ${token}` }
//   }) // Replace with your backend URL
//       .then(response => {
//         setProducts(response.data.result);
//         console.log(products);
        
//         setLoading(false);
//       })
//       .catch(error => {
//         console.error('Error fetching data:', error);
//         setLoading(false);
//       });
//   }, []);
const filtereddata=category==="All"?products:products.filter(data=>data.category===category)
console.log(category);
// const filterednames=products.filter((name)=>{
//   if(search===""){
//     return false;}
//     else {
//      return name.productName.toLowerCase().includes(search.toLocaleLowerCase()) 
//     //  console.log(return);
//       //  true;
//     }
//   //  return false;
// })

  if (loading) return <div>Loading...</div>;

  return (
    <>              <div> <header className='bg-cyan-200 flex justify-between items-center font-black bg-dark-500 p-7 hover:bg-green-200'>
      {/* <input type="text "value={search} onChange={(e)=>setSearch(e.target.value)} placeholder="Search" className="p-1 rounded bg-amber-200"/> */}
<Link to='/'><button  className='bg-emerald-600 p-2 rounded text-amber-300'>Back</button></Link>
<Link to='/userdetail'><button className='bg-amber-300 p-2 rounded'>User details</button></Link>
            <button className='bg-indigo-500 p-1 rounded'>Cart<FaShoppingCart /></button>

     <select value={category}onChange={(e)=>setCategory(e.target.value)} className=' p-1 rounded  bg-blue-300'><h4>Category</h4>
                <option value={"All"}>All</option>
        <option value={"electronics"}>Electronics</option>
              <option value={"cloths"}>Cloths</option>
               <option value={"books"}>Books</option>
               {/* <option value={"Tech"}>Tech</option> */}
      </select> </header></div>
    <div style={styles.container}>
      {filtereddata.map((data) => (
        <div key={data.id} style={styles.card}className="bg-pink shadow 2xl @max-6xl:ring-offset-fuchsia-900  bg-yellow-100 rounded-3xl overflow-hidden hover:shadow-emerald-100 transition-transform hover:bg-emerald-100 hover:scale-125 duration-100 ">
           <img src={data.imageUrl} alt={data.productName} height={"150px"} width={"200px"} className="w-full h-52 object-cover"/>
   <div className="flex flex-col items-center my-2 py-2">
            <span className="text-brown-500">{data.id}{data.productName}</span>
            <span className="text-blue-900">Price:{data.price}</span>
             <span className="text-pink-500">Category:{data.category}</span>
          
           <Link to='/cart'> <button style={styles.button}>Add to Cart</button></Link>
          </div>
        </div>
      ))}
    </div>
    {/* <div style={styles.container}>
      {filterednames.map((name) => (
        <div key={name.id} style={styles.card}className="bg-pink shadow 2xl @max-6xl:ring-offset-fuchsia-900  bg-yellow-100 rounded-3xl overflow-hidden hover:shadow-emerald-100 transition-transform hover:bg-emerald-100 hover:scale-125 duration-100 ">
           <img src={name.imageUrl} alt={name.productName} height={"150px"} width={"200px"} className="w-full h-52 object-cover"/>
   <div className="flex flex-col items-center my-2 py-2">
            <span className="text-brown-500">{name.id}{name.productName}</span>
            <span className="text-blue-900">Price:{name.price}</span>
             <span className="text-pink-500">Category:{name.category}</span>
          
           <Link to='/login'> <button style={styles.button}>Add to Cart</button></Link>
          </div>
        </div>
      ))}
    </div> */}
    </>
  );
};
const styles = {
  container: { display: 'flex', flexWrap: 'wrap', gap: '20px', padding: '20px' },
  card: { border: '1px solid #ddd', borderRadius: '8px', width: '250px', overflow: 'hidden', textAlign: 'left' },
  image: { width: '100%', height: '200px', objectFit: 'cover' },
  content: { padding: '15px' },
  price: { display: 'block', fontWeight: 'bold', margin: '10px 0' },
  button: { background: '#007bff', color: 'white', border: 'none', padding: '10px', borderRadius: '4px', cursor: 'pointer', width: '100%' }
};

export default ProductDetail;

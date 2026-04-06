import React from 'react';
import { FaFacebook, FaTwitter, FaInstagram, FaGithub } from 'react-icons/fa';
import { Link,useNavigate,useParams } from 'react-router-dom'
import Swal from 'sweetalert2'

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const subscribe=()=>{

Swal.fire({
  title: "Good job!",
  text: "You clicked the button!",
  icon: "success"
});
alert("You clicked the button!");
  }

  return (
    <footer className="bg-gray-900 text-gray-300 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Brand Section */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-white uppercase tracking-wider">ShopEasy</h2>
          <p className="text-sm leading-6">
            Your one-stop shop for high-quality products. We deliver convenience right to your doorstep.
          </p>
       
        </div>

        {/* Quick Links */}
        {/* <div>
          <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Shop</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="/men" className="hover:text-white">Men's Collection</a></li>
            <li><a href="/women" className="hover:text-white">Women's Collection</a></li>
            <li><a href="/accessories" className="hover:text-white">Accessories</a></li>
            <li><a href="/sales" className="hover:text-white">Seasonal Sales</a></li>
          </ul>
        </div> */}
            <div>
          <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Shop</h3>
          <ul className="space-y-2 text-sm">
            <li>Men's Collection</li>
            <li>Women's Collection</li>
            <li>Accessories</li>
            <li>Seasonal Sales</li>
          </ul>
        </div>

        {/* Support Section */}
        <div>
          <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Support</h3>
          <ul className="space-y-2 text-sm">
            <li>Track Order</li>
            <li>Shipping Policy</li>
            <li>Returns & Exchanges</li>
            <li>FAQs</li>
          </ul>
        </div>

        {/* Newsletter Section */}
        <div>
          <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Stay Updated</h3>
          <p className="text-sm mb-4">Subscribe for exclusive deals and updates.</p>
          <form className="flex flex-col space-y-2">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="px-4 py-2 bg-gray-800 border border-gray-700 rounded focus:outline-none focus:border-indigo-500"
            />
            <button onClick={subscribe}  className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 transition">
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mt-12 pt-8 border-t border-gray-800 text-center text-xs">
        <p>&copy; {currentYear} Ecommerce Website Inc. All rights reserved.</p>
        {/* <div className="mt-2 flex justify-center space-x-4">
          <a href="/privacy" className="hover:text-white">Privacy Policy</a>
          <a href="/terms" className="hover:text-white">Terms of Service</a>
        </div> */}
          <div className=' p-1'>
<p className='flex ml-5 justify-center  align-middle'>
   <Link to='https://www.facebook.com/'>  <img className='m-2' src="https://cdn-icons-png.flaticon.com/128/15047/15047435.png"width="40px"height="40px"/></Link>
 <Link to='https://www.instagram.com/accounts/login/?hl=en'><img className='m-2' src="https://cdn-icons-png.flaticon.com/128/3955/3955024.png"width="40px"height="40px"/></Link>
  <Link to='https://web.whatsapp.com/'><img className='m-2'src="https://cdn-icons-png.flaticon.com/128/3536/3536445.png"width="40px"height="40px"/></Link>
    <Link to='https://www.linkedin.com/login'><img className='m-2'src="https://cdn-icons-png.flaticon.com/128/3536/3536505.png"width="40px"height="40px"/></Link></p>
    </div>
      </div>

    </footer>
  );
};

export default Footer;

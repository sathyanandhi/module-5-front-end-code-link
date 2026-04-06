import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import 'bootstrap/dist/css/bootstrap.min.css';
import { FaShoppingCart } from "react-icons/fa";
import { IoMdHome } from "react-icons/io";
import { RiLoginBoxFill } from "react-icons/ri";
import { MdContactPhone } from "react-icons/md";
import { FaRegUser } from "react-icons/fa";
import { HiMiniShoppingBag } from "react-icons/hi2";
import Footer from './Footer';
import ProductCard from './ProductCard';
import { Link } from 'react-router-dom';
function Navbarpage() {
  return (
    <>
    <Navbar collapseOnSelect expand="lg"  className=" bg-info ">
      <Container className=''>
        <Navbar.Brand >Ecommerce-Website<HiMiniShoppingBag /></Navbar.Brand>
        <Navbar.Toggle aria-controls="responsive-navbar-nav" />
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/">Home<IoMdHome /></Nav.Link>
            <Nav.Link as={Link} to="/login">Login<RiLoginBoxFill /></Nav.Link>
            
<Nav.Link as={Link} to="/userdetail">Userdetail <MdContactPhone /></Nav.Link>

            {/* <NavDropdown title="Dropdown" id="collapsible-nav-dropdown">
              <NavDropdown.Item href="#action/3.1">Action</NavDropdown.Item>
              <NavDropdown.Item href="#action/3.2">
                Another action
              </NavDropdown.Item>
              <NavDropdown.Item href="#action/3.3">Something</NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item href="#action/3.4">
                Separated link
              </NavDropdown.Item>
            </NavDropdown> */}
          </Nav>
          <Nav>
           <Nav.Link as={Link} to="/productdetail">Product Detail<FaShoppingCart /></Nav.Link>
           <Nav.Link as={Link} to="/register">
              Register<FaRegUser />
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
    <ProductCard/>
    <Footer/>
    </>
  );
}

export default Navbarpage;
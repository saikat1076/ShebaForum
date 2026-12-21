import { createBrowserRouter } from 'react-router-dom';
import Home from '../Pages/Home';
import Layout from '../Layouts/Layout';
const Router = createBrowserRouter([
  {
    path:"/",
    element:<Layout></Layout>,
  },
]);
  export default Router;
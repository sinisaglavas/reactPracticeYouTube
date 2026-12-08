import AllVideos from "./Components/AllVideos";
import {BrowserRouter, Route, Routes} from "react-router";
import Home from "./Components/Pages/Home";
import Video from "./Components/Video";

/**
 * path "/" => http://localhost:3001/
 *  <Route path="/" element={<AllVideos />} />
 *      -> kada dodje na glavnu str treba da ucita komponentu AllVideos
*/
const App = () => {
  return (
      <>
          <BrowserRouter>
              <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/video/:id" element={<Video />} />
              </Routes>
          </BrowserRouter>
        {/*<AllVideos/>*/}
      </>
  )
}

export default App;

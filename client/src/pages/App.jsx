import { BrowserRouter,Routes, Route} from "react-router-dom";

import Indexpg from "./indexpg";

import Room from "./room";

import VideoRoom from "./VideoRoom";

import Desktop from "./desktop";

import Address from "./address";

function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route path="/"element={<Indexpg />} />
        <Route path="/room" element={<Room />}/>
        <Route path="/video/:roomId"element={<VideoRoom />}/>
        <Route path="/desktop" element={<Desktop />}/>
        <Route path="/address" element={<Address />} />

      </Routes>

    </BrowserRouter>

  );

}

export default App;
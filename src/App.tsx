import { RouterProvider } from "react-router-dom";
import { router } from "../src/router/index";
import LoadingRipple from "./anim/LoadingRipple";

function App() {
  return (
    <>
      {/* 読み込み待ちのローディング画面。読み込み完了で自動的に消える */}
      <LoadingRipple />
      <RouterProvider router={router} />
    </>
  );
}

export default App;

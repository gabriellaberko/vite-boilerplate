import { Education } from "./components/sections/Education.jsx";
import { General } from "./components/sections/General.jsx";
import { Work } from "./components/sections/Work.jsx";

export const App = () => {
  return (
    <>
      <main>
        <General />
        <Education />
        <Work />
      </main>
    </>
  )
}

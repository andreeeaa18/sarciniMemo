import "./App.css";
import ReactMemo from "./ReactMemo/ReactMemo";
import ReactUseMemo from "./ReactUseMemo/ReactIseMemo";
import UseCallBack from "./UseCallBack/UseCallBack";
import UseDefferedValue from "./UseDefferedValue-UseTransition/UseDefferedValue";

function App() {
  return (
    <div>
      <ReactMemo />
      <hr />
      <ReactUseMemo />
      <hr />
      <UseCallBack />
      <hr />
      <UseDefferedValue />
    </div>
  );
}

export default App;

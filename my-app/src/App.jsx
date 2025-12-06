import "./App.css";
import { Greeting } from "./components/Greeting";
import { Message } from "./components/Message";
import { Button } from "./components/Button";

function App() {
  const name = "Олександр Морра";
  const message = "Нажміть на кнопку знизу та відкрийте консоль";

  const buttonHandler = () => {
    console.log("Поставте, будь ласка, 100 балів");
  };

  return (
    <>
      <Greeting name={name} />
      <Message text={message} />
      <Button onClick={buttonHandler} />
    </>
  );
}

export default App;

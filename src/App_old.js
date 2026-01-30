import logo from './logo.svg';
import './App.css';
import Greet from './components/greet';
import Welcome from './components/Welcome';
import Hello from './components/Hello'
import Message  from './components/message';
import Counter from './components/counter';
import FunctionClick from './components/FunctionClick';
import ClassClick from './components/ClassClick';
import EventBind from './components/EventBind';
import ParentComponent from './components/ParentComponent';
import UserGreeting from './components/UserGreeting';
import NameList from './components/NameList';
import StyleSheet from './components/StyleSheet';
import Inline from './components/inline';
import Form from './components/Form';
import FragmentDemo from './components/FragmentDemo';
import Table from './components/Table';
import App from './components/App';

function App() {
  return (
    <div className="App">
      <App />
      {/* <Table /> */}
      {/* <FragmentDemo /> */}
      {/* <Form /> */}
      {/* <Inline /> */}
      {/* <StyleSheet primary = {false}/> */}
      {/* <NameList /> */}
      {/* <UserGreeting /> */}
      {/* <ParentComponent /> */}
      {/* <EventBind /> */}
      {/* <FunctionClick /> */}
      {/* <ClassClick /> */}
      {/* <Counter /> */}
      {/* <Message /> */}
      {/* <Greet name = "1234" heroName = "Superman">
        <p>This is children props</p> */}
      {/* </Greet>  as a custom html tag, a self closing tag in our example */}
      {/* <Greet name = "5678" heroName = "Batman"/> 
      <Greet name = "9012" heroName = "SpiderMan"/> 
      <Greet name = "3456" heroName = "FlashMan"/> 
      {/* <Welcome /> */}
      {/* <Welcome name = "1234" heroName = "Superman">
        <p>This is children props</p>
      </Welcome>  {/* as a custom html tag, a self closing tag in our example*/}
      {/* <Welcome name = "5678" heroName = "Batman"/>  */}
      {/* <Welcome name = "9012" heroName = "SpiderMan"/> 
      <Welcome name = "3456" heroName = "FlashMan"/>  */}
      {/* <Hello/> */} 

    </div>
  );
}

export default App;

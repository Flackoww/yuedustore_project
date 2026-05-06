import Products from "./pages/Products";

function App(){
  return(
    <div style={{background:"#292727", color:"white", minHeight:"100vh", padding: 20}}>
      <h1 style={{color:"rgba(169, 77, 206, 0.67)"}}>YuEdu Store</h1>
    <Products />
    </div>
  );
}

export default App;
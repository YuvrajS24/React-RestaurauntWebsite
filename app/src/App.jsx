import styled from "styled-components";
import { useState,useEffect } from "react";
import FoodCards from "./components/FoodCards";


const App = () => {

  const [selectedFilter ,setSelectedFilter] =useState("all");
  const [foods,setFoods] =useState([]);
  const [searchText,setSearchText]=useState("");


  const BASE_URL="http://localhost:9000";



  useEffect(()=>{

    fetch(BASE_URL)
    
    .then((response)=>response.json())
    .then((data)=>setFoods(data))
    .catch((error)=>console.log(error))

},[]);


const filteredFoods = foods



.filter((food)=>selectedFilter==="all"? true : food.type===selectedFilter)


.filter((food)=>food.name.toLowerCase().includes(searchText.toLowerCase()))



  return (

  <>

  <Container>
   
   <TopContainer>

    <Logo>
    <img src="./logo.svg"/>
    </Logo>

    <Search>
     
     <input value={searchText} onChange={(e)=>setSearchText(e.target.value)} placeholder="Search Food"/>

    </Search>

   </TopContainer>

  

   <FilterContainer>

   {
     ["all","breakfast","lunch","dinner"].map((type)=>(

      <FilterButton key={type} $isSelected={selectedFilter===type} onClick={()=>setSelectedFilter(type)}>{type.charAt(0).toUpperCase()+ type.slice(1)}</FilterButton>

     ))
  

   }

  </FilterContainer>


<BottomContainer>

            <CardsContainer>

     {

      filteredFoods.map((food)=>(

         <FoodCards key={food.name} food={food}/>

      ))
     }
          
  

             </CardsContainer>
     

</BottomContainer>


  </Container>



  
  </>
  )
};

export default App;


const Container =styled.div`
  


`


const TopContainer = styled.div`

display: flex;
justify-content: space-between;
align-items: center;
padding: 45px;


@media(max-width:700px){

  display: flex;
  flex-direction: column;
  gap:12px;

}


`

const Logo =styled.div`

width: 184px;
height: 39px;

@media(max-width:700px){

width: 215px;
height:50px;

}
  

`

const Search =styled.div`

input{
  background-color: transparent;
  color: white;
  border: 1px solid red;
  width: 285px;
  height: 40px;
  padding: 10px;
}

input:focus{

  outline: none;

}

input::placeholder{

  color:white;
}


`

const FilterContainer =styled.div`
  
display: flex;
justify-content: center;
gap:12px;





`


const FilterButton =styled.button`
 background-color:${props=>props.$isSelected? "#f72020" : "#ff4343" };
  color:white;
  border:none;
  border-radius:5px;
  padding:6px 12px;
  cursor:pointer;

    @media(max-width:700px){

      display: flex;

}

 

`


const BottomContainer = styled.div`

background-image: url("./bg.png");
min-height: 100vh;
background-repeat: no-repeat;
margin-top: 20px;
background-position: center;
background-size: cover;

@media(max-width:480px){
  
  flex-shrink:0;

}


`

const CardsContainer =styled.div`
  
display: flex;
flex-wrap: wrap;
gap:20px;
justify-content: center;


 @media(max-width:768px){
    gap:16px;
  }

  @media(max-width:480px){

    flex-direction: column;
    align-items: center;


  }

`